import { useCourse, BOOKING_ANCHOR, scrollToBooking } from "./useCourses";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Lock,
  Mail,
  Sparkles,
  Users,
} from "lucide-react";
import {
  cohortRange,
  CourseId,
  formatPrice,
  getAvailability,
  nextCohortText,
  Lang,
} from "@/data/courses";
import { trackCheckoutIntent } from "@/lib/track";
import WaitlistForm from "./WaitlistForm";
import CohortSchedule from "./CohortSchedule";

const copy = {
  en: {
    open: "Booking open",
    joinTitle: (label: string) => `Join the ${label} cohort`,
    waitTitle: "Be first in line for the next cohort",
    startsIn: (weeks: number) =>
      weeks === 1 ? "Starts next week" : `Starts in ${weeks} weeks`,
    reserve: "Reserve your place",
    per: "per participant",
    was: "Regular price",
    secure: "Secure checkout via ThriveCart",
    confirm: "Instant confirmation by email",
    smallGroup: "Live online, join from anywhere",
    waitHeading: "Get the dates first",
    waitBody:
      "Join the waitlist and we will email you the moment the next cohort opens, before it is announced publicly.",
    team: "Booking for a team?",
    teamLink: "Ask about a private cohort",
    ask: "Ask us",
    included: "What's included",
  },
  de: {
    open: "Buchung offen",
    joinTitle: (label: string) => `Jetzt für ${label} anmelden`,
    waitTitle: "Sichern Sie sich den ersten Platz in der nächsten Kohorte",
    startsIn: (weeks: number) =>
      weeks === 1 ? "Start nächste Woche" : `Start in ${weeks} Wochen`,
    reserve: "Platz reservieren",
    per: "pro Person",
    was: "Regulärer Preis",
    secure: "Sicherer Checkout über ThriveCart",
    confirm: "Sofortige Bestätigung per E-Mail",
    smallGroup: "Live online, von überall aus teilnehmen",
    waitHeading: "Termine als Erste:r erfahren",
    waitBody:
      "Tragen Sie sich in die Warteliste ein. Wir informieren Sie, sobald die nächste Kohorte öffnet, noch vor der öffentlichen Ankündigung.",
    team: "Buchung für ein Team?",
    teamLink: "Private Kohorte anfragen",
    ask: "Fragen Sie uns",
    included: "Das ist enthalten",
  },
};

const mailto = (subject: string) =>
  `mailto:office@innovators-serendipity.com?subject=${encodeURIComponent(subject)}`;

const CourseBookingPanel = ({
  courseId,
  lang = "en",
  includes,
  includesTitle,
}: {
  courseId: CourseId;
  lang?: Lang;
  includes?: string[];
  includesTitle?: string;
}) => {
  const t = copy[lang];
  const course = useCourse(courseId);
  const availability = getAvailability(course);
  const isOpen = availability.mode === "open";
  const location = useLocation();

  // Links like /ai-course#book land here (React Router does not scroll to hashes on its own).
  useEffect(() => {
    if (location.hash !== `#${BOOKING_ANCHOR}`) return;
    const timer = setTimeout(scrollToBooking, 150);
    return () => clearTimeout(timer);
  }, [location.hash]);

  if (course.status === 'pending') {
    return <section id={BOOKING_ANCHOR} tabIndex={-1} className="scroll-mt-14 bg-slate-900 p-12 text-center text-white">
      <h2>{lang === 'de' ? 'Termine und Anmeldung' : 'Dates and registration'}</h2>
      <a className="underline" href="mailto:office@innovators-serendipity.com">office@innovators-serendipity.com</a>
    </section>;
  }

  const title = course.title[lang];
  const accent = `var(--course-accent, ${course.accent})`;
  const extraNote = course.extraNote?.[lang];

  return (
    <section
      id={BOOKING_ANCHOR}
      tabIndex={-1}
      aria-label={isOpen ? t.reserve : t.waitHeading}
      className="relative scroll-mt-14 overflow-hidden bg-[var(--course-ink,#0b1f33)] py-16 text-white md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full opacity-30 blur-3xl"
        style={{ background: accent }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-full bg-white/5 blur-3xl"
      />

      <div className="course-width relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Left: why and what */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold backdrop-blur">
              <span
                className={`h-2 w-2 rounded-full ${isOpen ? "bg-emerald-400" : "bg-amber-300"}`}
              />
              {isOpen ? t.open : nextCohortText(course,lang)}
            </span>
            <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
              {isOpen && availability.cohort
                ? t.joinTitle(availability.cohort.label[lang])
                : t.waitTitle}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/75">
              <span className="font-semibold text-white">{title}.</span>{" "}
              {course.tagline[lang]}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5 text-sm">
              {isOpen && availability.cohort && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2">
                  <CalendarDays className="h-4 w-4 text-[var(--course-light)]" />
                  {cohortRange(availability.cohort, lang)}
                </span>
              )}
              {isOpen && availability.cohort && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2">
                  <Clock3 className="h-4 w-4 text-[var(--course-light)]" />
                  {availability.cohort.rhythm[lang]}
                </span>
              )}
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2">
                <Users className="h-4 w-4 text-[var(--course-light)]" />
                {course.format[lang]}
              </span>
            </div>

            <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-[var(--course-light)]">
              {includesTitle ?? t.included}
            </p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {(includes ?? course.includes[lang]).map((item) => (
                <li key={item} className="flex gap-2.5 text-white/85">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--course-light)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

          </div>

          {/* Right: the ticket */}
          <div className="max-lg:order-first rounded-[2rem] bg-white p-5 sm:p-7 text-slate-900 shadow-2xl shadow-black/30 md:p-9">
            {isOpen && course.price && course.checkoutUrl ? (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p
                      className="text-xs font-bold uppercase tracking-[0.18em]"
                      style={{ color: accent }}
                    >
                      {availability.cohort
                        ? cohortRange(availability.cohort, lang)
                        : ""}
                    </p>
                    <div className="mt-3 flex flex-wrap items-end gap-2">
                      <span className="text-5xl font-black tracking-tight">
                        {formatPrice(course.price.amount, lang)}
                      </span>
                      <span className="pb-1.5 text-sm text-slate-500">
                        {t.per}
                      </span>
                    </div>
                    {course.price.note && (
                      <p className="mt-1 text-sm text-slate-500">
                        {course.price.note[lang]}
                      </p>
                    )}
                    {course.price.compareAt && (
                      <p className="mt-1 text-sm text-slate-500">
                        {t.was}:{" "}
                        <span className="line-through">
                          {formatPrice(course.price.compareAt, lang)}
                        </span>
                      </p>
                    )}
                  </div>
                  {availability.weeksToStart && (
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900">
                      <Sparkles className="h-3.5 w-3.5" />
                      {t.startsIn(availability.weeksToStart)}
                    </span>
                  )}
                </div>

                <a
                  href={course.checkoutUrl}
                  data-cta={`checkout_${course.id}`}
                  onClick={() =>
                    trackCheckoutIntent({
                      value: course.price!.amount,
                      item_id: course.id,
                      cta: `booking_panel_${course.id}`,
                    })
                  }
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-full px-3 py-4 text-center text-base sm:text-lg font-bold text-white shadow-lg transition hover:brightness-110"
                  style={{ backgroundColor: accent }}
                >
                  {t.reserve} · {formatPrice(course.price.amount, lang)}
                  <ArrowRight className="h-5 w-5" />
                </a>

                <ul className="mt-5 space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2.5">
                    <Lock className="h-4 w-4 text-slate-400" /> {t.secure}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-slate-400" /> {t.confirm}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Users className="h-4 w-4 text-slate-400" /> {t.smallGroup}
                  </li>
                </ul>

                {extraNote && (
                <p className="mt-5 text-sm text-slate-600">
                  {extraNote}{' '}
                  {!availability.cohort?.sessions.some((session) => session.single) && (
                    <a href={mailto(`${title}: single module`)} className="font-semibold underline underline-offset-2">
                      {t.ask}
                    </a>
                  )}
                </p>
              )}
              </>
            ) : (
              <>
                <p
                  className="text-xs font-bold uppercase tracking-[0.18em]"
                  style={{ color: accent }}
                >
                  {nextCohortText(course,lang)}
                </p>
                <h3 className="mt-3 text-2xl font-black">{t.waitHeading}</h3>
                <p className="mt-2 mb-6 leading-relaxed text-slate-600">
                  {t.waitBody}
                </p>
                <WaitlistForm
                  courseId={course.id}
                  lang={lang}
                  accent={accent}
                />
              </>
            )}

            <div className="mt-7 border-t border-slate-100 pt-5 text-sm text-slate-600">
              {t.team}{" "}
              <a
                href={mailto(`${title}: team booking`)}
                className="font-semibold text-slate-900 underline underline-offset-2"
              >
                {t.teamLink}
              </a>
            </div>
          </div>
        </div>

        {isOpen && availability.cohort && (
          <CohortSchedule
            cohort={availability.cohort}
            accent={accent}
            lang={lang}
            courseId={course.id}
          />
        )}
      </div>
    </section>
  );
};

export default CourseBookingPanel;
