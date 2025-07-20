import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Plus, Trash2, BarChart, Users, Star, ThumbsUp, CheckSquare, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface SurveyOption {
  id: string;
  text: string;
}

interface SurveyTemplate {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  type: string;
  defaultOptions: string[];
  color: string;
}

const surveyTemplates: SurveyTemplate[] = [
  {
    id: 'multiple-choice',
    name: 'Multiple Choice',
    description: 'Single selection from multiple options',
    icon: CheckSquare,
    type: 'multiple_choice',
    defaultOptions: ['Option 1', 'Option 2', 'Option 3'],
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'rating',
    name: 'Star Rating',
    description: 'Rate from 1 to 5 stars',
    icon: Star,
    type: 'rating',
    defaultOptions: ['1', '2', '3', '4', '5'],
    color: 'from-yellow-500 to-yellow-600'
  },
  {
    id: 'thumbs',
    name: 'Thumbs Up/Down',
    description: 'Simple yes/no or like/dislike',
    icon: ThumbsUp,
    type: 'thumbs',
    defaultOptions: ['👍 Yes', '👎 No'],
    color: 'from-green-500 to-green-600'
  },
  {
    id: 'poll',
    name: 'Quick Poll',
    description: 'Multiple choice poll with real-time results',
    icon: BarChart,
    type: 'poll',
    defaultOptions: ['Option A', 'Option B', 'Option C'],
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'feedback',
    name: 'Event Feedback',
    description: 'Collect feedback about events',
    icon: Users,
    type: 'feedback',
    defaultOptions: ['Excellent', 'Good', 'Fair', 'Poor'],
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    id: 'schedule',
    name: 'Schedule Preference',
    description: 'Choose preferred times or dates',
    icon: Calendar,
    type: 'schedule',
    defaultOptions: ['Morning', 'Afternoon', 'Evening'],
    color: 'from-teal-500 to-teal-600'
  }
];

const SurveyCreate = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<SurveyTemplate | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [options, setOptions] = useState<SurveyOption[]>([]);
  const [expiresIn, setExpiresIn] = useState('7'); // days
  const [isCreating, setIsCreating] = useState(false);

  const handleTemplateSelect = (template: SurveyTemplate) => {
    setSelectedTemplate(template);
    setTitle('');
    setDescription('');
    setOptions(template.defaultOptions.map((opt, index) => ({
      id: `option-${index}`,
      text: opt
    })));
  };

  const addOption = () => {
    setOptions(prev => [...prev, {
      id: `option-${Date.now()}`,
      text: ''
    }]);
  };

  const updateOption = (id: string, text: string) => {
    setOptions(prev => prev.map(opt => 
      opt.id === id ? { ...opt, text } : opt
    ));
  };

  const removeOption = (id: string) => {
    setOptions(prev => prev.filter(opt => opt.id !== id));
  };

  const handleCreateSurvey = async () => {
    if (!selectedTemplate || !title.trim() || options.length < 2) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields and add at least 2 options.",
        variant: "destructive"
      });
      return;
    }

    setIsCreating(true);
    
    try {
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + parseInt(expiresIn));

      const { data, error } = await supabase
        .from('surveys')
        .insert({
          title: title.trim(),
          description: description.trim() || null,
          survey_type: selectedTemplate.type,
          options: options.map(opt => opt.text.trim()).filter(Boolean),
          is_public: true,
          is_active: true,
          expires_at: expiresAt.toISOString(),
          created_by: (await supabase.auth.getUser()).data.user?.id || 'anonymous'
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Survey Created!",
        description: "Your survey has been created and posted to the news feed.",
      });

      // Navigate back to news page
      navigate('/news');
    } catch (error) {
      console.error('Error creating survey:', error);
      toast({
        title: "Error",
        description: "Failed to create survey. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-600 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-3 py-3">
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate(-1)} className="p-2 text-white hover:bg-purple-800/30">
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className="text-lg sm:text-2xl font-bold text-white">
                Create Survey
              </h1>
              <p className="text-purple-200 text-xs sm:text-sm">
                Choose a template and customize your survey
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-3 sm:px-4 py-6">
        {!selectedTemplate ? (
          /* Template Selection */
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-white mb-2">Choose a Survey Style</h2>
              <p className="text-purple-200">Select from our pre-designed templates</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {surveyTemplates.map((template) => {
                const IconComponent = template.icon;
                return (
                  <Card 
                    key={template.id}
                    className="bg-gradient-to-br from-purple-900/30 via-indigo-900/30 to-slate-900/30 border-purple-500/20 hover:border-purple-400/40 transition-all cursor-pointer hover:scale-105 animate-fade-in"
                    onClick={() => handleTemplateSelect(template)}
                  >
                    <CardHeader className="pb-3">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${template.color} flex items-center justify-center mb-3`}>
                        <IconComponent size={24} className="text-white" />
                      </div>
                      <CardTitle className="text-white text-lg">{template.name}</CardTitle>
                      <CardDescription className="text-purple-200 text-sm">
                        {template.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-1">
                        {template.defaultOptions.slice(0, 2).map((option, index) => (
                          <div key={index} className="bg-black/20 rounded px-2 py-1 text-xs text-purple-300">
                            {option}
                          </div>
                        ))}
                        {template.defaultOptions.length > 2 && (
                          <div className="text-xs text-purple-400">
                            +{template.defaultOptions.length - 2} more
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        ) : (
          /* Survey Builder */
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                onClick={() => setSelectedTemplate(null)}
                className="text-purple-300 hover:text-white"
              >
                <ArrowLeft size={16} className="mr-2" />
                Back to Templates
              </Button>
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${selectedTemplate.color} flex items-center justify-center`}>
                <selectedTemplate.icon size={16} className="text-white" />
              </div>
              <span className="text-white font-medium">{selectedTemplate.name}</span>
            </div>

            <Card className="bg-gradient-to-br from-purple-900/30 via-indigo-900/30 to-slate-900/30 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Survey Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-purple-200 mb-2">
                    Survey Title *
                  </label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter survey title..."
                    className="bg-black/20 border-purple-500/30 text-white placeholder-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-purple-200 mb-2">
                    Description (Optional)
                  </label>
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your survey..."
                    className="bg-black/20 border-purple-500/30 text-white placeholder-purple-400"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-purple-200 mb-2">
                    Expires In (Days)
                  </label>
                  <Input
                    type="number"
                    value={expiresIn}
                    onChange={(e) => setExpiresIn(e.target.value)}
                    min="1"
                    max="30"
                    className="bg-black/20 border-purple-500/30 text-white w-24"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-900/30 via-indigo-900/30 to-slate-900/30 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  Survey Options
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={addOption}
                    className="bg-purple-600/20 border-purple-500/30 text-purple-200 hover:bg-purple-600/30"
                  >
                    <Plus size={16} className="mr-1" />
                    Add Option
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {options.map((option, index) => (
                  <div key={option.id} className="flex gap-2 items-center">
                    <span className="text-purple-300 text-sm w-8">{index + 1}.</span>
                    <Input
                      value={option.text}
                      onChange={(e) => updateOption(option.id, e.target.value)}
                      placeholder={`Option ${index + 1}`}
                      className="bg-black/20 border-purple-500/30 text-white placeholder-purple-400 flex-1"
                    />
                    {options.length > 2 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeOption(option.id)}
                        className="text-red-400 hover:text-red-300 p-2"
                      >
                        <Trash2 size={16} />
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="flex gap-3 justify-end">
              <Button 
                variant="outline"
                onClick={() => navigate('/news')}
                className="bg-transparent border-purple-500/30 text-purple-200 hover:bg-purple-600/20"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleCreateSurvey}
                disabled={isCreating || !title.trim() || options.length < 2}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                {isCreating ? 'Creating...' : 'Create Survey'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SurveyCreate;