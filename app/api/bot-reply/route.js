import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebaseAdmin";

function generateBotReply(text = "") {
  const normalized = text.toLowerCase();

  if (normalized.includes("hello") || normalized.includes("hi")) {
    return "Hello 👋 I am your test bot. How can I help?";
  }

  if (
    normalized.includes("price") ||
    normalized.includes("cost") ||
    normalized.includes("pricing")
  ) {
    return "For this demo, the starter package is $29/month.";
  }

  if (normalized.includes("firebase")) {
    return "Firebase RTDB is great for real-time sync testing.";
  }

  return "I received your message. Could you provide more details?";
}

export async function POST(request) {
  try {
    const body = await request.json();
    const text = body?.text ?? "";

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const replyText = generateBotReply(text);

    await adminDb.ref("chats/room_1").push({
      sender: "Bot",
      text: replyText,
      timestamp: Date.now(),
    });

    return NextResponse.json({ ok: true, reply: replyText }, { status: 200 });
  } catch (error) {
    console.error("bot-reply error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to process bot reply" },
      { status: 500 },
    );
  }
}
