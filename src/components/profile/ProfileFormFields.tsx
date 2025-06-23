
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface FormData {
  name: string;
  profession: string;
  mission: string;
  intro: string;
  link: string;
}

interface ProfileFormFieldsProps {
  formData: FormData;
  onInputChange: (field: string, value: string) => void;
}

const ProfileFormFields = ({ formData, onInputChange }: ProfileFormFieldsProps) => {
  const handleLinkChange = (value: string) => {
    // If user enters a value and it doesn't already start with http:// or https://
    if (value && !value.startsWith('http://') && !value.startsWith('https://')) {
      onInputChange('link', `https://www.${value}`);
    } else {
      onInputChange('link', value);
    }
  };

  return (
    <>
      {/* Name Field */}
      <div className="space-y-2">
        <Label htmlFor="name" className="text-foreground">
          Name
        </Label>
        <Input 
          id="name" 
          type="text" 
          value={formData.name} 
          onChange={e => onInputChange('name', e.target.value)} 
          placeholder="Enter your full name" 
          className="bg-input border-border text-foreground placeholder-muted-foreground" 
        />
      </div>

      {/* Profession or Skills Field */}
      <div className="space-y-2">
        <Label htmlFor="profession" className="text-foreground">
          Profession or Skills
        </Label>
        <Input 
          id="profession" 
          type="text" 
          value={formData.profession} 
          onChange={e => onInputChange('profession', e.target.value)} 
          placeholder="e.g., Software Developer, Artist, Musician" 
          className="bg-input border-border text-foreground placeholder-muted-foreground" 
        />
      </div>

      {/* Link Field */}
      <div className="space-y-2">
        <Label htmlFor="link" className="text-foreground">
          Personal Link
        </Label>
        <Input 
          id="link" 
          type="url" 
          value={formData.link} 
          onChange={e => handleLinkChange(e.target.value)} 
          placeholder="yourwebsite.com or social media profile" 
          className="bg-input border-border text-foreground placeholder-muted-foreground" 
        />
      </div>

      {/* Why are you here? Field */}
      <div className="space-y-2">
        <Label htmlFor="mission" className="text-foreground">
          Why are you here? Mission Statement
        </Label>
        <Textarea 
          id="mission" 
          value={formData.mission} 
          onChange={e => onInputChange('mission', e.target.value)} 
          placeholder="Share your mission, purpose, or what drives you..." 
          className="bg-input border-border text-foreground placeholder-muted-foreground min-h-[100px]" 
          maxLength={200}
        />
        <p className="text-xs text-muted-foreground text-right">
          {formData.mission.length}/200 characters
        </p>
      </div>

      {/* Who are you looking to meet? Field */}
      <div className="space-y-2">
        <div className="flex flex-col space-y-1">
          <Label htmlFor="intro" className="text-foreground">
            Who are you looking to meet?
          </Label>
          <p className="text-xs text-muted-foreground">
            (Will not be made public. You're informing A.I how to search for you)
          </p>
        </div>
        <Textarea 
          id="intro" 
          value={formData.intro} 
          onChange={e => onInputChange('intro', e.target.value)} 
          placeholder="Name some people, skills or passions you're looking for at this event." 
          className="bg-input border-border text-foreground placeholder-muted-foreground min-h-[120px]" 
        />
      </div>
    </>
  );
};

export default ProfileFormFields;
