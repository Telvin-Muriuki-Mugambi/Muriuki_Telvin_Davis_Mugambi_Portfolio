import { useState } from 'react'
import { apiRequest } from '../api/client'
import submissionFields from '../api/submissionFields'
import HoneypotField from '../components/HoneypotField'
import Turnstile from '../components/Turnstile'
import ResourceList from '../components/ResourceList'
import useApiResource from '../hooks/useApiResource'
import '../styles/pages/contact.css'

const inquiryTypes = ['Hiring / Full-Time', 'Freelance Project', 'General / Hello']

function formatSocialUrl(href) {
  const url = new URL(href)
  return `${url.host}${url.pathname.replace(/\/$/, '')} ↗`
}

export default function Contact() {
  const socials = useApiResource('/api/v1/socials')
  const [selectedInquiry, setSelectedInquiry] = useState(inquiryTypes[0])
  const [submissionStatus, setSubmissionStatus] = useState('idle')
  const [submissionMessage, setSubmissionMessage] = useState('')
  const [captchaKey, setCaptchaKey] = useState(0)

  async function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const submission = {
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      message: formData.get('message').trim(),
      inquiryType: selectedInquiry,
      ...submissionFields(formData),
    }

    setSubmissionStatus('submitting')
    setSubmissionMessage('')

    try {
      await apiRequest('/api/v1/contact', { method: 'POST', body: submission })
      setSubmissionStatus('success')
      setSubmissionMessage(`Your message about ${selectedInquiry} was sent. I'll be in touch soon.`)
    } catch (error) {
      setSubmissionStatus('error')
      setSubmissionMessage(`Your message could not be sent. ${error.message}`)
    } finally {
      setCaptchaKey((key) => key + 1)
    }
  }

  return (
    <main className="home-content contact-page" id="top">
      <section className="contact-page__intro">
        <p className="section-label">Contact</p>
        <h1>Reach Out</h1>
        <p>
          For full-time roles, project collaborations, or a quick hello, send me a note.
          Share a little context and I&apos;ll get back to you as soon as I can.
        </p>
      </section>

      <section className="contact-form-section" aria-label="Send a message">
        <form
          aria-busy={submissionStatus === 'submitting'}
          aria-label="Contact form"
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <div className="contact-form__field">
            <span className="contact-form__label">Inquiry type</span>
            <div className="contact-form__inquiry-types" role="group" aria-label="Inquiry type">
              {inquiryTypes.map((inquiryType) => (
                <button
                  aria-pressed={selectedInquiry === inquiryType}
                  className={
                    selectedInquiry === inquiryType
                      ? 'contact-form__inquiry is-selected'
                      : 'contact-form__inquiry'
                  }
                  key={inquiryType}
                  onClick={() => setSelectedInquiry(inquiryType)}
                  type="button"
                >
                  {inquiryType}
                </button>
              ))}
            </div>
          </div>

          <div className="contact-form__fields">
            <label className="contact-form__field" htmlFor="contact-name">
              <span className="contact-form__label">Name</span>
              <input
                autoComplete="name"
                id="contact-name"
                name="name"
                placeholder="Your name"
                required
                type="text"
              />
            </label>

            <label className="contact-form__field" htmlFor="contact-email">
              <span className="contact-form__label">Email</span>
              <input
                autoComplete="email"
                id="contact-email"
                inputMode="email"
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
            </label>
          </div>

          <label className="contact-form__field" htmlFor="contact-message">
            <span className="contact-form__label">Message</span>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Share a little about the role, project, or what you'd like to discuss."
              required
              rows="5"
            />
          </label>

          <HoneypotField />
          <Turnstile action="contact" key={captchaKey} />

          <div className="contact-form__submit">
            <button
              className="button button--primary"
              disabled={submissionStatus === 'submitting'}
              type="submit"
            >
              {submissionStatus === 'submitting' ? 'Sending…' : 'Send Message'}
            </button>
            <p className="contact-form__note">Your message will be added to the contact inbox.</p>
          </div>

          {submissionMessage && (
            <p
              className="contact-form__status"
              role={submissionStatus === 'error' ? 'alert' : 'status'}
            >
              {submissionMessage}
            </p>
          )}
        </form>
      </section>

      <section className="contact-elsewhere" aria-labelledby="contact-elsewhere-heading">
        <div className="contact-elsewhere__intro">
          <p className="section-label">Elsewhere</p>
          <h2 id="contact-elsewhere-heading">Find me online</h2>
          <p>Explore my work, professional background, and updates on these platforms.</p>
        </div>

        <ResourceList
          resource={socials}
          label="social links"
          emptyMessage="No social links are available yet."
        >
          {(entries) => (
            <ul className="contact-elsewhere__list">
              {entries.map(({ id, platform, url, description }) => (
                <li key={id}>
                  <a href={url} rel="noreferrer" target="_blank">
                    <span className="contact-elsewhere__details">
                      <span className="contact-elsewhere__name">{platform}</span>
                      <span className="contact-elsewhere__description">{description}</span>
                    </span>
                    <span className="contact-elsewhere__url">{formatSocialUrl(url)}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </ResourceList>
      </section>
    </main>
  )
}
