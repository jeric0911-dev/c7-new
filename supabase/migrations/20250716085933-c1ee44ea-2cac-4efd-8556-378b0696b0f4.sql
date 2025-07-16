-- Update handle_new_user function to properly bypass RLS
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  -- Temporarily disable RLS for this function
  PERFORM set_config('row_security', 'off', true);
  
  INSERT INTO public.users (id, email, created_at, updated_at, status, account_type)
  VALUES (
    NEW.id,
    NEW.email,
    NOW(),
    NOW(),
    'active',
    'user'
  )
  ON CONFLICT (id) DO NOTHING;
  
  -- Re-enable RLS
  PERFORM set_config('row_security', 'on', true);
  
  RETURN NEW;
END;
$function$;