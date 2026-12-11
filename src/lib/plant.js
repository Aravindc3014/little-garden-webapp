export const PLANT_STAGES = [
  { key: "seed", label: "Seed", minDays: 0, description: "Tucked warmly in the soil, ready to begin." },
  { key: "sprout", label: "Sprout", minDays: 3, description: "Two tiny leaves reaching for the morning sun." },
  { key: "young", label: "Young plant", minDays: 7, description: "Growing steadier and greener every day." },
  { key: "budding", label: "Budding", minDays: 14, description: "Soft coral buds are starting to form!" },
  { key: "bloom", label: "Full bloom", minDays: 30, description: "In full, radiant bloom together." },
];

export function getPlantStage(growthDays = 0) {
  const days = Math.max(0, Number(growthDays) || 0);
  let currentIndex = 0;
  for (let i = PLANT_STAGES.length - 1; i >= 0; i--) {
    if (days >= PLANT_STAGES[i].minDays) {
      currentIndex = i;
      break;
    }
  }
  const current = PLANT_STAGES[currentIndex];
  const next = PLANT_STAGES[currentIndex + 1] || null;
  const daysToNext = next ? Math.max(0, next.minDays - days) : 0;

  return {
    ...current,
    days,
    next,
    daysToNext,
  };
}

/**
 * Plant never dies. After a missed day (last_completed_date older than yesterday
 * in the garden's timezone), it looks sleepy until today's task is completed.
 */
export function isPlantSleepy(garden, todayRevealed = false) {
  if (!garden || todayRevealed) return false;
  const last = garden.last_completed_date;
  const yesterday = garden.yesterday_key;
  if (!last || !yesterday) return false;
  return last < yesterday;
}
