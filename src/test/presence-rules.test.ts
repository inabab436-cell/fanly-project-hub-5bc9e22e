import { describe, expect, it } from "vitest";
import { presenceOf } from "@/lib/presence-rules";

const NOON = new Date(2026, 11, 26, 12, 0, 0).getTime();
const MINUTE = 60_000;

describe("online or last seen", () => {
  it("says nothing while the last visit is unknown", () => {
    expect(presenceOf(null, NOON)).toBeNull();
  });

  it("is online while the fan was here within the last two minutes", () => {
    expect(presenceOf(NOON, NOON)).toEqual({ kind: "online" });
    expect(presenceOf(NOON - MINUTE, NOON)).toEqual({ kind: "online" });
  });

  it("is offline with the last visit once two minutes pass", () => {
    const at = NOON - 2 * MINUTE;
    expect(presenceOf(at, NOON)).toEqual({ kind: "lastSeen", at, day: "today" });
  });

  it("tells today, yesterday and earlier apart", () => {
    const yesterday = new Date(2026, 11, 25, 23, 30).getTime();
    const earlier = new Date(2026, 11, 24, 23, 30).getTime();
    expect(presenceOf(yesterday, NOON)).toMatchObject({ day: "yesterday" });
    expect(presenceOf(earlier, NOON)).toMatchObject({ day: "earlier" });
  });
});
