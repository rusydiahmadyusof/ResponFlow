/**
 * Maps unexpected auth form errors (thrown before Supabase returns { error }) to UI text.
 */
export function messageFromAuthClientError(err: unknown): string {
  if (!(err instanceof Error)) {
    return "Something went wrong. Try again.";
  }

  const msg = err.message;

  if (msg.includes("NEXT_PUBLIC_SUPABASE")) {
    return "Supabase isn’t configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local (or your host’s env), then restart the dev server.";
  }

  if (
    msg.includes("Failed to fetch") ||
    msg.includes("NetworkError") ||
    msg.includes("Load failed")
  ) {
    return "Could not reach Supabase. Check the project URL, your network, and that the Supabase project isn’t paused.";
  }

  if (msg.length > 0 && msg.length < 280) {
    return msg;
  }

  return "Something went wrong. Try again.";
}
