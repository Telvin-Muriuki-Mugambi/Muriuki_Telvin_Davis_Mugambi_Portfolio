// Accepts the backend origin with or without https:// or a trailing /api. Without
// a scheme, the browser would treat the host as a path on this site.
const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim()
  .replace(/\/+$/, '')
  .replace(/\/api$/, '')
  .replace(/^(?!https?:\/\/)(?=.)/i, 'https://')
const apiBaseUrl = configuredBaseUrl || (import.meta.env.DEV ? '' : null)

export class APIError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'APIError'
    this.status = status
  }
}

function getErrorMessage(body, status) {
  const error = body?.error
  const message = typeof error?.message === 'string'
    ? error.message
    : `The API request failed with status ${status}.`
  const details = error?.details

  if (!details || typeof details !== 'object') {
    return message
  }

  const detailMessages = Object.entries(details)
    .flatMap(([field, messages]) => (
      Array.isArray(messages) ? messages.map((detail) => `${field}: ${detail}`) : []
    ))

  return detailMessages.length ? `${message} ${detailMessages.join(' ')}` : message
}

export async function apiRequest(path, { method = 'GET', body } = {}) {
  if (apiBaseUrl === null) {
    throw new Error('The API base URL is not configured. Set VITE_API_BASE_URL before building for production.')
  }

  if (import.meta.env.PROD && !/^https:\/\//i.test(apiBaseUrl)) {
    throw new Error('VITE_API_BASE_URL must use HTTPS in production.')
  }

  const response = await fetch(`${apiBaseUrl}${path}`, {
    method,
    headers: {
      Accept: 'application/json',
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    credentials: 'omit',
  })

  let responseBody
  try {
    responseBody = await response.json()
  } catch {
    throw new Error('The API returned an invalid JSON response.')
  }

  if (!response.ok) {
    throw new APIError(getErrorMessage(responseBody, response.status), response.status)
  }

  return responseBody
}
