
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import C7LinkLogo from '@/components/C7LinkLogo';
import { Mail } from 'lucide-react';

const CheckYourEmail = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white flex items-center justify-center p-6">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <C7LinkLogo size="lg" />
        </div>

        <Card className="border-purple-400/30 backdrop-blur-sm bg-zinc-950">
          <CardHeader className="text-center bg-zinc-950">
            <CardTitle className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text font-light text-xl text-zinc-50 flex items-center justify-center gap-2">
              <Mail size={24} />
              Check Your Email
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 bg-zinc-950 text-center">
            <div className="space-y-4">
              <p className="text-purple-200 leading-relaxed">
                We've sent you a confirmation email. Please check your inbox and click the verification link to activate your account.
              </p>
              
              <p className="text-sm text-muted-foreground">
                Once verified, you can sign in to start using C7Link.
              </p>
            </div>

            <div className="space-y-3">
              <Button 
                onClick={() => navigate('/login')}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold"
              >
                Go to Sign In
              </Button>
              
              <Button 
                variant="ghost"
                onClick={() => navigate('/signup')}
                className="w-full text-purple-300 hover:text-white hover:bg-purple-600/30"
              >
                Back to Sign Up
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CheckYourEmail;
