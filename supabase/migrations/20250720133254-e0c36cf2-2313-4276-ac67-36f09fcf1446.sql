-- Create surveys table for news page survey functionality
CREATE TABLE IF NOT EXISTS public.surveys (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  survey_type TEXT NOT NULL,
  options JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_public BOOLEAN NOT NULL DEFAULT true,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_by UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE
);

-- Create survey_responses table for storing user responses
CREATE TABLE IF NOT EXISTS public.survey_responses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  survey_id UUID NOT NULL,
  user_id UUID,
  response_data JSONB NOT NULL,
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.surveys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.survey_responses ENABLE ROW LEVEL SECURITY;

-- Create policies for surveys
CREATE POLICY "Public surveys are viewable by everyone" 
ON public.surveys 
FOR SELECT 
USING (is_public = true OR created_by = auth.uid());

CREATE POLICY "Survey creators can insert their own surveys" 
ON public.surveys 
FOR INSERT 
WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Survey creators can update their own surveys" 
ON public.surveys 
FOR UPDATE 
USING (auth.uid() = created_by);

CREATE POLICY "Survey creators can delete their own surveys" 
ON public.surveys 
FOR DELETE 
USING (auth.uid() = created_by);

-- Create policies for survey responses
CREATE POLICY "Users can view responses to public surveys" 
ON public.survey_responses 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM surveys 
    WHERE surveys.id = survey_responses.survey_id 
    AND (surveys.is_public = true OR surveys.created_by = auth.uid())
  )
);

CREATE POLICY "Users can submit responses to active public surveys" 
ON public.survey_responses 
FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM surveys 
    WHERE surveys.id = survey_responses.survey_id 
    AND surveys.is_active = true 
    AND surveys.is_public = true
  )
);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates on surveys
CREATE TRIGGER update_surveys_updated_at
    BEFORE UPDATE ON public.surveys
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();