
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

      // Create the auth user - the trigger will automatically create the user record
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/`,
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

      if (signUpData.user) {
        console.log('Auth user created successfully - user record will be created by trigger');
        
        toast({
          title: "Account Created Successfully!",
          description: "Welcome to C7Link!",
        });

        // Navigate to profile upload page to create initial profile
        navigate('/profile-upload');
      } else {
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
