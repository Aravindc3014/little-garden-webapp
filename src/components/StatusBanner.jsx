export function StatusBanner({ tone = "error", message, onDismiss }) {
  if (!message) return null;

  const styles =
    tone === "success"
      ? "bg-[#4A7C59]/10 border-[#4A7C59]/30 text-[#2F5239]"
      : "bg-[#E88D72]/15 border-[#E88D72]/40 text-[#8F3D27]";

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      aria-live="polite"
      className={`rounded-2xl border px-4 py-3 text-sm flex items-start justify-between gap-3 animate-gentle-fade ${styles}`}
    >
      <p className="leading-snug">{message}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="text-xs font-medium opacity-75 hover:opacity-100 shrink-0 px-1.5 py-0.5 rounded-lg"
          aria-label="Dismiss message"
        >
          Dismiss
        </button>
      )}
    </div>
  );
}
