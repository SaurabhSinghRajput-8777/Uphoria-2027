/** An event's name in the address of its page: 'Mr. Ms. Uphoria' becomes 'mr-ms-uphoria' */
export const slugOf = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
export const eventPath = (name: string) => `/events/${slugOf(name)}`;
