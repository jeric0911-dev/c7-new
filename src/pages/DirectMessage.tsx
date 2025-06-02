
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';

const DirectMessage = () => {
  const navigate = useNavigate();
  const [customMessage, setCustomMessage] = useState('');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Example contact data - in real app this would come from props/routing
  const contact = {
    id: '1',
    name: 'Sarah Chen',
    profession: 'Software Developer',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    mission: 'Passionate about creating innovative solutions that bridge the gap between technology and human needs. I believe in building software that makes a meaningful impact on people\'s lives.'
  };

  const presetMessages = [
    {
      id: 1,
      text: "Hi! I'd love to connect and learn more about your work.",
      description: "Friendly introduction"
    },
    {
      id: 2,
      text: "I'm interested in collaborating on a project. Would you be open to discussing?",
      description: "Collaboration inquiry"
    },
    {
      id: 3,
      text: "I saw your profile and would love to grab coffee sometime to chat about our shared interests.",
      description: "Coffee meetup"
    }
  ];

  const handlePresetMessage = (message: string) => {
    console.log('Filling custom message with preset:', message);
    setCustomMessage(message);
  };

  const handleCustomMessage = () => {
    if (!customMessage.trim()) return;
    console.log('Sending custom message:', customMessage, 'to:', contact.name);
    setCustomMessage('');
    // TODO: Implement message sending functionality
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center gap-3 sm:gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Avatar 
              className="w-20 h-20 sm:w-24 sm:h-24 cursor-pointer"
              onClick={() => setIsProfileModalOpen(true)}
            >
              <AvatarImage src={contact.image} alt={contact.name} />
              <AvatarFallback className="bg-muted text-muted-foreground">
                <User size={32} />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Message to {contact.name}
              </h1>
              <p className="text-gray-400 text-sm">{contact.profession}</p>
              <p className="text-white text-xs mt-1 leading-relaxed break-words">
                {contact.mission}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-6 space-y-6">
        {/* Preset Messages */}
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground text-lg">Quick Messages</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {presetMessages.map((preset) => (
              <Button
                key={preset.id}
                onClick={() => handlePresetMessage(preset.text)}
                variant="outline"
                className="w-full text-left h-auto p-3 sm:p-4 bg-secondary/20 border-border hover:bg-secondary/30 transition-colors"
              >
                <div className="space-y-1 w-full">
                  <div className="text-sm font-medium text-foreground text-left">{preset.description}</div>
                  <div className="text-xs text-muted-foreground leading-relaxed text-left whitespace-normal">
                    "{preset.text}"
                  </div>
                </div>
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Custom Message */}
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground text-lg">Custom Message</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Write your message here..."
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="min-h-[100px] sm:min-h-[120px] bg-input border-border text-foreground placeholder-muted-foreground resize-none"
              rows={4}
            />
            <div className="flex justify-end">
              <Button
                onClick={handleCustomMessage}
                disabled={!customMessage.trim()}
                className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 w-full sm:w-auto"
              >
                <Send size={16} className="mr-2" />
                Send Message
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Profile Picture Modal */}
      <ProfilePictureModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        imageSrc={contact.image}
        name={contact.name}
      />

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

export default DirectMessage;
