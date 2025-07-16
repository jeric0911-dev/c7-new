-- Enable RLS on users table and create necessary policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Allow users to view their own user record
CREATE POLICY "Users can view their own user record" 
ON public.users 
FOR SELECT 
USING (auth.uid() = id);

-- Allow users to update their own user record  
CREATE POLICY "Users can update their own user record" 
ON public.users 
FOR UPDATE 
USING (auth.uid() = id);

-- Allow checking if email exists during signup (needed for email validation)
CREATE POLICY "Allow email existence check for signup" 
ON public.users 
FOR SELECT 
USING (true);