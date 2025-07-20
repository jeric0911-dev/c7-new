import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import C7LinkLogo from '@/components/C7LinkLogo';

const TestAdminMessaging = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const sendAdminMessage = async () => {
    if (!user || !message.trim()) return;

    setIsSending(true);

    try {
      // Get current user's profile
      let senderName = user.email || 'Anonymous User';
      let senderProfession = 'User';

      try {
        const { data: profile } = await supabase
          .from('profiles')
          .select('name, profession')
          .eq('id', user.id)
          .single();

        if (profile?.name) {
          senderName = profile.name;
        }
        if (profile?.profession) {
          senderProfession = profile.profession;
        }
      } catch (error) {
        console.log('Could not fetch user profile, using defaults');
      }

      // Send admin message
      const { data: messageData, error: messageError } = await supabase
        .from('direct_messages')
        .insert({
          sender_id: user.id,
          sender_name: senderName,
          recipient_id: 'admin',
          content: message,
          contact_name: 'Master Admin'
        })
        .select()
        .single();

      if (messageError) throw messageError;

      // Create admin notification
      const { error: notificationError } = await supabase
        .from('notifications')
        .insert({
          user_id: 'admin',
          type: 'admin_message',
          title: `Admin Message from ${senderName}`,
          message: message,
          data: {
            sender_id: user.id,
            sender_name: senderName,
            sender_email: user.email,
            sender_profession: senderProfession,
            sender_image: '/placeholder.svg',
            message_id: messageData.id,
            full_message: message,
            admin_message: true
          }
        });

      if (notificationError) {
        console.error('Failed to create admin notification:', notificationError);
      }

      toast({
        title: "Message Sent",
        description: "Your message has been sent to the Master Admin"
      });

      setMessage('');
    } catch (error) {
      console.error('Error sending admin message:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSending(false);
    }
  };

  const goToMasterAdmin = () => {
    navigate('/admin/master-dashboard');
  };

  const goToAdminLogin = () => {
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <C7LinkLogo size="lg" />
          <h1 className="text-3xl font-bold mt-4 text-purple-400">Master Admin Messaging Test</h1>
          <p className="text-gray-400 mt-2">Test the Master Admin messaging functionality</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Send Admin Message */}
          <Card className="border-purple-400/30 backdrop-blur-sm bg-zinc-950">
            <CardHeader>
              <CardTitle className="text-purple-400">Send Admin Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Message to Master Admin
                </label>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message here..."
                  className="bg-gray-900 border-purple-400/30 text-white resize-none"
                  rows={4}
                />
              </div>
              <Button
                onClick={sendAdminMessage}
                disabled={!message.trim() || isSending}
                className="w-full bg-purple-600 hover:bg-purple-700"
              >
                {isSending ? 'Sending...' : 'Send to Master Admin'}
              </Button>
            </CardContent>
          </Card>

          {/* Admin Access */}
          <Card className="border-purple-400/30 backdrop-blur-sm bg-zinc-950">
            <CardHeader>
              <CardTitle className="text-purple-400">Master Admin Access</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Button
                  onClick={goToAdminLogin}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  Login as Master Admin
                </Button>
                <Button
                  onClick={goToMasterAdmin}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  View Master Admin Dashboard
                </Button>
              </div>

              <div className="p-4 bg-gray-800/50 rounded-lg">
                <h3 className="text-sm font-medium text-purple-400 mb-2">Master Admin Credentials:</h3>
                <div className="text-xs text-gray-400 space-y-1">
                  <div><strong>Username:</strong> master</div>
                  <div><strong>Password:</strong> master123</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Button
            onClick={() => navigate('/')}
            variant="outline"
            className="border-purple-400 text-purple-400"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TestAdminMessaging; 