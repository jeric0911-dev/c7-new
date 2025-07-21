
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import C7LinkLogo from '@/components/C7LinkLogo';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signIn, user, isMasterAdmin, isEventAdmin } = useAdminAuth();

  // Handle redirect if already authenticated
  useEffect(() => {
    if (user) {
      if (isMasterAdmin) {
        navigate('/admin/master-dashboard');
      } else if (isEventAdmin) {
        navigate('/admin/event-dashboard');
      }
    }
  }, [user, isMasterAdmin, isEventAdmin, navigate]);

  // Show loading state during redirect
  if (user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white flex items-center justify-center p-6">
        <div className="text-center">
          <C7LinkLogo size="lg" />
          <div className="mt-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400 mx-auto"></div>
            <p className="text-purple-400 mt-4">Redirecting to dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await signIn(email, password);
      
      if (error) {
        toast({
          title: "Access Denied",
          description: "Invalid credentials or insufficient permissions.",
          variant: "destructive"
        });
      } else {
        toast({
          title: "Welcome",
          description: "Successfully logged into Admin Panel"
        });
      }
    } catch (error) {
      toast({
        title: "Access Denied",
        description: "An error occurred during login.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <C7LinkLogo size="lg" />
          <h1 className="text-2xl font-bold mt-4 text-purple-400">Admin Access</h1>
          <p className="text-gray-400 mt-2">Event Admin Dashboard</p>
        </div>

        <Card className="border-purple-400/30 backdrop-blur-sm bg-zinc-950">
          <CardHeader className="text-center">
            <CardTitle className="text-purple-400">Event Administrator Login</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-purple-400 bg-gray-950 text-white"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-purple-400 bg-gray-950 text-white"
                  placeholder="Enter your password"
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-purple-600 hover:bg-purple-700"
                disabled={isLoading}
              >
                {isLoading ? 'Signing In...' : 'Access Dashboard'}
              </Button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-sm text-gray-400">
                Need master admin access?{' '}
                <button 
                  onClick={() => navigate('/admin/auth')}
                  className="text-purple-400 hover:text-purple-300 underline"
                >
                  Sign in here
                </button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminLogin;
