// ADDED: "../_shared/interrupt-fallback-slots" (generateFallbackSlots, TimeSlot) is imported by the
// useInterrupt / Headless Interrupts / Programmatic Control code but never shown. Stand-in: the
// same { label, iso } shape as time-picker-card.tsx's TimeSlot, three slots starting tomorrow.
export interface TimeSlot {
  label: string;
  iso: string;
}

export function generateFallbackSlots(): TimeSlot[] {
  const base = new Date();
  base.setDate(base.getDate() + 1);
  base.setMinutes(0, 0, 0);
  return [10, 14, 16].map((hour) => {
    const d = new Date(base);
    d.setHours(hour);
    return {
      label: d.toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }),
      iso: d.toISOString(),
    };
  });
}
