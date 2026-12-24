
"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [piLoading, setPiLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      window.location.href = "/consumer";
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handlePiLogin() {
    setError("");
    setPiLoading(true);

    try {
      const pi = window.Pi as
        | {
            authenticate: (
              scopes: string[],
              onIncompletePaymentFound: (payment: unknown) => void
            ) => Promise<{
              accessToken: string;
            }>;
          }
        | undefined;

      if (!pi || typeof pi.authenticate !== "function") {
        throw new Error(
          "Pi authentication is unavailable. Please open SMAILL in Pi Browser."
        );
      }

      const authResult = await pi.authenticate(
        ["username"],
        () => {
          console.warn("An incomplete Pi payment was detected.");
        }
      );

      if (!authResult?.accessToken) {
        throw new Error("Pi authentication did not return an access token.");
      }

      const response = await fetch("/api/auth/pi", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          accessToken: authResult.accessToken,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Pi login failed.");
      }

      window.location.href = "/consumer";
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Pi login failed. Please try again."
      );
    } finally {
      setPiLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7faf7] px-6 py-16">
      <div className="mx-auto max-w-md">
        <Link href="/" className="text-3xl font-extrabold text-green-700">
          SMAILL
        </Link>

        <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back
          </h1>

          <p className="mt-2 text-gray-600">
            Sign in to your SMAILL account.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email address
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                placeholder="Enter your password"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || piLoading}
              className="w-full rounded-lg bg-green-700 px-4 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-sm text-gray-500">OR</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <button
            type="button"
            onClick={handlePiLogin}
            disabled={loading || piLoading}
            className="w-full rounded-lg border border-gray-300 bg-[#43206b] px-4 py-3 font-semibold text-white transition hover:bg-[#351853] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {piLoading ? "Connecting to Pi..." : "Continue with Pi"}
          </button>

          <p className="mt-3 text-center text-xs text-gray-500">
            Pi login is available inside Pi Browser.
          </p>

          <p className="mt-6 text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-green-700 hover:underline"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
