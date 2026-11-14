import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useBooking } from "./booking-context";
import { Eyebrow, Reveal } from "./reveal";

const FAQS = [
  {
    q: "Will I look 'done' or overfilled?",
    a: "No. Dr. Nair micro-doses and maps every treatment to your facial anatomy. If a treatment would change how you look rather than how your skin looks, she will tell you — and often recommend doing less.",
  },
  {
    q: "Are there any hidden fees or packages?",
    a: "The USD price on the menu is the full physician fee. There are no mandatory packages, no product upsells at checkout and no advance payment to book. Your $150 consultation fee is credited toward any procedure.",
  },
  {
    q: "Does it hurt, and how much downtime should I plan for?",
    a: "Most patients describe PicoSure and micro-Botox as a quick snapping or pinch sensation; topical numbing is offered. HydraFacial, PicoSure and the VISIA consult have zero downtime. Micro-Botox may leave tiny marks for a few hours.",
  },
  {
    q: "Who actually performs my treatment?",
    a: "Dr. Kavya Nair personally performs every procedure. Lumina has no sales staff and no non-physician injectors — your consultation, treatment and follow-up are all with the same doctor.",
  },
];

export function Faq() {
  const { requestBooking } = useBooking();
  return (
    <section id="faq" className="border-t border-border py-14 md:py-20 lg:py-28">
      <div className="container-lux grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <Eyebrow>Before you book</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-5xl">Questions, answered plainly.</h2>
          <p className="mt-4 text-muted-foreground">Still unsure? Book the consultation — it's credited toward any procedure.</p>
          <Button onClick={() => requestBooking("visia-consult")} className="mt-7 h-12 rounded-full px-6 font-semibold shadow-gold">
            Reserve a Consultation
          </Button>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <Accordion type="single" collapsible defaultValue="item-0" className="rounded-2xl border border-border bg-card px-6 md:px-8">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-border last:border-b-0">
                <AccordionTrigger className="py-6 text-left font-display text-xl text-foreground hover:no-underline md:text-2xl">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-[15px] leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
