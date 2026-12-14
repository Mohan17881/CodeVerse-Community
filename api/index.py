"""CodeVerse FastAPI backend for Vercel Serverless Functions.

Routes:
  POST  /api/join                        membership application + welcome email
  GET   /api/events                      confirmed events, event_date ASC
  GET   /api/admin/applications          admin: list applications
  PATCH /api/admin/applications/{id}     admin: set status (approve/reject)
  POST  /api/admin/events                admin: create event
  PUT   /api/admin/events/{id}           admin: update event
  DELETE /api/admin/events/{id}          admin: delete event

Admin routes require header X-Admin-Key matching ADMIN_SECRET_KEY.
Local dev: uvicorn api.index:app --reload --port 8000
"""

import os
import re
import secrets
import smtplib
import time
from collections import defaultdict, deque
from datetime import date, datetime
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from html import escape as html_escape
from typing import Optional
from urllib.parse import urlparse

import psycopg
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, Header, HTTPException, Request
from fastapi.encoders import jsonable_encoder
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from psycopg.rows import dict_row
from pydantic import AliasChoices, BaseModel, EmailStr, Field, field_validator

# On Vercel the env vars are injected directly; locally they live in .env.local.
load_dotenv(".env.local")
load_dotenv(".env")

DATABASE_URL = os.getenv("DATABASE_URL", "")
GMAIL_USER = os.getenv("GMAIL_USER", "").strip()
# Gmail app passwords are often pasted in space-separated groups; normalize.
GMAIL_APP_PASSWORD = "".join(os.getenv("GMAIL_APP_PASSWORD", "").split())
_DEFAULT_WHATSAPP_INVITE_LINK = "https://chat.whatsapp.com/LpEdiVhp3UE2unG4pMVlUV"


def _normalize_whatsapp_link(value: str) -> str:
    """Return a full https WhatsApp invite URL.

    Bare slugs/placeholders from earlier configs (e.g. "codeverseCommunity")
    are not usable invite URLs, so they fall back to the official link.
    """
    link = (value or "").strip().strip('"').strip()
    if not link or ("whatsapp.com/" not in link and "wa.me/" not in link):
        return _DEFAULT_WHATSAPP_INVITE_LINK
    if link.startswith("http://"):
        return "https://" + link[len("http://") :]
    if not link.startswith("https://"):
        return "https://" + link
    return link


WHATSAPP_INVITE_LINK = _normalize_whatsapp_link(os.getenv("WHATSAPP_INVITE_LINK", ""))
ADMIN_SECRET_KEY = os.getenv("ADMIN_SECRET_KEY", "")

PHONE_REGEX = re.compile(r"^[0-9]{7,15}$")

ACADEMIC_YEARS = {
    "",
    "1st Year",
    "2nd Year",
    "3rd Year",
    "4th Year",
    "Postgraduate",
    "Other",
}

INTERESTS = {
    "Web Dev",
    "AI",
    "Agentic AI",
    "Frontend",
    "Backend",
    "Cloud",
    "Open Source",
    "UI/UX Design",
}

ALLOWED_STATUSES = {"pending", "approved", "rejected"}

app = FastAPI(title="CodeVerse API")

# Local dev origins are always combined with ALLOWED_ORIGINS (deduped, env
# first) so local development never breaks. In production on Vercel, set
# ALLOWED_ORIGINS to the site and admin dashboard URLs.
_default_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3001",
    "http://127.0.0.1:3001",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
]
_env_origins: list[str] = []
for _raw_origin in os.getenv("ALLOWED_ORIGINS", "").split(","):
    _origin = _raw_origin.strip().rstrip("/")
    # Never allow a wildcard origin to be enabled silently via env config.
    if _origin and _origin != "*" and _origin not in _env_origins:
        _env_origins.append(_origin)
_allowed_origins = list(dict.fromkeys([*_env_origins, *_default_origins]))
app.add_middleware(
    CORSMiddleware,
    allow_origins=_allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_conn():
    if not DATABASE_URL:
        raise HTTPException(status_code=500, detail="Server database configuration is missing.")
    return psycopg.connect(DATABASE_URL, row_factory=dict_row)


def serialize_row(row: dict) -> dict:
    out = {}
    for key, value in row.items():
        if isinstance(value, (date, datetime)):
            out[key] = value.isoformat()
        else:
            out[key] = value
    return out


# ---------------------------------------------------------------------------
# In-memory per-IP rate limiting. Counters live per serverless instance and
# are not shared across instances; this still throttles bursts and slows
# admin-key guessing and form spam. Use an external limiter for strict limits.
# ---------------------------------------------------------------------------

_REQUEST_LOG: dict[str, deque] = defaultdict(deque)


def _client_ip(request: Request) -> str:
    forwarded_for = request.headers.get("x-forwarded-for", "")
    if forwarded_for:
        return forwarded_for.split(",")[0].strip() or "unknown"
    return request.client.host if request.client else "unknown"


def _is_rate_limited(key: str, limit: int, window_seconds: int) -> bool:
    now = time.monotonic()
    bucket = _REQUEST_LOG[key]
    cutoff = now - window_seconds
    while bucket and bucket[0] <= cutoff:
        bucket.popleft()
    if len(bucket) >= limit:
        return True
    bucket.append(now)
    return False


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    # Keep the shape the Join form already renders (error + fieldErrors) for /api/join.
    if request.url.path == "/api/join":
        field_errors: dict[str, str] = {}
        for err in exc.errors():
            loc = [str(p) for p in err.get("loc", []) if p not in ("body",)]
            field = loc[0] if loc else "form"
            # The frontend field is named `college`.
            if field == "college_name":
                field = "college"
            message = str(err.get("msg", "Invalid value."))
            if message.startswith("Value error, "):
                message = message[len("Value error, ") :]
            field_errors[field] = message
        return JSONResponse(
            status_code=400,
            content={
                "ok": False,
                "code": "VALIDATION_ERROR",
                "error": "Please check the highlighted fields and try again.",
                "fieldErrors": field_errors,
            },
        )
    return JSONResponse(
        status_code=422, content={"detail": jsonable_encoder(exc.errors())}
    )


def require_admin(request: Request, x_admin_key: Optional[str] = Header(default=None)) -> None:
    if _is_rate_limited(f"admin:{_client_ip(request)}", limit=60, window_seconds=60):
        raise HTTPException(status_code=429, detail="Too many requests.")
    if not ADMIN_SECRET_KEY:
        raise HTTPException(status_code=500, detail="Admin access is not configured on the server.")
    if not x_admin_key or not secrets.compare_digest(x_admin_key, ADMIN_SECRET_KEY):
        raise HTTPException(status_code=401, detail="Invalid or missing admin key.")


# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------


class JoinPayload(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    phone: str = Field(max_length=20)
    email: EmailStr = Field(max_length=150)
    academic_year: Optional[str] = Field(default="", max_length=50)
    department: Optional[str] = Field(default="", max_length=100)
    # Frontend historically sends `college`; the Neon column is `college_name`.
    college_name: Optional[str] = Field(
        default=None,
        max_length=150,
        validation_alias=AliasChoices("college_name", "college"),
    )
    interests: list[str] = Field(min_length=1, max_length=12)
    motivation: Optional[str] = Field(default=None, max_length=1500)

    @field_validator("full_name", mode="before")
    @classmethod
    def _clean_name(cls, v):
        return " ".join(str(v).split()).strip() if isinstance(v, str) else v

    @field_validator("phone", mode="before")
    @classmethod
    def _clean_phone(cls, v):
        # Store digits only, e.g. +91 98765-43210 -> 919876543210
        return re.sub(r"\D", "", str(v)) if v is not None else v

    @field_validator("phone")
    @classmethod
    def _validate_phone(cls, v: str) -> str:
        if not PHONE_REGEX.match(v or ""):
            raise ValueError("Please enter a valid phone number (7 to 15 digits).")
        return v

    @field_validator("email", mode="before")
    @classmethod
    def _clean_email(cls, v):
        return str(v).strip().lower() if isinstance(v, str) else v

    @field_validator("academic_year", mode="before")
    @classmethod
    def _clean_year(cls, v):
        return " ".join(str(v).split()).strip() if isinstance(v, str) else (v or "")

    @field_validator("academic_year")
    @classmethod
    def _validate_year(cls, v: str) -> str:
        if (v or "") not in ACADEMIC_YEARS:
            raise ValueError("Please select a valid academic year.")
        return v or ""

    @field_validator("department", "college_name", mode="before")
    @classmethod
    def _clean_optional_text(cls, v):
        return " ".join(str(v).split()).strip() if isinstance(v, str) else v

    @field_validator("interests")
    @classmethod
    def _validate_interests(cls, v: list[str]) -> list[str]:
        cleaned = [str(item).strip() for item in v]
        for item in cleaned:
            if item not in INTERESTS:
                raise ValueError("Please select valid areas of interest.")
        # Dedupe, preserve order.
        return list(dict.fromkeys(cleaned))

    @field_validator("motivation", mode="before")
    @classmethod
    def _clean_motivation(cls, v):
        if not isinstance(v, str):
            return v
        cleaned = v.strip()[:1500]
        return cleaned or None


class EventPayload(BaseModel):
    title: str = Field(min_length=1, max_length=150)
    category: str = Field(min_length=1, max_length=50)
    event_date: date
    event_time: Optional[str] = Field(default=None, max_length=50)
    description: Optional[str] = None
    registration_link: Optional[str] = Field(
        default=None,
        max_length=255,
        validation_alias=AliasChoices("registration_link", "registrationUrl"),
    )
    image_url: Optional[str] = Field(
        default=None,
        max_length=2048,
        validation_alias=AliasChoices("image_url", "imageUrl"),
    )
    is_confirmed: bool = True

    @field_validator("title", "category", mode="before")
    @classmethod
    def _clean_required_text(cls, v):
        return " ".join(str(v).split()).strip() if isinstance(v, str) else v

    @field_validator("image_url", mode="before")
    @classmethod
    def _clean_image_url(cls, v):
        if isinstance(v, str):
            return v.strip() or None
        return v

    @field_validator("image_url", "registration_link")
    @classmethod
    def _validate_https_url(cls, v):
        if v is None or v == "":
            return None
        parsed = urlparse(v)
        if parsed.scheme != "https" or not parsed.netloc or " " in v:
            raise ValueError("Must be a valid https:// URL.")
        return v


class ApplicationStatusUpdate(BaseModel):
    status: str

    @field_validator("status")
    @classmethod
    def _validate_status(cls, v: str) -> str:
        normalized = (v or "").strip().lower()
        # Accept the legacy frontend value as an alias for the DB default.
        if normalized == "pending_review":
            normalized = "pending"
        if normalized not in ALLOWED_STATUSES:
            raise ValueError("Status must be one of: pending, approved, rejected.")
        return normalized


# ---------------------------------------------------------------------------
# Email (Gmail SMTP)
# ---------------------------------------------------------------------------


def build_welcome_email(student_name: str, whatsapp_url: str) -> tuple[str, str]:
    safe_name = html_escape(student_name)
    safe_url = html_escape(whatsapp_url)
    whatsapp_button = (
        f'<p style="margin:28px 0;"><a href="{safe_url}" target="_blank" '
        f'rel="noopener noreferrer" style="display:inline-block;padding:14px 22px;'
        f'background:#A3E635;border:2px solid #111;color:#111;font-weight:800;'
        f'text-decoration:none;">JOIN CODEVERSE WHATSAPP COMMUNITY</a></p>'
        if whatsapp_url
        else ""
    )
    html = f"""<!doctype html>
<html lang="en">
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Welcome to CodeVerse</title></head>
<body style="margin:0;padding:32px 16px;background:#F5F5F0;color:#111;font-family:Arial,sans-serif;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:auto;background:#fff;border:2px solid #111;">
<tr><td style="background:#111;padding:24px 28px;border-bottom:4px solid #A3E635;">
<p style="margin:0;font-size:22px;font-weight:800;color:#fff;">CODEVERSE<span style="color:#A3E635;">.</span></p>
<p style="margin:6px 0 0;color:#B8B8B0;">Build. Learn. Ship. Together.</p></td></tr>
<tr><td style="padding:32px 28px;background:#F5F5F0;">
<h2>Hey {safe_name},</h2>
<p style="font-size:16px;line-height:1.6;">Congratulations! Your journey with CodeVerse starts here.</p>
<p style="font-size:16px;line-height:1.6;">You've joined a community where curious minds learn together, build real projects, collaborate, and grow.</p>
<p style="font-size:16px;line-height:1.6;">Join our official WhatsApp community to connect with other members and receive updates about workshops, technical sessions, hackathons and opportunities.</p>
{whatsapp_button}
<hr style="border:0;border-top:1px solid #D4D4CC;" />
<p><strong>Build. Learn. Ship. Together.</strong></p>
<p>Team CodeVerse</p>
</td></tr>
</table>
</body>
</html>"""
    text = f"""Hey {student_name},

Congratulations! Your journey with CodeVerse starts here.

You've joined a community where curious minds learn together, build real projects, collaborate, and grow.

Join our official WhatsApp community to connect with other members and receive updates about workshops, technical sessions, hackathons and opportunities.

{("JOIN CODEVERSE WHATSAPP COMMUNITY: " + whatsapp_url) if whatsapp_url else ""}
Build. Learn. Ship. Together.

Team CodeVerse"""
    return html, text


def send_welcome_email(to_email: str, student_name: str, whatsapp_url: str) -> bool:
    if not GMAIL_USER or not GMAIL_APP_PASSWORD:
        print("[join] Gmail SMTP is not configured; skipping welcome email.")
        return False
    try:
        html_body, text_body = build_welcome_email(student_name, whatsapp_url)
        message = MIMEMultipart("alternative")
        message["Subject"] = "Welcome to CodeVerse, Let's Build Together!"
        message["From"] = f"CodeVerse <{GMAIL_USER}>"
        message["To"] = to_email
        message.attach(MIMEText(text_body, "plain", "utf-8"))
        message.attach(MIMEText(html_body, "html", "utf-8"))
        with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=20) as server:
            server.login(GMAIL_USER, GMAIL_APP_PASSWORD)
            server.send_message(message)
        return True
    except Exception as exc:  # Email failure must not undo a saved application.
        print(f"[join] Gmail welcome email failed: {exc}")
        return False


# ---------------------------------------------------------------------------
# Public endpoints
# Sync `def` endpoints: FastAPI runs them in a threadpool, which suits the
# blocking psycopg + SMTP calls on serverless.
# ---------------------------------------------------------------------------


@app.get("/api/health")
def health():
    return {"ok": True}


@app.post("/api/join", status_code=201)
def join(payload: JoinPayload, request: Request):
    if _is_rate_limited(f"join:{_client_ip(request)}", limit=10, window_seconds=600):
        return JSONResponse(
            status_code=429,
            content={
                "ok": False,
                "code": "RATE_LIMITED",
                "error": "Too many requests. Please try again later.",
            },
        )
    college_name = payload.college_name or ""
    reapplied = False
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO applications
                        (full_name, phone, email, academic_year, department,
                         college_name, interests, motivation, status)
                    VALUES (%s, %s, %s, %s, %s, %s, %s::text[], %s, 'pending')
                    RETURNING id, full_name, email, status
                    """,
                    (
                        payload.full_name,
                        payload.phone,
                        payload.email,
                        payload.academic_year or "",
                        payload.department or "",
                        college_name,
                        payload.interests,
                        payload.motivation,
                    ),
                )
                row = cur.fetchone()
            conn.commit()
    except psycopg.errors.UniqueViolation:
        # Existing email: pending/approved still conflict, but a rejected
        # applicant may re-apply. The update below resets that same row to a
        # fresh pending application (and the welcome email is resent below).
        try:
            with get_conn() as conn:
                with conn.cursor() as cur:
                    cur.execute(
                        "SELECT id, status FROM applications WHERE email = %s",
                        (payload.email,),
                    )
                    existing = cur.fetchone()
                    if not existing or existing["status"] != "rejected":
                        return JSONResponse(
                            status_code=409,
                            content={
                                "ok": False,
                                "code": "EMAIL_TAKEN",
                                "error": "This email address is already registered with CodeVerse.",
                                "fieldErrors": {
                                    "email": "This email address is already registered."
                                },
                            },
                        )
                    cur.execute(
                        """
                        UPDATE applications
                        SET full_name = %s, phone = %s, academic_year = %s,
                            department = %s, college_name = %s,
                            interests = %s::text[], motivation = %s,
                            status = 'pending', created_at = CURRENT_TIMESTAMP
                        WHERE id = %s
                        RETURNING id, full_name, email, status
                        """,
                        (
                            payload.full_name,
                            payload.phone,
                            payload.academic_year or "",
                            payload.department or "",
                            college_name,
                            payload.interests,
                            payload.motivation,
                            existing["id"],
                        ),
                    )
                    row = cur.fetchone()
                conn.commit()
            reapplied = True
        except HTTPException:
            raise
        except Exception as exc:
            print(f"[join] Re-application update failed: {exc}")
            return JSONResponse(
                status_code=500,
                content={
                    "ok": False,
                    "error": "Failed to save your application. Please try again.",
                },
            )
    except HTTPException:
        raise
    except Exception as exc:
        print(f"[join] Insert failed: {exc}")
        return JSONResponse(
            status_code=500,
            content={"ok": False, "error": "Failed to save your application. Please try again."},
        )

    # The application is saved; a failed email must not undo it.
    email_sent = send_welcome_email(payload.email, row["full_name"], WHATSAPP_INVITE_LINK)

    response_body = {
        "ok": True,
        "applicationId": row["id"],
        "id": row["id"],
        "fullName": row["full_name"],
        "full_name": row["full_name"],
        "email": row["email"],
        "status": row["status"] or "pending",
        "emailSent": email_sent,
        "email_sent": email_sent,
        "whatsappUrl": WHATSAPP_INVITE_LINK or None,
        "whatsapp_url": WHATSAPP_INVITE_LINK or None,
    }
    # Fresh inserts return 201 (decorator); a reset re-application returns 200.
    if reapplied:
        return JSONResponse(status_code=200, content=response_body)
    return response_body


@app.get("/api/events")
def list_events():
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT id, title, category, event_date, event_time,
                           description, registration_link, image_url,
                           is_confirmed, created_at
                    FROM events
                    WHERE is_confirmed IS TRUE
                    ORDER BY event_date ASC, created_at ASC
                    """
                )
                rows = cur.fetchall()
    except HTTPException:
        raise
    except Exception as exc:
        print(f"[events] Query failed: {exc}")
        raise HTTPException(status_code=500, detail="Failed to load events.")
    return [serialize_row(r) for r in rows]


# ---------------------------------------------------------------------------
# Admin endpoints (X-Admin-Key header)
# ---------------------------------------------------------------------------


@app.get("/api/admin/applications")
def admin_list_applications(
    status: Optional[str] = None, _: None = Depends(require_admin)
):
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                if status:
                    cur.execute(
                        "SELECT * FROM applications WHERE status = %s "
                        "ORDER BY created_at DESC",
                        (status,),
                    )
                else:
                    cur.execute(
                        "SELECT * FROM applications ORDER BY created_at DESC"
                    )
                rows = cur.fetchall()
    except HTTPException:
        raise
    except Exception as exc:
        print(f"[admin] List applications failed: {exc}")
        raise HTTPException(status_code=500, detail="Failed to load applications.")
    return [serialize_row(r) for r in rows]


@app.patch("/api/admin/applications/{application_id}")
def admin_update_application(
    application_id: int,
    payload: ApplicationStatusUpdate,
    _: None = Depends(require_admin),
):
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    "UPDATE applications SET status = %s WHERE id = %s "
                    "RETURNING *",
                    (payload.status, application_id),
                )
                row = cur.fetchone()
            conn.commit()
    except HTTPException:
        raise
    except Exception as exc:
        print(f"[admin] Update application failed: {exc}")
        raise HTTPException(status_code=500, detail="Failed to update application.")
    if not row:
        raise HTTPException(status_code=404, detail="Application not found.")
    return serialize_row(row)


@app.post("/api/admin/events", status_code=201)
def admin_create_event(payload: EventPayload, _: None = Depends(require_admin)):
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO events
                        (title, category, event_date, event_time, description,
                         registration_link, is_confirmed, image_url)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                    RETURNING *
                    """,
                    (
                        payload.title,
                        payload.category,
                        payload.event_date,
                        payload.event_time,
                        payload.description,
                        payload.registration_link,
                        payload.is_confirmed,
                        payload.image_url,
                    ),
                )
                row = cur.fetchone()
            conn.commit()
    except HTTPException:
        raise
    except Exception as exc:
        print(f"[admin] Create event failed: {exc}")
        raise HTTPException(status_code=500, detail="Failed to create event.")
    return serialize_row(row)


@app.put("/api/admin/events/{event_id}")
def admin_update_event(
    event_id: int, payload: EventPayload, _: None = Depends(require_admin)
):
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    UPDATE events
                    SET title = %s, category = %s, event_date = %s,
                        event_time = %s, description = %s,
                        registration_link = %s, is_confirmed = %s,
                        image_url = %s
                    WHERE id = %s
                    RETURNING *
                    """,
                    (
                        payload.title,
                        payload.category,
                        payload.event_date,
                        payload.event_time,
                        payload.description,
                        payload.registration_link,
                        payload.is_confirmed,
                        payload.image_url,
                        event_id,
                    ),
                )
                row = cur.fetchone()
            conn.commit()
    except HTTPException:
        raise
    except Exception as exc:
        print(f"[admin] Update event failed: {exc}")
        raise HTTPException(status_code=500, detail="Failed to update event.")
    if not row:
        raise HTTPException(status_code=404, detail="Event not found.")
    return serialize_row(row)


@app.delete("/api/admin/events/{event_id}")
def admin_delete_event(event_id: int, _: None = Depends(require_admin)):
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute("DELETE FROM events WHERE id = %s RETURNING id", (event_id,))
                row = cur.fetchone()
            conn.commit()
    except HTTPException:
        raise
    except Exception as exc:
        print(f"[admin] Delete event failed: {exc}")
        raise HTTPException(status_code=500, detail="Failed to delete event.")
    if not row:
        raise HTTPException(status_code=404, detail="Event not found.")
    return {"ok": True, "id": event_id}
