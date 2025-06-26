
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Users, Calendar, MessageSquare } from 'lucide-react';
import FooterNavigation from '@/components/FooterNavigation';
import { useAuth } from '@/contexts/AuthContext';

const Welcome = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      icon: <Sparkles className="w-16 h-16 text-purple-400" />,
      title: "Welcome to C7Link",
      description: "Connect with like-minded professionals and build meaningful relationships at events.",
      action: "Get Started"
    },
    {
      icon: <Users className="w-16 h-16 text-purple-400" />,
      title: "Build Your Network",
      description: "Discover people who share your interests and professional goals through AI-powered matching.",
      action: "Continue"
    },
    {
      icon: <MessageSquare className="w-16 h-16 text-purple-400" />,
      title: "Start Conversations",
      description: "Send messages and meetup requests to connect with interesting people at events.",
      action: "Continue"
    },
    {
      icon: <Calendar className="w-16 h-16 text-purple-400" />,
      title: "Attend Events",
      description: "Join events, scan QR codes, and make the most of your networking opportunities.",
      action: "Complete Setup"
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      navigate('/profile');
    }
  };

  const handleSkip = () => {
    navigate('/browse-events');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white flex items-center justify-center px-4 pb-24">
      <div className="max-w-md w-full space-y-8">
        {/* Welcome Card */}
        <Card className="bg-card/80 backdrop-blur-sm border-border">
          <CardContent className="p-8 text-center space-y-6">
            {/* Icon */}
            <div className="flex justify-center">
              {steps[currentStep].icon}
            </div>

            {/* Title */}
            <h1 className="text-2xl font-bold text-card-foreground">
              {steps[currentStep].title}
            </h1>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed">
              {steps[currentStep].description}
            </p>

            {/* Progress Dots */}
            <div className="flex justify-center space-x-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentStep ? 'bg-purple-400' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button
                onClick={handleNext}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {steps[currentStep].action}
              </Button>
              
              {currentStep < steps.length - 1 && (
                <Button
                  variant="ghost"
                  onClick={handleSkip}
                  className="w-full text-muted-foreground hover:text-card-foreground"
                >
                  Skip Tour
                </Button>
              )}
            </div>

            {/* User Info */}
            {user && (
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Welcome, {user.email}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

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

export default Welcome;
