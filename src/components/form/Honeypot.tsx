/**
 * Hidden honeypot field. Bots fill every input they find; real users never see
 * this one, so a non-empty `_hp` on the server marks the submission as spam.
 * Positioned off-screen (not `display:none`) so naive bots still fill it.
 */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden" tabIndex={-1}>
      <label>
        Do not fill this in
        <input type="text" name="_hp" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
