'use client';

import Image from 'next/image';
import { useState } from 'react';
import { partners, partnerKinds } from '@/content/uphoria';
import { pictures } from '@/lib/art/partners';
import LogoSlot from './LogoSlot';

type Role = { role: string; line: string };
const [main, food, beauty, services, prizes] = partnerKinds.map(({ group, roles }) => ({
  group,
  roles: roles.filter(([role]) => pictures[role]).map(([role, line]): Role => ({ role, line })),
}));
/** The title partner has the stage; everyone else stands in one of these groups. */
const groups: { group: string; roles: Role[] }[] = [
  {
    group: 'Across the fest',
    roles: [...main.roles, ...partners.slice(1).map(({ role, about }) => ({ role, line: about }))],
  },
  food,
  beauty,
  { group: 'Services and Prizes', roles: [...services.roles, ...prizes.roles] },
];

/** Every kind of partner, with the thing at the fest that carries its name. */
export default function PartnerKinds() {
  const [open, setOpen] = useState(0);
  return (
    <div className="kinds" id="our-partners">
      <div className="wrap">
        <h2 className="rv loud">Our partners.</h2>
        <p className="rv lead">
          Every great fest is a team effort. Meet the partners who help us bring the music, food, competitions and
          unforgettable moments to campus.
        </p>
      </div>
      <div className="tabs" role="group" aria-label="Choose a kind of partner">
        {groups.map(({ group }, i) => (
          <button key={group} aria-pressed={open === i} onClick={() => setOpen(i)}>
            {group}
          </button>
        ))}
      </div>
      {groups.map(({ group, roles }, i) => (
        <ul key={group} className="wrap things" hidden={open !== i}>
          {roles.map(({ role, line }) => (
            <li key={role}>
              <Image
                src={`/assets/partners/things/${pictures[role]}.webp`}
                width={760}
                height={668}
                sizes="(max-width: 860px) 48vw, 24vw"
                alt=""
              />
              <LogoSlot role={role} />
              <h3>{role}</h3>
              <p>{line}</p>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
