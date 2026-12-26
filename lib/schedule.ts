import { books, days } from '@/content/uphoria';

export type Row = { name: string; about: string; when: string; register?: string };

/** '16:30' becomes ['4:30', 'pm'] */
const clock = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return [`${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''}`, h < 12 ? 'am' : 'pm'];
};

export const timeRange = (from: string, to: string) => {
  if (!from) return 'All day';
  const [a, am] = clock(from);
  const [b, pm] = clock(to);
  return am === pm ? `${a} to ${b} ${pm}` : `${a} ${am} to ${b} ${pm}`;
};

export const dayLabel = (on: number[]) =>
  on.length === days.length ? 'Every day' : on.map((d) => `${days[d].date} Feb`).join(', ');

/** Everything open to participants on one day, earliest first, all-day events last. */
export const eventsOn = (day: number): Row[] =>
  books
    .flatMap((b) => b.events)
    .filter((e) => e.days.includes(day))
    .sort((a, b) => (a.from || '99').localeCompare(b.from || '99'))
    .map((e) => ({
      name: e.name,
      about: e.about,
      when: timeRange(e.from, e.to),
      register: e.register,
    }));

/** '21:30' becomes '9:30 pm' */
export const startTime = (time: string) => clock(time).join(' ');
