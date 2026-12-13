import type { Metadata } from 'next';
import SiteShell from '@/components/layout/SiteShell';
import WaterproofingOriginalContent from '@/components/waterproofing/WaterproofingOriginalContent';

export const metadata: Metadata = {
  title: 'Water Proofing Solutions | Cornerstone Constructions & Solutions',
  description:
    'Protecting your structures with advanced waterproofing solutions from Dr. Fixit and Fosroc in Guntur, Andhra Pradesh.',
};

export default function WaterproofingPage() {
  return (
    <SiteShell defaultService="Roof Waterproofing">
      <WaterproofingOriginalContent />
    </SiteShell>
  );
}
