import { getPlantStage, isPlantSleepy } from "../lib/plant";

function PotAndSoil() {
  return (
    <g>
      {/* Soft shadow */}
      <ellipse cx="100" cy="176" rx="44" ry="7" fill="#E8DFCE" />
      {/* Terracotta / soft coral pot */}
      <path d="M68 140 L132 140 L124 172 C123 175 120 176 117 176 L83 176 C80 176 77 175 76 172 Z" fill="#E88D72" />
      <rect x="62" y="132" width="76" height="11" rx="5.5" fill="#DF7E62" />
      {/* Soil mound */}
      <ellipse cx="100" cy="133" rx="30" ry="6" fill="#7A5C43" />
    </g>
  );
}

function SleepyZzz() {
  return (
    <g className="animate-sleepy-zzz" fill="#6B7E71" fontWeight="600" fontSize="13">
      <text x="134" y="84">z</text>
      <text x="145" y="72" fontSize="11">z</text>
      <text x="154" y="61" fontSize="9">z</text>
    </g>
  );
}

function PlantSvg({ stageKey, sleepy }) {
  return (
    <svg
      viewBox="0 0 200 190"
      className="w-44 h-44 mx-auto"
      role="img"
      aria-label={`Plant at ${stageKey} stage${sleepy ? ", looking sleepy" : ""}`}
    >
      {/* Warm background halo */}
      <circle cx="100" cy="105" r="70" fill={sleepy ? "#EFE9DC" : "#EBF3EC"} />

      <PotAndSoil />

      <g className={sleepy ? "opacity-90" : "animate-plant-sway"} transform={sleepy ? "rotate(5 100 135)" : undefined}>
        {stageKey === "seed" && (
          <g>
            <ellipse cx="100" cy="127" rx="9" ry="7" fill="#8C6D46" />
            <path d="M97 123 Q100 118 103 123" stroke="#A6855A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            {sleepy && (
              <path d="M96 127 Q100 129 104 127" stroke="#FAF6EE" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            )}
          </g>
        )}

        {stageKey === "sprout" && (
          <g>
            <path d="M100 133 Q100 112 100 100" stroke="#4A7C59" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M100 106 C86 106 78 96 80 86 C90 86 98 94 100 106Z" fill="#4A7C59" />
            <path d="M100 103 C114 103 122 93 120 83 C110 83 102 91 100 103Z" fill="#6BA37A" />
          </g>
        )}

        {stageKey === "young" && (
          <g>
            <path d="M100 133 Q98 102 100 76" stroke="#4A7C59" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M100 112 C82 112 72 100 74 88 C86 88 96 98 100 112Z" fill="#4A7C59" />
            <path d="M100 106 C118 106 128 94 126 82 C114 82 104 92 100 106Z" fill="#6BA37A" />
            <path d="M100 88 C86 86 78 74 82 62 C92 64 98 74 100 88Z" fill="#6BA37A" />
            <path d="M100 82 C112 80 120 68 116 58 C106 60 102 70 100 82Z" fill="#4A7C59" />
          </g>
        )}

        {stageKey === "budding" && (
          <g>
            <path d="M100 133 Q97 96 100 62" stroke="#4A7C59" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M100 114 C80 114 70 100 72 86 C86 86 96 98 100 114Z" fill="#4A7C59" />
            <path d="M100 108 C120 108 130 94 128 80 C114 80 104 92 100 108Z" fill="#6BA37A" />
            <path d="M100 86 C84 84 76 70 80 58 C92 60 98 72 100 86Z" fill="#6BA37A" />
            <path d="M100 80 C116 78 124 64 120 52 C108 54 102 66 100 80Z" fill="#4A7C59" />
            {/* Coral flower buds */}
            <path d="M100 64 C93 58 93 48 100 44 C107 48 107 58 100 64Z" fill="#E88D72" />
            <path d="M84 68 C78 64 78 56 84 53 C89 56 89 64 84 68Z" fill="#F2A993" />
          </g>
        )}

        {stageKey === "bloom" && (
          <g>
            <path d="M100 133 Q97 94 100 58" stroke="#4A7C59" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M100 116 C78 116 68 102 70 88 C84 88 96 100 100 116Z" fill="#4A7C59" />
            <path d="M100 110 C122 110 132 96 130 82 C116 82 104 94 100 110Z" fill="#6BA37A" />
            <path d="M100 88 C82 86 74 72 78 58 C90 60 98 74 100 88Z" fill="#6BA37A" />
            <path d="M100 82 C118 80 126 66 122 52 C110 54 102 68 100 82Z" fill="#4A7C59" />
            {/* Full coral bloom */}
            <g transform="translate(100 48)">
              <circle cx="0" cy="-12" r="10" fill="#E88D72" />
              <circle cx="11" cy="-4" r="10" fill="#F09E86" />
              <circle cx="7" cy="9" r="10" fill="#E88D72" />
              <circle cx="-7" cy="9" r="10" fill="#F09E86" />
              <circle cx="-11" cy="-4" r="10" fill="#E88D72" />
              <circle cx="0" cy="0" r="8" fill="#F7D08A" />
            </g>
            {/* Side blossom */}
            <g transform="translate(76 62) scale(0.55)">
              <circle cx="0" cy="-10" r="9" fill="#F2A993" />
              <circle cx="10" cy="0" r="9" fill="#E88D72" />
              <circle cx="0" cy="10" r="9" fill="#F2A993" />
              <circle cx="-10" cy="0" r="9" fill="#E88D72" />
              <circle cx="0" cy="0" r="6" fill="#F7D08A" />
            </g>
          </g>
        )}
      </g>

      {sleepy && <SleepyZzz />}
    </svg>
  );
}

export function PlantIllustration({ garden, todayRevealed }) {
  const stage = getPlantStage(garden.growth_days);
  const sleepy = isPlantSleepy(garden, todayRevealed);

  const progressPercent = stage.next
    ? Math.min(
        100,
        Math.round(
          ((stage.days - stage.minDays) / (stage.next.minDays - stage.minDays)) * 100
        )
      )
    : 100;

  return (
    <section
      data-testid="plant-card"
      className="bg-white/85 rounded-3xl border border-[#4A7C59]/15 shadow-sm p-6 text-center space-y-3 animate-gentle-fade"
    >
      <div className="flex items-center justify-between text-xs text-[#5C6F62]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4A7C59]/10 text-[#4A7C59] px-3 py-1 font-medium">
          {stage.label}
        </span>
        <span data-testid="growth-days" className="font-medium text-[#2F3E34]">
          {stage.days} {stage.days === 1 ? "growth day" : "growth days"}
        </span>
      </div>

      <PlantSvg stageKey={stage.key} sleepy={sleepy} />

      {sleepy ? (
        <div
          data-testid="sleepy-notice"
          className="rounded-2xl bg-[#FAF6EE] border border-[#E88D72]/30 px-4 py-2.5 text-xs text-[#6B5A4E]"
        >
          Your plant is feeling sleepy after a missed day. Complete today’s task together to wake it up!
        </div>
      ) : (
        <p className="text-sm text-[#5C6F62]">{stage.description}</p>
      )}

      {stage.next ? (
        <div className="pt-1 space-y-1.5">
          <div className="h-2 w-full rounded-full bg-[#FAF6EE] overflow-hidden border border-[#4A7C59]/10">
            <div
              className="h-full rounded-full bg-[#4A7C59] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-xs text-[#6B7E71]">
            {stage.daysToNext} {stage.daysToNext === 1 ? "day" : "days"} until{" "}
            <span className="font-medium text-[#2F3E34]">{stage.next.label}</span>
          </p>
        </div>
      ) : (
        <p className="text-xs font-medium text-[#E88D72]">
          Full bloom reached! Keep watering it every day together.
        </p>
      )}
    </section>
  );
}
