import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { format } from "date-fns";
import {
  CalendarDays, CalendarPlus, Check, ChevronDown, Clock, Loader2, Lock, MapPin, RotateCcw, ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  CLINIC, SKIN_CONCERNS, TREATMENTS, buildIcs, formatTimeLabel, formatUSD, getSlotsForDate, getTreatment,
  isDateBookable, startOfDay, validatePatient, type PatientForm, type SlotPeriod,
} from "@/lib/booking";
import { useBooking } from "./booking-context";

const PERIODS: SlotPeriod[] = ["Morning", "Afternoon", "Evening"];

function StepHeading({ n, title, done }: { n: number; title: string; done?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={cn(
          "flex size-7 items-center justify-center rounded-full border text-xs font-semibold tabular-nums",
          done ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground",
        )}
      >
        {done ? <Check className="size-3.5" /> : n}
      </span>
      <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-foreground">{title}</h3>
    </div>
  );
}

function ServiceSelector() {
  const { treatmentId, setTreatmentId } = useBooking();
  return (
    <div role="radiogroup" aria-label="Select a treatment" className="mt-5 grid gap-2.5">
      {TREATMENTS.map((t) => {
        const active = t.id === treatmentId;
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setTreatmentId(t.id)}
            className={cn(
              "flex min-h-14 w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-colors",
              active ? "border-primary bg-primary/10" : "border-border bg-background/40 hover:border-muted-foreground/40",
            )}
          >
            <span className={cn("flex size-4 shrink-0 items-center justify-center rounded-full border", active ? "border-primary" : "border-muted-foreground/50")}>
              {active && <span className="size-2 rounded-full bg-primary" />}
            </span>
            <span className="flex-1">
              <span className="block text-sm font-medium leading-snug text-foreground">{t.shortName}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">{t.durationMins} mins • {t.downtime}</span>
            </span>
            <span className="text-sm font-semibold tabular-nums text-foreground">{formatUSD(t.price)}</span>
          </button>
        );
      })}
    </div>
  );
}

function DateTimeMatrix() {
  const { date, setDate, time, setTime, now } = useBooking();
  const slots = useMemo(() => (date && now ? getSlotsForDate(date, now) : []), [date, now]);
  const open = slots.filter((s) => !s.booked).length;

  return (
    <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,320px)_1fr]">
      <div className="rounded-xl border border-border bg-background/40 p-3">
        {now ? (
          <Calendar
            mode="single"
            selected={date}
            onSelect={(d) => setDate(d ?? undefined)}
            disabled={(d) => !isDateBookable(d, now)}
            startMonth={startOfDay(now)}
            showOutsideDays={false}
            className="w-full bg-transparent p-1 [--cell-size:2.75rem] pointer-events-auto"
            classNames={{ root: "w-full", today: "rounded-md text-primary font-semibold" }}
          />
        ) : (
          <div className="h-[300px] animate-pulse rounded-lg bg-muted/40" />
        )}
        <p className="mt-2 px-2 pb-1 text-[11px] text-muted-foreground">Closed Sundays • New York time (ET)</p>
      </div>

      <div>
        {!date ? (
          <div className="flex h-full min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-border p-6 text-center">
            <CalendarDays className="size-6 text-muted-foreground" aria-hidden />
            <p className="mt-3 text-sm text-muted-foreground">Pick a date to see live availability.</p>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-foreground">{format(date, "EEEE, MMM d")}</p>
              <span className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[11px] tabular-nums text-muted-foreground">
                <span className={cn("size-1.5 rounded-full", open > 0 ? "animate-pulse bg-success" : "bg-destructive")} />
                {open} of {slots.length} open
              </span>
            </div>
            <div className="mt-4 space-y-5">
              {PERIODS.map((p) => {
                const group = slots.filter((s) => s.period === p);
                if (!group.length) return null;
                return (
                  <div key={p}>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{p}</p>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                      {group.map((s) => {
                        const selected = s.time === time;
                        return (
                          <button
                            key={s.time}
                            type="button"
                            disabled={s.booked}
                            aria-pressed={selected}
                            aria-label={`${s.label}${s.booked ? ", booked" : ""}`}
                            onClick={() => setTime(s.time)}
                            className={cn(
                              "min-h-11 rounded-lg border text-[13px] font-medium tabular-nums transition-colors",
                              selected && "border-primary bg-primary text-primary-foreground shadow-gold",
                              !selected && !s.booked && "border-border bg-background/40 text-foreground hover:border-primary/60",
                              s.booked && "cursor-not-allowed border-border/50 text-muted-foreground/50 line-through",
                            )}
                          >
                            {s.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
              {slots.length > 0 && open === 0 && (
                <p className="text-sm text-muted-foreground">Fully booked — please choose another day.</p>
              )}
            </div>
            <div className="mt-5 flex flex-wrap gap-4 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm border border-border" />Available</span>
              <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-primary" />Selected</span>
              <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm border border-border/50 bg-muted" />Booked</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SummaryRows() {
  const { treatmentId, date, time } = useBooking();
  const t = getTreatment(treatmentId);
  return (
    <dl className="divide-y divide-border text-sm">
      {[
        ["Treatment", t?.shortName ?? "—"],
        ["Duration", t ? `${t.durationMins} mins` : "—"],
        ["Date", date ? format(date, "EEE, MMM d, yyyy") : "Not selected"],
        ["Time", time ? `${formatTimeLabel(time)} ET` : "Not selected"],
        ["Location", CLINIC.address],
      ].map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 py-2.5">
          <dt className="text-muted-foreground">{k}</dt>
          <dd className="text-right tabular-nums text-foreground">{v}</dd>
        </div>
      ))}
      <div className="flex items-baseline justify-between gap-4 pt-3">
        <dt className="text-muted-foreground">Total due at visit</dt>
        <dd className="text-2xl font-semibold tabular-nums text-foreground">{t ? formatUSD(t.price) : "—"}</dd>
      </div>
    </dl>
  );
}

function LiveSummary() {
  const { treatmentId, time } = useBooking();
  const t = getTreatment(treatmentId);
  return (
    <>
      {/* Laptop: always open */}
      <div className="hidden rounded-xl border border-border bg-background/40 p-5 lg:block">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Live booking summary</p>
        <SummaryRows />
      </div>
      {/* Tablet & mobile: collapsible drawer */}
      <Collapsible className="rounded-xl border border-border bg-background/40 lg:hidden">
        <CollapsibleTrigger className="group flex min-h-14 w-full items-center justify-between gap-3 px-5 py-3 text-left">
          <span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Booking summary</span>
            <span className="mt-0.5 block text-sm text-foreground">
              {t?.shortName ?? "Select a treatment"}{time ? ` • ${formatTimeLabel(time)}` : ""}
            </span>
          </span>
          <span className="flex items-center gap-2 text-sm font-semibold tabular-nums text-foreground">
            {t ? formatUSD(t.price) : ""}
            <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
          </span>
        </CollapsibleTrigger>
        <CollapsibleContent className="px-5 pb-4">
          <SummaryRows />
        </CollapsibleContent>
      </Collapsible>
    </>
  );
}

function PatientFormPanel() {
  const { treatmentId, date, time, form, setForm, confirm } = useBooking();
  const [errors, setErrors] = useState<Partial<Record<keyof PatientForm, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const t = getTreatment(treatmentId);
  const ready = Boolean(t && date && time);

  const update = (k: keyof PatientForm, v: string) => {
    setForm({ ...form, [k]: v });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validatePatient(form);
    setErrors(errs);
    if (Object.keys(errs).length || !ready) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      confirm();
    }, 900);
  };

  const field = "h-12 rounded-lg border-input bg-background/60 text-[15px] text-foreground placeholder:text-muted-foreground/60";

  return (
    <form onSubmit={onSubmit} noValidate className="mt-5 grid gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="fullName" className="text-xs text-muted-foreground">Full name</Label>
        <Input id="fullName" autoComplete="name" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="Ava Chen" className={field} aria-invalid={!!errors.fullName} />
        {errors.fullName && <p className="text-xs text-destructive">{errors.fullName}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="email" className="text-xs text-muted-foreground">Email</Label>
          <Input id="email" type="email" autoComplete="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="ava@email.com" className={field} aria-invalid={!!errors.email} />
          {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="phone" className="text-xs text-muted-foreground">Mobile number</Label>
          <Input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="(212) 555-0101" className={field} aria-invalid={!!errors.phone} />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
        </div>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="concern" className="text-xs text-muted-foreground">Primary skin concern</Label>
        <Select value={form.concern} onValueChange={(v) => update("concern", v)}>
          <SelectTrigger id="concern" className={cn(field, "w-full")} aria-invalid={!!errors.concern}>
            <SelectValue placeholder="Select your main concern" />
          </SelectTrigger>
          <SelectContent>
            {SKIN_CONCERNS.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.concern && <p className="text-xs text-destructive">{errors.concern}</p>}
      </div>

      <p className="flex gap-2 text-xs leading-relaxed text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
        No advance payment required • Instant email & SMS confirmation • Free rescheduling up to 24 hrs.
      </p>

      <Button type="submit" disabled={!ready || submitting} className="h-13 rounded-full text-[15px] font-semibold shadow-gold">
        {submitting ? <Loader2 className="animate-spin" /> : <Lock />}
        {submitting ? "Confirming…" : `Confirm Appointment — ${t ? formatUSD(t.price) : ""}`}
      </Button>
      {!ready && (
        <p className="text-center text-xs text-muted-foreground">
          {!date ? "Choose a date to continue." : "Choose a time slot to continue."}
        </p>
      )}
    </form>
  );
}

function Confirmation() {
  const { treatmentId, date, time, form, reset } = useBooking();
  const t = getTreatment(treatmentId);
  if (!t || !date || !time) return null;

  const downloadIcs = () => {
    const blob = new Blob([buildIcs({ treatment: t, date, time, patientName: form.fullName })], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "lumina-appointment-LUM-8492.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      key="confirmed"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-2xl rounded-2xl border border-border bg-card p-6 md:p-10"
    >
      <div className="flex flex-col items-center text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-gold">
          <Check className="size-6" />
        </span>
        <h3 className="mt-5 font-display text-4xl text-foreground">You're booked, {form.fullName.split(" ")[0]}.</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Confirmation sent to <span className="text-foreground">{form.email}</span> and by SMS to{" "}
          <span className="tabular-nums text-foreground">{form.phone}</span>.
        </p>
      </div>

      <div className="mt-8 rounded-xl border border-border bg-background/50">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Reference ID</span>
          <span className="font-mono text-base font-semibold tracking-wider text-primary">{CLINIC.referenceId}</span>
        </div>
        <dl className="divide-y divide-border px-5 text-sm">
          <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Treatment</dt><dd className="text-right text-foreground">{t.name}</dd></div>
          <div className="flex justify-between gap-4 py-3"><dt className="flex items-center gap-1.5 text-muted-foreground"><CalendarDays className="size-3.5" />Date</dt><dd className="tabular-nums text-foreground">{format(date, "EEEE, MMMM d, yyyy")}</dd></div>
          <div className="flex justify-between gap-4 py-3"><dt className="flex items-center gap-1.5 text-muted-foreground"><Clock className="size-3.5" />Time</dt><dd className="tabular-nums text-foreground">{formatTimeLabel(time)} ET • {t.durationMins} mins</dd></div>
          <div className="flex justify-between gap-4 py-3"><dt className="flex items-center gap-1.5 text-muted-foreground"><MapPin className="size-3.5" />Clinic</dt><dd className="text-right text-foreground">{CLINIC.address}</dd></div>
          <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">Physician</dt><dd className="text-foreground">Dr. Kavya Nair, MD, FAAD</dd></div>
          <div className="flex items-baseline justify-between gap-4 py-4"><dt className="text-muted-foreground">Due at visit</dt><dd className="text-2xl font-semibold tabular-nums text-foreground">{formatUSD(t.price)}</dd></div>
        </dl>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Button onClick={downloadIcs} className="h-12 rounded-full font-semibold shadow-gold">
          <CalendarPlus /> Add to Calendar (.ics)
        </Button>
        <Button onClick={reset} variant="outline" className="h-12 rounded-full border-border bg-transparent text-foreground hover:bg-accent hover:text-foreground">
          <RotateCcw /> Book Another Session
        </Button>
      </div>
      <p className="mt-5 text-center text-xs text-muted-foreground">Free rescheduling up to 24 hrs before your visit.</p>
    </motion.div>
  );
}

export function BookingWorkstation() {
  const { confirmed, treatmentId, date, time } = useBooking();
  return (
    <AnimatePresence mode="wait">
      {confirmed ? (
        <Confirmation />
      ) : (
        <motion.div
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -8 }}
          className="grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-12"
        >
          <div className="space-y-10 p-5 md:p-8 lg:col-span-7 lg:border-r lg:border-border lg:p-10">
            <section aria-label="Step 1">
              <StepHeading n={1} title="Select treatment" done={!!treatmentId} />
              <ServiceSelector />
            </section>
            <section aria-label="Step 2">
              <StepHeading n={2} title="Date & time" done={!!date && !!time} />
              <DateTimeMatrix />
            </section>
          </div>
          <div className="border-t border-border p-5 md:p-8 lg:col-span-5 lg:border-t-0 lg:p-10">
            <div className="space-y-8 lg:sticky lg:top-28">
              <LiveSummary />
              <section aria-label="Step 3">
                <StepHeading n={3} title="Your details" />
                <PatientFormPanel />
              </section>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
