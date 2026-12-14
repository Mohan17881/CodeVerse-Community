
export interface MembershipSubmissionPayload {
  full_name: string
  email: string
  phone: string
  college: string
  academic_year: string
  department: string
  interests: string[]
  motivation: string
}

export interface MembershipSuccessResult {
  ok: true
  applicationId: string
  fullName: string
  email: string
  status: 'pending_review' | 'approved' | 'rejected'
  emailSent: boolean
  whatsappUrl: string | null
}

export interface MembershipErrorResult {
  ok: false
  error: string
  code?: string
  fieldErrors?: Record<string, string>
}

const ENV_WHATSAPP_URL = (
  import.meta.env.VITE_WHATSAPP_INVITE_URL ?? ''
).trim()

const FALLBACK_WHATSAPP_URL = 'https://chat.whatsapp.com/LpEdiVhp3UE2unG4pMVlUV'

/**
 * Always return a full https WhatsApp invite URL. Bare slugs/placeholders
 * (e.g. "codeverseCommunity") would navigate to a relative in-app route,
 * so they fall back to the official community invite link.
 */
export function normalizeWhatsappUrl(value: unknown): string {
  if (typeof value !== 'string') return FALLBACK_WHATSAPP_URL
  const link = value.trim().replace(/^"|"$/g, '')
  if (!link || (!link.includes('whatsapp.com/') && !link.includes('wa.me/'))) {
    return FALLBACK_WHATSAPP_URL
  }
  if (link.startsWith('http://')) return `https://${link.slice('http://'.length)}`
  if (!link.startsWith('https://')) return `https://${link}`
  return link
}

export function isMembershipBackendConfigured(): boolean {
  // Same-origin FastAPI backend: always routed via /api (Vite proxy in dev).
  return true
}

export function getConfiguredWhatsappUrl(): string {
  return normalizeWhatsappUrl(ENV_WHATSAPP_URL)
}

export function normalizePhoneInput(phone: string): string {
  // Keep digits only to match the database phone format.
  return phone.replace(/\D/g, '')
}

function normalizeStatus(status: unknown): MembershipSuccessResult['status'] {
  return status === 'approved' || status === 'rejected' ? status : 'pending_review'
}

function toFieldErrors(detail: unknown): Record<string, string> | undefined {
  if (!Array.isArray(detail)) return undefined
  const fieldErrors: Record<string, string> = {}
  for (const item of detail) {
    if (item && typeof item === 'object') {
      const loc = (item as { loc?: unknown[] }).loc
      const msg = (item as { msg?: unknown }).msg
      const parts = Array.isArray(loc) ? loc.filter((p) => p !== 'body').map(String) : []
      const field = parts[0] === 'college_name' ? 'college' : parts[0]
      if (field && typeof msg === 'string') fieldErrors[field] = msg
    }
  }
  return Object.keys(fieldErrors).length > 0 ? fieldErrors : undefined
}

export async function submitMembershipApplication(
  payload: MembershipSubmissionPayload,
): Promise<MembershipSuccessResult | MembershipErrorResult> {
  try {
    const response = await fetch('/api/join', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        full_name: payload.full_name.trim(),
        email: payload.email.trim().toLowerCase(),
        phone: normalizePhoneInput(payload.phone),
        college_name: payload.college.trim(),
        academic_year: payload.academic_year.trim(),
        department: payload.department.trim(),
        interests: payload.interests,
        motivation: payload.motivation.trim(),
      }),
    })

    const rawText = await response.text()

    if (!rawText) {
      return {
        ok: false,
        code: 'INVALID_RESPONSE',
        error: `Unexpected server response (${response.status}). Please try again.`,
      }
    }

    let result: Record<string, unknown>

    try {
      result = JSON.parse(rawText) as Record<string, unknown>
    } catch {
      return {
        ok: false,
        code: 'INVALID_RESPONSE',
        error: `Unexpected server response (${response.status}). Please try again.`,
      }
    }

    if (result.ok === true) {
      return {
        ok: true,
        applicationId: String(result.applicationId ?? result.id ?? ''),
        fullName: String(result.fullName ?? result.full_name ?? ''),
        email: String(result.email ?? payload.email),
        status: normalizeStatus(result.status),
        emailSent: Boolean(result.emailSent ?? result.email_sent),
        whatsappUrl: normalizeWhatsappUrl(result.whatsappUrl ?? result.whatsapp_url),
      }
    }

    // Preserve backend validation and duplicate errors, including HTTP 409.
    return {
      ok: false,
      code: typeof result.code === 'string' ? result.code : 'REQUEST_FAILED',
      error:
        typeof result.error === 'string'
          ? result.error
          : 'Could not submit your application. Please try again.',
      fieldErrors:
        result.fieldErrors && typeof result.fieldErrors === 'object'
          ? (result.fieldErrors as Record<string, string>)
          : toFieldErrors(result.detail),
    }
  } catch {
    return {
      ok: false,
      code: 'NETWORK_ERROR',
      error:
        'Network error while submitting your application. Please check your connection and try again.',
    }
  }
}
