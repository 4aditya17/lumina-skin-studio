import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/booking";
import { useBooking } from "./booking-context";
import { Eyebrow, Reveal } from "./reveal";

const NOTES = [
  ["Procedure", "PicoSure Laser Toning, 755nm Focus lens"],
  ["Sessions", "4 sessions, spaced 3 weeks apart"],
  ["Timeline", "12 weeks; photographed at week 0 and week 14"],
  ["Treated zones", "Bilateral malar cheeks & upper zygomatic arch, central forehead"],
  ["Indication", "Epidermal melasma with post-inflammatory hyperpigmentation"],
  ["Outcome", "Pigment density visibly reduced; texture, pores and freckling preserved"],
];

export function Results() {
  const [pos, setPos] = useState(50);
  const { requestBooking } = useBooking();

  return (
    <section id="results" className="border-t border-border bg-card/40 py-14 md:py-20 lg:py-28">
      <div className="container-lux grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md select-none overflow-hidden rounded-[1.5rem] border border-border shadow-elevated lg:max-w-none">
            {/* After */}
            <img src={IMAGES.skin} alt="After treatment: even skin tone with natural texture" className="absolute inset-0 size-full object-cover" loading="lazy" draggable={false} />
            {/* Before (clipped) */}
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <img src={IMAGES.skin} alt="" aria-hidden className="absolute inset-0 size-full object-cover before-tone" loading="lazy" draggable={false} />
              <div className="absolute inset-0 before-pigment" aria-hidden />
            </div>
            <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground backdrop-blur">Before</span>
            <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground">After</span>
            {/* Handle */}
            <div className="pointer-events-none absolute inset-y-0 w-px bg-foreground/80" style={{ left: `${pos}%` }} aria-hidden>
              <div className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/40 bg-background/85 text-foreground shadow-elevated backdrop-blur">
                <MoveHorizontal className="size-4" />
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Drag to compare before and after"
              className="absolute inset-0 size-full cursor-ew-resize opacity-0"
            />
          </div>
          <p className="mx-auto mt-4 max-w-md text-center text-[11px] leading-relaxed text-muted-foreground lg:max-w-none">
            Illustrative case representation for this prototype. Individual results vary; real case photography is shared during consultation with patient consent.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <Eyebrow>Clinical Results Showcase</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-5xl">
            Conservative change you notice. <br className="hidden md:block" />
            <em className="text-primary">Nobody else can pinpoint.</em>
          </h2>
          <p className="mt-5 max-w-xl text-muted-foreground">
            Drag the handle to compare. Our goal is clearer, calmer skin that still looks like your skin — real pores, real texture, no filtered finish.
          </p>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {NOTES.map(([k, v]) => (
              <div key={k} className="bg-card p-5 lg:p-6">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{k}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
          <Button onClick={() => requestBooking("picosure")} className="mt-8 h-12 rounded-full px-6 font-semibold shadow-gold">
            Book PicoSure Laser Toning
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
