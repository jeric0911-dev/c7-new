
import { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, Send, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import FooterNavigation from '@/components/FooterNavigation';

const ReportAbusePage = () => {
  const { profileId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [reportMessage, setReportMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const profile = location.state?.profile;

  const handleSubmit = async () => {
    if (!reportMessage.trim()) {
      toast({
        title: "Message Required",
        description: "Please provide details about the abuse report.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate sending report to admin
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Report Submitted",
        description: "Your abuse report has been sent to the Admin.",
      });
      navigate('/event');
    }, 1000);
  };

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Profile Not Found</h1>
          <Button onClick={() => navigate('/event')}>
            Return to Event
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-20">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => navigate(-1)} className="text-gray-400 hover:text-white p-2">
            <ArrowLeft size={24} />
          </Button>
          <div className="relative">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent flex items-center gap-2">
              <AlertTriangle size={24} className="text-red-400" />
              Report Abuse
            </h1>
            <p className="text-gray-400 text-sm">
              Report inappropriate behavior or content
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6">
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground text-center">
              Reporting User
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Profile Being Reported */}
            <div className="flex items-center gap-4 p-4 bg-secondary/10 border border-border rounded-lg">
              <Avatar className="w-16 h-16">
                <AvatarImage src={profile.image} />
                <AvatarFallback className="bg-muted text-muted-foreground">
                  {profile.name.split(' ').map((n: string) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-foreground font-semibold text-lg">{profile.name}</h3>
                <p className="text-purple-400">{profile.profession}</p>
                <p className="text-sm text-muted-foreground">{profile.mission}</p>
              </div>
            </div>

            {/* Report Form */}
            <div className="space-y-4">
              <div>
                <label className="text-foreground font-medium block mb-2">
                  Describe the issue (required)
                </label>
                <Textarea
                  placeholder="Please provide details about the inappropriate behavior, harassment, spam, or other issues..."
                  value={reportMessage}
                  onChange={(e) => setReportMessage(e.target.value)}
                  className="min-h-[120px] bg-background border-border text-foreground"
                />
              </div>

              <div className="bg-amber-950/20 border border-amber-700/30 rounded-lg p-4">
                <p className="text-amber-200 text-sm leading-relaxed">
                  <strong>Note:</strong> All reports are reviewed by event administrators. 
                  False reports may result in action against your account.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => navigate(-1)}
                className="flex-1 border-border text-foreground hover:bg-accent"
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting || !reportMessage.trim()}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send size={16} className="mr-2" />
                    Send Report
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl"></div>
      </div>

      <FooterNavigation />
    </div>
  );
};

export default ReportAbusePage;
