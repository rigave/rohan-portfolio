import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowDownRight, Award, CalendarDays, Download, Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";
import { contactEndpoint, phoneHref, profile, projectTypes } from "../data/portfolio";
import CertificatesDialog from "./CertificatesDialog";
import ScheduleDialog from "./ScheduleDialog";

type TextField = "name" | "email" | "other" | "message";
type FieldName = TextField | "projectTypes";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "mailto" | "error";

interface FormValues {
  name: string;
  email: string;
  projectTypes: string[];
  other: string;
  message: string;
}

const EMPTY_FORM: FormValues = { name: "", email: "", projectTypes: [], other: "", message: "" };

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please tell me your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.projectTypes.length === 0) errors.projectTypes = "Pick at least one project type.";
  if (values.projectTypes.includes("Other") && values.other.trim().length < 2) {
    errors.other = "Tell me what kind of project it is.";
  }
  if (values.message.trim().length < 10) errors.message = "Tell me a little more, at least 10 characters.";
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [certificatesOpen, setCertificatesOpen] = useState(false);
  const scheduleTriggerRef = useRef<HTMLButtonElement>(null);
  const certificatesTriggerRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<"schedule" | "certificates" | null>(null);

  const closeSchedule = useCallback(() => setScheduleOpen(false), []);
  const closeCertificates = useCallback(() => setCertificatesOpen(false), []);

  useEffect(() => {
    if (restoreFocus.current === "schedule" && !scheduleOpen) {
      restoreFocus.current = null;
      scheduleTriggerRef.current?.focus();
    } else if (restoreFocus.current === "certificates" && !certificatesOpen) {
      restoreFocus.current = null;
      certificatesTriggerRef.current?.focus();
    }
  }, [scheduleOpen, certificatesOpen]);

  const applyChange = (next: FormValues) => {
    setValues(next);
    setErrors((current) => {
      const shown = Object.keys(current) as FieldName[];
      if (shown.length === 0) return current;
      const nextErrors = validate(next);
      const updated: Errors = {};
      shown.forEach((key) => {
        if (nextErrors[key]) updated[key] = nextErrors[key];
      });
      return updated;
    });
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  const updateText = (field: TextField, value: string) => {
    applyChange({ ...values, [field]: value });
  };

  const toggleType = (type: string) => {
    const selected = values.projectTypes.includes(type);
    const nextTypes = selected
      ? values.projectTypes.filter((item) => item !== type)
      : [...values.projectTypes, type];
    applyChange({
      ...values,
      projectTypes: nextTypes,
      other: nextTypes.includes("Other") ? values.other : "",
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const first = (Object.keys(nextErrors) as FieldName[])[0];
    if (first) {
      const selector = first === "projectTypes" ? 'input[name="projectTypes"]' : `[name="${first}"]`;
      formRef.current?.querySelector<HTMLElement>(selector)?.focus();
      setStatus("idle");
      return;
    }

    const typeLabels = values.projectTypes.map((type) =>
      type === "Other" ? `Other: ${values.other.trim()}` : type,
    );

    if (!contactEndpoint) {
      const subject = encodeURIComponent(`Project enquiry from ${values.name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nProject type: ${typeLabels.join(", ")}\n\n${values.message.trim()}`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          projectTypes: values.projectTypes,
          other: values.projectTypes.includes("Other") ? values.other.trim() : "",
          message: values.message.trim(),
        }),
      });
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      setStatus("sent");
      setValues(EMPTY_FORM);
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  const statusText: Record<Status, string> = {
    idle: "",
    sending: "Sending your message…",
    sent: "Message sent. I’ll reply to the email address you shared.",
    mailto: "Your email app should open with everything filled in. Nothing is sent from this page until you press send there.",
    error: "That didn’t go through. Please try again, or email me directly at the address on this page.",
  };

  const fieldProps = (field: TextField) => ({
    name: field,
    id: field === "other" ? "contact-other" : `contact-${field}`,
    value: values[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    className: `field__control${errors[field] ? " has-error" : ""}`,
  });

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__copy" data-reveal>
          <h2 id="contact-title">Let’s work together on your next project.</h2>
          <p className="contact__lead">
            Have a project in mind? Let’s connect.
          </p>

          <ul className="contact__details">
            <li>
              <Mail size={20} strokeWidth={2} aria-hidden="true" />
              <span>
                <span className="contact__label">Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </span>
            </li>
            <li>
              <Phone size={20} strokeWidth={2} aria-hidden="true" />
              <span>
                <span className="contact__label">Phone</span>
                <a href={phoneHref}>{profile.phone}</a>
              </span>
            </li>
            <li>
              <MapPin size={20} strokeWidth={2} aria-hidden="true" />
              <span>
                <span className="contact__label">Location</span>
                {profile.shortLocation}
              </span>
            </li>
            <li>
              <Sparkles size={20} strokeWidth={2} aria-hidden="true" />
              <span>
                <span className="contact__label">Availability</span>
                {profile.availability}
              </span>
            </li>
          </ul>

          <div className="contact__links">
            <button
              ref={scheduleTriggerRef}
              type="button"
              className="contact__link-btn"
              aria-haspopup="dialog"
              onClick={() => {
                restoreFocus.current = "schedule";
                setScheduleOpen(true);
              }}
            >
              <CalendarDays size={18} strokeWidth={2} aria-hidden="true" />
              Schedule a call
            </button>
            <button
              ref={certificatesTriggerRef}
              type="button"
              className="contact__link-btn"
              aria-haspopup="dialog"
              onClick={() => {
                restoreFocus.current = "certificates";
                setCertificatesOpen(true);
              }}
            >
              <Award size={18} strokeWidth={2} aria-hidden="true" />
              Certificates
            </button>
            <a href="#work">
              <ArrowDownRight size={18} strokeWidth={2} aria-hidden="true" />
              View portfolio
            </a>
            <a href="/Rohan_Igave_CV.pdf" download="Rohan_Igave_CV.pdf">
              <Download size={18} strokeWidth={2} aria-hidden="true" />
              Download resume
            </a>
          </div>
        </div>

        <form
          ref={formRef}
          className="contact-form"
          noValidate
          onSubmit={handleSubmit}
          aria-labelledby="contact-form-title"
          data-reveal
        >
          <h3 id="contact-form-title">Start a project</h3>

          <div className="contact-form__row">
            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <input
                {...fieldProps("name")}
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                onChange={(event) => updateText("name", event.target.value)}
              />
              <p className="field__error" id="contact-name-error" aria-live="polite">
                {errors.name ?? ""}
              </p>
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input
                {...fieldProps("email")}
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                onChange={(event) => updateText("email", event.target.value)}
              />
              <p className="field__error" id="contact-email-error" aria-live="polite">
                {errors.email ?? ""}
              </p>
            </div>
          </div>

          <fieldset className="field field--types">
            <legend>Project type</legend>
            <div className="type-options">
              {projectTypes.map((type) => (
                <label key={type} className="type-option">
                  <input
                    type="checkbox"
                    name="projectTypes"
                    value={type}
                    checked={values.projectTypes.includes(type)}
                    aria-invalid={errors.projectTypes ? true : undefined}
                    onChange={() => toggleType(type)}
                  />
                  <span>{type}</span>
                </label>
              ))}
            </div>

            {values.projectTypes.includes("Other") && (
              <div className="field field--other">
                <label htmlFor="contact-other">What do you have in mind?</label>
                <input
                  {...fieldProps("other")}
                  type="text"
                  autoComplete="off"
                  placeholder="Describe the project in a few words"
                  onChange={(event) => updateText("other", event.target.value)}
                />
                <p className="field__error" id="contact-other-error" aria-live="polite">
                  {errors.other ?? ""}
                </p>
              </div>
            )}

            <p className="field__error" id="contact-projectTypes-error" aria-live="polite">
              {errors.projectTypes ?? ""}
            </p>
          </fieldset>

          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              {...fieldProps("message")}
              rows={4}
              placeholder="What are you making, who is it for, and when do you need it?"
              onChange={(event) => updateText("message", event.target.value)}
            />
            <p className="field__error" id="contact-message-error" aria-live="polite">
              {errors.message ?? ""}
            </p>
          </div>

          <div className="contact-form__foot">
            <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
              <Send size={18} strokeWidth={2} aria-hidden="true" />
            </button>
            <p className="contact-form__note">
              {contactEndpoint
                ? "Goes straight to my inbox."
                : "Opens your email app. Nothing sends from this page."}
            </p>
          </div>

          <p
            className={`contact-form__status${status === "error" ? " is-error" : ""}${status === "sent" ? " is-sent" : ""}`}
            role={status === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            {statusText[status]}
          </p>
        </form>
      </div>

      {scheduleOpen && <ScheduleDialog onClose={closeSchedule} />}
      {certificatesOpen && <CertificatesDialog onClose={closeCertificates} />}
    </section>
  );
}
