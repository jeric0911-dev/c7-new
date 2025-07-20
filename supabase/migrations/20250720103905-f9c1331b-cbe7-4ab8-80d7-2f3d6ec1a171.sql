-- Create the profile-media storage bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'profile-media',
  'profile-media', 
  true,
  52428800, -- 50MB limit
  ARRAY['video/mp4', 'video/mov', 'video/avi', 'video/webm', 'image/jpeg', 'image/png', 'image/gif']
);

-- Create RLS policies for the profile-media bucket
CREATE POLICY "Allow authenticated users to upload to profile-media" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'profile-media' AND auth.role() = 'authenticated');

CREATE POLICY "Allow public access to profile-media files" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'profile-media');

CREATE POLICY "Allow users to update their own profile-media files" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'profile-media' AND auth.role() = 'authenticated');

CREATE POLICY "Allow users to delete their own profile-media files" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'profile-media' AND auth.role() = 'authenticated');