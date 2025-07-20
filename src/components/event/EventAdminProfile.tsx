
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User } from 'lucide-react';

const EventAdminProfile = () => {
  return (
    <div className="space-y-2">
      <Label className="text-foreground">Event Creator</Label>
      <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg border border-border">
        <Avatar className="w-10 h-10">
          <AvatarImage src="/lovable-uploads/e8fe7712-8603-4c40-bbab-bd6b7942aa40.png" />
          <AvatarFallback className="bg-muted text-muted-foreground">
            <User size={12} />
          </AvatarFallback>
        </Avatar>
        <span className="text-foreground font-medium">Event Creator</span>
      </div>
    </div>
  );
};

export default EventAdminProfile;
