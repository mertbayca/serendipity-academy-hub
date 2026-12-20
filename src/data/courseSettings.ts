import seed from './course-defaults.json';

export type CourseId = keyof typeof seed;
export type CourseSettings = {
  status: 'open' | 'waitlist' | 'sold_out';
  price: number | null;
  compareAt: number | null;
  checkoutUrl: string;
  sessionPrice: number | null;
  sessions: { date: string; time: string; checkoutUrl: string }[];
  teamPrice?: number;
  customPrice?: number;
};
export type Settings = Record<CourseId, CourseSettings>;
export type Snapshot = { revision: number; courses: Settings };
export const defaults = seed as Settings;

const calendar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Zurich' });
export const zurichDay = (date = new Date()) => calendar.format(date);
export const isPreview = !import.meta.env.SSR && ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const previewKey = 'isa-course-preview-v1';
const endpoint = '/api/course-settings.php';
const validPrice = (v: number | null) =>
  typeof v === 'number' && v >= 0.01 && v <= 1000000 && Math.abs(Math.round(v * 100) - v * 100) < 0.000001;
const validUrl = (s: string) =>
  typeof s === 'string' &&
  s.length <= 500 &&
  /^https:\/\/innovators-serendipity-academy\.thrivecart\.com\/[a-z0-9_-]+\/?$/i.test(s);

export function validateSettings(id: CourseId, data: CourseSettings, publishing = true) {
  if (!data || !['open', 'waitlist', 'sold_out'].includes(data.status)) return 'Choose a booking status.';
  const open = data.status === 'open';
  if (!Array.isArray(data.sessions) || data.sessions.length !== defaults[id].sessions.length)
    return 'Check the session count.';
  if ((open || data.price !== null) && !validPrice(data.price)) return 'Enter a programme price above zero.';
  if (data.compareAt !== null && (!validPrice(data.compareAt) || !data.price || data.compareAt <= data.price))
    return 'The regular price must be above the booking price.';
  if (id === 'resilience' && (!validPrice(data.teamPrice) || !validPrice(data.customPrice)))
    return 'Enter both team prices.';
  if ((open || data.checkoutUrl !== '') && !validUrl(data.checkoutUrl))
    return 'Use a checkout URL from ISA’s ThriveCart account.';
  if (data.sessionPrice !== null && !validPrice(data.sessionPrice))
    return 'Enter a valid individual session price.';
  let previous = '';
  for (const [i, session] of data.sessions.entries()) {
    const { date, time, checkoutUrl } = session;
    if (
      (open || date !== '') &&
      (!/^\d{4}-\d\d-\d\d$/.test(date) ||
        !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date)
    )
      return 'Enter a valid date for session ' + (i + 1) + '.';
    if (date && date <= previous) return 'Session dates must be in chronological order.';
    if (date) previous = date;
    if ((open || time !== '') && !/^(?:[01]\d|2[0-2]):[0-5]\d$/.test(time))
      return 'Enter a start time before 23:00 for session ' + (i + 1) + '.';
    if (checkoutUrl !== '' && (!validUrl(checkoutUrl) || !data.sessionPrice))
      return 'Individual bookings need a session price and valid ThriveCart links.';
  }
  if (open && publishing && data.sessions[0].date <= zurichDay())
    return 'Use a future start date or switch to the waitlist.';
  return '';
}

function snapshot(result: { revision: number; courses: Partial<Settings> }): Snapshot {
  if (!Number.isInteger(result?.revision) || !result.courses) throw new Error('Course data is unavailable.');
  const courses = { ...defaults, ...result.courses };
  for (const id of Object.keys(defaults) as CourseId[]) {
    if (validateSettings(id, courses[id], false)) throw new Error('Invalid course data.');
  }
  return { revision: result.revision, courses };
}

async function request(key?: string, update?: { id: CourseId; course: CourseSettings; revision: number }) {
  if (isPreview) {
    const current = snapshot(JSON.parse(localStorage.getItem(previewKey) || '{"revision":0,"courses":{}}'));
    if (!update) return current;
    if (update.revision !== current.revision) throw new Error('The catalogue changed. Reload before saving.');
    const next = {
      revision: current.revision + 1,
      courses: { ...current.courses, [update.id]: update.course },
    };
    localStorage.setItem(previewKey, JSON.stringify(next));
    return next;
  }
  if (key && location.protocol !== 'https:') throw new Error('Use HTTPS to access course management.');
  const response = await fetch(endpoint, {
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
    ...(key
      ? {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-ISA-Course-Key': key },
          body: JSON.stringify(update ?? { action: 'read' }),
        }
      : {}),
  });
  if (!response.headers.get('content-type')?.includes('application/json'))
    throw new Error('The course service is unavailable. Check the PHP installation.');
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Could not load courses.');
  return snapshot(data);
}

export const readCourses = () => request();
export const unlockEditor = (key: string) => request(key);
export const publishCourse = (key: string, id: CourseId, course: CourseSettings, revision: number) =>
  request(key, { id, course, revision });
export const resetPreview = () => {
  if (isPreview) localStorage.removeItem(previewKey);
};
