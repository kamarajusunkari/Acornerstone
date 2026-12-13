import type { Metadata } from 'next';
import SiteShell from '@/components/layout/SiteShell';
import InteriorPageContent from '@/components/interior/InteriorPageContent';

export const metadata: Metadata = {
  title: 'Interior Design & Turnkey Fit-Outs | Cornerstone Constructions & Solutions',
  description:
    'Moisture-safe residential and commercial interiors: IS:710 BWP modular kitchens, wardrobes, false ceilings, damp-proof wall finishes, epoxy grouted flooring, and office fit-outs.',
};

export default function InteriorPage() {
  return (
    <SiteShell defaultService="Full Home Interior Design">
      <InteriorPageContent />
    </SiteShell>
  );
}
