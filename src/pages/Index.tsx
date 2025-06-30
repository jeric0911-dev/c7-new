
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
import { useUser } from "@supabase/auth-helpers-react";

const AuthPrompt = () => {
  const user = useUser();

  if (user) return null;

  return (
    <div className="p-6 text-center bg-indigo-900 rounded-xl shadow-lg max-w-xl mx-auto mt-10">
      <h2 className="text-2xl font-semibold mb-4">Join the Event</h2>
      <p className="mb-6">Sign up or log in to interact with the event content.</p>
      <a
        href="/login"
        className="bg-white text-indigo-900 font-semibold px-6 py-2 rounded-lg hover:bg-slate-200 transition"
      >
        Get Started
      </a>
    </div>
  );
};
https://supabase.com/dashboard/project/gbfwnukabbwqiqbbzvsq/settings/general