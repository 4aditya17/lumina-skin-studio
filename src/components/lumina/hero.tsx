import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/booking";
import { useBooking } from "./booking-context";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { requestBooking } = useBooking();
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container-lux grid items-center gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden />
            FDA-Cleared Technology • SoHo, New York
          </span>
          <h1 className="mt-7 font-display text-[2.6rem] leading-[1.04] text-foreground sm:text-6xl lg:text-[4.6rem]">
            Evidence-Based Aesthetic Dermatology for{" "}
            <em className="text-primary">Natural, Undetectable</em> Results.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            1-on-1 clinical consultations and precision aesthetic treatments led personally by Dr. Kavya Nair,
            MD (11+ Years Experience).
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              onClick={() => requestBooking()}
              className="h-13 rounded-full px-7 text-[15px] font-semibold shadow-gold"
            >
              Reserve Your Session <ArrowRight />
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="h-13 rounded-full border border-border px-7 text-[15px] text-foreground hover:bg-card hover:text-foreground"
            >
              <a href="#treatments">View Treatment Pricing</a>
            </Button>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              ["11+", "Years in practice"],
              ["4.9", "Patient rating"],
              ["0", "Sales staff"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-4xl tabular-nums text-foreground">{v}</dd>
                <dd className="mt-1 text-xs text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          className="relative lg:col-span-5"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease }}
        >
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[1.75rem] border border-border shadow-elevated lg:max-w-none">
            <img
              src={IMAGES.doctor}
              alt="Dr. Kavya Nair, board-certified dermatologist, in her white coat"
              className="size-full object-cover object-[50%_20%]"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-fade-bottom" aria-hidden />
            <div className="absolute inset-x-5 bottom-5">
              <p className="font-display text-2xl text-foreground">Dr. Kavya Nair, MD, FAAD</p>
              <p className="text-xs text-muted-foreground">Founder & Medical Director</p>
            </div>
          </div>
          <div className="absolute -left-2 top-8 flex items-center gap-2.5 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-elevated backdrop-blur sm:-left-6">
            <BadgeCheck className="size-5 text-primary" aria-hidden />
            <div>
              <p className="text-xs font-semibold text-foreground">Board-Certified Dermatologist</p>
              <p className="text-[11px] text-muted-foreground">American Board of Dermatology</p>
            </div>
          </div>
          <div className="absolute -right-2 top-1/2 flex items-center gap-2.5 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-elevated backdrop-blur sm:-right-5">
            <ShieldCheck className="size-5 text-primary" aria-hidden />
            <div>
              <p className="text-xs font-semibold text-foreground">Zero-Salesperson Guarantee</p>
              <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <Star className="size-3 fill-primary text-primary" aria-hidden /> 4.9 • 320+ patients
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
