import "./globals.css";
export const metadata = {
  title: "Realtime Chatbot Web App",
  description: "Test Firebase RTDB sync, NextAuth, and LINE webhook",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
