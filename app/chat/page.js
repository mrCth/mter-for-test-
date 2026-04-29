"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { onValue, ref, push } from "firebase/database";
import ChatBubble from "@/components/ChatBubble";
import { dbRealtime } from "@/lib/firebaseClient";

export default function ChatPage() {
  const { data: session } = useSession();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  
  // 🌟 1. เพิ่ม State สำหรับเก็บชื่อห้องที่กำลังเลือกอยู่
  const [currentRoom, setCurrentRoom] = useState("room_1"); 
  
  const bottomRef = useRef(null);
  
  // 🌟 2. อัปเดต roomRef ให้เปลี่ยนไปตาม currentRoom
  const roomRef = useMemo(() => ref(dbRealtime, `chats/${currentRoom}`), [currentRoom]);

  useEffect(() => {
    const unsubscribe = onValue(roomRef, (snapshot) => {
      const data = snapshot.val() || {};
      const list = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));
      list.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
      setMessages(list);
    });

    return () => unsubscribe();
  }, [roomRef]); // <--- ถ้าเปลี่ยนห้อง ให้ดึงข้อมูลใหม่

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || isSending) return;

    setIsSending(true);
    try {
      setInput("");

      // เซฟข้อความ User ลงห้องที่เลือกอยู่
      await push(roomRef, {
        sender: session?.user?.name || "User",
        text: text,
        timestamp: Date.now(),
      });

      // 🌟 3. แนบ roomId ไปบอก API ด้วยว่าเราคุยอยู่ห้องไหน
      const res = await fetch("/api/bot-reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          text, 
          lineUserId: session?.user?.lineUserId,
          roomId: currentRoom // <--- ส่งไปให้ API
        }),
      });
      
      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw new Error(`bot-reply failed: ${res.status} ${errText}`);
      }
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="mx-auto flex h-screen w-full max-w-3xl flex-col px-4 py-6">
      
      {/* 🌟 4. เพิ่ม Dropdown สำหรับเปลี่ยนห้องแชท */}
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Chat Room</h1>
        <select 
          value={currentRoom} 
          onChange={(e) => setCurrentRoom(e.target.value)}
          className="rounded border border-gray-300 p-2 outline-none"
        >
          <option value="room_1">Room 1 (General)</option>
          <option value="room_2">Room 2 (Support)</option>
          <option value="room_wewy">Room Wewy</option>
          <option value="room_dewy">Room Dewy</option>
        </select>
      </div>

      <section className="mb-4 flex-1 space-y-3 overflow-y-auto rounded-xl border border-gray-200 bg-white p-4">
        {messages.length === 0 ? (
          <p className="text-sm text-gray-500">No messages yet.</p>
        ) : (
          messages.map((message) => (
            <ChatBubble
              key={message.id}
              sender={message.sender}
              text={message.text}
              timestamp={message.timestamp}
            />
          ))
        )}
        <div ref={bottomRef} />
      </section>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && sendMessage()}
          placeholder={`Type a message in ${currentRoom}...`}
          className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none ring-blue-500 focus:ring"
        />
        <button
          type="button"
          onClick={sendMessage}
          disabled={isSending}
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          {isSending ? "Sending..." : "Send"}
        </button>
      </div>
    </main>
  );
}