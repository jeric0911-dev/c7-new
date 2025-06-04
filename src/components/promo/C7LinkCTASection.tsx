
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const C7LinkCTASection = () => {
  const navigate = useNavigate();

  return (
    <div className="py-20 bg-gradient-to-r from-purple-900/50 to-indigo-900/50">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Transform Your Networking?
        </h2>
        <p className="text-xl text-purple-200 mb-8">
          Join thousands of professionals who are already connecting for life with C7Link.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={() => navigate('/signup')}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg rounded-full flex items-center gap-2"
          >
            Start Your Journey <ArrowRight size={20} />
          </Button>
          <Button 
            onClick={() => navigate('/event')}
            variant="outline"
            className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-4 text-lg rounded-full"
          >
            Explore Features
          </Button>
        </div>
      </div>
    </div>
  );
};

export default C7LinkCTASection;
