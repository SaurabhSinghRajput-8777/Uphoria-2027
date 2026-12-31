import Image from 'next/image';
import { sponsors } from '@/content/uphoria';

/** The place for the logo of this year's partner: an empty frame until the partner is confirmed. */
export default function LogoSlot({ role }: { role: string }) {
  const brands = sponsors[role] ?? [];
  if (!brands.length) return <span className="slot">Your logo here</span>;
  return brands.map(({ name, file }) => (
    <span key={name} className="slot taken">
      {file ? <Image src={`/assets/partners/2027/${file}`} fill sizes="320px" alt={name} /> : name}
    </span>
  ));
}
