import { useEffect, useState, type FormEvent } from "react";
import { CalendarDays, Check, X } from "lucide-react";
import { profile } from "../data/portfolio";
import { useModalDialog } from "../hooks/useModalDialog";

interface ScheduleDialogProps {
  onClose: () => void;
}

type SlotStatus = "loading" | "ready" | "error";
type SubmitStatus = "idle" | "submitting" | "done" | "error";
type BookingField = "name" | "email" | "date" | "time";
type BookingErrors = Partial<Record<BookingField, string>>;

interface BookingReceipt {
  id: string;
  date: string;
  time: string;
  email: string;
}

interface SlotsPayload {
  ok?: boolean;
  slots?: string[];
  closed?: boolean;
  error?: string;
}

interface BookingPayload {
  ok?: boolean;
  booking?: BookingReceipt;
  error?: string;
}

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const HORIZON_DAYS = 30;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const UNAVAILABLE = "booking-unavailable";
const unavailableMessage = () =>
  `Online booking is not available right now. Email ${profile.email} to arrange a call.`;

function istDate(offsetDays = 0) {
  return new Date(Date.now() + IST_OFFSET_MS + offsetDays * 86400000).toISOString().slice(0, 10);
}

function isSunday(date: string) {
  return new Date(`${date}T00:00:00Z`).getUTCDay() === 0;
}

function firstOpenDate() {
  for (let offset = 0; offset < 8; offset += 1) {
    const date = istDate(offset);
    if (!isSunday(date)) return date;
  }
  return istDate(0);
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function validate(values: { name: string; email: string; date: string; time: string }): BookingErrors {
  const errors: BookingErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please share your name.";
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.date) errors.date = "Pick a date.";
  else if (isSunday(values.date)) errors.date = "Pick a day from Monday to Saturday.";
  if (!values.time) errors.time = "Pick a time.";
  return errors;
}

export default function ScheduleDialog({ onClose }: ScheduleDialogProps) {
  const dialogRef = useModalDialog(onClose);
  const [date, setDate] = useState(firstOpenDate);
  const [slots, setSlots] = useState<string[]>([]);
  const [slotsClosed, setSlotsClosed] = useState(false);
  const [slotStatus, setSlotStatus] = useState<SlotStatus>("loading");
  const [slotError, setSlotError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [submitError, setSubmitError] = useState("");
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const today = istDate(0);
  const maxDate = istDate(HORIZON_DAYS);

  useEffect(() => {
    if (!date) return;
    let cancelled = false;
    setSlotStatus("loading");
    setSlotError("");
    setSlots([]);
    setTime("");

    fetch(`/api/slots?date=${encodeURIComponent(date)}`, { headers: { Accept: "application/json" } })
      .then(async (response) => {
        const data = (await response.json().catch(() => null)) as SlotsPayload | null;
        if (!response.ok || !data?.ok) throw new Error(data?.error ?? UNAVAILABLE);
        return data;
      })
      .then((data) => {
        if (cancelled) return;
        setSlots(data.slots ?? []);
        setSlotsClosed(!!data.closed);
        setSlotStatus("ready");
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setSlotStatus("error");
        const message = error instanceof Error ? error.message : "";
        setSlotError(!message || message === UNAVAILABLE || error instanceof TypeError ? unavailableMessage() : message);
      });

    return () => {
      cancelled = true;
    };
  }, [date, refreshKey]);

  const clearError = (field: BookingField) => {
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));
    if (submitStatus === "error") {
      setSubmitStatus("idle");
      setSubmitError("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitStatus === "submitting") return;

    const nextErrors = validate({ name, email, date, time });
    setErrors(nextErrors);
    const firstInvalid = (["date", "time", "name", "email"] as BookingField[]).find((field) => nextErrors[field]);
    if (firstInvalid) {
      const selector = firstInvalid === "time" ? 'input[name="booking-time"]' : `[name="booking-${firstInvalid}"]`;
      dialogRef.current?.querySelector<HTMLElement>(selector)?.focus();
      return;
    }

    setSubmitStatus("submitting");
    setSubmitError("");
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), date, time, topic: topic.trim() }),
      });
      const data = (await response.json().catch(() => null)) as BookingPayload | null;

      if (response.status === 409) {
        setSubmitStatus("error");
        setSubmitError(data?.error ?? "That slot was just booked. Pick another time.");
        setRefreshKey((value) => value + 1);
        return;
      }
      if (!response.ok || !data?.ok || !data.booking) {
        throw new Error(data?.error ?? UNAVAILABLE);
      }

      setReceipt(data.booking);
      setSubmitStatus("done");
    } catch (error) {
      setSubmitStatus("error");
      const message = error instanceof Error ? error.message : "";
      setSubmitError(
        error instanceof TypeError || !message || message === UNAVAILABLE ? unavailableMessage() : message,
      );
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog schedule-dialog"
      aria-labelledby="schedule-dialog-title"
      onClick={(event) => {
        if (event.target === event.currentTarget && submitStatus !== "submitting") dialogRef.current?.close();
      }}
    >
      <div className="project-dialog__panel schedule-dialog__panel">
        <button
          type="button"
          className="icon-btn project-dialog__close"
          aria-label="Close scheduling"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={20} strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="schedule-dialog__body">
          {receipt ? (
            <div className="schedule-done" role="status">
              <span className="schedule-done__icon" aria-hidden="true">
                <Check size={26} strokeWidth={2.4} />
              </span>
              <h2 id="schedule-dialog-title">Call booked.</h2>
              <p className="schedule-dialog__lead">
                Your 30-minute call is reserved for {formatDate(receipt.date)} at {receipt.time} IST under {receipt.email}.
              </p>
              <p className="schedule-dialog__note">
                Need a different time? Email{" "}
                <a href={`mailto:${profile.email}`}>{profile.email}</a>.
              </p>
              <button type="button" className="btn btn--primary" onClick={() => dialogRef.current?.close()}>
                Done
              </button>
            </div>
          ) : (
            <form className="schedule-form" noValidate onSubmit={handleSubmit}>
              <header className="schedule-dialog__head">
                <h2 id="schedule-dialog-title">Pick a time that works.</h2>
                <p className="schedule-dialog__lead">
                  30-minute calls, Monday to Saturday, 11:00 to 17:30 IST. Pick a date and an open slot.
                </p>
              </header>

              <div className="field">
                <label htmlFor="booking-date">Date</label>
                <input
                  id="booking-date"
                  name="booking-date"
                  type="date"
                  className={`field__control${errors.date ? " has-error" : ""}`}
                  min={today}
                  max={maxDate}
                  value={date}
                  aria-invalid={errors.date ? true : undefined}
                  aria-describedby={errors.date ? "booking-date-error" : undefined}
                  onChange={(event) => {
                    setDate(event.target.value);
                    clearError("date");
                    clearError("time");
                  }}
                />
                <p className="field__error" id="booking-date-error" aria-live="polite">
                  {errors.date ?? ""}
                </p>
              </div>

              <fieldset className="field field--slots">
                <legend>Time (IST)</legend>
                {slotStatus === "loading" && <p className="schedule-form__hint">Loading available times…</p>}
                {slotStatus === "error" && (
                  <p className="field__error" role="alert">
                    {slotError}
                  </p>
                )}
                {slotStatus === "ready" && slots.length === 0 && (
                  <p className="schedule-form__hint">
                    {slotsClosed
                      ? "No calls on Sunday. Pick another date."
                      : "No times left on this date. Try another day."}
                  </p>
                )}
                {slotStatus === "ready" && slots.length > 0 && (
                  <div className="slot-options">
                    {slots.map((slot) => (
                      <label key={slot} className="slot-option">
                        <input
                          type="radio"
                          name="booking-time"
                          value={slot}
                          checked={time === slot}
                          onChange={() => {
                            setTime(slot);
                            clearError("time");
                          }}
                        />
                        <span>{slot}</span>
                      </label>
                    ))}
                  </div>
                )}
                <p className="field__error" id="booking-time-error" aria-live="polite">
                  {errors.time ?? ""}
                </p>
              </fieldset>

              <div className="schedule-form__row">
                <div className="field">
                  <label htmlFor="booking-name">Your name</label>
                  <input
                    id="booking-name"
                    name="booking-name"
                    type="text"
                    autoComplete="name"
                    className={`field__control${errors.name ? " has-error" : ""}`}
                    placeholder="Your full name"
                    value={name}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "booking-name-error" : undefined}
                    onChange={(event) => {
                      setName(event.target.value);
                      clearError("name");
                    }}
                  />
                  <p className="field__error" id="booking-name-error" aria-live="polite">
                    {errors.name ?? ""}
                  </p>
                </div>

                <div className="field">
                  <label htmlFor="booking-email">Email</label>
                  <input
                    id="booking-email"
                    name="booking-email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    className={`field__control${errors.email ? " has-error" : ""}`}
                    placeholder="you@example.com"
                    value={email}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "booking-email-error" : undefined}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      clearError("email");
                    }}
                  />
                  <p className="field__error" id="booking-email-error" aria-live="polite">
                    {errors.email ?? ""}
                  </p>
                </div>
              </div>

              <div className="field">
                <label htmlFor="booking-topic">
                  Topic <span className="field__optional">(optional)</span>
                </label>
                <textarea
                  id="booking-topic"
                  name="booking-topic"
                  className="field__control"
                  rows={2}
                  maxLength={300}
                  placeholder="A short note on what you want to discuss"
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                />
              </div>

              <div className="schedule-form__foot">
                <button type="submit" className="btn btn--primary" disabled={submitStatus === "submitting"}>
                  {submitStatus === "submitting" ? "Booking…" : "Book the call"}
                  <CalendarDays size={18} strokeWidth={2} aria-hidden="true" />
                </button>
                <p className="contact-form__note">Times are in IST. Booking is free.</p>
              </div>

              <p
                className={`contact-form__status${submitStatus === "error" ? " is-error" : ""}`}
                role={submitStatus === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                {submitError}
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
