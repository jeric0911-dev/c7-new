import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Eye, EyeOff } from 'lucide-react';

interface SignUpFormFieldsProps {
  email: string;
  setEmail: (value: string) => void;
  username: string;
  setUsername: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  confirmPassword: string;
  setConfirmPassword: (value: string) => void;
  link: string;
  setLink: (value: string) => void;
  showPassword: boolean;
  setShowPassword: (value: boolean) => void;
  showConfirmPassword: boolean;
  setShowConfirmPassword: (value: boolean) => void;
}

const SignUpFormFields = ({
  email,
  setEmail,
  username,
  setUsername,
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  link,
  setLink,
  showPassword,
  setShowPassword,
  showConfirmPassword,
  setShowConfirmPassword,
}: SignUpFormFieldsProps) => {
  const handleLinkChange = (value: string) => {
    // If the input is not empty and doesn't start with http:// or https://
    if (value && !value.startsWith('http://') && !value.startsWith('https://')) {
      setLink(`https://www.${value}`);
    } else {
      setLink(value);
    }
  };

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input 
          id="email" 
          type="email" 
          placeholder="Enter your email" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          required 
          className="border-purple-400 text-secondary-foreground bg-gray-950" 
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="username">Username (Optional)</Label>
        <Input 
          id="username" 
          type="text" 
          placeholder="Choose a username" 
          value={username} 
          onChange={e => setUsername(e.target.value)} 
          className="border-purple-400 text-secondary-foreground bg-gray-950" 
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Create Password</Label>
        <div className="relative">
          <Input 
            id="password" 
            type={showPassword ? "text" : "password"} 
            placeholder="Create your password" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
            className="border-purple-400 text-secondary-foreground pr-10 bg-gray-950" 
          />
          <button 
            type="button" 
            onClick={() => setShowPassword(!showPassword)} 
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm Password</Label>
        <div className="relative">
          <Input 
            id="confirmPassword" 
            type={showConfirmPassword ? "text" : "password"} 
            placeholder="Confirm your password" 
            value={confirmPassword} 
            onChange={e => setConfirmPassword(e.target.value)} 
            required 
            className="border-purple-400 text-secondary-foreground pr-10 bg-gray-950" 
          />
          <button 
            type="button" 
            onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="link">Personal Link (Optional)</Label>
        <Input 
          id="link" 
          type="url" 
          placeholder="mywebsite.com or social media profile" 
          value={link} 
          onChange={e => handleLinkChange(e.target.value)} 
          className="border-purple-400 text-secondary-foreground bg-gray-950" 
        />
      </div>
    </>
  );
};

export default SignUpFormFields;
