import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

function verifyMetaSignature(
  rawBody: string,
  signatureHeader: string | null,
): boolean {
  const secret = process.env.WHATSAPP_APP_SECRET?.trim();
  if (!secret) return true;
  if (!signatureHeader?.startsWith("sha256=")) return false;
  const expectedHex = signatureHeader.slice(7);
  const mac = createHmac("sha256", secret).update(rawBody).digest("hex");
  try {
    return timingSafeEqual(Buffer.from(mac, "hex"), Buffer.from(expectedHex, "hex"));
  } catch {
    return false;
  }
}

/**
 * Meta WhatsApp Cloud API — webhook verification (GET) and event receiver (POST).
 * Inbound message → lead automation is out of scope; this endpoint acknowledges safely.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");

  const expected = process.env.WHATSAPP_VERIFY_TOKEN?.trim();
  if (!expected) {
    return NextResponse.json(
      { error: "WHATSAPP_VERIFY_TOKEN is not configured" },
      { status: 503 },
    );
  }

  if (mode === "subscribe" && token === expected && challenge) {
    return new NextResponse(challenge, {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

export async function POST(request: Request) {
  const rawBody = await request.text();
  const sig = request.headers.get("x-hub-signature-256");

  if (!verifyMetaSignature(rawBody, sig)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  try {
    const parsed = JSON.parse(rawBody) as unknown;
    if (process.env.NODE_ENV === "development") {
      console.info("[whatsapp webhook] event keys:", parsed && typeof parsed === "object" ? Object.keys(parsed as object) : typeof parsed);
    }
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  return NextResponse.json({ received: true });
}
