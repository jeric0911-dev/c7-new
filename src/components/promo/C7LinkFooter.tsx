
import { useState } from 'react';
import C7LinkLogo from '@/components/C7LinkLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { Facebook, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const C7LinkFooter = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Newsletter Subscription",
        description: "Thank you for subscribing to our newsletter!",
      });
      setEmail('');
    }
  };

  return (
    <footer className="bg-black/50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile-first layout */}
        <div className="flex flex-col space-y-6">
          {/* Logo and tagline */}
          <div className="flex items-center justify-center gap-3">
            <C7LinkLogo size="sm" />
            <span className="text-purple-200">A.I Assisted Networking</span>
          </div>
          
          {/* Newsletter signup */}
          <div className="max-w-md mx-auto w-full">
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email for updates"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-purple-900/30 border-purple-400/30 text-white placeholder:text-purple-300"
                required
              />
              <Button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                Subscribe
              </Button>
            </form>
          </div>
          
          {/* Navigation buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/about')}
              className="text-purple-300 hover:text-white"
            >
              About
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate('/contact')}
              className="text-purple-300 hover:text-white"
            >
              Contact
            </Button>
          </div>
          
          {/* Social media icons */}
          <div className="flex justify-center gap-3">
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
          
          {/* Copyright */}
          <div className="text-center text-purple-300 text-sm">
            © 2025 C7Link. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default C7LinkFooter;
