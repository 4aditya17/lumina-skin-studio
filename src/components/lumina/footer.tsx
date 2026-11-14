import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC } from "@/lib/booking";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40 pb-28 pt-14 md:pb-14">
      <div className="container-lux grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl tracking-[0.32em] text-foreground">LUMINA</p>
          <p className="mt-2 text-sm text-muted-foreground">Skin & Aesthetic Studio<br />Dr. Kavya Nair, MD, FAAD</p>
        </div>
        <div className="flex gap-3 text-sm text-muted-foreground">
          <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <p>142 Mercer St<br />SoHo, New York, NY 10012</p>
        </div>
        <div className="flex gap-3 text-sm text-muted-foreground">
          <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <p className="tabular-nums">Mon–Fri · 9:00 AM – 7:00 PM<br />Sat · 9:00 AM – 3:30 PM<br />Sun · Closed</p>
        </div>
        <div className="space-y-2 text-sm text-muted-foreground">
          <a href="tel:+12125550142" className="flex items-center gap-3 hover:text-foreground"><Phone className="size-4 text-primary" aria-hidden />{CLINIC.phone}</a>
          <a href={`mailto:${CLINIC.email}`} className="flex items-center gap-3 hover:text-foreground"><Mail className="size-4 text-primary" aria-hidden />{CLINIC.email}</a>
        </div>
      </div>
      <div className="container-lux mt-12 flex flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
        <p>© 2026 Lumina Skin & Aesthetic Studio, PLLC. All rights reserved.</p>
        <p>Medical services provided by a board-certified dermatologist. Results vary by individual.</p>
      </div>
    </footer>
  );
}
