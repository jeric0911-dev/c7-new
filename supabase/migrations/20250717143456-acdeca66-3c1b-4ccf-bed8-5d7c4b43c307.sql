-- Create user_notes_media table to replace localStorage for contact notes and media
CREATE TABLE public.user_notes_media (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  contact_id TEXT NOT NULL,
  note TEXT,
  media JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.user_notes_media ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view their own notes and media" 
ON public.user_notes_media 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own notes and media" 
ON public.user_notes_media 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own notes and media" 
ON public.user_notes_media 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own notes and media" 
ON public.user_notes_media 
FOR DELETE 
USING (auth.uid() = user_id);

-- Create user_favorite_contacts table to replace localStorage for favorites
CREATE TABLE public.user_favorite_contacts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  contact_id TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, contact_id)
);

-- Enable RLS
ALTER TABLE public.user_favorite_contacts ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view their own favorite contacts" 
ON public.user_favorite_contacts 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own favorite contacts" 
ON public.user_favorite_contacts 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own favorite contacts" 
ON public.user_favorite_contacts 
FOR DELETE 
USING (auth.uid() = user_id);

-- Create direct_messages table to replace localStorage for messages
CREATE TABLE public.direct_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  sender_id UUID NOT NULL,
  sender_name TEXT NOT NULL,
  recipient_id TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  content TEXT NOT NULL,
  message_type TEXT DEFAULT 'direct_message',
  status TEXT DEFAULT 'sent',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.direct_messages ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view messages they sent or received" 
ON public.direct_messages 
FOR SELECT 
USING (auth.uid() = sender_id OR auth.uid()::text = recipient_id);

CREATE POLICY "Users can insert their own messages" 
ON public.direct_messages 
FOR INSERT 
WITH CHECK (auth.uid() = sender_id);

-- Create notifications table to replace localStorage for notifications
CREATE TABLE public.notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  data JSONB DEFAULT '{}'::jsonb,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view their own notifications" 
ON public.notifications 
FOR SELECT 
USING (auth.uid()::text = user_id);

CREATE POLICY "Anyone can insert notifications" 
ON public.notifications 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Users can update their own notifications" 
ON public.notifications 
FOR UPDATE 
USING (auth.uid()::text = user_id);

-- Add update trigger for user_notes_media
CREATE TRIGGER update_user_notes_media_updated_at
BEFORE UPDATE ON public.user_notes_media
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();