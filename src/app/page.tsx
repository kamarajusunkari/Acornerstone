import type { Metadata } from 'next';
import SiteShell from '@/components/layout/SiteShell';
import WaterproofingOriginalContent from '@/components/waterproofing/WaterproofingOriginalContent';

export const metadata: Metadata = {
  title: 'Cornerstone Constructions & Solutions | Water Proofing, Interior & Construction Works',
  description:
    'Protecting your structures with advanced waterproofing, moisture-safe interiors, and construction works in Guntur, Andhra Pradesh.',
};

export default function HomePage() {
  return (
    <SiteShell defaultService="Roof Waterproofing">
      <WaterproofingOriginalContent />
    </SiteShell>
  );
}
