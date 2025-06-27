
import C7LinkHeroSection from '@/components/promo/C7LinkHeroSection';
import C7LinkFeaturesSection from '@/components/promo/C7LinkFeaturesSection';
import C7LinkStatsSection from '@/components/promo/C7LinkStatsSection';
import C7LinkCTASection from '@/components/promo/C7LinkCTASection';
import C7LinkFooter from '@/components/promo/C7LinkFooter';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white">
      <C7LinkHeroSection />
      <C7LinkFeaturesSection />
      <C7LinkStatsSection />
      <C7LinkCTASection />
      <C7LinkFooter />
    </div>
  );
};

export default Index;
import Head from 'next/head';
import C7LinkHeroSection from '@/components/promo/C7LinkHeroSection';
import C7LinkFeaturesSection from '@/components/promo/C7LinkFeaturesSection';
import C7LinkStatsSection from '@/components/promo/C7LinkStatsSection';
import C7LinkCTASection from '@/components/promo/C7LinkCTASection';
import C7LinkFooter from '@/components/promo/C7LinkFooter';

const Index = () => {
  return (
    <>
      <Head>
        <title>C7Link – Stay Ahead of HR Law</title>
        <meta
          name="description"
          content="C7Link helps HR managers and healthcare leaders stay ahead of legal changes with AI-powered summaries and alerts. Built for peace of mind."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-[#1e1b4b] via-[#1e3a8a] to-[#0f172a] text-white font-sans">
        <section className="w-full px-6 py-24 md:py-32 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              HR Law Updates Made Effortless
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8">
              C7Link keeps hospital HR leaders informed with real-time legal updates and AI-powered summaries. Save hours—stay compliant.
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="/signup"
                className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white text-lg font-medium rounded-xl shadow-lg transition"
              >
                Start Free Trial
              </a>
              <a
                href="#features"
                className="px-6 py-3 border border-white hover:border-emerald-500 text-white text-lg font-medium rounded-xl transition"
              >
                Learn More
              </a>
            </div>
          </div>
        </section>

        <C7LinkFeaturesSection />
        <C7LinkStatsSection />
        <C7LinkCTASection />
        <C7LinkFooter />
      </main>
    </>
  );
};

export default Index;
