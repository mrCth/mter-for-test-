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
    const lineUserId = body?.lineUserId ?? null;

    await new Promise((resolve) => setTimeout(resolve, 1000));

    await adminDb.ref("chats/room_1").push({
      sender: "User",
      text,
      timestamp: Date.now(),
    });

    const normalized = String(text).toLowerCase();
    const isCommerceIntent =
      normalized.includes("buy") || String(text).includes("ตกลง") || String(text).includes("ซื้อ");

    let replyText = generateBotReply(text);

    if (isCommerceIntent) {
      replyText =
        "ขอบคุณครับ! ระบบได้ส่งลิงก์ชำระเงินและฟอร์มที่อยู่ไปให้คุณในแชท LINE แล้วครับ";

      if (lineUserId) {
        // อย่าลืมเพิ่ม LINE_CHANNEL_ACCESS_TOKEN ในไฟล์ .env.local (คัดลอกจาก LINE Messaging API console)
        try {
          const pushRes = await fetch("https://api.line.me/v2/bot/message/push", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`,
            },
            body: JSON.stringify({
              to: lineUserId,
              messages: [
                {
                  type: "text",
                  text: "กรุณาชำระเงินที่นี่: https://pay.example.com/123",
                },
              ],
            }),
          });

          if (!pushRes.ok) {
            const errText = await pushRes.text().catch(() => "");
            console.error("LINE push failed:", pushRes.status, errText);
          }
        } catch (pushError) {
          console.error("LINE push error:", pushError);
        }
      }
    }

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
