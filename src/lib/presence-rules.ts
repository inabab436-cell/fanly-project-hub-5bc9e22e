// Whether the other fan counts as here right now, and how their last visit is worded.

/** The app says "still here" once a minute; two missed minutes means they left. */
export const ONLINE_WITHIN_MS = 120_000;

export type Presence =
  | { kind: "online" }
  | { kind: "lastSeen"; at: number; day: "today" | "yesterday" | "earlier" };

function dayStart(at: number): number {
  return new Date(at).setHours(0, 0, 0, 0);
}

/** Null while we do not know when the other fan was last here. */
export function presenceOf(seenAt: number | null, now: number): Presence | null {
  if (seenAt === null) return null;
  if (now - seenAt < ONLINE_WITHIN_MS) return { kind: "online" };
  const today = dayStart(now);
  const yesterday = dayStart(today - 1);
  const day = seenAt >= today ? "today" : seenAt >= yesterday ? "yesterday" : "earlier";
  return { kind: "lastSeen", at: seenAt, day };
}
