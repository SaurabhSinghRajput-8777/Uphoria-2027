import { books, brochures, conveners, days, enquiries, rooms, site, university } from '@/content/uphoria';
import { lineup } from '@/lib/lineup';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [
    `# ${site.title}`,
    '',
    `> Official website for Uphoria 2027, Bennett University's annual inter-college cultural fest in Greater Noida, Uttar Pradesh, India.`,
    '',
    `- **Dates**: ${site.dates} (Sunday 14 Feb, Monday 15 Feb, Tuesday 16 Feb 2027)`,
    `- **Venue**: ${university.address.join(', ')}`,
    `- **Website**: ${SITE_URL}`,
    `- **Registration (Unstop)**: ${site.registerUrl}`,
    `- **Instagram**: ${site.instagram}`,
    `- **LinkedIn**: ${site.linkedin}`,
    '',
    '## Key Pages',
    `- [Home](${SITE_URL}/): Overview, dates, category bookshelf, pro nights, accommodation, and 3D campus preview.`,
    `- [About](${SITE_URL}/about): Story of Uphoria, past artists, and photo gallery.`,
    `- [Events](${SITE_URL}/events): All ${lineup.length} competitions across ${books.length} art categories and the 3-day schedule.`,
    `- [Accommodation](${SITE_URL}/stay): Off-campus hostel stay (₹1,200/day or ₹3,600 for all three days) with campus shuttle.`,
    `- [Sponsorship](${SITE_URL}/sponsorship): Partner packages, past sponsors, and sponsorship enquiries.`,
    `- [Campus & Brochure](${SITE_URL}/brochure): 3D campus model, virtual tour, and official PDF brochures.`,
    `- [3D Campus Tour](${SITE_URL}/tour): Interactive 3D walkthrough of Bennett University dressed for Uphoria 2027.`,
    '',
    '## Schedule & Main Stage Nights',
    ...days.map((d, i) => `- **Day ${i + 1} — ${d.day}, ${d.date} February 2027**: ${d.night.map((n) => `${n.name} (${n.from}–${n.to})`).join(', ')}`),
    '',
    '## Accommodation Options',
    ...rooms.map((r) => `- **${r.day}** (${r.name}): ${r.price} — [Book on Unstop](${r.book})`),
    '',
    '## Brochures',
    ...brochures.map((b) => `- [${b.name}](${b.url})`),
    '',
    '## Competitions by Category',
  ];

  for (const book of books) {
    lines.push('', `### ${book.title} — ${book.line}`);
    for (const ev of book.events) {
      const card = lineup.find((c) => c.name === ev.name);
      if (!card) continue;
      lines.push(
        `- [${card.name}](${SITE_URL}/events/${card.slug}): ${card.about} | ${card.date} | Venue: ${ev.venue} | Team: ${card.team} | Fee: ${card.fee} | Prize pool: ${card.pool}${card.register ? ` | [Register](${card.register})` : ''}`,
      );
    }
  }

  lines.push(
    '',
    '## Organisers & Enquiries',
    ...conveners.map((c) => `- **${c.role}**: ${c.name}`),
    ...enquiries.flatMap((g) => [`- **${g.title}**:`, ...g.people.map((p) => `  - ${p.name}: ${p.phone}`)]),
    `- **University**: ${university.url} | ${university.email} | ${university.phones.join(', ')}`,
  );

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
