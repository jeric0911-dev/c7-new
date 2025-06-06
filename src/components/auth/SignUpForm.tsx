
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
  const [username, setUsername] = useState('');
  const [link, setLink] = useState('');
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
      // Prepare metadata for sign up
      const userMetadata = {
        username: username.trim() || null,
        personal_link: link.trim() || null
      };

      // Sign up the user with Supabase Auth
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/welcome`,
          data: userMetadata
        }
      });

      if (signUpError) {
        toast({
          title: "Sign Up Failed",
          description: signUpError.message,
          variant: "destructive"
        });
        return;
      }

      // If user is created, insert their profile with additional info
      if (data.user) {
        const profileData = {
          id: data.user.id,
          email: email,
          username: username.trim() || null,
          personal_link: link.trim() || null
        };

        console.log('Inserting profile data:', profileData);

        const { error: profileError } = await supabase
          .from('profiles')
          .insert(profileData);

        if (profileError) {
          console.error('Profile creation error:', profileError);
          toast({
            title: "Profile Creation Failed",
            description: profileError.message,
            variant: "destructive"
          });
          return;
        }
      }

      toast({
        title: "Account Created Successfully!",
        description: "Please check your email to verify your account, then you can sign in.",
      });

      // Navigate to welcome page
      navigate('/welcome');

    } catch (error) {
      console.error('Unexpected error:', error);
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
        username={username}
        setUsername={setUsername}
        password={password}
        setPassword={setPassword}
        confirmPassword={confirmPassword}
        setConfirmPassword={setConfirmPassword}
        link={link}
        setLink={setLink}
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
