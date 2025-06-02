
import { MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const EventAdminContact = () => {
  return (
    <div className="flex items-center justify-between mb-8 px-6">
      <div className="flex items-center gap-3">
        <Avatar className="w-12 h-12">
          <AvatarImage src="" />
          <AvatarFallback className="bg-muted text-muted-foreground">
            A
          </AvatarFallback>
        </Avatar>
        <span className="text-white font-medium">Admin</span>
      </div>
      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
        <MessageSquare size={20} />
      </Button>
    </div>
  );
};

export default EventAdminContact;
