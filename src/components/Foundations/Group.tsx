'use client';

import type { ReactNode } from 'react';
import { Typography } from '../Typography';

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-1.5">
      <Typography element="h3" textColor="secondary" textStyle="overline">
        {title}
      </Typography>
      {children}
    </section>
  );
}

export { Group };
