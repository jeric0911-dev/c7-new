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
import { supabase } from '@/integrations/supabase/client'; // Make sure you have this set up correctly

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [link, setLink] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match. Please try again.",
        variant: "destructive"
      });
      return;
    }

    if (!agreedToTerms) {
      toast({
        title: "Terms Required",
        description: "Please accept the User Agreement and Privacy Policy.",
        variant: "destructive"
      });
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: 'https://new-c7link-project.lovable.app/welcome'
      }
    });

    if (error) {
      toast({
        title: "Sign Up Failed",
        description: error.message,
        variant: "destructive"
      });
      return;
    }

    const user = data.user;
    if (!user) {
      toast({
        title: "Unexpected Error",
        description: "User not returned from Supabase.",
        variant: "destructive"
      });
      return;
    }

    const { error: profileError } = await supabase.from('profiles').insert([
      {
        id: user.id,
        username,
        link,
        email
      }
    ]);

    if (profileError) {
      toast({
        title: "Profile Save Failed",
        description: profileError.message,
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Confirmation Sent",
      description: "Check your email to confirm your account."
    });

    navigate('/check-your-email');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark flex items-center justify-center p-6">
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
            <CardTitle className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text font-light text-xl text-zinc-50">
              Create an Account
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 bg-zinc-950">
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
                <Label htmlFor="username">Username</Label>
                <Input 
                  id="username"
                  type="text"
                  placeholder="Choose a username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                  className="border-purple-400 text-secondary-foreground bg-gray-950"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Create Password</Label>
                <div className="relative">
                  <Input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Create your password" 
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

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Input 
                    id="confirmPassword" 
                    type={showConfirmPassword ? "text" : "password"} 
                    placeholder="Confirm your password" 
                    value={confirmPassword} 
                    onChange={e => setConfirmPassword(e.target.value)} 
                    required 
                    className="border-purple-400 text-secondary-foreground pr-10 bg-gray-950" 
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="link">Personal Link (Optional)</Label>
                <Input 
                  id="link" 
                  type="url" 
                  placeholder="https://yourwebsite.com or social media profile" 
                  value={link} 
                  onChange={e => setLink(e.target.value)} 
                  className="border-purple-400 text-secondary-foreground bg-gray-950" 
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="terms" 
                  checked={agreedToTerms} 
                  onCheckedChange={checked => setAgreedToTerms(checked as boolean)} 
                  className="border-purple-400" 
                />
                <Label htmlFor="terms" className="text-sm">
                  I agree to the{' '}
                  <button 
                    type="button" 
                    onClick={() => navigate('/user-agreement')} 
                    className="text-purple-400 hover:text-purple-300 underline"
                  >
                    User Agreement
                  </button>
                  {' '}and{' '}
                  <button 
                    type="button" 
                    onClick={() => navigate('/user-agreement')} 
                    className="text-purple-400 hover:text-purple-300 underline"
                  >
                    Privacy Policy
                  </button>
                </Label>
              </div>

              <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold">
                Join
              </Button>
            </form>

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
