/**
 * Serialize a form and POST it to the enquiry endpoint. Returns true on success.
 *
 * Reads every named field via FormData, so a form only needs `name` attributes
 * on its inputs plus a hidden `_hp` honeypot (see <Honeypot />). The endpoint
 * emails the submission server-side; nothing is stored in the browser.
 */
export async function submitEnquiry(form: HTMLFormElement, source: string): Promise<boolean> {
  const fd = new FormData(form);
  const fields: Record<string, string> = {};
  let hp = "";
  let token = "";
  for (const [key, value] of fd.entries()) {
    if (typeof value !== "string") continue;
    if (key === "_hp") {
      hp = value;
      continue;
    }
    if (key === "_token") {
      token = value;
      continue;
    }
    if (value.trim() !== "") fields[key] = value;
  }

  try {
    // Trailing slash matches next.config `trailingSlash: true` (avoids a 308).
    const res = await fetch("/api/enquiry/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ _source: source, _hp: hp, token, fields }),
    });
    const body = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    return res.ok && body?.ok === true;
  } catch {
    return false;
  }
}
