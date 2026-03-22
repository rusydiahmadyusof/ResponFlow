/**
 * Builds https://wa.me/<digits> for click-to-chat.
 * Heuristic for Malaysian numbers: strips non-digits; leading 0 → 60…; else prefix 60 if missing.
 */
export function phoneToWaMeUrl(raw: string | null | undefined): string | null {
  if (!raw?.trim()) return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;

  let n = digits;
  if (n.startsWith("0")) {
    n = `60${n.slice(1)}`;
  } else if (!n.startsWith("60")) {
    n = `60${n}`;
  }

  if (n.length < 10) return null;
  return `https://wa.me/${n}`;
}
