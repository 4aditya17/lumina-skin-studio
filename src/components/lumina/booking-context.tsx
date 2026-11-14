import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { PatientForm } from "@/lib/booking";

interface BookingState {
  treatmentId: string | null;
  date: Date | undefined;
  time: string | null;
  form: PatientForm;
  confirmed: boolean;
  sheetOpen: boolean;
  /** Current time, only set after mount so SSR markup never depends on the clock. */
  now: Date | null;
}

interface BookingContextValue extends BookingState {
  setTreatmentId: (id: string) => void;
  setDate: (d: Date | undefined) => void;
  setTime: (t: string | null) => void;
  setForm: (f: PatientForm) => void;
  confirm: () => void;
  reset: () => void;
  setSheetOpen: (open: boolean) => void;
  /** Primary CTA handler: scrolls to #book-session on tablet/desktop, opens the sheet on mobile. */
  requestBooking: (treatmentId?: string) => void;
}

const emptyForm: PatientForm = { fullName: "", email: "", phone: "", concern: "" };
const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [treatmentId, setTreatmentIdState] = useState<string | null>("visia-consult");
  const [date, setDateState] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState<string | null>(null);
  const [form, setForm] = useState<PatientForm>(emptyForm);
  const [confirmed, setConfirmed] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const setTreatmentId = useCallback((id: string) => {
    setTreatmentIdState(id);
    setConfirmed(false);
  }, []);

  const setDate = useCallback((d: Date | undefined) => {
    setDateState(d);
    setTime(null);
  }, []);

  const requestBooking = useCallback((id?: string) => {
    if (id) {
      setTreatmentIdState(id);
      setConfirmed(false);
    }
    if (window.matchMedia("(max-width: 767px)").matches) {
      setSheetOpen(true);
    } else {
      document.getElementById("book-session")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const reset = useCallback(() => {
    setConfirmed(false);
    setDateState(undefined);
    setTime(null);
    setForm(emptyForm);
  }, []);

  const value = useMemo<BookingContextValue>(
    () => ({
      treatmentId, date, time, form, confirmed, sheetOpen, now,
      setTreatmentId, setDate, setTime, setForm,
      confirm: () => setConfirmed(true),
      reset, setSheetOpen, requestBooking,
    }),
    [treatmentId, date, time, form, confirmed, sheetOpen, now, setTreatmentId, setDate, reset, requestBooking],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
