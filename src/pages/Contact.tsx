
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, MapPin, Facebook, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';

const Contact = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent(formData.subject || 'Contact Form Submission');
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoLink = `mailto:c7link@proton.me?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    console.log('Contact form submitted:', formData);
    
    toast({
      title: "Opening Email Client",
      description: "Your email client will open with the message pre-filled.",
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-20">
      {/* Header */}
      <div className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)}
            className="text-purple-400 hover:text-white"
          >
            ← Back
          </Button>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Contact Us
          </h1>
        </div>
      </div>

      <div className="px-6 max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="bg-purple-900/80 border-purple-500/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="text-purple-400" size={20} />
                  <span className="text-purple-200">c7link@proton.me</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-purple-400" size={20} />
                  <span className="text-purple-200">503-504-4785</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="text-purple-400" size={20} />
                  <span className="text-purple-200">Portland, OR</span>
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="bg-purple-900/80 border-purple-500/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Follow Us</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-purple-400 hover:text-white hover:bg-purple-600/30 border border-purple-500/30"
                    onClick={() => window.open('https://twitter.com/c7link', '_blank')}
                  >
                    <X size={20} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-purple-400 hover:text-white hover:bg-purple-600/30 border border-purple-500/30"
                    onClick={() => window.open('https://facebook.com/c7link', '_blank')}
                  >
                    <Facebook size={20} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-purple-400 hover:text-white hover:bg-purple-600/30 border border-purple-500/30"
                    onClick={() => window.open('https://substack.com/c7link', '_blank')}
                  >
                    <span className="text-sm font-bold">S</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-purple-400 hover:text-white hover:bg-purple-600/30 border border-purple-500/30"
                    onClick={() => window.open('https://truthsocial.com/c7link', '_blank')}
                  >
                    <span className="text-sm font-bold">T</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="bg-purple-900/80 border-purple-500/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-purple-900/30 border-purple-500/50 text-white placeholder-purple-300"
                  />
                </div>
                <div>
                  <Input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-purple-900/30 border-purple-500/50 text-white placeholder-purple-300"
                  />
                </div>
                <div>
                  <Input
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="bg-purple-900/30 border-purple-500/50 text-white placeholder-purple-300"
                  />
                </div>
                <div>
                  <Textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="bg-purple-900/30 border-purple-500/50 text-white placeholder-purple-300"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <FooterNavigation />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Contact;
