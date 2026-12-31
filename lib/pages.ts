/** The pages of the site, in the order of the menu. */
export const PAGES = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/events', label: 'Events' },
  { href: '/stay', label: 'Accommodation' },
  { href: '/sponsorship', label: 'Sponsorship' },
  { href: '/brochure', label: 'Brochure' },
];

const place = (path: string) => {
  if (path.startsWith('/events/')) return 2.5; // a competition's page lies just after the list of all
  const i = PAGES.findIndex((p) => p.href === path);
  return i < 0 ? PAGES.length : i; // the campus tour comes after the brochure
};
/** Whether the pages turn on or back between two addresses. */
export const wayTo = (from: string, to: string) => (place(to) < place(from) ? 'back' : 'on');

export const pageAfter = (path: string) => PAGES[(PAGES.findIndex((p) => p.href === path) + 1) % PAGES.length];
