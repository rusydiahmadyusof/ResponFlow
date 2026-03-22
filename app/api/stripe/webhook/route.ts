import { NextResponse } from "next/server";

/**
 * Stripe webhook endpoint (stub). Configure STRIPE_WEBHOOK_SECRET and verify
 * signatures with the official SDK before trusting events in production.
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "STRIPE_WEBHOOK_SECRET is not set" },
      { status: 501 },
    );
  }

  const sig = request.headers.get("stripe-signature");
  if (!sig) {
    return NextResponse.json(
      { error: "Missing Stripe-Signature header" },
      { status: 400 },
    );
  }

  await request.text();

  return NextResponse.json({
    received: true,
    note: "Verify payload with stripe package before updating profiles.plan",
  });
}
