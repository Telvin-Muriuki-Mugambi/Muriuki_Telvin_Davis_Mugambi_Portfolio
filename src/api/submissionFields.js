// Anti-spam fields the backend expects on every public form submission.
export default function submissionFields(formData) {
  const captchaToken = formData.get('captcha_token')
  return {
    website: formData.get('website') ?? '',
    ...(captchaToken ? { captcha_token: captchaToken } : {}),
  }
}
