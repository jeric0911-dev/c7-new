
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';

const UserAgreement = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBack}
            className="text-gray-400 hover:text-white"
          >
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Legal Documents
            </h1>
            <p className="text-gray-400 text-sm">
              User Agreement & Privacy Policy
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6 space-y-6">
        {/* User Agreement */}
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground">C7Link User Agreement</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <div>
              <h3 className="text-card-foreground font-semibold mb-2">1. Acceptance of Terms</h3>
              <p>By accessing and using C7Link ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">2. Description of Service</h3>
              <p>C7Link is a networking platform designed to connect individuals at events and facilitate meaningful professional and personal connections. The Service allows users to create profiles, discover other attendees, and communicate within event contexts.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">3. User Responsibilities</h3>
              <p>Users are responsible for maintaining the confidentiality of their account information and for all activities that occur under their account. Users must provide accurate, current, and complete information and agree to update information to maintain its accuracy.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">4. Prohibited Uses</h3>
              <p>You may not use the Service for any illegal or unauthorized purpose. You agree not to harass, abuse, or harm other users, upload malicious content, or attempt to gain unauthorized access to the Service.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">5. Intellectual Property</h3>
              <p>The Service and its original content, features, and functionality are owned by C7Link and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">6. Limitation of Liability</h3>
              <p>In no event shall C7Link, its directors, employees, or agents be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">7. Termination</h3>
              <p>We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">8. Governing Law</h3>
              <p>These Terms shall be interpreted and governed by the laws of the jurisdiction in which C7Link operates, without regard to its conflict of law provisions.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">9. Changes to Terms</h3>
              <p>We reserve the right to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect.</p>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Policy */}
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground">Privacy Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <div>
              <h3 className="text-card-foreground font-semibold mb-2">1. Information We Collect</h3>
              <p>We collect information you provide directly to us, such as when you create an account, update your profile, or communicate with other users. This includes your name, email address, profile information, and any content you submit.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">2. How We Use Your Information</h3>
              <p>We use the information we collect to provide, maintain, and improve our services, process transactions, send communications, and comply with legal obligations.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">3. Information Sharing</h3>
              <p>We do not sell, trade, or rent your personal information to third parties. We may share your information in certain limited circumstances, such as with your consent, to comply with legal obligations, or to protect our rights.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">4. Data Security</h3>
              <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">5. Data Retention</h3>
              <p>We retain your information for as long as your account is active or as needed to provide you services. We may retain certain information as required by law or for legitimate business purposes.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">6. Your Rights</h3>
              <p>You have the right to access, update, or delete your personal information. You may also opt out of certain communications and request portability of your data.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">7. Cookies and Tracking</h3>
              <p>We use cookies and similar technologies to collect information about your browsing activities and to personalize your experience on our Service.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">8. Third-Party Services</h3>
              <p>Our Service may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties.</p>
            </div>

            <div>
              <h3 className="text-card-foreground font-semibold mb-2">9. Contact Us</h3>
              <p>If you have any questions about this Privacy Policy, please contact us through the appropriate channels within the Service.</p>
            </div>

            <div className="text-xs text-muted-foreground pt-4 border-t border-border">
              <p>Last updated: {new Date().toLocaleDateString()}</p>
            </div>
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

export default UserAgreement;
