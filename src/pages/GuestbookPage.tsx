import React from 'react';
import { PageShell } from '@/components/layout/PageShell';
import { GuestbookSection } from '@/components/sections/GuestbookSection';

export function GuestbookPage() {
  return (
    <PageShell className="guestbook-page">
      <GuestbookSection />
    </PageShell>
  );
}
