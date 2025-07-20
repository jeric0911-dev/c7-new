import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { BarChart, Star, ThumbsUp, CheckSquare, Users, Calendar, User } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Survey {
  id: string;
  title: string;
  description?: string;
  survey_type: string;
  options: string[];
  created_at: string;
  expires_at?: string;
  is_active: boolean;
}

interface SurveyCardProps {
  survey: Survey;
}

const typeIcons = {
  multiple_choice: CheckSquare,
  rating: Star,
  thumbs: ThumbsUp,
  poll: BarChart,
  feedback: Users,
  schedule: Calendar
};

const typeColors = {
  multiple_choice: 'from-blue-500 to-blue-600',
  rating: 'from-yellow-500 to-yellow-600',
  thumbs: 'from-green-500 to-green-600',
  poll: 'from-purple-500 to-purple-600',
  feedback: 'from-indigo-500 to-indigo-600',
  schedule: 'from-teal-500 to-teal-600'
};

const SurveyCard = ({ survey }: SurveyCardProps) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState<{ [key: string]: number }>({});
  const { toast } = useToast();

  const IconComponent = typeIcons[survey.survey_type as keyof typeof typeIcons] || CheckSquare;
  const colorClass = typeColors[survey.survey_type as keyof typeof typeColors] || 'from-purple-500 to-purple-600';

  const handleOptionSelect = (option: string) => {
    if (!hasVoted) {
      setSelectedOption(option);
    }
  };

  const handleSubmitVote = async () => {
    if (!selectedOption) return;

    setIsSubmitting(true);
    try {
      const { data: user } = await supabase.auth.getUser();
      
      const { error } = await supabase
        .from('survey_responses')
        .insert({
          survey_id: survey.id,
          user_id: user.user?.id,
          response_data: { selected_option: selectedOption }
        });

      if (error) throw error;

      setHasVoted(true);
      toast({
        title: "Vote Submitted!",
        description: "Thank you for your response.",
      });

      // Update results (simplified - in real app you'd fetch from server)
      setResults(prev => ({
        ...prev,
        [selectedOption]: (prev[selectedOption] || 0) + 1
      }));

    } catch (error) {
      console.error('Error submitting vote:', error);
      toast({
        title: "Error",
        description: "Failed to submit your vote. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTimeRemaining = () => {
    if (!survey.expires_at) return null;
    
    const expiresAt = new Date(survey.expires_at);
    const now = new Date();
    const diffMs = expiresAt.getTime() - now.getTime();
    
    if (diffMs <= 0) return "Expired";
    
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (diffDays > 0) {
      return `${diffDays} day${diffDays > 1 ? 's' : ''} remaining`;
    } else if (diffHours > 0) {
      return `${diffHours} hour${diffHours > 1 ? 's' : ''} remaining`;
    } else {
      return "Less than 1 hour remaining";
    }
  };

  const renderStarRating = () => {
    if (survey.survey_type !== 'rating') return null;

    return (
      <div className="flex gap-2 justify-center py-2">
        {[1, 2, 3, 4, 5].map((rating) => (
          <Button
            key={rating}
            variant={selectedOption === rating.toString() ? "default" : "outline"}
            size="sm"
            onClick={() => handleOptionSelect(rating.toString())}
            disabled={hasVoted}
            className={`${
              selectedOption === rating.toString() 
                ? 'bg-yellow-500 hover:bg-yellow-600' 
                : 'hover:bg-yellow-500/20'
            } border-yellow-500/30`}
          >
            <Star 
              size={16} 
              className={selectedOption === rating.toString() ? 'fill-white' : 'fill-yellow-400'} 
            />
          </Button>
        ))}
      </div>
    );
  };

  const renderOptions = () => {
    if (survey.survey_type === 'rating') {
      return renderStarRating();
    }

    return (
      <div className="space-y-2">
        {survey.options.map((option, index) => {
          const percentage = hasVoted && results[option] 
            ? Math.round((results[option] / Object.values(results).reduce((a, b) => a + b, 0)) * 100) 
            : 0;

          return (
            <div key={index} className="space-y-1">
              <Button
                variant={selectedOption === option ? "default" : "outline"}
                onClick={() => handleOptionSelect(option)}
                disabled={hasVoted}
                className={`w-full justify-start text-left h-auto py-3 px-4 ${
                  selectedOption === option 
                    ? 'bg-purple-600 hover:bg-purple-700' 
                    : 'bg-black/20 border-purple-500/30 text-white hover:bg-purple-600/20'
                }`}
              >
                <span className="flex-1">{option}</span>
                {hasVoted && (
                  <span className="text-sm opacity-80">{percentage}%</span>
                )}
              </Button>
              
              {hasVoted && (
                <Progress 
                  value={percentage} 
                  className="h-1 bg-purple-900/30"
                />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <Card className="bg-gradient-to-br from-purple-900/30 via-indigo-900/30 to-slate-900/30 border-purple-500/20 animate-fade-in">
      {/* Survey Header */}
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-purple-400/30">
            <AvatarFallback className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white">
              <User size={14} className="sm:size-4" />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold text-white text-sm sm:text-base">Event Admin</p>
            <p className="text-xs text-purple-200">
              {new Date(survey.created_at).toLocaleDateString()}
            </p>
          </div>
          <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${colorClass} flex items-center justify-center`}>
            <IconComponent size={16} className="text-white" />
          </div>
        </div>

        <CardTitle className="text-white text-lg">{survey.title}</CardTitle>
        {survey.description && (
          <CardDescription className="text-purple-200">
            {survey.description}
          </CardDescription>
        )}
        
        {formatTimeRemaining() && (
          <div className="text-xs text-purple-300 bg-purple-900/30 rounded px-2 py-1 inline-block">
            {formatTimeRemaining()}
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {renderOptions()}

        {!hasVoted && selectedOption && (
          <Button 
            onClick={handleSubmitVote}
            disabled={isSubmitting}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Vote'}
          </Button>
        )}

        {hasVoted && (
          <div className="text-center py-2">
            <div className="text-green-400 text-sm font-medium">✓ Thank you for voting!</div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SurveyCard;