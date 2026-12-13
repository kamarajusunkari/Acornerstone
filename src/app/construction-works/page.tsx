import type { Metadata } from 'next';
import SiteShell from '@/components/layout/SiteShell';
import ConstructionPageContent from '@/components/construction/ConstructionPageContent';

export const metadata: Metadata = {
  title: 'Construction Works & Concrete Rehabilitation | Cornerstone Constructions & Solutions',
  description:
    'Turnkey residential and commercial civil construction, structural concrete repair, rebar passivation, industrial flooring, and retrofitting in Guntur & Andhra Pradesh.',
};

export default function ConstructionWorksPage() {
  return (
    <SiteShell defaultService="Turnkey Residential Construction">
      <ConstructionPageContent />
    </SiteShell>
  );
}
