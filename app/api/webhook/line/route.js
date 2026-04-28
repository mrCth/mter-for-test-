import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebaseAdmin";

function generateBotReply(text = "") {
  const normalized = text.toLowerCase();

  if (normalized.includes("hello") || normalized.includes("hi")) {
    return "Hello from LINE webhook bot 👋";
  }

  if (
    normalized.includes("price") ||
    normalized.includes("cost") ||
    normalized.includes("pricing")
  ) {
    return "Thanks for asking. Demo pricing starts at $29/month.";
  }

  return "Webhook received your LINE message successfully.";
}

export async function POST(request) {
  try {
    const body = await request.json();
    const events = body?.events || [];
    const roomRef = adminDb.ref("chats/room_1");

    for (const event of events) {
      const isTextMessage =
        event?.type === "message" && event?.message?.type === "text";

      if (!isTextMessage) continue;

      const incomingText = event.message.text || "";

      await roomRef.push({
        sender: "LINE User",
        text: incomingText,
        timestamp: Date.now(),
      });

      const replyText = generateBotReply(incomingText);

      await roomRef.push({
        sender: "Bot",
        text: replyText,
        timestamp: Date.now(),
      });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("line webhook error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
