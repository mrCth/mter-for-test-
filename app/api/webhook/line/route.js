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
      const replyToken = event?.replyToken;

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

      if (replyToken) {
        // อย่าลืมเพิ่ม LINE_CHANNEL_ACCESS_TOKEN ในไฟล์ .env.local (คัดลอกจาก LINE Messaging API console)
        try {
          const replyRes = await fetch(
            "https://api.line.me/v2/bot/message/reply",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`,
              },
              body: JSON.stringify({
                replyToken,
                messages: [{ type: "text", text: replyText }],
              }),
            },
          );

          if (!replyRes.ok) {
            const errText = await replyRes.text().catch(() => "");
            console.error("LINE reply failed:", replyRes.status, errText);
          }
        } catch (replyError) {
          console.error("LINE reply error:", replyError);
        }
      }
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("line webhook error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
