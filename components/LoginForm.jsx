"use client";

import { signIn } from "next-auth/react";

export default function LoginForm() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-2 text-xl font-semibold text-gray-900">Sign in</h2>
      <p className="mb-5 text-sm text-gray-500">
        Continue with one of the following providers.
      </p>

      <div className="space-y-3">
        <button
          type="button"
          onClick={() => signIn("line", { callbackUrl: "/chat" })}
          className="w-full rounded-lg bg-green-600 px-4 py-2.5 font-medium text-white transition hover:bg-green-700"
        >
          Login with LINE
        </button>

        <button
          type="button"
          onClick={() => signIn("facebook", { callbackUrl: "/chat" })}
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700"
        >
          Login with Facebook
        </button>
      </div>
    </div>
  );
}
