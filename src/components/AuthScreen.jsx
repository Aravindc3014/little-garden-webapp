import { useId, useState } from "react";
import { extractErrorMessage, signInWithUsername, signUpWithUsername } from "../lib/pb";
import { StatusBanner } from "./StatusBanner";

export function AuthScreen({ onSuccess }) {
  const [mode, setMode] = useState("signin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const headingId = useId();
  const usernameId = useId();
  const passwordId = useId();
  const usernameHelpId = useId();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const cleanUser = username.trim();
    if (!/^[a-zA-Z0-9_]{3,24}$/.test(cleanUser)) {
      setError("Username must be 3–24 letters, numbers, or underscores.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "signup") {
        await signUpWithUsername(cleanUser, password);
      } else {
        await signInWithUsername(cleanUser, password);
      }
      onSuccess();
    } catch (err) {
      if (mode === "signin" && err?.status === 400) {
        setError("Incorrect username or password.");
      } else if (mode === "signup" && err?.data?.data?.username) {
        setError("That username is already taken or invalid.");
      } else {
        setError(extractErrorMessage(err));
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      aria-labelledby={headingId}
      className="bg-white/85 backdrop-blur-sm rounded-3xl border border-[#4A7C59]/15 shadow-sm p-6 sm:p-8 animate-gentle-fade"
    >
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 w-12 h-12 rounded-2xl bg-[#4A7C59]/10 flex items-center justify-center animate-gentle-float">
          <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
            <path d="M16 26V14" stroke="#4A7C59" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M16 18C11 18 8 14 8 10C12 10 16 13 16 18Z" fill="#4A7C59" />
            <path d="M16 14C21 14 24 10 24 6C20 6 16 9 16 14Z" fill="#6BA37A" />
          </svg>
        </div>
        <h2 id={headingId} className="text-xl font-semibold text-[#2F3E34]">
          {mode === "signin" ? "Welcome back" : "Create your account"}
        </h2>
        <p className="text-sm text-[#5C6F62] mt-1">
          Grow one shared plant together, one tiny task a day.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#FAF6EE] border border-[#4A7C59]/10 mb-5">
        <button
          type="button"
          onClick={() => {
            setMode("signin");
            setError("");
          }}
          className={`py-2 text-sm font-medium rounded-xl transition-colors ${
            mode === "signin"
              ? "bg-white text-[#2F3E34] shadow-xs"
              : "text-[#5C6F62] hover:text-[#2F3E34]"
          }`}
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setError("");
          }}
          className={`py-2 text-sm font-medium rounded-xl transition-colors ${
            mode === "signup"
              ? "bg-white text-[#2F3E34] shadow-xs"
              : "text-[#5C6F62] hover:text-[#2F3E34]"
          }`}
        >
          Sign up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <StatusBanner tone="error" message={error} onDismiss={() => setError("")} />

        <div>
          <label htmlFor={usernameId} className="block text-sm font-medium text-[#2F3E34] mb-1">
            Username
          </label>
          <input
            id={usernameId}
            name="username"
            type="text"
            required
            autoComplete="username"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            aria-describedby={usernameHelpId}
            placeholder="e.g. sunny_leaf"
            className="w-full rounded-2xl border border-[#4A7C59]/20 bg-[#FAF6EE]/60 px-4 py-3 text-base text-[#2F3E34] placeholder:text-[#8A9A8F] focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/40 focus:border-[#4A7C59]"
          />
          <p id={usernameHelpId} className="mt-1 text-xs text-[#6B7E71]">
            3–24 characters: letters, numbers, or underscores.
          </p>
        </div>

        <div>
          <label htmlFor={passwordId} className="block text-sm font-medium text-[#2F3E34] mb-1">
            Password
          </label>
          <input
            id={passwordId}
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
            className="w-full rounded-2xl border border-[#4A7C59]/20 bg-[#FAF6EE]/60 px-4 py-3 text-base text-[#2F3E34] placeholder:text-[#8A9A8F] focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/40 focus:border-[#4A7C59]"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-[#4A7C59] hover:bg-[#3F6B4C] disabled:opacity-60 text-white font-medium py-3.5 px-4 transition-colors shadow-xs cursor-pointer"
        >
          {loading
            ? mode === "signup"
              ? "Creating account..."
              : "Signing in..."
            : mode === "signup"
            ? "Create account"
            : "Sign in"}
        </button>
      </form>
    </section>
  );
}
