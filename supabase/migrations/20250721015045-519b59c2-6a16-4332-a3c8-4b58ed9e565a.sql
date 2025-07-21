-- Create posts table for live news stream
CREATE TABLE public.posts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  event_id UUID,
  content TEXT,
  media JSONB DEFAULT '[]'::jsonb,
  post_type TEXT NOT NULL DEFAULT 'general',
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_by_name TEXT,
  created_by_image TEXT
);

-- Create blocked_users table to track blocked users per event
CREATE TABLE public.blocked_users (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  event_id UUID,
  blocked_by UUID NOT NULL,
  blocked_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  reason TEXT
);

-- Enable RLS on posts table
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

-- Enable RLS on blocked_users table
ALTER TABLE public.blocked_users ENABLE ROW LEVEL SECURITY;

-- Create policies for posts table
CREATE POLICY "Users can view active posts" 
ON public.posts 
FOR SELECT 
USING (status = 'active');

CREATE POLICY "Authenticated users can create posts" 
ON public.posts 
FOR INSERT 
WITH CHECK (auth.uid() = user_id AND status = 'active');

CREATE POLICY "Users can update their own posts" 
ON public.posts 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Event creators and master admins can delete posts" 
ON public.posts 
FOR DELETE 
USING (
  EXISTS (
    SELECT 1 FROM events 
    WHERE events.id = posts.event_id 
    AND (events.created_by = auth.uid() OR has_role(auth.uid(), 'master_admin'::app_role))
  )
);

CREATE POLICY "Event creators and master admins can update any post" 
ON public.posts 
FOR UPDATE 
USING (
  EXISTS (
    SELECT 1 FROM events 
    WHERE events.id = posts.event_id 
    AND (events.created_by = auth.uid() OR has_role(auth.uid(), 'master_admin'::app_role))
  )
);

-- Create policies for blocked_users table
CREATE POLICY "Event creators and master admins can view blocked users" 
ON public.blocked_users 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM events 
    WHERE events.id = blocked_users.event_id 
    AND (events.created_by = auth.uid() OR has_role(auth.uid(), 'master_admin'::app_role))
  )
);

CREATE POLICY "Event creators and master admins can block users" 
ON public.blocked_users 
FOR INSERT 
WITH CHECK (
  auth.uid() = blocked_by AND
  EXISTS (
    SELECT 1 FROM events 
    WHERE events.id = blocked_users.event_id 
    AND (events.created_by = auth.uid() OR has_role(auth.uid(), 'master_admin'::app_role))
  )
);

CREATE POLICY "Event creators and master admins can manage blocked users" 
ON public.blocked_users 
FOR DELETE 
USING (
  EXISTS (
    SELECT 1 FROM events 
    WHERE events.id = blocked_users.event_id 
    AND (events.created_by = auth.uid() OR has_role(auth.uid(), 'master_admin'::app_role))
  )
);

-- Create trigger for automatic timestamp updates on posts
CREATE TRIGGER update_posts_updated_at
BEFORE UPDATE ON public.posts
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();