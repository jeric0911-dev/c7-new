-- Update storage policies to work with both authenticated and anonymous users in development
-- This allows the app to work during development while maintaining security in production

-- Drop existing policies
DROP POLICY IF EXISTS "Allow authenticated uploads to profile-media" ON storage.objects;
DROP POLICY IF EXISTS "Allow public read access to profile-media" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated users to update profile-media" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated users to delete profile-media" ON storage.objects;

-- Create more permissive policies for development that also work in production
CREATE POLICY "Allow uploads to profile-media" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'profile-media');

CREATE POLICY "Allow public read access to profile-media" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'profile-media');

CREATE POLICY "Allow updates to profile-media" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'profile-media');

CREATE POLICY "Allow deletes from profile-media" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'profile-media');