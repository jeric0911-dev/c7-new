
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Upload, User, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfileUpload = () => {
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    profession: '',
    mission: '',
    intro: ''
  });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Profile data:', { ...formData, profileImage });
    // Handle form submission here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-gray-400 hover:text-white p-2"
          >
            <ArrowLeft size={24} />
          </Button>
          <div className="relative">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Create Profile
            </h1>
            <div className="C7LInk">C7LInk</div>
            <p className="text-gray-400 text-sm">
              Set up your C7Llnk profile
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6">
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground text-center">Profile Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Profile Image Upload */}
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={profileImage || undefined} />
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      <User size={32} />
                    </AvatarFallback>
                  </Avatar>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    id="profile-image"
                  />
                </div>
                <Label htmlFor="profile-image" className="text-center">
                  <Button
                    type="button"
                    variant="outline"
                    className="bg-secondary border-border text-secondary-foreground hover:bg-accent"
                    asChild
                  >
                    <span className="flex items-center gap-2 cursor-pointer">
                      <Upload size={16} />
                      Upload Photo
                    </span>
                  </Button>
                </Label>
              </div>

              {/* Name Field */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground">
                  Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter your full name"
                  className="bg-input border-border text-foreground placeholder-muted-foreground"
                />
              </div>

              {/* Profession or Giftedness Field */}
              <div className="space-y-2">
                <Label htmlFor="profession" className="text-foreground">
                  Profession or Giftedness
                </Label>
                <Input
                  id="profession"
                  type="text"
                  value={formData.profession}
                  onChange={(e) => handleInputChange('profession', e.target.value)}
                  placeholder="e.g., Software Developer, Artist, Musician"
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
                  onChange={(e) => handleInputChange('mission', e.target.value)}
                  placeholder="Share your mission, purpose, or what drives you..."
                  className="bg-input border-border text-foreground placeholder-muted-foreground min-h-[100px]"
                />
              </div>

              {/* Who are you looking to meet? Field */}
              <div className="space-y-2">
                <Label htmlFor="intro" className="text-foreground">
                  Who are you looking to meet?
                </Label>
                <Textarea
                  id="intro"
                  value={formData.intro}
                  onChange={(e) => handleInputChange('intro', e.target.value)}
                  placeholder="Name some people, skills or passions you're looking for at this event."
                  className="bg-input border-border text-foreground placeholder-muted-foreground min-h-[120px]"
                />
              </div>

              {/* Upload Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
                >
                  Create Profile
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default ProfileUpload;
