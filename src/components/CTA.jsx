import { useEffect, useRef, useState } from 'react'
import RouteLink from './RouteLink'
import useCTA from '../hooks/useCTA'
import '../styles/components/cta.css'

export default function CTA() {
  const { cta, onNavigate } = useCTA()
  const [submittedEmail, setSubmittedEmail] = useState('')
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
    function handleSubmit(event) {
      event.preventDefault()
      const email = new FormData(event.currentTarget).get('email')

      if (typeof email === 'string') {
        setSubmittedEmail(email.trim())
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
              Thanks, <span>{submittedEmail}</span>. Newsletter sign-up will be available
              once the site is connected to a mailing service.
            </p>
            <button
              className="cta__change-email"
              onClick={() => {
                focusEmailAfterEdit.current = true
                setSubmittedEmail('')
              }}
              type="button"
            >
              Use a different email
            </button>
          </div>
        ) : (
          <form className="cta__form" onSubmit={handleSubmit}>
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
            <button className="button button--primary cta__submit" type="submit">
              Subscribe
            </button>
          </form>
        )}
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