
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Flag, UserX, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Notification } from '@/types/notification';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';

interface NotificationActionsProps {
  notification: Notification;
}

const NotificationActions = ({ notification }: NotificationActionsProps) => {
  const { toast } = useToast();

  const handleReport = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: "User Reported",
      description: `${notification.name} has been reported`,
    });
  };

  const handleBlock = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: "User Blocked",
      description: `${notification.name} has been blocked`,
    });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: "Notification Deleted",
      description: `Notification from ${notification.name} has been deleted`,
    });
  };

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Button
          size="sm"
          variant="ghost"
          onClick={(e) => e.stopPropagation()}
          className="h-6 w-6 p-0 text-purple-400 hover:text-purple-200 hover:bg-purple-800/50"
        >
          <MoreHorizontal size={14} />
        </Button>
      </ContextMenuTrigger>
      <ContextMenuContent className="bg-black border-purple-800/50 z-50">
        <ContextMenuItem 
          onClick={handleReport}
          className="text-purple-200 hover:bg-purple-900/50 cursor-pointer"
        >
          <Flag size={14} className="mr-2" />
          Report
        </ContextMenuItem>
        <ContextMenuItem 
          onClick={handleBlock}
          className="text-purple-200 hover:bg-purple-900/50 cursor-pointer"
        >
          <UserX size={14} className="mr-2" />
          Block
        </ContextMenuItem>
        <ContextMenuItem 
          onClick={handleDelete}
          className="text-red-400 hover:bg-red-900/50 cursor-pointer"
        >
          <Trash2 size={14} className="mr-2" />
          Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
};

export default NotificationActions;
