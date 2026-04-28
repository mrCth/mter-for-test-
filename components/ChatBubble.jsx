export default function ChatBubble({ sender, text, timestamp }) {
  const isUser = sender === "User";
  const isLineUser = sender === "LINE User";

  const containerClass = isUser ? "justify-end" : "justify-start";
  const bubbleClass = isUser
    ? "bg-blue-600 text-white"
    : isLineUser
      ? "border border-green-200 bg-green-100 text-green-900"
      : "border border-gray-200 bg-gray-100 text-gray-900";

  return (
    <div className={`flex ${containerClass}`}>
      <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${bubbleClass}`}>
        <p className="text-xs font-semibold opacity-80">{sender}</p>
        <p className="mt-1 whitespace-pre-wrap break-words">{text}</p>
        <p className="mt-1 text-[11px] opacity-70">
          {new Date(timestamp).toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}
