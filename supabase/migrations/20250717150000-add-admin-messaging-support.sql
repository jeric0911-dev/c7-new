-- Add admin messaging support
-- This migration adds the necessary database structure for admin messaging

-- Update direct_messages table to support admin messages
-- Add a trigger to automatically create admin notifications for messages sent to 'admin'

-- Create function to handle admin message notifications
CREATE OR REPLACE FUNCTION public.handle_admin_message()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $function$
BEGIN
  -- If message is sent to admin, create a notification
  IF NEW.recipient_id = 'admin' THEN
    INSERT INTO public.notifications (
      user_id,
      type,
      title,
      message,
      data
    ) VALUES (
      'admin',
      'admin_message',
      'Admin Message from ' || NEW.sender_name,
      NEW.content,
      jsonb_build_object(
        'sender_id', NEW.sender_id,
        'sender_name', NEW.sender_name,
        'message_id', NEW.id,
        'full_message', NEW.content,
        'admin_message', true
      )
    );
  END IF;
  
  RETURN NEW;
END;
$function$;

-- Create trigger for admin messages
DROP TRIGGER IF EXISTS on_admin_message_created ON public.direct_messages;
CREATE TRIGGER on_admin_message_created
  AFTER INSERT ON public.direct_messages
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_admin_message();

-- Add RLS policy to allow admin to view all admin messages
CREATE POLICY "Admin can view all admin messages" 
ON public.direct_messages 
FOR SELECT 
USING (recipient_id = 'admin' OR sender_id = 'admin');

-- Add RLS policy to allow admin to view all admin notifications
CREATE POLICY "Admin can view all admin notifications" 
ON public.notifications 
FOR SELECT 
USING (user_id = 'admin' OR type = 'admin_message');

-- Add RLS policy to allow admin to insert admin notifications
CREATE POLICY "Admin can insert admin notifications" 
ON public.notifications 
FOR INSERT 
WITH CHECK (user_id = 'admin' OR type = 'admin_message');

-- Add RLS policy to allow admin to update admin notifications
CREATE POLICY "Admin can update admin notifications" 
ON public.notifications 
FOR UPDATE 
USING (user_id = 'admin' OR type = 'admin_message');

-- Add RLS policy to allow admin to delete admin notifications
CREATE POLICY "Admin can delete admin notifications" 
ON public.notifications 
FOR DELETE 
USING (user_id = 'admin' OR type = 'admin_message');

-- Create admin user profile if it doesn't exist
INSERT INTO public.profiles (id, name, profession, mission, created_at, updated_at)
VALUES (
  'admin',
  'Master Admin',
  'C7Link Administrator',
  'Central administrator for all C7Link events and user communications',
  NOW(),
  NOW()
) ON CONFLICT (id) DO NOTHING;

-- Create admin user record if it doesn't exist
INSERT INTO public.users (id, email, created_at, updated_at, status, account_type)
VALUES (
  'admin',
  'admin@c7link.com',
  NOW(),
  NOW(),
  'active',
  'admin'
) ON CONFLICT (id) DO NOTHING; 