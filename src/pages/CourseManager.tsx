import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, CalendarDays, Check, Clock, LockKeyhole, LogOut, Save } from 'lucide-react';
import logo from '../../assets/isalogo.png';
import {
  CourseId,
  createCourses,
  formatPrice,
  getAvailability,
  nextCohortText,
  programmes,
} from '@/data/courses';
import {
  CourseSettings,
  Snapshot,
  isPreview,
  publishCourse,
  resetPreview,
  unlockEditor,
  validateSettings,
  zurichDay,
} from '@/data/courseSettings';

const statuses = { open: 'Booking open', waitlist: 'Waitlist', sold_out: 'Sold out' };
const input =
  'mt-1.5 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base font-normal text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-100';
const primary =
  'inline-flex justify-center items-center gap-2 rounded-lg bg-[#065baa] px-5 py-3 text-sm font-semibold text-white hover:bg-[#054985] disabled:opacity-50';
const secondary =
  'inline-flex items-center gap-1.5 text-sm font-semibold text-sky-800 hover:underline disabled:text-slate-400 disabled:no-underline';
const heading = 'mb-4 text-lg font-bold tracking-tight';
const panel = 'rounded-2xl border border-slate-200 bg-white p-5 sm:p-7';
const errorMessage = (e: unknown) =>
  e instanceof Error ? e.message : 'Unable to connect to the course service.';

function Price({
  label,
  value,
  change,
}: {
  label: string;
  value?: number | null;
  change: (n: number | null) => void;
}) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <span className="relative block">
        <span className="absolute left-3 top-3 text-slate-500">€</span>
        <input
          type="number"
          aria-label={label}
          min="0.01"
          max="1000000"
          step="0.01"
          placeholder="—"
          value={value ?? ''}
          onChange={(e) => change(e.target.value === '' ? null : Number(e.target.value))}
          className={input + ' pl-8'}
        />
      </span>
    </label>
  );
}

function Editor({ initial, access, onLock }: { initial: Snapshot; access: string; onLock: () => void }) {
  const [saved, setSaved] = useState(initial);
  const [id, setId] = useState<CourseId>('resilience');
  const [draft, setDraft] = useState<CourseSettings>(initial.courses.resilience);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const courses = createCourses(saved.courses);
  const course = programmes.find((c) => c.id === id)!;
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved.courses[id]);
  const problem = validateSettings(id, draft);
  const expired = draft.status === 'open' && draft.sessions[0].date && draft.sessions[0].date <= zurichDay();
  const safeToLeave = () => !dirty || window.confirm('Discard unsaved changes?');

  useEffect(() => {
    if (!dirty) return;
    function warn(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = '';
    }
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  function update(change: Partial<CourseSettings>) {
    setDraft((prev) => ({ ...prev, ...change }));
    setError('');
    setNotice('');
  }
  function updateSession(index: number, change: Partial<CourseSettings['sessions'][number]>) {
    update({ sessions: draft.sessions.map((s, i) => (i === index ? { ...s, ...change } : s)) });
  }
  function fillDates() {
    const first = draft.sessions[0];
    update({
      sessions: draft.sessions.map((s, i) => {
        const day = new Date(first.date + 'T12:00:00Z');
        day.setUTCDate(day.getUTCDate() + 7 * i);
        return { ...s, date: day.toISOString().slice(0, 10), time: first.time };
      }),
    });
  }
  async function save(event: FormEvent) {
    event.preventDefault();
    if (!dirty || busy) return;
    if (problem) {
      setError(problem);
      return;
    }
    setBusy(true);
    setError('');
    try {
      const result = await publishCourse(access, id, draft, saved.revision);
      setSaved(result);
      setDraft(result.courses[id]);
      setNotice(isPreview ? 'Preview saved for this browser.' : 'Published to the website.');
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <img src={logo} className="w-20 sm:w-36" alt="Innovators Serendipity Academy" />
          <div className="flex gap-3 sm:gap-5">
            <a className={secondary} target="_blank" rel="noreferrer" href="/courses">
              Catalogue <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              className={secondary}
              disabled={busy}
              onClick={() => {
                if (safeToLeave()) {
                  if (isPreview) resetPreview();
                  onLock();
                }
              }}
            >
              <LogOut size={16} />
              {isPreview ? 'Reset preview' : 'Sign out'}
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 pb-8 sm:px-8">
        <div className="py-7 sm:py-10">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Course management</h1>
          <p className="mt-2 text-slate-600">
            {isPreview
              ? 'Local preview. Changes apply only in this browser.'
              : 'Changes apply to the homepage, catalogue, calendar and course pages in both languages.'}
          </p>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="grid gap-2 sm:grid-cols-2 lg:sticky lg:top-5 lg:grid-cols-1" aria-label="Courses">
            {courses.map((item) => {
              const open = getAvailability(item).mode === 'open';
              const selected = item.id === id;
              return (
                <button
                  type="button"
                  key={item.id}
                  aria-pressed={selected}
                  disabled={busy}
                  onClick={() => {
                    if (selected || !safeToLeave()) return;
                    setId(item.id);
                    setDraft(saved.courses[item.id]);
                    setError('');
                    setNotice('');
                  }}
                  className={
                    'flex w-full items-start gap-3 rounded-xl border p-4 text-left transition ' +
                    (selected
                      ? 'border-sky-600 bg-sky-50 ring-1 ring-sky-600'
                      : 'border-slate-200 bg-white hover:border-sky-400')
                  }
                >
                  <img
                    className="h-10 w-10 shrink-0 rounded-full object-cover object-top"
                    src={item.instructor.photo}
                    alt=""
                  />
                  <div>
                    <div className="text-sm font-bold">{item.title.en}</div>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      <span
                        className={
                          'h-2 w-2 rounded-full ' +
                          (open
                            ? 'bg-emerald-600'
                            : item.status === 'sold_out'
                              ? 'bg-rose-600'
                              : 'bg-amber-500')
                        }
                      />
                      {open
                        ? statuses.open + ' · ' + formatPrice(item.price!.amount, 'en')
                        : item.status === 'sold_out'
                          ? statuses.sold_out
                          : statuses.waitlist}
                    </div>
                    {open && <div className="mt-1 text-xs text-slate-600">{nextCohortText(item, 'en')}</div>}
                  </div>
                </button>
              );
            })}
          </aside>
          <form onSubmit={save} className="min-w-0" data-no-track data-clarity-mask="true">
            <fieldset disabled={busy} className="min-w-0 space-y-5">
              <section className={panel}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">{course.title.en}</h2>
                    <p className="mt-1 text-sm text-slate-600">{course.instructor.name}</p>
                  </div>
                  <a className={secondary} href={course.path.en} target="_blank" rel="noreferrer">
                    View course <ArrowUpRight size={16} />
                  </a>
                </div>
                <fieldset className="mt-6">
                  <legend className="mb-2 text-sm font-semibold">Availability</legend>
                  <div className="flex flex-wrap gap-2">
                    {(Object.keys(statuses) as CourseSettings['status'][]).map((status) => (
                      <label
                        key={status}
                        className={
                          'flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium ' +
                          (draft.status === status
                            ? 'border-sky-600 bg-sky-50 text-sky-900'
                            : 'border-slate-300')
                        }
                      >
                        <input
                          type="radio"
                          className="accent-sky-700"
                          name="status"
                          checked={draft.status === status}
                          onChange={() => update({ status })}
                        />
                        {statuses[status]}
                      </label>
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    {expired
                      ? 'The first session has passed. Visitors see the waitlist until you set new dates.'
                      : draft.status === 'open'
                        ? 'Booking closes at midnight in Zurich on the first session date.'
                        : 'Visitors can join the waitlist. Your schedule and prices stay saved.'}
                  </p>
                </fieldset>
              </section>
              <section className={panel}>
                <h3 className={heading}>Pricing &amp; checkout</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Price label="Programme price" value={draft.price} change={(price) => update({ price })} />
                  <Price
                    label="Regular price (optional)"
                    value={draft.compareAt}
                    change={(compareAt) => update({ compareAt })}
                  />
                  {id === 'resilience' && (
                    <>
                      <Price
                        label="Private team price"
                        value={draft.teamPrice}
                        change={(teamPrice) => update({ teamPrice })}
                      />
                      <Price
                        label="Custom programme from"
                        value={draft.customPrice}
                        change={(customPrice) => update({ customPrice })}
                      />
                    </>
                  )}
                </div>
                <label className="mt-5 block text-sm font-semibold">
                  ThriveCart checkout URL
                  <input
                    type="url"
                    className={input + ' text-sm'}
                    value={draft.checkoutUrl}
                    onChange={(e) => update({ checkoutUrl: e.target.value.trim() })}
                    placeholder="https://innovators-serendipity-academy.thrivecart.com/…"
                  />
                </label>
                <p className="mt-2 text-sm text-slate-600">
                  Prices here update the website. Match the product and amount in ThriveCart before opening
                  bookings.
                </p>
              </section>
              <section className={panel}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold">Session dates</h3>
                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                      <Clock size={15} />
                      60 minutes · Zurich local time
                    </p>
                  </div>
                  <button
                    type="button"
                    className={secondary}
                    disabled={!draft.sessions[0].date || !draft.sessions[0].time}
                    onClick={fillDates}
                  >
                    <CalendarDays size={16} />
                    Repeat first slot weekly
                  </button>
                </div>
                <div className="mt-4 divide-y">
                  {draft.sessions.map((row, i) => (
                    <div
                      className="grid grid-cols-[1.25fr_1fr] items-center gap-3 py-4 sm:grid-cols-[1fr_166px_122px]"
                      key={i}
                    >
                      <div className="col-span-2 flex items-start gap-3 text-sm font-semibold sm:col-span-1">
                        <span className="text-sky-700">0{i + 1}</span>
                        {course.sessionTitles[i].en}
                      </div>
                      <label className="min-w-0 text-xs text-slate-600">
                        Date
                        <input
                          className={input + ' px-1 text-sm sm:px-2'}
                          type="date"
                          aria-label={'Session ' + (i + 1) + ' date'}
                          value={row.date}
                          onChange={(e) => updateSession(i, { date: e.target.value })}
                        />
                      </label>
                      <label className="min-w-0 text-xs text-slate-600">
                        Start time
                        <input
                          className={input + ' px-1 text-sm sm:px-2'}
                          type="time"
                          max="22:59"
                          aria-label={'Session ' + (i + 1) + ' time'}
                          value={row.time}
                          onChange={(e) => updateSession(i, { time: e.target.value })}
                        />
                      </label>
                    </div>
                  ))}
                </div>
                {id === 'innovation' && (
                  <details className="border-t pt-5" key={id}>
                    <summary className="cursor-pointer font-semibold text-sky-800">
                      Individual session bookings{' '}
                      {draft.sessionPrice ? ' · ' + formatPrice(draft.sessionPrice, 'en') : ''}
                    </summary>
                    <p className="my-3 text-sm text-slate-600">
                      Clear a session’s link to disable its individual booking button.
                    </p>
                    <Price
                      label="Price per session"
                      value={draft.sessionPrice}
                      change={(sessionPrice) => update({ sessionPrice })}
                    />
                    {draft.sessions.map((s, i) => (
                      <label key={i} className="mt-4 block text-sm font-semibold">
                        Module {i + 1} checkout URL
                        <input
                          className={input + ' text-sm'}
                          type="url"
                          value={s.checkoutUrl}
                          onChange={(e) => updateSession(i, { checkoutUrl: e.target.value.trim() })}
                        />
                      </label>
                    ))}
                  </details>
                )}
              </section>
            </fieldset>
            <div
              className={
                'bottom-0 mt-5 flex flex-wrap items-center justify-end gap-3 rounded-xl border bg-white p-4 shadow-lg ' +
                (dirty ? 'sticky' : '')
              }
            >
              <div className="mr-auto text-sm text-slate-600" aria-live="polite">
                {error || (dirty && problem) ? (
                  <span role="alert" className="text-red-700">
                    {error || problem}
                  </span>
                ) : notice ? (
                  <span className="flex items-center gap-2 text-emerald-700">
                    <Check size={16} />
                    {notice}
                  </span>
                ) : dirty ? (
                  'Unsaved changes'
                ) : (
                  'All changes saved'
                )}
              </div>
              <button
                type="button"
                className={secondary}
                disabled={!dirty || busy}
                onClick={() => {
                  setDraft(saved.courses[id]);
                  setError('');
                  setNotice('');
                }}
              >
                Discard
              </button>
              <button className={primary} type="submit" disabled={!dirty || !!problem || busy}>
                <Save size={16} />
                {busy ? 'Saving…' : isPreview ? 'Save preview' : 'Publish changes'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}

export default function CourseManager() {
  const [session, setSession] = useState<{ data: Snapshot; key: string }>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function login(key: string) {
    setBusy(true);
    setError('');
    try {
      setSession({ data: await unlockEditor(key), key });
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    document.title = 'Course management | ISA';
    document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex, nofollow');
    if (isPreview) void login('');
  }, []);
  return (
    <div className="min-h-screen bg-[#f4f7fb] text-[#0d263e]">
      {session ? (
        <Editor
          initial={session.data}
          access={session.key}
          onLock={() => {
            setSession(undefined);
            if (isPreview) void login('');
          }}
        />
      ) : (
        <main className="mx-auto max-w-md px-5 py-[12vh]">
          <img src={logo} className="mx-auto mb-8 w-40" alt="Innovators Serendipity Academy" />
          <form
            className={panel}
            data-no-track
            onSubmit={(e) => {
              e.preventDefault();
              const key = String(new FormData(e.currentTarget).get('access') || '').trim();
              if (key && !isPreview) {
                e.currentTarget.reset();
                void login(key);
              }
            }}
          >
            <LockKeyhole className="mb-5 text-sky-700" size={26} />
            <h1 className="text-2xl font-bold">Course management</h1>
            {!isPreview && (
              <>
                <label className="my-5 block text-sm font-semibold">
                  Editor key
                  <input
                    type="password"
                    autoComplete="current-password"
                    required
                    name="access"
                    className={input}
                  />
                </label>
                <button className={primary + ' w-full'} disabled={busy}>
                  {busy ? 'Checking…' : 'Sign in'}
                </button>
              </>
            )}
            {error && (
              <p role="alert" className="mt-4 text-sm text-red-700">
                {error}
              </p>
            )}
          </form>
        </main>
      )}
    </div>
  );
}
