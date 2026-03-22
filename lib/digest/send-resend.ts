type SendDigestEmailInput = {
  to: string;
  subject: string;
  html: string;
  from: string;
};

/**
 * Sends via Resend HTTP API (no extra npm dependency).
 */
export async function sendDigestEmailViaResend(
  input: SendDigestEmailInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { ok: false, error: "RESEND_API_KEY is not set" };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: input.from,
      to: [input.to],
      subject: input.subject,
      html: input.html,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    return {
      ok: false,
      error: text || `Resend HTTP ${res.status}`,
    };
  }

  return { ok: true };
}

export function digestEmailFromAddress(): string | null {
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  return from || null;
}
