
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ArrowLeft, Check, Crown, Users, MessageCircle, Calendar, Zap, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import FooterNavigation from '@/components/FooterNavigation';

const Payment = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'pro' | null>(null);

  const handleBack = () => {
    navigate(-1);
  };

  const handleUpgrade = async (planType: 'starter' | 'pro') => {
    setSelectedPlan(planType);
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setSelectedPlan(null);
      const planName = planType === 'starter' ? 'C7Link Starter' : 'C7Link Pro';
      toast({
        title: "Upgrade Successful!",
        description: `Welcome to ${planName}! You now have access to all features.`,
      });
      navigate('/');
    }, 2000);
  };

  const starterFeatures = [
    {
      icon: <Users className="text-gray-400" size={24} />,
      title: "20 Contacts",
      description: "Connect with up to 20 professionals"
    },
    {
      icon: <Calendar className="text-gray-400" size={24} />,
      title: "20 Meetup Requests",
      description: "Schedule up to 20 meetups per month"
    },
    {
      icon: <MessageCircle className="text-gray-400" size={24} />,
      title: "20 Direct Messages",
      description: "Send up to 20 direct messages per month"
    },
    {
      icon: <Zap className="text-gray-400" size={24} />,
      title: "20 A.I Matches",
      description: "Get up to 20 AI-powered matches per month"
    }
  ];

  const proFeatures = [
    {
      icon: <Users className="text-gray-400" size={24} />,
      title: "Unlimited Contacts",
      description: "Connect with as many professionals as you want"
    },
    {
      icon: <Calendar className="text-gray-400" size={24} />,
      title: "Unlimited Meetup Requests",
      description: "Schedule unlimited meetups with your network"
    },
    {
      icon: <MessageCircle className="text-gray-400" size={24} />,
      title: "Unlimited Direct Messages",
      description: "Chat freely with all your connections"
    },
    {
      icon: <Zap className="text-gray-400" size={24} />,
      title: "Unlimited A.I Matches",
      description: "Get unlimited AI-powered professional matches"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white pb-20">
      {/* Header */}
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center gap-3 sm:gap-4 mb-6">
          <Button variant="ghost" onClick={handleBack} className="text-gray-400 hover:text-white p-2">
            <ArrowLeft size={24} />
          </Button>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-200">
            Choose Your Plan
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-6 space-y-6">
        {/* Starter Plan Card */}
        <Card className="bg-gray-900/50 border-gray-700 relative overflow-hidden">
          <div className="absolute top-4 right-4">
            <Zap className="text-blue-400" size={32} />
          </div>
          <CardHeader>
            <CardTitle className="text-white text-2xl flex items-center gap-3">
              C7Link Starter
              <span className="bg-blue-700 text-blue-300 px-3 py-1 rounded-full text-sm font-medium">
                Great Value
              </span>
            </CardTitle>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">$3.99</span>
              <span className="text-gray-400">one-time payment</span>
            </div>
            <p className="text-gray-300">
              Perfect for getting started with enhanced networking features
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Features */}
            <div className="space-y-4">
              {starterFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{feature.title}</h3>
                    <p className="text-gray-400 text-sm">{feature.description}</p>
                  </div>
                  <Check className="text-gray-500 flex-shrink-0 mt-1" size={20} />
                </div>
              ))}
            </div>

            {/* Payment Buttons */}
            <div className="space-y-3">
              <Button
                onClick={() => handleUpgrade('starter')}
                disabled={isProcessing}
                className="w-full bg-blue-700 hover:bg-blue-600 text-white font-semibold py-4 text-lg border border-blue-600"
              >
                {isProcessing && selectedPlan === 'starter' ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </div>
                ) : (
                  <>
                    <CreditCard className="mr-2" size={20} />
                    Upgrade Now - $3.99
                  </>
                )}
              </Button>
              
              <Button
                onClick={() => handleUpgrade('starter')}
                disabled={isProcessing}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-4 text-lg border border-gray-600"
              >
                {isProcessing && selectedPlan === 'starter' ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </div>
                ) : (
                  <>
                    📱 Pay - $3.99
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Pro Plan Card */}
        <Card className="bg-gray-900/50 border-gray-700 relative overflow-hidden">
          <div className="absolute top-4 right-4">
            <Crown className="text-gray-400" size={32} />
          </div>
          <CardHeader>
            <CardTitle className="text-white text-2xl flex items-center gap-3">
              C7Link Pro
              <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm font-medium">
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
              {proFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{feature.title}</h3>
                    <p className="text-gray-400 text-sm">{feature.description}</p>
                  </div>
                  <Check className="text-gray-500 flex-shrink-0 mt-1" size={20} />
                </div>
              ))}
            </div>

            {/* Payment Buttons */}
            <div className="space-y-3">
              <Button
                onClick={() => handleUpgrade('pro')}
                disabled={isProcessing}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-4 text-lg border border-gray-600"
              >
                {isProcessing && selectedPlan === 'pro' ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </div>
                ) : (
                  <>
                    <CreditCard className="mr-2" size={20} />
                    Upgrade Now - $8.99
                  </>
                )}
              </Button>
              
              <Button
                onClick={() => handleUpgrade('pro')}
                disabled={isProcessing}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-4 text-lg border border-gray-600"
              >
                {isProcessing && selectedPlan === 'pro' ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </div>
                ) : (
                  <>
                    📱 Pay - $8.99
                  </>
                )}
              </Button>
            </div>

            <p className="text-xs text-gray-500 text-center">
              Secure payment • One-time purchase • No recurring charges
            </p>
          </CardContent>
        </Card>

        {/* Current Plan Comparison */}
        <Card className="bg-gray-900/30 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white text-lg">Current Plan: Free</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Contacts</span>
                <span className="text-gray-500">Limited to 10</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Meetup Requests</span>
                <span className="text-gray-500">5 per month</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Direct Messages</span>
                <span className="text-gray-500">10 per day</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">A.I Matches</span>
                <span className="text-gray-500">5 per month</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <FooterNavigation />
    </div>
  );
};

export default Payment;
