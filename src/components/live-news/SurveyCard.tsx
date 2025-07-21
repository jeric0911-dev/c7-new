import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { BarChart3, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Survey {
  id: string;
  title: string;
  description: string;
  survey_type: string;
  options: any;
  created_at: string;
  created_by: string;
}

interface SurveyCardProps {
  survey: Survey;
}

const SurveyCard = ({ survey }: SurveyCardProps) => {
  const { toast } = useToast();
  const [selectedOption, setSelectedOption] = useState('');
  const [feedbackText, setFeedbackText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!selectedOption && survey.survey_type !== 'feedback') {
      toast({
        title: "Please select an option",
        description: "You must choose an option before submitting",
        variant: "destructive"
      });
      return;
    }

    if (survey.survey_type === 'feedback' && !feedbackText.trim()) {
      toast({
        title: "Please provide feedback",
        description: "Please enter your feedback before submitting",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      let responseData;
      
      switch (survey.survey_type) {
        case 'multiple_choice':
          responseData = { selected_option: selectedOption };
          break;
        case 'yes_no_maybe':
          responseData = { answer: selectedOption };
          break;
        case 'feedback':
          responseData = { feedback: feedbackText };
          break;
        case 'graph_dials':
          responseData = { selected_option: selectedOption };
          break;
        default:
          responseData = { response: selectedOption };
      }

      const { error } = await supabase
        .from('survey_responses')
        .insert({
          survey_id: survey.id,
          response_data: responseData
        });

      if (error) throw error;

      setHasSubmitted(true);
      toast({
        title: "Response submitted!",
        description: "Thank you for participating in the survey"
      });

    } catch (error) {
      console.error('Error submitting survey response:', error);
      toast({
        title: "Error",
        description: "Failed to submit response. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderSurveyContent = () => {
    if (hasSubmitted) {
      return (
        <div className="text-center py-6">
          <BarChart3 size={48} className="text-green-400 mx-auto mb-3" />
          <p className="text-green-300 font-semibold">Thank you for your response!</p>
          <p className="text-gray-400 text-sm mt-1">Your feedback has been recorded.</p>
        </div>
      );
    }

    switch (survey.survey_type) {
      case 'multiple_choice':
        return (
          <div className="space-y-4">
            <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
              {survey.options.options?.map((option: string, index: number) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="text-white">{option}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );

      case 'yes_no_maybe':
        return (
          <div className="space-y-4">
            <p className="text-white mb-3">{survey.options.question}</p>
            <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
              {['Yes', 'No', 'Maybe'].map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={option} />
                  <Label htmlFor={option} className="text-white">{option}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );

      case 'feedback':
        return (
          <div className="space-y-4">
            <p className="text-white mb-3">{survey.options.prompt}</p>
            <Textarea
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Share your thoughts..."
              className="bg-gray-800 border-gray-600 text-white"
              rows={4}
            />
          </div>
        );

      case 'graph_dials':
        return (
          <div className="space-y-4">
            <p className="text-white mb-3">{survey.options.title}</p>
            <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
              {survey.options.dialLabels?.map((label: string, index: number) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={label} id={`dial-${index}`} />
                  <Label htmlFor={`dial-${index}`} className="text-white">{label}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );

      default:
        return <p className="text-gray-400">Unknown survey type</p>;
    }
  };

  return (
    <Card className="bg-gradient-to-br from-blue-900/30 via-indigo-900/30 to-slate-900/30 backdrop-blur-sm border border-blue-500/20 shadow-xl">
      {/* Survey Header */}
      <CardHeader>
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-10 h-10 border-2 border-blue-400/30">
            <AvatarImage src="" />
            <AvatarFallback className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
              <BarChart3 size={16} />
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-white">Event Survey</p>
            <p className="text-xs text-blue-200">{new Date(survey.created_at).toLocaleString()}</p>
          </div>
        </div>
        <CardTitle className="text-white">{survey.title}</CardTitle>
        {survey.description && (
          <p className="text-blue-200 text-sm">{survey.description}</p>
        )}
      </CardHeader>

      {/* Survey Content */}
      <CardContent>
        {renderSurveyContent()}
        
        {!hasSubmitted && (
          <div className="mt-6 flex justify-end">
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Response'}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SurveyCard;