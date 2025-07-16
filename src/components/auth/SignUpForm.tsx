
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import SignUpFormFields from './SignUpFormFields';

/**
 * SignUpForm Component
 * 
 * Handles user registration with the following flow:
 * 1. Creates auth user in Supabase Auth
 * 2. Signs in the user to ensure proper authentication
 * 3. Creates user record in the 'users' table with retry mechanism
 * 4. Navigates to welcome page on success
 * 
 * Note: RLS (Row Level Security) should be disabled on the users table
 * to allow new user registration. If RLS is enabled, appropriate policies
 * need to be configured to allow authenticated users to insert their own records.
 * 
 * Foreign Key Constraint Issue:
 * If the users table has a foreign key constraint referencing auth.users,
 * there might be a timing issue where the auth user isn't immediately available.
 * The retry mechanism handles this by waiting and retrying up to 3 times.
 * 
 * Alternative Solution:
 * Consider creating a database trigger or function that automatically creates
 * a user record when a new auth user is created, eliminating the need for
 * client-side user record creation.
 */
const SignUpForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match. Please try again.",
        variant: "destructive"
      });
      return;
    }

    if (!agreedToTerms) {
      toast({
        title: "Terms Required",
        description: "Please accept the User Agreement and Privacy Policy.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      console.log('Creating user account:', { email });

      // Check if email already exists
      const { data: existingUsers, error: checkError } = await supabase
        .from('users')
        .select('email')
        .eq('email', email)
        .limit(1);

      if (checkError) {
        console.error('Error checking existing email:', checkError);
        toast({
          title: "Validation Error",
          description: "Unable to validate email. Please try again.",
          variant: "destructive"
        });
        return;
      }

      if (existingUsers && existingUsers.length > 0) {
        toast({
          title: "Email Already Exists",
          description: "An account with this email already exists. Please sign in instead.",
          variant: "destructive"
        });
        return;
      }

      // First, create the auth user
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: undefined,
          data: {
            email: email,
            email_confirm: false
          }
        }
      });

      console.log('Signup data:', signUpData);

      if (signUpError) {
        console.error('Signup error:', signUpError);
        toast({
          title: "Sign Up Failed",
          description: signUpError.message,
          variant: "destructive"
        });
        return;
      }

      // If signup is successful, create a user record in the users table
      if (signUpData.user) {
        console.log('Auth user created successfully, creating user record in database');

        // Try to sign in the user first to ensure proper authentication
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) {
          console.error('Error signing in after signup:', signInError);
          // Continue anyway, the auth user was created
        } else {
          console.log('User signed in successfully after signup');
        }

        // Add a small delay to ensure the auth user is fully committed
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Create user record in the users table with retry mechanism
        let userData = null;
        let userError = null;
        let retryCount = 0;
        const maxRetries = 3;

        while (retryCount < maxRetries && !userData) {
          try {
            const result = await supabase
              .from('users')
              .insert({
                id: signUpData.user.id,
                email: email,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                status: 'active',
                account_type: 'user'
              })
              .select();

            userData = result.data;
            userError = result.error;

            if (!userError) {
              break; // Success, exit retry loop
            }

            // If it's a foreign key constraint error, wait and retry
            if (userError.code === '23503') {
              console.log(`Foreign key constraint error, retrying... (attempt ${retryCount + 1}/${maxRetries})`);
              await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds before retry
              retryCount++;
            } else {
              break; // Other error, don't retry
            }
          } catch (error) {
            console.error('Unexpected error during user record creation:', error);
            userError = error as any;
            break;
          }
        }

        if (userError) {
          console.error('Error creating user record after retries:', userError);

          // Check if it's a permission/RLS issue
          if (userError.code === '42501' || userError.message.includes('permission') || userError.message.includes('policy')) {
            toast({
              title: "Account Created with Warning",
              description: "Your account was created but there was an issue with database permissions. Please contact support.",
              variant: "destructive"
            });
          } else if (userError.code === '23503') {
            toast({
              title: "Account Created with Warning",
              description: "Your account was created but there was an issue with users setup. Please contact support.",
              variant: "destructive"
            });
          } else {
            toast({
              title: "Account Created with Warning",
              description: "Your account was created but there was an issue with users setup. Please contact support.",
              variant: "destructive"
            });
          }
        } else {
          console.log('User record created successfully:', userData);
          toast({
            title: "Account Created Successfully!",
            description: "Welcome to C7Link!",
          });
        }

        // Navigate to welcome page
        navigate('/welcome');
      } else {
        // Handle case where signup didn't create a user
        toast({
          title: "Sign Up Failed",
          description: "Unable to create account. Please try again.",
          variant: "destructive"
        });
      }

    } catch (error) {
      console.error('Unexpected error during signup:', error);
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <SignUpFormFields
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        confirmPassword={confirmPassword}
        setConfirmPassword={setConfirmPassword}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        showConfirmPassword={showConfirmPassword}
        setShowConfirmPassword={setShowConfirmPassword}
      />

      <div className="flex items-center space-x-2">
        <Checkbox
          id="terms"
          checked={agreedToTerms}
          onCheckedChange={checked => setAgreedToTerms(checked as boolean)}
          className="border-purple-400"
        />
        <Label htmlFor="terms" className="text-sm">
          I agree to the{' '}
          <button
            type="button"
            onClick={() => navigate('/user-agreement')}
            className="text-purple-400 hover:text-purple-300 underline"
          >
            User Agreement
          </button>
          {' '}and{' '}
          <button
            type="button"
            onClick={() => navigate('/user-agreement')}
            className="text-purple-400 hover:text-purple-300 underline"
          >
            Privacy Policy
          </button>
        </Label>
      </div>

      <Button
        type="submit"
        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold"
        disabled={isLoading}
      >
        {isLoading ? "Creating Account..." : "Join"}
      </Button>
    </form>
  );
};

export default SignUpForm;
