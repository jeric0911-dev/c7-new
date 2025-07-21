-- Create user roles enum
CREATE TYPE public.app_role AS ENUM ('user', 'event_admin', 'master_admin');

-- Create user_roles table
CREATE TABLE public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    created_by UUID REFERENCES auth.users(id),
    UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Create function to get user role
CREATE OR REPLACE FUNCTION public.get_user_role(_user_id UUID)
RETURNS app_role
LANGUAGE SQL
STABLE
SECURITY DEFINER
AS $$
  SELECT role
  FROM public.user_roles
  WHERE user_id = _user_id
  ORDER BY CASE 
    WHEN role = 'master_admin' THEN 1
    WHEN role = 'event_admin' THEN 2
    WHEN role = 'user' THEN 3
  END
  LIMIT 1
$$;

-- RLS Policies for user_roles
CREATE POLICY "Users can view their own roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Master admins can view all roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'master_admin'));

CREATE POLICY "Master admins can manage all roles"
ON public.user_roles
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'master_admin'))
WITH CHECK (public.has_role(auth.uid(), 'master_admin'));

-- Create events table for event management
CREATE TABLE public.events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    location TEXT,
    event_date TIMESTAMP WITH TIME ZONE,
    banner_url TEXT,
    qr_code_url TEXT,
    map_url TEXT,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'deleted')),
    created_by UUID REFERENCES auth.users(id) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on events
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- RLS Policies for events
CREATE POLICY "Event creators can manage their events"
ON public.events
FOR ALL
TO authenticated
USING (auth.uid() = created_by OR public.has_role(auth.uid(), 'master_admin'))
WITH CHECK (auth.uid() = created_by OR public.has_role(auth.uid(), 'master_admin'));

CREATE POLICY "Everyone can view active events"
ON public.events
FOR SELECT
TO authenticated
USING (status = 'active' OR auth.uid() = created_by OR public.has_role(auth.uid(), 'master_admin'));

-- Create event_participants table
CREATE TABLE public.event_participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'blocked', 'removed')),
    joined_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE (event_id, user_id)
);

-- Enable RLS on event_participants
ALTER TABLE public.event_participants ENABLE ROW LEVEL SECURITY;

-- RLS Policies for event_participants
CREATE POLICY "Event creators and master admins can manage participants"
ON public.event_participants
FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.events 
        WHERE events.id = event_participants.event_id 
        AND (events.created_by = auth.uid() OR public.has_role(auth.uid(), 'master_admin'))
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.events 
        WHERE events.id = event_participants.event_id 
        AND (events.created_by = auth.uid() OR public.has_role(auth.uid(), 'master_admin'))
    )
);

CREATE POLICY "Users can view their own participation"
ON public.event_participants
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Update admin_messages to link to events
ALTER TABLE public.direct_messages ADD COLUMN event_id UUID REFERENCES public.events(id);

-- Create trigger for updated_at on events
CREATE TRIGGER update_events_updated_at
BEFORE UPDATE ON public.events
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert master admin role (you'll need to replace with your user ID)
-- This will be done through the admin interface later