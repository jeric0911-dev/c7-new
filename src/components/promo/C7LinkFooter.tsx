
import C7LinkLogo from '@/components/C7LinkLogo';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Facebook, X } from 'lucide-react';

const C7LinkFooter = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-black/50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <C7LinkLogo size="sm" />
            <span className="text-purple-200">Connect For Life</span>
          </div>
          <div className="flex items-center gap-6">
            <Button
              variant="ghost"
              onClick={() => navigate('/contact')}
              className="text-purple-300 hover:text-white"
            >
              Contact
            </Button>
            <div className="flex gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="text-purple-400 hover:text-white hover:bg-purple-600/30"
                onClick={() => window.open('https://twitter.com/c7link', '_blank')}
              >
                <X size={18} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-purple-400 hover:text-white hover:bg-purple-600/30"
                onClick={() => window.open('https://facebook.com/c7link', '_blank')}
              >
                <Facebook size={18} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-purple-400 hover:text-white hover:bg-purple-600/30"
                onClick={() => window.open('https://substack.com/c7link', '_blank')}
              >
                <span className="text-sm font-bold">S</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-purple-400 hover:text-white hover:bg-purple-600/30"
                onClick={() => window.open('https://truthsocial.com/c7link', '_blank')}
              >
                <span className="text-sm font-bold">T</span>
              </Button>
            </div>
            <div className="text-purple-300 text-sm">
              © 2025 C7Link. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default C7LinkFooter;
