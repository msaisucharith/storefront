import { NextResponse } from "next/server";

// simple in-memory store (resets on server restart)
let messages: Record<string, string> = {};

export async function POST(req: Request) {
  const body = await req.json();
  const { cart_id, gift_message } = body;

  if (!cart_id || !gift_message) {
    return NextResponse.json(
      { error: "Missing cart_id or gift_message" },
      { status: 400 }
    );
  }

  messages[cart_id] = gift_message;

  return NextResponse.json({
    status: "success",
    saved: { cart_id, gift_message },
  });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const cartId = url.searchParams.get("cart_id");
  if (cartId) {
    return NextResponse.json({ [cartId]: messages[cartId] ?? null });
  }
  return NextResponse.json(messages);
}
