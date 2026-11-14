import { CalendarCheck } from "lucide-react";
import { useMemo } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { findNextAvailable } from "@/lib/booking";
import { useBooking } from "./booking-context";
import { BookingWorkstation } from "./booking-workstation";
import { Eyebrow, Reveal } from "./reveal";

export function BookingSection() {
  return (
    <section id="book-session" className="scroll-mt-16 border-t border-border py-14 md:scroll-mt-20 md:py-20 lg:py-28">
      <div className="container-lux">
        <Reveal className="mb-10 max-w-2xl md:mb-12">
          <Eyebrow>Session Booking</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-5xl">Reserve your session in under a minute.</h2>
          <p className="mt-4 text-muted-foreground">Live availability for Dr. Nair's SoHo clinic. Nothing to pay today.</p>
        </Reveal>
        <BookingWorkstation />
      </div>
    </section>
  );
}

function useNextAvailableLabel() {
  const { now } = useBooking();
  return useMemo(() => {
    if (!now) return null;
    const next = findNextAvailable(now);
    if (!next) return null;
    return `${format(next.date, "EEE, MMM d")} • ${next.slot.label}`;
  }, [now]);
}

export function MobileBookingBar() {
  const { requestBooking, sheetOpen } = useBooking();
  const next = useNextAvailableLabel();
  if (sheetOpen) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 animate-pulse rounded-full bg-success" /> Next available
          </p>
          <p className="truncate text-sm font-medium tabular-nums text-foreground">{next ?? "Checking…"}</p>
        </div>
        <Button onClick={() => requestBooking()} className="h-12 shrink-0 rounded-full px-6 font-semibold shadow-gold">
          <CalendarCheck /> Book Session
        </Button>
      </div>
    </div>
  );
}

export function MobileBookingSheet() {
  const { sheetOpen, setSheetOpen } = useBooking();
  return (
    <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
      <SheetContent side="bottom" className="h-[92dvh] overflow-y-auto rounded-t-3xl border-border bg-background p-0">
        <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-border" aria-hidden />
        <SheetHeader className="px-5 pb-2 pt-4 text-left">
          <SheetTitle className="font-display text-3xl font-medium text-foreground">Book your session</SheetTitle>
          <SheetDescription className="text-muted-foreground">Dr. Kavya Nair • 142 Mercer St, SoHo</SheetDescription>
        </SheetHeader>
        <div className="px-3 pb-8">
          <BookingWorkstation />
        </div>
      </SheetContent>
    </Sheet>
  );
}
