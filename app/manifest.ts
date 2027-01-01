import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Uphoria 2027: Some Stories Never End',
    short_name: 'Uphoria 2027',
    description:
      'Bennett University’s annual cultural fest (14–16 February 2027, Greater Noida). Competitions, star nights, accommodation, campus tour, and brochure.',
    start_url: '/',
    display: 'standalone',
    background_color: '#40011e',
    theme_color: '#40011e',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
