
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff } from 'lucide-react';
import C7LinkLogo from '@/components/C7LinkLogo';
import { supabase } from '@/integrations/supabase/client';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isTwitterLoading, setIsTwitterLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Check if user is already authenticated and redirect
  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        console.log('User already authenticated, redirecting to profile');
        navigate('/profile');
      }
    };

    checkAuth();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!email.trim() || !password.trim()) {
      toast({
        title: "Missing Information",
        description: "Please enter both email and password.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      // Proceed with login attempt - Supabase will return specific error for non-existent emails
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim(),
      });

      if (error) {
        console.error('Login error:', error);

        // Handle specific error cases
        if (error.message.includes('Invalid login credentials') || error.message.includes('Invalid login')) {
          toast({
            title: "Invalid Credentials",
            description: "Email or password is incorrect. Please try again.",
            variant: "destructive"
          });
        } else if (error.message.includes('Email not confirmed')) {
          toast({
            title: "Email Not Confirmed",
            description: "Please check your email and click the confirmation link.",
            variant: "destructive"
          });
        } else if (error.message.includes('User not found') || error.message.includes('not found') || error.message.includes('No user found')) {
          toast({
            title: "Email Not Found",
            description: "This email is not registered. Please sign up first.",
            variant: "destructive"
          });
        } else {
          toast({
            title: "Sign In Failed",
            description: error.message,
            variant: "destructive"
          });
        }
        return;
      }

      if (data && data.user) {
        console.log('Login successful:', data.user.email);
        toast({
          title: "Welcome Back!",
          description: "You have been signed in successfully."
        });

        // Clear form
        setEmail('');
        setPassword('');

        // Navigate to profile
        navigate('/profile');
      } else {
        console.error('No user data returned');
        toast({
          title: "Login Failed",
          description: "Authentication failed. Please try again.",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Login error:', error);
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setIsGoogleLoading(true);

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/profile`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          }
        }
      });

      console.log('Google OAuth response:', { data, error });
      console.log('Redirect URL:', `${window.location.origin}/profile`);

      if (error) {
        console.error('Google OAuth error:', error);
        toast({
          title: "Google Sign In Failed",
          description: error.message || "Failed to connect with Google. Please try again.",
          variant: "destructive"
        });
      } else if (data) {
        console.log('Google OAuth initiated successfully');
        console.log('OAuth URL:', data.url);
        // The user will be redirected to Google's OAuth page
        // No need to show success message as they'll be redirected
      }
    } catch (error) {
      console.error('Google login error:', error);
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleTwitterLogin = async () => {
    try {
      setIsTwitterLoading(true);

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'twitter',
        options: {
          redirectTo: `${window.location.origin}/profile`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          }
        }
      });

      console.log('Twitter OAuth response:', { data, error });
      console.log('Redirect URL:', `${window.location.origin}/profile`);

      if (error) {
        console.error('Twitter OAuth error:', error);
        toast({
          title: "X Sign In Failed",
          description: error.message || "Failed to connect with X. Please try again.",
          variant: "destructive"
        });
      } else if (data) {
        console.log('Twitter OAuth initiated successfully');
        console.log('OAuth URL:', data.url);
        // The user will be redirected to Twitter's OAuth page
        // No need to show success message as they'll be redirected
      }
    } catch (error) {
      console.error('Twitter login error:', error);
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsTwitterLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      toast({
        title: "Email Required",
        description: "Please enter your email address first.",
        variant: "destructive"
      });
      return;
    }

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/reset-password`
      });

      if (error) {
        toast({
          title: "Password Reset Failed",
          description: error.message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "Password Reset Sent",
          description: "Check your email for password reset instructions."
        });
      }
    } catch (error) {
      console.error('Password reset error:', error);
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive"
      });
    }
  };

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
            <CardTitle className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text font-normal text-xl text-zinc-50">
              Sign In
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 bg-zinc-950">
            {/* Social Login Buttons */}
            <div className="space-y-3 bg-gray-950">
              <Button
                variant="outline"
                onClick={handleGoogleLogin}
                className="w-full border-purple-400 font-bold text-stone-50 bg-slate-950 hover:bg-slate-800"
                disabled={isGoogleLoading || isLoading || isTwitterLoading}
              >
                {isGoogleLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Connecting...
                  </div>
                ) : (
                  <>
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continue with Gmail
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                onClick={handleTwitterLogin}
                className="w-full border-purple-400 font-bold text-stone-50 bg-slate-950 hover:bg-slate-800"
                disabled={isTwitterLoading || isLoading || isGoogleLoading}
              >
                {isTwitterLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Connecting...
                  </div>
                ) : (
                  <>
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    Continue with X
                  </>
                )}
              </Button>
            </div>

            <div className="relative">
              <Separator className="bg-purple-400/30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-card px-2 text-sm text-muted-foreground">Or</span>
              </div>
            </div>

            {/* Email/Password Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="border-purple-400 text-secondary-foreground bg-gray-950"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="border-purple-400 text-secondary-foreground pr-10 bg-gray-950"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold"
                disabled={isLoading}
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </Button>
            </form>

            <div className="text-center space-y-2">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-purple-400 hover:text-purple-300 text-sm underline block"
                disabled={isLoading}
              >
                Forgot Password?
              </button>
            </div>

            <div className="text-center">
              <span className="text-sm text-muted-foreground">
                Don't have an account?
              </span>
              <button
                type="button"
                onClick={() => navigate('/signup')}
                className="ml-2 text-purple-400 hover:text-purple-300 text-sm font-medium underline"
              >
                Sign Up
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
