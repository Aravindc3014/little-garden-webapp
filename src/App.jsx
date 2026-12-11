import { useCallback, useEffect, useState } from "react";
import { AuthScreen } from "./components/AuthScreen";
import { DailyTaskCard } from "./components/DailyTaskCard";
import { HistoryDrawer } from "./components/HistoryDrawer";
import { PairingScreen } from "./components/PairingScreen";
import { PlantIllustration } from "./components/PlantIllustration";
import { StatusBanner } from "./components/StatusBanner";
import {
  extractErrorMessage,
  fetchMyGarden,
  fetchTodayEntry,
  pb,
  signOut,
} from "./lib/pb";

export default function App() {
  const [user, setUser] = useState(() => pb.authStore.record);
  const [garden, setGarden] = useState(null);
  const [today, setToday] = useState(null);
  const [tab, setTab] = useState("today");
  const [loadingGarden, setLoadingGarden] = useState(Boolean(pb.authStore.isValid));
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const loadGardenAndToday = useCallback(async () => {
    if (!pb.authStore.isValid) {
      setGarden(null);
      setToday(null);
      setLoadingGarden(false);
      return;
    }
    setLoadingGarden(true);
    setError("");
    try {
      const g = await fetchMyGarden();
      setGarden(g);
      if (g?.is_paired) {
        const res = await fetchTodayEntry();
        setGarden(res.garden);
        setToday(res.today);
      } else {
        setToday(null);
      }
    } catch (err) {
      setError(extractErrorMessage(err, "Could not load your garden."));
    } finally {
      setLoadingGarden(false);
    }
  }, []);

  useEffect(() => {
    const unsub = pb.authStore.onChange((_token, record) => {
      setUser(record);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    loadGardenAndToday();
  }, [user?.id, loadGardenAndToday]);

  // Poll gently while waiting for partner to join OR waiting for partner's daily answer
  useEffect(() => {
    if (!garden) return undefined;
    if (!garden.is_paired) {
      const timer = setInterval(() => {
        fetchMyGarden()
          .then((g) => {
            if (g?.is_paired) {
              loadGardenAndToday();
            } else if (g) {
              setGarden(g);
            }
          })
          .catch(() => {});
      }, 4000);
      return () => clearInterval(timer);
    }

    if (today && !today.revealed) {
      const timer = setInterval(() => {
        fetchTodayEntry()
          .then((res) => {
            if (res?.garden) setGarden(res.garden);
            if (res?.today) setToday(res.today);
          })
          .catch(() => {});
      }, 4000);
      return () => clearInterval(timer);
    }

    return undefined;
  }, [garden, today, loadGardenAndToday]);

  function handleSignOut() {
    signOut();
    setGarden(null);
    setToday(null);
    setTab("today");
    setError("");
  }

  async function handleCopyCode() {
    if (!garden?.invite_code) return;
    try {
      await navigator.clipboard.writeText(garden.invite_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="min-h-dvh bg-[#FAF6EE] text-[#2F3E34] flex flex-col items-center px-4 py-6">
      <div className="w-full max-w-md space-y-4">
        <header className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#4A7C59]/12 flex items-center justify-center">
              <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
                <path d="M16 26V14" stroke="#4A7C59" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M16 18C11 18 8 14 8 10C12 10 16 13 16 18Z" fill="#4A7C59" />
                <path d="M16 14C21 14 24 10 24 6C20 6 16 9 16 14Z" fill="#6BA37A" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-semibold leading-tight text-[#2F3E34]">
                Our Little Garden
              </h1>
              {user && (
                <p className="text-xs text-[#6B7E71]">
                  @{user.username}
                  {garden?.partner ? ` & @${garden.partner.username}` : ""}
                </p>
              )}
            </div>
          </div>

          {user && (
            <button
              type="button"
              onClick={handleSignOut}
              className="text-xs font-medium text-[#5C6F62] hover:text-[#2F3E34] px-3 py-1.5 rounded-xl bg-white/70 border border-[#4A7C59]/15 transition-colors cursor-pointer"
            >
              Sign out
            </button>
          )}
        </header>

        <main className="space-y-4">
          <StatusBanner tone="error" message={error} onDismiss={() => setError("")} />

          {!user && <AuthScreen onSuccess={loadGardenAndToday} />}

          {user && loadingGarden && (
            <div className="bg-white/80 rounded-3xl border border-[#4A7C59]/15 p-8 text-center text-sm text-[#5C6F62] animate-pulse">
              Checking your garden...
            </div>
          )}

          {user && !loadingGarden && !garden && (
            <PairingScreen onPaired={() => loadGardenAndToday()} />
          )}

          {user && !loadingGarden && garden && !garden.is_paired && (
            <section className="bg-white/85 rounded-3xl border border-[#4A7C59]/15 shadow-sm p-6 text-center space-y-4 animate-gentle-fade">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-[#FAF6EE] border border-[#4A7C59]/15 flex items-center justify-center animate-gentle-float">
                <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-hidden="true">
                  <ellipse cx="16" cy="24" rx="8" ry="3" fill="#D9CBB8" />
                  <circle cx="16" cy="18" r="4" fill="#8C6D46" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#2F3E34]">
                  Waiting for your partner
                </h2>
                <p className="text-sm text-[#5C6F62] mt-1">
                  Share this 6-digit invite code so they can join your garden.
                </p>
              </div>

              <div className="rounded-2xl bg-[#FAF6EE] border border-[#4A7C59]/20 py-4 px-5">
                <p className="text-xs uppercase tracking-wider text-[#6B7E71] mb-1">
                  Invite code
                </p>
                <p
                  data-testid="invite-code"
                  className="text-3xl font-bold tracking-[0.28em] text-[#4A7C59]"
                >
                  {garden.invite_code}
                </p>
              </div>

              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="flex-1 rounded-2xl bg-[#4A7C59] hover:bg-[#3F6B4C] text-white text-sm font-medium py-3 px-4 transition-colors cursor-pointer"
                >
                  {copied ? "Copied!" : "Copy code"}
                </button>
                <button
                  type="button"
                  onClick={loadGardenAndToday}
                  className="rounded-2xl bg-[#FAF6EE] hover:bg-[#F2EBDC] border border-[#4A7C59]/20 text-[#2F3E34] text-sm font-medium py-3 px-4 transition-colors cursor-pointer"
                >
                  Refresh
                </button>
              </div>

              <p className="text-xs text-[#6B7E71]">
                Timezone: <span className="font-medium">{garden.timezone}</span>
              </p>
            </section>
          )}

          {user && !loadingGarden && garden && garden.is_paired && (
            <>
              <nav aria-label="Garden sections" className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-white/70 border border-[#4A7C59]/12">
                <button
                  type="button"
                  onClick={() => setTab("today")}
                  className={`py-2 text-sm font-medium rounded-xl transition-colors cursor-pointer ${
                    tab === "today"
                      ? "bg-[#4A7C59] text-white shadow-xs"
                      : "text-[#5C6F62] hover:text-[#2F3E34]"
                  }`}
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => setTab("history")}
                  className={`py-2 text-sm font-medium rounded-xl transition-colors cursor-pointer ${
                    tab === "history"
                      ? "bg-[#4A7C59] text-white shadow-xs"
                      : "text-[#5C6F62] hover:text-[#2F3E34]"
                  }`}
                >
                  History
                </button>
              </nav>

              {tab === "today" && today && (
                <div className="space-y-4">
                  <PlantIllustration garden={garden} todayRevealed={today.revealed} />
                  <DailyTaskCard
                    today={today}
                    partnerUsername={garden.partner?.username || "partner"}
                    onSubmitted={(res) => {
                      if (res?.garden) setGarden(res.garden);
                      if (res?.today) setToday(res.today);
                    }}
                  />
                </div>
              )}

              {tab === "history" && (
                <HistoryDrawer partnerUsername={garden.partner?.username || "partner"} />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
