import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Eye, EyeOff, BarChart3, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface Survey {
  id: string;
  title: string;
  description: string;
  survey_type: string;
  is_public: boolean;
  is_active: boolean;
  created_at: string;
  options: any;
}

const SurveyManagement = () => {
  const { toast } = useToast();
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSurveys();
  }, []);

  const loadSurveys = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('surveys')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSurveys(data || []);
    } catch (error) {
      console.error('Error loading surveys:', error);
      toast({
        title: "Error",
        description: "Failed to load surveys",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSurveyVisibility = async (surveyId: string, isPublic: boolean) => {
    try {
      const { error } = await supabase
        .from('surveys')
        .update({ is_public: isPublic })
        .eq('id', surveyId);

      if (error) throw error;

      setSurveys(prev => prev.map(survey => 
        survey.id === surveyId 
          ? { ...survey, is_public: isPublic }
          : survey
      ));

      toast({
        title: isPublic ? "Survey Published" : "Survey Hidden",
        description: isPublic 
          ? "Survey is now visible on the news feed" 
          : "Survey has been hidden from the news feed"
      });
    } catch (error) {
      console.error('Error updating survey visibility:', error);
      toast({
        title: "Error",
        description: "Failed to update survey visibility",
        variant: "destructive"
      });
    }
  };

  const toggleSurveyActive = async (surveyId: string, isActive: boolean) => {
    try {
      const { error } = await supabase
        .from('surveys')
        .update({ is_active: isActive })
        .eq('id', surveyId);

      if (error) throw error;

      setSurveys(prev => prev.map(survey => 
        survey.id === surveyId 
          ? { ...survey, is_active: isActive }
          : survey
      ));

      toast({
        title: isActive ? "Survey Activated" : "Survey Deactivated",
        description: isActive 
          ? "Survey is now accepting responses" 
          : "Survey has been deactivated and won't accept new responses"
      });
    } catch (error) {
      console.error('Error updating survey status:', error);
      toast({
        title: "Error",
        description: "Failed to update survey status",
        variant: "destructive"
      });
    }
  };

  const deleteSurvey = async (surveyId: string) => {
    if (!confirm('Are you sure you want to delete this survey? This action cannot be undone.')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('surveys')
        .delete()
        .eq('id', surveyId);

      if (error) throw error;

      setSurveys(prev => prev.filter(survey => survey.id !== surveyId));

      toast({
        title: "Survey Deleted",
        description: "Survey has been permanently deleted"
      });
    } catch (error) {
      console.error('Error deleting survey:', error);
      toast({
        title: "Error",
        description: "Failed to delete survey",
        variant: "destructive"
      });
    }
  };

  const getSurveyTypeLabel = (type: string) => {
    switch (type) {
      case 'multiple_choice': return 'Multiple Choice';
      case 'yes_no_maybe': return 'Yes/No/Maybe';
      case 'feedback': return 'Feedback';
      case 'graph_dials': return 'Graph Dials';
      default: return type;
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <BarChart3 size={64} className="text-gray-500 mx-auto mb-4 animate-pulse" />
        <h3 className="text-xl font-semibold text-gray-300 mb-2">Loading surveys...</h3>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Survey Management</h2>
        <Badge variant="outline" className="text-purple-300 border-purple-300">
          {surveys.length} Total Surveys
        </Badge>
      </div>

      {surveys.length === 0 ? (
        <div className="text-center py-12">
          <BarChart3 size={64} className="text-gray-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-300 mb-2">No surveys yet</h3>
          <p className="text-gray-500">Create your first survey to get started.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {surveys.map((survey) => (
            <Card key={survey.id} className="bg-gradient-to-r from-purple-900/20 to-indigo-900/20 border-purple-500/20">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-white text-lg">{survey.title}</CardTitle>
                    {survey.description && (
                      <p className="text-purple-200 text-sm mt-1">{survey.description}</p>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary">{getSurveyTypeLabel(survey.survey_type)}</Badge>
                      <Badge variant={survey.is_active ? "default" : "outline"}>
                        {survey.is_active ? "Active" : "Inactive"}
                      </Badge>
                      <Badge variant={survey.is_public ? "default" : "outline"}>
                        {survey.is_public ? "Public" : "Private"}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">
                    {new Date(survey.created_at).toLocaleDateString()}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Eye size={16} className="text-purple-400" />
                      <span className="text-sm text-white">Visible on News Feed</span>
                      <Switch
                        checked={survey.is_public}
                        onCheckedChange={(checked) => toggleSurveyVisibility(survey.id, checked)}
                      />
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <BarChart3 size={16} className="text-purple-400" />
                      <span className="text-sm text-white">Accepting Responses</span>
                      <Switch
                        checked={survey.is_active}
                        onCheckedChange={(checked) => toggleSurveyActive(survey.id, checked)}
                      />
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteSurvey(survey.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default SurveyManagement;