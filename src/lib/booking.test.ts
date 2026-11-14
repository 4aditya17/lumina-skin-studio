import { describe, expect, it } from "vitest";
import { buildIcs, findNextAvailable, getSlotsForDate, getTreatment, isDateBookable, TREATMENTS, validatePatient } from "./booking";

// Wednesday Nov 18 2026, 08:00 local
const now = new Date(2026, 10, 18, 8, 0);

describe("booking rules", () => {
  it("lists the four treatments at the agreed USD prices", () => {
    expect(TREATMENTS.map((t) => t.price)).toEqual([150, 275, 450, 550]);
    expect(TREATMENTS.map((t) => t.durationMins)).toEqual([45, 60, 45, 45]);
  });

  it("disables Sundays", () => {
    expect(isDateBookable(new Date(2026, 10, 22), now)).toBe(false); // Sunday
    expect(getSlotsForDate(new Date(2026, 10, 22), now)).toEqual([]);
  });

  it("disables past dates", () => {
    expect(isDateBookable(new Date(2026, 10, 17), now)).toBe(false);
    expect(isDateBookable(new Date(2026, 10, 18), now)).toBe(true);
  });

  it("next available slot is never on a Sunday or in the past", () => {
    const next = findNextAvailable(new Date(2026, 10, 21, 20, 0)); // Saturday night
    expect(next).not.toBeNull();
    expect(next!.date.getDay()).not.toBe(0);
    expect(next!.date.getTime()).toBeGreaterThan(new Date(2026, 10, 21).getTime());
  });

  it("calendar invite carries the reference ID and clinic address", () => {
    const ics = buildIcs({ treatment: getTreatment("picosure")!, date: new Date(2026, 10, 19), time: "14:00", patientName: "Ava" });
    expect(ics).toContain("#LUM-8492");
    expect(ics).toContain("142 Mercer St\\, SoHo");
    expect(ics).toContain("DTSTART;TZID=America/New_York:20261119T140000");
    expect(ics).toContain("DTEND;TZID=America/New_York:20261119T144500");
  });

  it("requires name, email, phone and concern", () => {
    expect(Object.keys(validatePatient({ fullName: "", email: "x", phone: "12", concern: "" }))).toHaveLength(4);
    expect(validatePatient({ fullName: "Ava Chen", email: "ava@mail.com", phone: "212 555 0101", concern: "Melasma" })).toEqual({});
  });
});
