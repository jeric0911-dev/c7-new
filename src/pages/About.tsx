
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { QrCode, Users, Zap, Shield, Globe } from 'lucide-react';
import FooterNavigation from '@/components/FooterNavigation';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-20">
      {/* Header */}
      <div className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)}
            className="text-purple-400 hover:text-white"
          >
            ← Back
          </Button>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            About C7Link
          </h1>
        </div>
      </div>

      <div className="px-6 max-w-4xl mx-auto space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <div className="flex justify-center mb-6">
            <img 
              src="/lovable-uploads/4f4028be-dd8f-4fa1-a11c-635c51f719a7.png"
              alt="C7Link Logo"
              className="h-16 object-contain"
            />
          </div>
          <h2 className="text-3xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Connect For Life
            </span>
          </h2>
          <p className="text-lg text-purple-200 max-w-2xl mx-auto">
            C7Link is revolutionizing how people network, communicate, and stay connected at events. 
            Experience the future of professional networking with our innovative QR code-based platform.
          </p>
        </div>

        {/* Mission */}
        <Card className="bg-card/20 border-purple-500/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-center">Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-purple-200 text-center">
              To create meaningful, lasting connections through innovative technology that makes networking 
              effortless, secure, and more human. We believe every interaction should be an opportunity 
              to build relationships that last a lifetime.
            </p>
          </CardContent>
        </Card>

        {/* Key Features */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-card/20 border-purple-500/30 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <QrCode className="text-purple-400" size={24} />
                <CardTitle className="text-white">QR Code Technology</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-purple-200">
                Instantly share and exchange contact information with a simple scan. 
                No more fumbling with business cards or typing contact details.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/20 border-purple-500/30 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Users className="text-purple-400" size={24} />
                <CardTitle className="text-white">Smart Networking</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-purple-200">
                AI-powered matching helps you find the right connections at events, 
                making every interaction more meaningful and purposeful.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/20 border-purple-500/30 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Zap className="text-purple-400" size={24} />
                <CardTitle className="text-white">Real-time Communication</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-purple-200">
                Stay connected with direct messaging, meetup requests, and live updates 
                throughout events and beyond.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/20 border-purple-500/30 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Shield className="text-purple-400" size={24} />
                <CardTitle className="text-white">Privacy & Security</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-purple-200">
                Your data is protected with enterprise-grade security. You control what 
                information you share and with whom.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Vision */}
        <Card className="bg-card/20 border-purple-500/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-center flex items-center justify-center gap-3">
              <Globe className="text-purple-400" size={24} />
              Our Vision
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-purple-200 text-center">
              To become the global standard for event networking and professional connections, 
              creating a world where meaningful relationships are just a scan away. We envision 
              a future where technology enhances human connection rather than replacing it.
            </p>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center space-y-4">
          <h3 className="text-xl font-semibold text-white">Ready to Connect For Life?</h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => navigate('/signup')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
            >
              Get Started
            </Button>
            <Button 
              onClick={() => navigate('/contact')}
              variant="outline"
              className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-3"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>

      <FooterNavigation />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default About;
