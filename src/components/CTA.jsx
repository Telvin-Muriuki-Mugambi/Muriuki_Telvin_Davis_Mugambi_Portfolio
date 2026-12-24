import { useEffect, useRef, useState } from 'react'
import HoneypotField from './HoneypotField'
import RouteLink from './RouteLink'
import Turnstile from './Turnstile'
import useCTA from '../hooks/useCTA'
import { apiRequest } from '../api/client'
import submissionFields from '../api/submissionFields'
import '../styles/components/cta.css'

export default function CTA() {
  const { cta, onNavigate } = useCTA()
  const [submittedEmail, setSubmittedEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState('')
  const [captchaKey, setCaptchaKey] = useState(0)
  const emailInput = useRef(null)
  const focusEmailAfterEdit = useRef(false)

  useEffect(() => {
    if (!submittedEmail && focusEmailAfterEdit.current) {
      emailInput.current?.focus()
      focusEmailAfterEdit.current = false
    }
  }, [submittedEmail])

  if (!cta) {
    return null
  }

  if (cta.type === 'newsletter') {
    async function handleSubmit(event) {
      event.preventDefault()
      const formData = new FormData(event.currentTarget)
      const email = formData.get('email')

      if (typeof email === 'string') {
        setIsSubmitting(true)
        setSubmissionError('')

        try {
          await apiRequest('/api/v1/newsletter/subscriptions', {
            method: 'POST',
            body: { email: email.trim(), ...submissionFields(formData) },
          })
          setSubmittedEmail(email.trim())
        } catch (error) {
          setSubmissionError(`Your sign-up could not be completed. ${error.message}`)
        } finally {
          setIsSubmitting(false)
          setCaptchaKey((key) => key + 1)
        }
      }
    }

    return (
      <section className="cta cta--newsletter">
        <div className="cta__copy">
          <p className="section-label">Follow</p>
          <h2>{cta.heading}</h2>
          <p>{cta.description}</p>
        </div>

        {submittedEmail ? (
          <div className="cta__confirmation" role="status">
            <p>
              Thanks, <span>{submittedEmail}</span>. You&apos;re subscribed to new article updates.
            </p>
            <button
              className="cta__change-email"
              onClick={() => {
                focusEmailAfterEdit.current = true
                setSubmittedEmail('')
                setSubmissionError('')
              }}
              type="button"
            >
              Use a different email
            </button>
          </div>
        ) : (
          <form aria-busy={isSubmitting} className="cta__form" onSubmit={handleSubmit}>
            <label className="cta__email-label">
              <span className="visually-hidden">Email address</span>
              <input
                autoComplete="email"
                name="email"
                placeholder="you@example.com"
                ref={emailInput}
                required
                type="email"
              />
            </label>
            <button
              className="button button--primary cta__submit"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? 'Subscribing…' : 'Subscribe'}
            </button>
            <HoneypotField />
            <Turnstile action="newsletter" key={captchaKey} />
          </form>
        )}
        {submissionError && <p className="contact-form__status" role="alert">{submissionError}</p>}
      </section>
    )
  }

  return (
    <section className="cta cta--reach-out">
      <div className="cta__copy">
        <h2>{cta.heading}</h2>
        <p>{cta.description}</p>
      </div>
      <RouteLink
        className="button button--primary cta__reach-out"
        to="/contact"
        onNavigate={onNavigate}
      >
        Reach Out
      </RouteLink>
    </section>
  )
}