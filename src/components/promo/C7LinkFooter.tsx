
import C7LinkLogo from '@/components/C7LinkLogo';

const C7LinkFooter = () => {
  return (
    <footer className="bg-black/50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <C7LinkLogo size="sm" />
            <span className="text-purple-200">Connect For Life</span>
          </div>
          <div className="text-purple-300 text-sm">
            © 2025 C7Link. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default C7LinkFooter;
