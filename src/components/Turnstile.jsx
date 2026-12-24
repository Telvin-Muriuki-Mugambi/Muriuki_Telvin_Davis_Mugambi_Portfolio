import { useEffect, useRef } from 'react'

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim()

let scriptPromise

function loadTurnstile() {
  scriptPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_URL
    script.async = true
    script.onload = () => resolve(window.turnstile)
    script.onerror = () => {
      scriptPromise = undefined
      script.remove()
      reject(new Error('Unable to load the CAPTCHA.'))
    }
    document.head.append(script)
  })
  return scriptPromise
}

// Adds a captcha_token field to the surrounding form. Tokens are single-use, so
// change the component's key after each submission to get a new one.
// Renders nothing when no site key is configured, as in local development.
export default function Turnstile({ action }) {
  const container = useRef(null)

  useEffect(() => {
    if (!siteKey) {
      return undefined
    }

    let active = true
    let widgetId

    loadTurnstile()
      .then((turnstile) => {
        if (active) {
          widgetId = turnstile.render(container.current, {
            sitekey: siteKey,
            action,
            'response-field-name': 'captcha_token',
          })
        }
      })
      .catch((error) => {
        if (active && container.current) {
          container.current.textContent = `${error.message} Check your connection or ad blocker, then reload.`
        }
      })

    return () => {
      active = false
      if (widgetId !== undefined) {
        window.turnstile.remove(widgetId)
      }
    }
  }, [action])

  return siteKey ? <div ref={container} /> : null
}
