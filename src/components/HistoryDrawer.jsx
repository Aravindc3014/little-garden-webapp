import { useEffect, useState } from "react";
import { extractErrorMessage, fetchGardenHistory } from "../lib/pb";
import { StatusBanner } from "./StatusBanner";

export function HistoryDrawer({ partnerUsername }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    fetchGardenHistory()
      .then((data) => {
        if (active) setItems(data);
      })
      .catch((err) => {
        if (active) setError(extractErrorMessage(err, "Could not load garden history."));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="bg-white/80 rounded-3xl border border-[#4A7C59]/15 p-8 text-center text-sm text-[#5C6F62] animate-pulse">
        Loading your garden memories...
      </div>
    );
  }

  return (
    <section data-testid="history-view" className="space-y-3 animate-gentle-fade">
      <StatusBanner tone="error" message={error} onDismiss={() => setError("")} />

      {!error && items.length === 0 && (
        <div
          data-testid="history-empty"
          className="bg-white/85 rounded-3xl border border-[#4A7C59]/15 shadow-sm p-8 text-center space-y-2"
        >
          <p className="text-base font-medium text-[#2F3E34]">No completed days yet</p>
          <p className="text-sm text-[#5C6F62]">
            When you and @{partnerUsername} both answer today’s task, it will appear here.
          </p>
        </div>
      )}

      {items.map((item) => (
        <article
          key={item.id}
          data-testid="history-item"
          className="bg-white/85 rounded-3xl border border-[#4A7C59]/15 shadow-sm p-5 space-y-3"
        >
          <div className="flex items-center justify-between text-xs text-[#6B7E71]">
            <span className="font-medium text-[#4A7C59]">{item.date_key}</span>
          </div>
          <h3 className="text-base font-semibold text-[#2F3E34] leading-snug">
            {item.prompt_text}
          </h3>
          <div className="space-y-2">
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#4A7C59]/12 p-3.5">
              <p className="text-xs font-medium text-[#4A7C59] mb-0.5">You</p>
              <p className="text-sm text-[#2F3E34] whitespace-pre-wrap">{item.my_answer}</p>
            </div>
            <div className="rounded-2xl bg-[#FAF6EE] border border-[#E88D72]/20 p-3.5">
              <p className="text-xs font-medium text-[#E88D72] mb-0.5">@{partnerUsername}</p>
              <p className="text-sm text-[#2F3E34] whitespace-pre-wrap">{item.partner_answer}</p>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
