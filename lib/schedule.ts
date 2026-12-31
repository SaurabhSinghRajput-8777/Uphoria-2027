import { books, days } from '@/content/uphoria';

type Row = { name: string; about: string; when: string };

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

/** '21:30' becomes '9:30 pm' */
export const startTime = (time: string) => clock(time).join(' ');

/** One day's competitions by the hour they start, earliest first. Those that run all day come last, with an empty `start`. */
export const startsOn = (day: number) => {
  const hours = new Map<string, Row[]>();
  for (const e of books.flatMap((b) => b.events).filter((e) => e.days.includes(day)))
    hours.set(e.from, [...(hours.get(e.from) ?? []), { name: e.name, about: e.about, when: timeRange(e.from, e.to) }]);
  return [...hours]
    .sort(([a], [b]) => (a || '99').localeCompare(b || '99'))
    .map(([from, rows]) => ({ start: from && startTime(from), rows }));
};
