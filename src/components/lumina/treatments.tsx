import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CATEGORY_TABS, TREATMENTS, formatUSD } from "@/lib/booking";
import { useBooking } from "./booking-context";
import { Eyebrow, Reveal } from "./reveal";

export function Treatments() {
  const { requestBooking } = useBooking();
  const [tab, setTab] = useState<string>("all");
  const list = TREATMENTS.filter((t) => tab === "all" || t.category === tab);

  return (
    <section id="treatments" className="scroll-mt-20 border-t border-border py-14 md:py-20 lg:py-28">
      <div className="container-lux">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Transparent Pricing • USD</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-5xl">
              One honest menu. No packages, no pressure.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Every price is the full physician fee. Choose a treatment to pre-load it into the scheduler.
            </p>
          </div>
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="h-auto flex-wrap justify-start gap-1 rounded-full border border-border bg-card p-1">
              {CATEGORY_TABS.map((c) => (
                <TabsTrigger
                  key={c.value}
                  value={c.value}
                  className="min-h-10 rounded-full px-4 text-[13px] text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {c.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </Reveal>

        <motion.div layout className="mt-12 grid gap-5 md:grid-cols-2 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {list.map((t) => (
              <motion.article
                layout
                key={t.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card sm:flex-row"
              >
                <div className="relative h-48 shrink-0 overflow-hidden sm:h-auto sm:w-44 lg:w-52">
                  <img
                    src={t.image}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="gap-1 rounded-full border-border font-normal text-muted-foreground">
                      <Clock className="size-3" aria-hidden /> {t.durationMins} Mins
                    </Badge>
                    <Badge
                      variant="outline"
                      className="gap-1 rounded-full border-border font-normal text-muted-foreground"
                    >
                      <Sparkles className="size-3" aria-hidden /> {t.downtime}
                    </Badge>
                  </div>
                  <h3 className="mt-4 font-display text-2xl leading-snug text-foreground">{t.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.description}</p>
                  {t.note && <p className="mt-3 text-xs font-medium text-primary">{t.note}</p>}
                  <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                    <p className="text-3xl font-semibold tabular-nums text-foreground">{formatUSD(t.price)}</p>
                    <Button
                      onClick={() => requestBooking(t.id)}
                      variant="outline"
                      className="h-11 rounded-full border-primary/50 bg-transparent px-5 text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      Select & Schedule <ArrowUpRight />
                    </Button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
