
import C7LinkHeroSection from '@/components/promo/C7LinkHeroSection';
import C7LinkFeaturesSection from '@/components/promo/C7LinkFeaturesSection';
import C7LinkStatsSection from '@/components/promo/C7LinkStatsSection';
import C7LinkCTASection from '@/components/promo/C7LinkCTASection';
import C7LinkFooter from '@/components/promo/C7LinkFooter';
import QRScannerShowcase from '@/components/promo/QRScannerShowcase';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white">
      <C7LinkHeroSection />
      <QRScannerShowcase />
      <C7LinkFeaturesSection />
      <C7LinkStatsSection />
      <C7LinkCTASection />
      <C7LinkFooter />
    </div>
  );
};

export default Index;
