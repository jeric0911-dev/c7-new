-- Fix security issue: Set search_path for all functions to prevent malicious schema attacks

-- Update has_role function
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$function$;

-- Update handle_user_sign_in function
CREATE OR REPLACE FUNCTION public.handle_user_sign_in()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
    UPDATE public.users 
    SET last_sign_in_at = NOW(),
        updated_at = NOW()
    WHERE id = NEW.id;
    RETURN NEW;
END;
$function$;

-- Update get_user_role function
CREATE OR REPLACE FUNCTION public.get_user_role(_user_id uuid)
RETURNS app_role
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $function$
  SELECT role
  FROM public.user_roles
  WHERE user_id = _user_id
  ORDER BY CASE 
    WHEN role = 'master_admin' THEN 1
    WHEN role = 'event_admin' THEN 2
    WHEN role = 'user' THEN 3
  END
  LIMIT 1
$function$;

-- Update update_updated_at_column function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $function$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$function$;

-- Update check_profile_media_bucket function
CREATE OR REPLACE FUNCTION public.check_profile_media_bucket()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, storage
AS $function$
DECLARE
  bucket_exists BOOLEAN;
BEGIN
  SELECT EXISTS(
    SELECT 1 FROM storage.buckets WHERE id = 'profile-media'
  ) INTO bucket_exists;
  
  RETURN bucket_exists;
END;
$function$;

-- Update get_storage_buckets function
CREATE OR REPLACE FUNCTION public.get_storage_buckets()
RETURNS TABLE(id text, name text, public boolean, file_size_limit bigint, allowed_mime_types text[])
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, storage
AS $function$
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
$function$;

-- Update create_profile_media_path function
CREATE OR REPLACE FUNCTION public.create_profile_media_path(user_id uuid, filename text)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  RETURN user_id::text || '/' || filename;
END;
$function$;