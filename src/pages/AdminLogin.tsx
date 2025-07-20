
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import C7LinkLogo from '@/components/C7LinkLogo';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Master Admin credentials
    if (username === 'master' && password === 'master123') {
      localStorage.setItem('adminAuthenticated', 'true');
      localStorage.setItem('adminType', 'master');
      toast({
        title: "Welcome Master Admin",
        description: "Successfully logged into C7Link Master Admin Panel"
      });
      navigate('/admin/master-dashboard');
    }
    // Event Admin credentials
    else if (username === 'Admin' && password === 'c7link') {
      localStorage.setItem('adminAuthenticated', 'true');
      localStorage.setItem('adminType', 'event_admin');
      localStorage.setItem('adminUser', 'Admin');
      toast({
        title: "Welcome Event Admin",
        description: "Successfully logged into Event Admin Panel"
      });
      navigate('/admin/master-dashboard');
    }
    // Regular Admin credentials
    else if (username === 'Aaminc7' && password === 'c7data') {
      localStorage.setItem('adminAuthenticated', 'true');
      localStorage.setItem('adminType', 'regular');
      toast({
        title: "Welcome Admin",
        description: "Successfully logged into C7Link CMS"
      });
      navigate('/admin/dashboard');
    } else {
      toast({
        title: "Access Denied",
        description: "Invalid credentials. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <C7LinkLogo size="lg" />
          <h1 className="text-2xl font-bold mt-4 text-purple-400">Admin CMS</h1>
          <p className="text-gray-400 mt-2">Master Admin or Regular Admin Access</p>
        </div>

        <Card className="border-purple-400/30 backdrop-blur-sm bg-zinc-950">
          <CardHeader className="text-center">
            <CardTitle className="text-purple-400">Administrator Access</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="border-purple-400 bg-gray-950 text-white"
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
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                Access CMS
              </Button>
            </form>

            <div className="mt-6 p-4 bg-gray-800/50 rounded-lg">
              <h3 className="text-sm font-medium text-purple-400 mb-2">Available Accounts:</h3>
              <div className="text-xs text-gray-400 space-y-1">
                <div><strong>Master Admin:</strong> master / master123</div>
                <div><strong>Event Admin:</strong> Admin / c7link</div>
                <div><strong>Regular Admin:</strong> Aaminc7 / c7data</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminLogin;
