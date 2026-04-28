import Link from "next/link";
import LoginForm from "@/components/LoginForm";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-4">
      <h1 className="text-3xl font-bold">Realtime Chatbot Web App</h1>
      <p className="text-center text-gray-600">
        Test Firebase Realtime Database sync, NextAuth providers, and LINE
        webhook flow.
      </p>

      <LoginForm />

      <Link
        href="/chat"
        className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium transition hover:bg-gray-100"
      >
        Open Chat Room
      </Link>
    </main>
  );
}
