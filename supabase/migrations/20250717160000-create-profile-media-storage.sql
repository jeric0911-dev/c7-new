-- This migration sets up the profile-media storage bucket configuration
-- Note: The actual bucket creation needs to be done through the Supabase dashboard
-- or using the Supabase CLI storage commands

-- Create a function to check if profile-media bucket exists
CREATE OR REPLACE FUNCTION check_profile_media_bucket()
RETURNS BOOLEAN AS $$
DECLARE
  bucket_exists BOOLEAN;
BEGIN
  SELECT EXISTS(
    SELECT 1 FROM storage.buckets WHERE id = 'profile-media'
  ) INTO bucket_exists;
  
  RETURN bucket_exists;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create a function to get storage bucket info
CREATE OR REPLACE FUNCTION get_storage_buckets()
RETURNS TABLE (
  id TEXT,
  name TEXT,
  public BOOLEAN,
  file_size_limit BIGINT,
  allowed_mime_types TEXT[]
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    b.id,
    b.name,
    b.public,
    b.file_size_limit,
    b.allowed_mime_types
  FROM storage.buckets b;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant permissions for authenticated users to access storage
GRANT USAGE ON SCHEMA storage TO authenticated;
GRANT SELECT ON storage.buckets TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON storage.objects TO authenticated;

-- Create a helper function for profile media operations
CREATE OR REPLACE FUNCTION create_profile_media_path(user_id UUID, filename TEXT)
RETURNS TEXT AS $$
BEGIN
  RETURN user_id::text || '/' || filename;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER; 