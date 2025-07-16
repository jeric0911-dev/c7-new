-- Add missing INSERT policy for users table
CREATE POLICY "Users can insert their own user record" 
ON public.users 
FOR INSERT 
WITH CHECK (auth.uid() = id);