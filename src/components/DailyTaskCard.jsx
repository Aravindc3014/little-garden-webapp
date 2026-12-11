import { useId, useState } from "react";
import { extractErrorMessage, submitTodayAnswer } from "../lib/pb";
import { StatusBanner } from "./StatusBanner";

export function DailyTaskCard({ today, partnerUsername, onSubmitted }) {
  const [answer, setAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const textareaId = useId();
  const helpId = useId();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const cleaned = answer.trim();
    if (!cleaned) {
      setError("Please write a short answer before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitTodayAnswer(cleaned);
      setAnswer("");
      onSubmitted(res);
    } catch (err) {
      setError(extractErrorMessage(err, "Could not submit your answer."));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      data-testid="daily-task-card"
      className="bg-white/85 rounded-3xl border border-[#4A7C59]/15 shadow-sm p-6 space-y-4 animate-gentle-fade"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-[#6B7E71]">
          Today’s tiny task · {today.date_key}
        </span>
        {!today.revealed && (
          <span
            className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
              today.partner_submitted
                ? "bg-[#4A7C59]/12 text-[#4A7C59]"
                : "bg-[#FAF6EE] text-[#6B7E71] border border-[#4A7C59]/10"
            }`}
          >
            {today.partner_submitted
              ? `@${partnerUsername} answered`
              : `Waiting on @${partnerUsername}`}
          </span>
        )}
      </div>

      <h2 className="text-lg font-semibold text-[#2F3E34] leading-snug">
        {today.prompt_text}
      </h2>

      <StatusBanner tone="error" message={error} onDismiss={() => setError("")} />

      {!today.my_answer && (
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <div>
            <label htmlFor={textareaId} className="block text-sm font-medium text-[#2F3E34] mb-1">
              Your answer
            </label>
            <textarea
              id={textareaId}
              name="answer"
              rows={3}
              maxLength={1000}
              required
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              aria-describedby={helpId}
              placeholder="Write a few warm words..."
              className="w-full rounded-2xl border border-[#4A7C59]/20 bg-[#FAF6EE]/60 px-4 py-3 text-base text-[#2F3E34] placeholder:text-[#8A9A8F] focus:outline-none focus:ring-2 focus:ring-[#4A7C59]/40 focus:border-[#4A7C59]"
            />
            <p id={helpId} className="mt-1 text-xs text-[#6B7E71]">
              Answers stay hidden until both of you submit.
            </p>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-2xl bg-[#4A7C59] hover:bg-[#3F6B4C] disabled:opacity-60 text-white font-medium py-3.5 px-4 transition-colors cursor-pointer"
          >
            {submitting ? "Sending..." : "Submit answer"}
          </button>
        </form>
      )}

      {today.my_answer && !today.revealed && (
        <div data-testid="waiting-reveal" className="space-y-3">
          <div className="rounded-2xl bg-[#FAF6EE] border border-[#4A7C59]/15 p-4">
            <p className="text-xs font-medium text-[#6B7E71] mb-1">Your answer</p>
            <p className="text-sm text-[#2F3E34] whitespace-pre-wrap">{today.my_answer}</p>
          </div>
          <div className="rounded-2xl bg-[#E88D72]/10 border border-[#E88D72]/25 px-4 py-3 text-sm text-[#8F3D27] text-center">
            Waiting for <strong>@{partnerUsername}</strong> to submit so both answers reveal!
          </div>
        </div>
      )}

      {today.revealed && (
        <div data-testid="revealed-answers" className="space-y-3 animate-gentle-fade">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#4A7C59]/12 text-[#4A7C59] px-3 py-1 text-xs font-medium">
            Both answered · +1 growth day
          </div>

          <div className="grid gap-3">
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#4A7C59]/15 p-4">
              <p className="text-xs font-medium text-[#4A7C59] mb-1">You</p>
              <p className="text-sm text-[#2F3E34] whitespace-pre-wrap">{today.my_answer}</p>
            </div>
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#E88D72]/25 p-4">
              <p className="text-xs font-medium text-[#E88D72] mb-1">@{partnerUsername}</p>
              <p className="text-sm text-[#2F3E34] whitespace-pre-wrap">{today.partner_answer}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
