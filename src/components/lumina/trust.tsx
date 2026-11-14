import { Award, BadgeCheck, ShieldCheck, Star, Stethoscope, Syringe } from "lucide-react";
import { IMAGES } from "@/lib/booking";
import { Eyebrow, Reveal } from "./reveal";

const AUTHORITY = [
  { icon: Award, title: "AAD Fellow (FAAD)", body: "American Academy of Dermatology" },
  { icon: ShieldCheck, title: "FDA-Cleared Devices", body: "PicoSure, VISIA, HydraFacial" },
  { icon: Stethoscope, title: "100% Physician-Led", body: "Every procedure, every time" },
  { icon: Syringe, title: "Sterile Clinical Protocol", body: "Single-use, sealed consumables" },
];

const TESTIMONIALS = [
  {
    quote:
      "I came in expecting a sales pitch for a package. Dr. Nair talked me out of filler and suggested two micro-Botox points instead. My colleagues just say I look rested — nobody can tell.",
    name: "Priya R.",
    meta: "Tribeca • 34",
    treatment: "Precision Micro-Botox",
  },
  {
    quote:
      "The $450 on the website was exactly what I paid — no add-ons at checkout. After four PicoSure sessions my melasma is the lightest it's been in eight years, and my freckles are still there.",
    name: "Elena M.",
    meta: "Brooklyn • 41",
    treatment: "PicoSure Laser Toning",
  },
  {
    quote:
      "The VISIA scan showed UV damage I couldn't see yet. She gave me a written plan, credited the $150 toward my first HydraFacial, and never once pushed. That's why I keep coming back.",
    name: "Jordan T.",
    meta: "West Village • 29",
    treatment: "VISIA Skin Analysis",
  },
];

export function Trust() {
  return (
    <section id="about" className="border-t border-border py-14 md:py-20 lg:py-28">
      <div className="container-lux">
        <Reveal>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
            {AUTHORITY.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex flex-col gap-3 bg-card p-5 sm:flex-row sm:items-center md:p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/30 text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{title}</p>
                  <p className="text-xs text-muted-foreground">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-16 grid overflow-hidden rounded-[1.75rem] border border-border bg-card lg:mt-24 lg:grid-cols-12">
          <div className="relative min-h-72 lg:col-span-5">
            <img src={IMAGES.clinic} alt="Lumina's treatment room in SoHo" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </div>
          <div className="p-7 md:p-10 lg:col-span-7 lg:p-14">
            <Eyebrow>Meet your physician</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-5xl">Dr. Kavya Nair, MD, FAAD</h2>
            <p className="mt-2 text-sm text-muted-foreground">Board-Certified Dermatologist • Founder & Medical Director</p>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
              <p>
                Trained in dermatology at NYU Langone and a Fellow of the American Academy of Dermatology, Dr. Nair has spent
                11+ years treating pigmentation, photo-ageing and skin of color.
              </p>
              <p>
                Her philosophy is anatomy-first and deliberately conservative: assess before treating, use the smallest
                effective dose, and say no when a treatment won't help. There are no commissioned coordinators at Lumina —
                you only ever speak with your physician.
              </p>
            </div>
            <blockquote className="mt-8 border-l-2 border-primary pl-5 font-display text-2xl italic leading-snug text-foreground">
              "The best aesthetic result is one your friends can't name — they just think you slept well."
            </blockquote>
          </div>
        </Reveal>

        <div className="mt-16 lg:mt-24">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Eyebrow>Verified patient reviews</Eyebrow>
              <h2 className="mt-4 font-display text-4xl text-foreground md:text-5xl">In their words.</h2>
            </div>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="size-4 fill-primary text-primary" aria-hidden />
              <span className="font-semibold tabular-nums text-foreground">4.9 / 5</span> from 320+ verified patients
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08} className="flex flex-col rounded-2xl border border-border bg-card p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="size-4 fill-primary text-primary" aria-hidden />
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-[11px] font-medium text-success">
                    <BadgeCheck className="size-3.5" aria-hidden /> Verified Patient
                  </span>
                </div>
                <p className="mt-5 flex-1 text-[15px] leading-relaxed text-foreground/90">"{t.quote}"</p>
                <div className="mt-6 flex items-end justify-between gap-3 border-t border-border pt-5">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.meta}</p>
                  </div>
                  <span className="rounded-full border border-border px-3 py-1 text-[11px] text-muted-foreground">{t.treatment}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
