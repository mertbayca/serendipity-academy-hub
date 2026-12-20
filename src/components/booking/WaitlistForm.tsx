import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import type { CourseId, Lang } from '@/data/courses';
import { track } from '@/lib/track';

const copy = {
  en: {
    name: 'First name',
    email: 'Work email',
    submit: 'Notify me first',
    sending: 'Adding you…',
    privacy: 'We only use your email to tell you about this course. Unsubscribe anytime.',
    privacyLink: 'Privacy policy',
    successTitle: "You're on the list.",
    successBody: "We've sent you a confirmation. You'll hear about the next dates before anyone else.",
    error: 'Something went wrong. Please email us at office@innovators-serendipity.com.',
  },
  de: {
    name: 'Vorname',
    email: 'E-Mail',
    submit: 'Als Erste:r informiert werden',
    sending: 'Wird eingetragen…',
    privacy: 'Wir nutzen Ihre E-Mail nur für Informationen zu diesem Kurs. Abmeldung jederzeit möglich.',
    privacyLink: 'Datenschutz',
    successTitle: 'Sie stehen auf der Liste.',
    successBody: 'Wir haben Ihnen eine Bestätigung gesendet. Sie erfahren die neuen Termine vor allen anderen.',
    error: 'Das hat leider nicht geklappt. Bitte schreiben Sie uns an office@innovators-serendipity.com.',
  },
};

const WaitlistForm = ({ courseId, lang, accent }: { courseId: CourseId; lang: Lang; accent: string }) => {
  const t = copy[lang];
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus('sending');
    try {
      const response = await fetch('/api/course-waitlist.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          website: data.get('website'),
          course: courseId,
          lang,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || t.error);
      track('generate_lead', { course_id: courseId, lead_type: 'waitlist' });
      setStatus('done');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : t.error);
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <div className="rounded-2xl bg-emerald-50 p-6 text-center" role="status">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <p className="mt-3 text-lg font-bold text-slate-900">{t.successTitle}</p>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{t.successBody}</p>
      </div>
    );
  }

  return (
    <form id={`course-waitlist-${courseId}`} onSubmit={onSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">{t.name}</span>
          <input
            name="name"
            required
            maxLength={120}
            autoComplete="given-name"
            placeholder={t.name}
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white"
          />
        </label>
        <label className="block">
          <span className="sr-only">{t.email}</span>
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder={t.email}
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white"
          />
        </label>
      </div>
      {/* Honeypot, hidden from people */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button
        type="submit"
        disabled={status === 'sending'}
        data-cta={`waitlist_${courseId}`}
        className="flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold text-white shadow-lg transition hover:brightness-110 disabled:opacity-70"
        style={{ backgroundColor: accent }}
      >
        {status === 'sending' ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
        {status === 'sending' ? t.sending : t.submit}
        {status !== 'sending' ? <ArrowRight className="h-5 w-5" /> : null}
      </button>
      {status === 'error' && (
        <p className="text-sm font-medium text-red-600" role="alert">
          {message}
        </p>
      )}
      <p className="text-xs leading-relaxed text-slate-500">
        {t.privacy}{' '}
        <Link to="/datenschutz" className="underline underline-offset-2">
          {t.privacyLink}
        </Link>
      </p>
    </form>
  );
};

export default WaitlistForm;
