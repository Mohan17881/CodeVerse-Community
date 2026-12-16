import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { AlertCircle, Check, CheckCircle2, Loader2 } from 'lucide-react'
import {
  ACADEMIC_YEAR_OPTIONS,
  COLLEGE_OPTIONS,
  DEPARTMENT_OPTIONS,
  INTEREST_OPTIONS,
  JOIN_EXPECTATIONS,
} from '../data/membership'
import { START_STEP_EVENT, START_STEP_OPTIONS } from '../data/journey'
import { JOIN_CONTENT } from '../data/site'
import {
  getConfiguredWhatsappUrl,
  normalizePhoneInput,
  submitMembershipApplication,
  type MembershipSuccessResult,
} from '../lib/membershipApi'
import { useReveal } from '../lib/useReveal'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_NORMALIZED_REGEX = /^\d{7,15}$/

interface FormValues {
  full_name: string
  email: string
  phone: string
  college: string
  academic_year: string
  department: string
  interests: string[]
  motivation: string
}

const INITIAL_VALUES: FormValues = {
  full_name: '',
  email: '',
  phone: '',
  college: COLLEGE_OPTIONS[0],
  academic_year: '',
  department: '',
  interests: [],
  motivation: '',
}

export function JoinSection() {
  const { ref, visible } = useReveal<HTMLElement>()
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string>('')
  const [submitting, setSubmitting] = useState(false)
  const [successResult, setSuccessResult] = useState<MembershipSuccessResult | null>(null)
  const [departmentPreset, setDepartmentPreset] = useState('')
  const [departmentCustom, setDepartmentCustom] = useState('')
  const [collegePreset, setCollegePreset] = useState<string>(COLLEGE_OPTIONS[0])
  const [collegeCustom, setCollegeCustom] = useState('')
  const [startStep, setStartStep] = useState('')

  useEffect(() => {
    const handleStartStep = (event: Event) => {
      const detail = (event as CustomEvent<number>).detail
      const option =
        detail >= 1 && detail <= START_STEP_OPTIONS.length
          ? START_STEP_OPTIONS[detail - 1]
          : undefined
      if (option) setStartStep(option)
    }

    window.addEventListener(START_STEP_EVENT, handleStartStep)
    return () => window.removeEventListener(START_STEP_EVENT, handleStartStep)
  }, [])

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }))
    setFieldErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
    if (formError) setFormError('')
  }

  const handleDepartmentSelect = (event: ChangeEvent<HTMLSelectElement>) => {
    const selected = event.target.value
    setDepartmentPreset(selected)
    updateField('department', selected === 'Other' ? departmentCustom : selected)
  }

  const handleDepartmentCustomChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDepartmentCustom(event.target.value)
    updateField('department', event.target.value)
  }

  const handleCollegeSelect = (event: ChangeEvent<HTMLSelectElement>) => {
    const selected = event.target.value
    setCollegePreset(selected)
    updateField('college', selected === 'Other' ? collegeCustom : selected)
  }

  const handleCollegeCustomChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCollegeCustom(event.target.value)
    updateField('college', event.target.value)
  }

  const toggleInterest = (interest: string) => {
    setValues((prev) => {
      const exists = prev.interests.includes(interest)
      const nextInterests = exists
        ? prev.interests.filter((item) => item !== interest)
        : [...prev.interests, interest]
      return { ...prev, interests: nextInterests }
    })
    setFieldErrors((prev) => {
      if (!prev.interests) return prev
      const next = { ...prev }
      delete next.interests
      return next
    })
    if (formError) setFormError('')
  }

  const handleEmailBlur = () => {
    const normalized = values.email.trim().toLowerCase()
    if (!normalized) return

    if (!EMAIL_REGEX.test(normalized)) {
      setFieldErrors((prev) => ({ ...prev, email: 'Please enter a valid email address.' }))
    }
  }

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {}

    if (values.full_name.trim().length < 2) {
      errors.full_name = 'Full name is required (at least 2 characters).'
    }

    const normalizedEmail = values.email.trim().toLowerCase()
    if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
      errors.email = 'Please enter a valid email address.'
    }

    const normalizedPhone = normalizePhoneInput(values.phone)
    if (!normalizedPhone || !PHONE_NORMALIZED_REGEX.test(normalizedPhone)) {
      errors.phone = 'Please enter a valid phone number (7 to 15 digits).'
    }

    if (values.interests.length === 0) {
      errors.interests = 'Select at least one area of interest.'
    }

    return errors
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError('')

    const errors = validateClient()
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      setFormError('Please review the highlighted fields before submitting.')
      return
    }

    setSubmitting(true)

    const motivationText = values.motivation.trim()
    const motivationWithStep = startStep
      ? `[Wants to start at: ${startStep}]${motivationText ? `\n${motivationText}` : ''}`
      : motivationText

    const response = await submitMembershipApplication({
      full_name: values.full_name.trim(),
      email: values.email.trim().toLowerCase(),
      phone: normalizePhoneInput(values.phone),
      college: values.college.trim(),
      academic_year: values.academic_year.trim(),
      department: values.department.trim(),
      interests: values.interests,
      motivation: motivationWithStep.slice(0, 1500),
    })

    setSubmitting(false)

    if (!response.ok) {
      if (response.fieldErrors) {
        setFieldErrors(response.fieldErrors)
      }
      setFormError(response.error)
      return
    }

    setSuccessResult(response)
  }

  const handleResetToHome = () => {
    setValues(INITIAL_VALUES)
    setFieldErrors({})
    setFormError('')
    setSuccessResult(null)
    setDepartmentPreset('')
    setDepartmentCustom('')
    setCollegePreset(COLLEGE_OPTIONS[0])
    setCollegeCustom('')
    setStartStep('')
  }

  const resolvedWhatsappUrl = successResult?.whatsappUrl || getConfiguredWhatsappUrl()

  return (
    <section
      ref={ref}
      id="join"
      className={`scroll-reveal scroll-mt-20 bg-ink py-20 text-canvas transition-colors duration-200 dark:border-t dark:border-theme-border dark:bg-theme-section dark:text-theme-text sm:py-28 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading label={JOIN_CONTENT.label} heading={JOIN_CONTENT.heading} tone="dark" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-light dark:text-theme-secondary sm:text-xl">
              {JOIN_CONTENT.description}
            </p>
            <p className="mt-6 font-display text-sm font-semibold uppercase tracking-[0.14em] text-lime">
              {JOIN_CONTENT.secondaryText}
            </p>

            <ul className="mt-8 space-y-3 border-t border-white/15 pt-6 text-sm leading-relaxed text-muted-light dark:border-theme-border dark:text-theme-secondary">
              {JOIN_EXPECTATIONS.map((item, idx) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="font-display text-xs font-bold text-lime">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="neon-card border-2 border-lime bg-theme-card p-5 text-theme-text min-[375px]:p-6 sm:p-8 lg:col-span-7">
            {successResult ? (
              <div aria-live="polite" className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-theme-border pb-5">
                  <span className="inline-flex items-center gap-2 border border-ink bg-lime px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.1em] text-ink">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Application Recorded</span>
                  </span>
                  <span className="border border-theme-border-strong px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-theme-text">
                    Status: Pending Review
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-3xl font-bold tracking-tight text-theme-text sm:text-4xl">
                    Welcome to CodeVerse!
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-theme-text sm:text-lg">
                    Hey <span className="font-semibold">{successResult.fullName}</span>, thank you
                    for applying to join CodeVerse. Your membership application has been saved for
                    community review.
                  </p>
                </div>

                {successResult.emailSent ? (
                  <div className="border border-ink bg-lime/25 p-4 text-sm leading-relaxed text-theme-text dark:border-lime/60 dark:bg-lime/15">
                    A confirmation email with your welcome note and community steps has been sent
                    to <span className="font-semibold">{successResult.email}</span>.
                  </div>
                ) : (
                  <div className="border border-red-800 bg-red-50 p-4 text-sm leading-relaxed text-red-950 dark:border-red-500/70 dark:bg-red-950/50 dark:text-red-200">
                    Your application has been saved, but we could not send the confirmation email
                    right now. You can still join our WhatsApp community below.
                  </div>
                )}

                <div className="flex flex-col gap-3 border-t border-theme-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {resolvedWhatsappUrl ? (
                    <Button
                      href={resolvedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="lime"
                      className="w-full sm:w-auto"
                    >
                      <span>Join WhatsApp Community</span>
                      <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens WhatsApp invite in new tab)</span>
                    </Button>
                  ) : (
                    <div className="border border-theme-border-strong bg-theme-elevated px-4 py-3 text-xs font-medium text-theme-secondary">
                      WhatsApp invite link not configured (`CODEVERSE_WHATSAPP_URL` /
                      `VITE_WHATSAPP_INVITE_URL`).
                    </div>
                  )}

                  <a
                    href="#home"
                    onClick={handleResetToHome}
                    className="inline-flex min-h-[44px] items-center justify-center border-b border-theme-border-strong px-1 text-sm font-semibold text-theme-text transition-colors hover:text-theme-secondary dark:border-theme-secondary dark:hover:border-lime dark:hover:text-lime"
                  >
                    Back to Home
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-busy={submitting} className="space-y-5">
                <div className="border-b border-theme-border pb-4">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-theme-text">
                    Membership Application
                  </h3>
                  <p className="mt-1 text-sm text-theme-secondary">
                    Fields marked with * are required.
                  </p>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 border border-red-800 bg-red-50 p-3.5 text-sm text-red-950 dark:border-red-500/70 dark:bg-red-950/50 dark:text-red-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="join-full-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-theme-text"
                    >
                      Full name *
                    </label>
                    <input
                      id="join-full-name"
                      name="full_name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Alex Kumar"
                      value={values.full_name}
                      onChange={(e) => updateField('full_name', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.full_name)}
                      className="min-h-[44px] w-full border border-theme-border-strong bg-theme-elevated px-3.5 py-2.5 text-sm text-theme-text placeholder:text-theme-secondary/70"
                    />
                    {fieldErrors.full_name && (
                      <p className="mt-1 text-xs font-medium text-red-800 dark:text-red-400">
                        {fieldErrors.full_name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="join-phone"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-theme-text"
                    >
                      Phone number *
                    </label>
                    <input
                      id="join-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="+91 99999 99999"
                      value={values.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      className="min-h-[44px] w-full border border-theme-border-strong bg-theme-elevated px-3.5 py-2.5 text-sm text-theme-text placeholder:text-theme-secondary/70"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-800 dark:text-red-400">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="join-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-theme-text"
                  >
                    Email address *
                  </label>
                  <input
                    id="join-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@college.edu"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    onBlur={handleEmailBlur}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="min-h-[44px] w-full border border-theme-border-strong bg-theme-elevated px-3.5 py-2.5 text-sm text-theme-text placeholder:text-theme-secondary/70"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs font-medium text-red-800 dark:text-red-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="join-academic-year"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-theme-text"
                    >
                      Academic year
                    </label>
                    <select
                      id="join-academic-year"
                      name="academic_year"
                      value={values.academic_year}
                      onChange={(e) => updateField('academic_year', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.academic_year)}
                      className="min-h-[44px] w-full border border-theme-border-strong bg-theme-elevated px-3 py-2.5 text-sm text-theme-text"
                    >
                      <option value="">Select year</option>
                      {ACADEMIC_YEAR_OPTIONS.map((year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.academic_year && (
                      <p className="mt-1 text-xs font-medium text-red-800 dark:text-red-400">
                        {fieldErrors.academic_year}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="join-department"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-theme-text"
                    >
                      Department / branch
                    </label>
                    <select
                      id="join-department"
                      name="department"
                      value={departmentPreset}
                      onChange={handleDepartmentSelect}
                      aria-invalid={Boolean(fieldErrors.department)}
                      className="min-h-[44px] w-full border border-theme-border-strong bg-theme-elevated px-3 py-2.5 text-sm text-theme-text"
                    >
                      <option value="">Select department</option>
                      {DEPARTMENT_OPTIONS.map((department) => (
                        <option key={department} value={department}>
                          {department}
                        </option>
                      ))}
                    </select>
                    {departmentPreset === 'Other' && (
                      <input
                        id="join-department-other"
                        name="department_other"
                        type="text"
                        placeholder="Enter your department / branch"
                        value={departmentCustom}
                        onChange={handleDepartmentCustomChange}
                        aria-label="Custom department / branch"
                        className="mt-2 min-h-[44px] w-full border border-theme-border-strong bg-theme-elevated px-3.5 py-2.5 text-sm text-theme-text placeholder:text-theme-secondary/70"
                      />
                    )}
                    {fieldErrors.department && (
                      <p className="mt-1 text-xs font-medium text-red-800 dark:text-red-400">
                        {fieldErrors.department}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="join-college"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-theme-text"
                  >
                    College name
                  </label>
                  <select
                    id="join-college"
                    name="college"
                    value={collegePreset}
                    onChange={handleCollegeSelect}
                    aria-invalid={Boolean(fieldErrors.college)}
                    className="min-h-[44px] w-full border border-theme-border-strong bg-theme-elevated px-3 py-2.5 text-sm text-theme-text"
                  >
                    {COLLEGE_OPTIONS.map((college) => (
                      <option key={college} value={college}>
                        {college}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                  {collegePreset === 'Other' && (
                    <input
                      id="join-college-other"
                      name="college_other"
                      type="text"
                      placeholder="Enter your college name"
                      value={collegeCustom}
                      onChange={handleCollegeCustomChange}
                      aria-label="Custom college name"
                      className="mt-2 min-h-[44px] w-full border border-theme-border-strong bg-theme-elevated px-3.5 py-2.5 text-sm text-theme-text placeholder:text-theme-secondary/70"
                    />
                  )}
                  {fieldErrors.college && (
                    <p className="mt-1 text-xs font-medium text-red-800 dark:text-red-400">
                      {fieldErrors.college}
                    </p>
                  )}
                </div>

                <div>
                  <p className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-theme-text">
                    Areas of interest * (select one or more)
                  </p>
                  <div
                    role="group"
                    aria-label="Areas of interest"
                    className="flex flex-wrap gap-2"
                  >
                    {INTEREST_OPTIONS.map((interest) => {
                      const selected = values.interests.includes(interest)
                      return (
                        <button
                          key={interest}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleInterest(interest)}
                          className={`inline-flex min-h-[44px] items-center gap-1.5 border px-3.5 text-xs font-semibold uppercase tracking-[0.06em] transition-all duration-150 ${
                            selected
                              ? 'neon-btn-primary border-ink bg-lime text-ink'
                              : 'border-theme-border bg-theme-elevated text-theme-text hover:border-ink dark:text-theme-secondary dark:hover:border-lime dark:hover:text-theme-text'
                          }`}
                        >
                          {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          <span>{interest}</span>
                        </button>
                      )
                    })}
                  </div>
                  {fieldErrors.interests && (
                    <p className="mt-1.5 text-xs font-medium text-red-800 dark:text-red-400">
                      {fieldErrors.interests}
                    </p>
                  )}
                </div>

                <div>
                  <p
                    id="join-start-step-label"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-theme-text"
                  >
                    Where do you want to start? (Optional)
                  </p>
                  <div
                    role="radiogroup"
                    aria-labelledby="join-start-step-label"
                    className="flex flex-wrap gap-2"
                  >
                    {START_STEP_OPTIONS.map((option) => {
                      const selected = startStep === option
                      return (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() =>
                            setStartStep((prev) => (prev === option ? '' : option))
                          }
                          className={`inline-flex min-h-[44px] items-center gap-1.5 border px-3.5 text-xs font-semibold uppercase tracking-[0.06em] transition-all duration-150 ${
                            selected
                              ? 'neon-btn-primary border-ink bg-lime text-ink'
                              : 'border-theme-border bg-theme-elevated text-theme-text hover:border-ink dark:text-theme-secondary dark:hover:border-lime dark:hover:text-theme-text'
                          }`}
                        >
                          {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          <span>{option}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="join-motivation"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-theme-text"
                  >
                    Why do you want to join CodeVerse? (Optional)
                  </label>
                  <textarea
                    id="join-motivation"
                    name="motivation"
                    rows={3}
                    maxLength={1500}
                    placeholder="Share what you want to learn, build, or explore with the community."
                    value={values.motivation}
                    onChange={(e) => updateField('motivation', e.target.value)}
                    className="w-full border border-theme-border-strong bg-theme-elevated px-3.5 py-2.5 text-sm text-theme-text placeholder:text-theme-secondary/70"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="lime"
                    disabled={submitting}
                    className="w-full disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Submitting application...</span>
                      </>
                    ) : (
                      <>
                        <span>Become a part of CodeVerse</span>
                        <span aria-hidden="true">↗</span>
                      </>
                    )}
                  </Button>
                  <p className="mt-3 text-xs leading-relaxed text-theme-secondary">
                    Your details are used only to review your application and to contact you about
                    CodeVerse.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
