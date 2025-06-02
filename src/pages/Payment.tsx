
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ArrowLeft, Check, Crown, Users, MessageCircle, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import FooterNavigation from '@/components/FooterNavigation';

const Payment = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleBack = () => {
    navigate(-1);
  };

  const handleUpgrade = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: "Upgrade Successful!",
        description: "Welcome to C7Link Pro! You now have unlimited access.",
      });
      navigate('/');
    }, 2000);
  };

  const features = [
    {
      icon: <Users className="text-purple-400" size={24} />,
      title: "Unlimited Contacts",
      description: "Connect with as many professionals as you want"
    },
    {
      icon: <Calendar className="text-purple-400" size={24} />,
      title: "Unlimited Meetup Requests",
      description: "Schedule unlimited meetups with your network"
    },
    {
      icon: <MessageCircle className="text-purple-400" size={24} />,
      title: "Unlimited Direct Messages",
      description: "Chat freely with all your connections"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-20">
      {/* Header */}
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center gap-3 sm:gap-4 mb-6">
          <Button variant="ghost" onClick={handleBack} className="text-gray-400 hover:text-white p-2">
            <ArrowLeft size={24} />
          </Button>
          <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Upgrade to Pro
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-6 space-y-6">
        {/* Pro Plan Card */}
        <Card className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border-purple-500/30 relative overflow-hidden">
          <div className="absolute top-4 right-4">
            <Crown className="text-yellow-400" size={32} />
          </div>
          <CardHeader>
            <CardTitle className="text-white text-2xl flex items-center gap-3">
              C7Link Pro
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 text-white px-3 py-1 rounded-full text-sm font-medium">
                Popular
              </span>
            </CardTitle>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">$8.99</span>
              <span className="text-gray-400">one-time payment</span>
            </div>
            <p className="text-gray-300">
              Unlock unlimited access to all C7Link features forever
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Features */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{feature.title}</h3>
                    <p className="text-gray-400 text-sm">{feature.description}</p>
                  </div>
                  <Check className="text-green-400 flex-shrink-0 mt-1" size={20} />
                </div>
              ))}
            </div>

            {/* Payment Button */}
            <Button
              onClick={handleUpgrade}
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-4 text-lg"
            >
              {isProcessing ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </div>
              ) : (
                "Upgrade Now - $8.99"
              )}
            </Button>

            <p className="text-xs text-gray-400 text-center">
              Secure payment • One-time purchase • No recurring charges
            </p>
          </CardContent>
        </Card>

        {/* Current Plan Comparison */}
        <Card className="bg-secondary/10 border-border">
          <CardHeader>
            <CardTitle className="text-white text-lg">Current Plan: Free</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Contacts</span>
                <span className="text-gray-400">Limited to 10</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Meetup Requests</span>
                <span className="text-gray-400">5 per month</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Direct Messages</span>
                <span className="text-gray-400">10 per day</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <FooterNavigation />
    </div>
  );
};

export default Payment;
