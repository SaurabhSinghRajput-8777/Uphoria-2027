'use client';

import Lost from '@/components/Lost';

export default function PageError({ reset }: { reset: () => void }) {
  return (
    <Lost title="Something went wrong." text="This page could not open. Please try again.">
      <button className="btn" onClick={reset}>
        Try again
      </button>
    </Lost>
  );
}
