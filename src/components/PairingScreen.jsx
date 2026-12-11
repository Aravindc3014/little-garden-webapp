import { useId, useState } from "react";
import { createGarden, extractErrorMessage, joinGarden } from "../lib/pb";
import { StatusBanner } from "./StatusBanner";

function getBrowserTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

export function PairingScreen({ onPaired }) {
  const [inviteCode, setInviteCode] = useState("");
  const [timezone] = useState(getBrowserTimezone);
  const [creating, setCreating] = useState(false);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState("");

  const codeInputId = useId();
  const codeHelpId = useId();

  async function handleCreate() {
    setError("");
    setCreating(true);
    try {
      const garden = await createGarden(timezone);
      onPaired(garden);
    } catch (err) {
      setError(extractErrorMessage(err, "Could not create your garden."));
    } finally {
      setCreating(false);
    }
  }

  async function handleJoin(e) {
    e.preventDefault();
    setError("");
    const cleaned = inviteCode.replace(/\D/g, "").slice(0, 6);
    if (cleaned.length !== 6) {
      setError("Please enter a valid 6-digit invite code.");
      return;
    }

    setJoining(true);
    try {
      const garden = await joinGarden(cleaned);
      onPaired(garden);
    } catch (err) {
      setError(extractErrorMessage(err, "Could not join garden."));
    } finally {
      setJoining(false);
    }
  }

  return (
    <div className="space-y-4 animate-gentle-fade">
      <StatusBanner tone="error" message={error} onDismiss={() => setError("")} />

      <section className="bg-white/85 rounded-3xl border border-[#4A7C59]/15 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-[#2F3E34]">Start a new garden</h2>
        <p className="text-sm text-[#5C6F62] mt-1">
          Get a 6-digit invite code to share with your partner.
        </p>
        <p className="text-xs text-[#6B7E71] mt-2">
          Garden timezone: <span className="font-medium text-[#2F3E34]">{timezone}</span>
        </p>
        <button
          type="button"
          onClick={handleCreate}
          disabled={creating || joining}
          className="mt-4 w-full rounded-2xl bg-[#4A7C59] hover:bg-[#3F6B4C] disabled:opacity-60 text-white font-medium py-3.5 px-4 transition-colors cursor-pointer"
        >
          {creating ? "Planting your garden..." : "Create a garden"}
        </button>
      </section>

      <div className="flex items-center gap-3 px-2 text-xs text-[#7B8D80]">
        <div className="h-px flex-1 bg-[#4A7C59]/15" />
        <span>or</span>
        <div className="h-px flex-1 bg-[#4A7C59]/15" />
      </div>

      <section className="bg-white/85 rounded-3xl border border-[#E88D72]/25 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-[#2F3E34]">Join a partner’s garden</h2>
        <p className="text-sm text-[#5C6F62] mt-1">
          Enter the 6-digit code your partner shared with you.
        </p>

        <form onSubmit={handleJoin} className="mt-4 space-y-3" noValidate>
          <div>
            <label htmlFor={codeInputId} className="block text-sm font-medium text-[#2F3E34] mb-1">
              6-digit invite code
            </label>
            <input
              id={codeInputId}
              name="invite_code"
              type="text"
              inputMode="numeric"
              maxLength={6}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-describedby={codeHelpId}
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="123456"
              className="w-full rounded-2xl border border-[#E88D72]/35 bg-[#FAF6EE]/60 px-4 py-3 text-center text-2xl tracking-[0.35em] font-semibold text-[#2F3E34] placeholder:text-[#B3BFB6] placeholder:tracking-[0.35em] focus:outline-none focus:ring-2 focus:ring-[#E88D72]/50 focus:border-[#E88D72]"
            />
            <p id={codeHelpId} className="mt-1 text-xs text-[#6B7E71]">
              Each garden holds up to 2 partners.
            </p>
          </div>

          <button
            type="submit"
            disabled={joining || creating}
            className="w-full rounded-2xl bg-[#E88D72] hover:bg-[#DC7C60] disabled:opacity-60 text-white font-medium py-3.5 px-4 transition-colors cursor-pointer"
          >
            {joining ? "Joining garden..." : "Join garden"}
          </button>
        </form>
      </section>
    </div>
  );
}
