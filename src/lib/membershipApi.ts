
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

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? '')
  .trim()
  .replace(/\/+$/, '')

const SUPABASE_PUBLISHABLE_KEY = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? ''
).trim()

const ENV_WHATSAPP_URL = (
  import.meta.env.VITE_WHATSAPP_INVITE_URL ?? ''
).trim()

export function isMembershipBackendConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY)
}

export function getConfiguredWhatsappUrl(): string {
  return ENV_WHATSAPP_URL
}

export function normalizePhoneInput(phone: string): string {
  // Keep digits only to match the database phone format.
  return phone.replace(/\D/g, '')
}

export async function submitMembershipApplication(
  payload: MembershipSubmissionPayload,
): Promise<MembershipSuccessResult | MembershipErrorResult> {
  if (!isMembershipBackendConfigured()) {
    return {
      ok: false,
      code: 'CONFIG_MISSING',
      error:
        'Registration backend is not configured yet. Please configure the Supabase environment variables.',
    }
  }

  try {
    const response = await fetch(
      `${SUPABASE_URL}/functions/v1/submit-membership`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          ...payload,
          email: payload.email.trim().toLowerCase(),
          phone: normalizePhoneInput(payload.phone),
        }),
      },
    )

    const rawText = await response.text()

    if (!rawText) {
      return {
        ok: false,
        code: 'INVALID_RESPONSE',
        error: `Unexpected server response (${response.status}). Please try again.`,
      }
    }

    let result: MembershipSuccessResult | MembershipErrorResult

    try {
      result = JSON.parse(rawText)
    } catch {
      return {
        ok: false,
        code: 'INVALID_RESPONSE',
        error: `Unexpected server response (${response.status}). Please try again.`,
      }
    }

    // Preserve backend validation and duplicate errors, including HTTP 409.
    if (!response.ok && result.ok !== false) {
      return {
        ok: false,
        code: 'REQUEST_FAILED',
        error: 'Could not submit your application. Please try again.',
      }
    }

    return result
  } catch {
    return {
      ok: false,
      code: 'NETWORK_ERROR',
      error:
        'Network error while submitting your application. Please check your connection and try again.',
    }
  }
}
