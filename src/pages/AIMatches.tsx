
import FooterNavigation from '@/components/FooterNavigation';
import AIMatchesHeader from '@/components/ai-matches/AIMatchesHeader';
import SearchCriteriaEditor from '@/components/ai-matches/SearchCriteriaEditor';
import ProfileGrid, { matchedProfiles } from '@/components/ai-matches/ProfileGrid';

const AIMatches = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <div className="p-6 pb-4">
        <AIMatchesHeader />
        <SearchCriteriaEditor matchedProfilesCount={matchedProfiles.length} />
      </div>

      {/* Profile Cards */}
      <ProfileGrid />

      {/* Footer Navigation */}
      <FooterNavigation />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default AIMatches;
