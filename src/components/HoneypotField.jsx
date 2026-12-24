// Hidden from people; the backend rejects submissions where a bot fills it in.
export default function HoneypotField() {
  return (
    <div aria-hidden="true" className="visually-hidden">
      <input autoComplete="off" name="website" tabIndex={-1} type="text" />
    </div>
  )
}
