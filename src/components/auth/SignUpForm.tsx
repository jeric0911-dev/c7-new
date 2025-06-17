
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import SignUpFormFields from './SignUpFormFields';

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
      console.log('Creating user account without email confirmation:', { email });

      // First, try to sign up with email confirmation disabled
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: undefined, // Explicitly disable email redirect
          data: {
            email: email,
            email_confirm: false // Custom flag to indicate no email confirmation needed
          }
        }
      });

      // If signup still tries to send email, we'll handle it differently
      if (signUpError && signUpError.message.includes('confirmation')) {
        console.log('Email confirmation required by Supabase, trying alternative approach');
        
        // Alternative: Create account and immediately try to sign in
        // This works if email confirmation is disabled in Supabase settings
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) {
          // If sign in fails, the account might not exist, so we show a helpful message
          toast({
            title: "Account Setup Required",
            description: "Please check your Supabase settings to disable email confirmation.",
            variant: "destructive"
          });
          return;
        }

        console.log('Sign in successful:', signInData);
      } else if (signUpError) {
        console.error('Signup error:', signUpError);
        toast({
          title: "Sign Up Failed",
          description: signUpError.message,
          variant: "destructive"
        });
        return;
      }

      console.log('Account creation process completed successfully');

      toast({
        title: "Account Created Successfully!",
        description: "Welcome to C7Link!",
      });

      // Navigate to welcome page
      navigate('/welcome');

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
