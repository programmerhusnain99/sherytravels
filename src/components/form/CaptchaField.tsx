"use client";

import { useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";

/**
 * Cloudflare Turnstile widget. Its token is written into a hidden `_token`
 * field so the shared submitEnquiry() helper sends it, and the /api/enquiry
 * route verifies it with Cloudflare before emailing the submission.
 */
export function CaptchaField() {
  const [token, setToken] = useState("");
  return (
    <div>
      <Turnstile
        siteKey={TURNSTILE_SITE_KEY}
        onSuccess={setToken}
        onExpire={() => setToken("")}
        onError={() => setToken("")}
        options={{ theme: "light", size: "flexible" }}
      />
      <input type="hidden" name="_token" value={token} />
    </div>
  );
}
