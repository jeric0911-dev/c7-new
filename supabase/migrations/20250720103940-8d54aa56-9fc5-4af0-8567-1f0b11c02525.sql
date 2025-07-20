-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Allow authenticated users to upload to profile-media" ON storage.objects;
DROP POLICY IF EXISTS "Allow public access to profile-media files" ON storage.objects;
DROP POLICY IF EXISTS "Allow users to update their own profile-media files" ON storage.objects;
DROP POLICY IF EXISTS "Allow users to delete their own profile-media files" ON storage.objects;

-- Create comprehensive RLS policies for the profile-media bucket
CREATE POLICY "Allow authenticated uploads to profile-media" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'profile-media' AND auth.uid() IS NOT NULL);

CREATE POLICY "Allow public read access to profile-media" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'profile-media');

CREATE POLICY "Allow authenticated users to update profile-media" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'profile-media' AND auth.uid() IS NOT NULL);

CREATE POLICY "Allow authenticated users to delete profile-media" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'profile-media' AND auth.uid() IS NOT NULL);