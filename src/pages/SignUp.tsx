
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff } from 'lucide-react';
import C7LinkLogo from '@/components/C7LinkLogo';
import { supabase } from '@/integrations/supabase/client';
import SignUpForm from '@/components/auth/SignUpForm';

const SignUp = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark flex items-center justify-center p-6">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* C7Link Logo */}
        <div className="text-center mb-8">
          <C7LinkLogo size="lg" />
        </div>

        <Card className="border-purple-400/30 backdrop-blur-sm bg-zinc-950">
          <CardHeader className="text-center bg-zinc-950">
            <CardTitle className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text font-light text-xl text-zinc-50">
              Create an Account
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 bg-zinc-950">
            <SignUpForm />

            <div className="text-center">
              <span className="text-sm text-muted-foreground">
                Already have an account?
              </span>
              <button 
                type="button" 
                onClick={() => navigate('/login')} 
                className="ml-2 text-purple-400 hover:text-purple-300 text-sm font-medium underline"
              >
                Sign In
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SignUp;
