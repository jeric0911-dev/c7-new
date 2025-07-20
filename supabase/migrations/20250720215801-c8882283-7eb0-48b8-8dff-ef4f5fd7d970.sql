-- Create a bucket for admin profile images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('admin-profiles', 'admin-profiles', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/gif', 'image/webp']);

-- Create policies for admin profile images
CREATE POLICY "Admin profile images are publicly accessible"
ON storage.objects
FOR SELECT
USING (bucket_id = 'admin-profiles');

CREATE POLICY "Authenticated users can upload admin profile images"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'admin-profiles' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update admin profile images"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'admin-profiles' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete admin profile images"
ON storage.objects
FOR DELETE
USING (bucket_id = 'admin-profiles' AND auth.role() = 'authenticated');

-- Create admin_profiles table to store admin profile data
CREATE TABLE public.admin_profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  admin_username TEXT NOT NULL UNIQUE,
  profile_image_url TEXT,
  display_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on admin_profiles
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;

-- Create policies for admin_profiles
CREATE POLICY "Admin profiles are publicly viewable"
ON public.admin_profiles
FOR SELECT
USING (true);

CREATE POLICY "Authenticated users can manage admin profiles"
ON public.admin_profiles
FOR ALL
USING (auth.role() = 'authenticated');

-- Insert the Event Admin profile
INSERT INTO public.admin_profiles (admin_username, profile_image_url, display_name)
VALUES ('Admin', '/lovable-uploads/445e6252-09a6-4803-a7a7-ebebd3290704.png', 'Event Creator');

-- Create trigger for updated_at
CREATE TRIGGER update_admin_profiles_updated_at
BEFORE UPDATE ON public.admin_profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();