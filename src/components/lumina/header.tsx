import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBooking } from "./booking-context";

export function Header() {
  const { requestBooking } = useBooking();
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="container-lux flex h-16 items-center justify-between gap-4 md:h-20">
        <a href="#top" className="flex items-baseline gap-3" aria-label="Lumina home">
          <span className="font-display text-2xl tracking-[0.32em] text-foreground md:text-[1.7rem]">LUMINA</span>
          <span className="hidden border-l border-border pl-3 text-xs text-muted-foreground sm:inline">
            Dr. Kavya Nair, MD, FAAD
          </span>
        </a>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs text-muted-foreground lg:flex">
            <span className="font-semibold tabular-nums text-foreground">4.9</span>
            <Star className="size-3.5 fill-primary text-primary" aria-hidden />
            <span aria-hidden>•</span>
            <span className="tabular-nums">320+ Verified Patients</span>
          </div>
          <Button onClick={() => requestBooking()} className="h-11 rounded-full px-5 font-semibold shadow-gold">
            Book Appointment
          </Button>
        </div>
      </div>
    </header>
  );
}
