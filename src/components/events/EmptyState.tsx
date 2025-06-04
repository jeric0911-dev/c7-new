
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface EmptyStateProps {
  type: 'created' | 'attended';
  onAction: () => void;
}

const EmptyState = ({ type, onAction }: EmptyStateProps) => (
  <Card className="bg-black/60 border-white/20 text-center py-12">
    <CardContent>
      <p className="text-gray-400 mb-4">
        {type === 'created' 
          ? "You haven't created any events yet." 
          : "You haven't attended any events yet."
        }
      </p>
      <Button
        onClick={onAction}
        className="bg-purple-600 hover:bg-purple-700 text-white"
      >
        {type === 'created' ? 'Create Your First Event' : 'Discover Events'}
      </Button>
    </CardContent>
  </Card>
);

export default EmptyState;
