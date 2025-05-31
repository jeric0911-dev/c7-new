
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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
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
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Create Profile
            </h1>
            <p className="text-gray-400 text-sm">
              Set up your C7Llnk profile
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6">
        <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-center">Profile Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Profile Image Upload */}
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={profileImage || undefined} />
                    <AvatarFallback className="bg-gray-700 text-gray-300">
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
                    className="bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700/50"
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
                <Label htmlFor="name" className="text-gray-300">
                  Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter your full name"
                  className="bg-gray-900/50 border-gray-600 text-white placeholder-gray-400"
                />
              </div>

              {/* Profession or Giftedness Field */}
              <div className="space-y-2">
                <Label htmlFor="profession" className="text-gray-300">
                  Profession or Giftedness
                </Label>
                <Input
                  id="profession"
                  type="text"
                  value={formData.profession}
                  onChange={(e) => handleInputChange('profession', e.target.value)}
                  placeholder="e.g., Software Developer, Artist, Musician"
                  className="bg-gray-900/50 border-gray-600 text-white placeholder-gray-400"
                />
              </div>

              {/* Why are you here? Field */}
              <div className="space-y-2">
                <Label htmlFor="mission" className="text-gray-300">
                  Why are you here? Mission Statement
                </Label>
                <Textarea
                  id="mission"
                  value={formData.mission}
                  onChange={(e) => handleInputChange('mission', e.target.value)}
                  placeholder="Share your mission, purpose, or what drives you..."
                  className="bg-gray-900/50 border-gray-600 text-white placeholder-gray-400 min-h-[100px]"
                />
              </div>

              {/* Who are you looking to meet? Field */}
              <div className="space-y-2">
                <Label htmlFor="intro" className="text-gray-300">
                  Who are you looking to meet?
                </Label>
                <Textarea
                  id="intro"
                  value={formData.intro}
                  onChange={(e) => handleInputChange('intro', e.target.value)}
                  placeholder="Name some people, skills or passions you're looking for at this event."
                  className="bg-gray-900/50 border-gray-600 text-white placeholder-gray-400 min-h-[120px]"
                />
              </div>

              {/* Upload Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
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
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default ProfileUpload;
