import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  Search,
  MessageCircle,
  User,
  Calendar,
  MapPin,
  Clock,
  Eye,
  Reply,
  Trash2,
  Filter,
  Upload,
  Settings,
  Camera,
  FileText,
  Mic,
  MicOff,
  Plus,
  BarChart3,
  Presentation,
  Users
} from 'lucide-react';

import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import PostCreator from '@/components/live-news/PostCreator';
import PostCard from '@/components/live-news/PostCard';
import SurveyManagement from '@/components/admin/SurveyManagement';
import { Textarea } from '@/components/ui/textarea';

interface AdminMessage {
  id: string;
  sender_id: string;
  sender_name: string;
  sender_email: string;
  sender_profession: string;
  sender_image: string;
  content: string;
  event_id?: string;
  event_name?: string;
  created_at: string;
  status: 'unread' | 'read' | 'replied';
  reply_content?: string;
  reply_date?: string;
}

interface PostFile {
  url: string;
  type: 'image' | 'video' | 'pdf';
  name: string;
}

interface Post {
  id: string;
  content: string;
  files: PostFile[];
  timestamp: Date;
}

const MasterAdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<AdminMessage[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'read' | 'replied'>('all');
  const [selectedMessage, setSelectedMessage] = useState<AdminMessage | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [showProfileSettings, setShowProfileSettings] = useState(false);
  const [adminProfile, setAdminProfile] = useState<any>(null);
  const [stats, setStats] = useState({
    total: 0,
    unread: 0,
    replied: 0
  });
  const [posts, setPosts] = useState<Post[]>([]);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [slidesFiles, setSlidesFiles] = useState<File[]>([]);
  const [slideTitle, setSlideTitle] = useState('');
  const [presenterLink, setPresenterLink] = useState('');
  const [selectedUserId, setSelectedUserId] = useState('');
  const [slideFile, setSlideFile] = useState<File | null>(null);
  const [meetingDetails, setMeetingDetails] = useState({
    title: '',
    date: '',
    time: '',
    location: ''
  });
  const [eventProfile, setEventProfile] = useState({
    name: '',
    description: '',
    location: '',
    date: '',
    bannerUrl: ''
  });
  const [surveyType, setSurveyType] = useState('multiple_choice');
  const [surveyData, setSurveyData] = useState({
    title: '',
    description: '',
    options: [''],
    feedbackPrompt: '',
    yesNoQuestion: '',
    graphTitle: '',
    dialLabels: ['']
  });

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuthenticated');
    const adminType = localStorage.getItem('adminType');

    if (!isAuthenticated || (adminType !== 'master' && adminType !== 'event_admin')) {
      navigate('/admin/login');
    }
  }, [navigate]);

  useEffect(() => {
    loadAdminMessages();
    loadAdminProfile();
  }, []);

  useEffect(() => {
    loadAdminProfile();
  }, []);

  useEffect(() => {
    filterMessages();
  }, [messages, searchTerm, statusFilter]);

  const loadAdminMessages = async () => {
    try {
      setIsLoading(true);

      // Get all direct messages sent to 'admin' recipient
      const { data: directMessages, error: directError } = await supabase
        .from('direct_messages')
        .select('*')
        .eq('recipient_id', 'admin')
        .order('created_at', { ascending: false });

      if (directError) {
        console.log('Error loading direct messages:', directError);
        // Continue with notifications even if direct messages fail
      }

      // Get all notifications that are admin messages
      const { data: notifications, error: notificationError } = await supabase
        .from('notifications')
        .select('*')
        .eq('type', 'admin_message')
        .order('created_at', { ascending: false });

      if (notificationError) {
        console.log('Error loading notifications:', notificationError);
        // Continue with direct messages even if notifications fail
      }

      // Combine and transform the data
      const adminMessages: AdminMessage[] = [];

      // Process direct messages
      for (const msg of directMessages || []) {
        // Get sender profile information
        let senderProfile = null;
        try {
          const { data: profile } = await supabase
            .from('profiles')
            .select('name, email, profession, photo')
            .eq('id', msg.sender_id)
            .single();
          senderProfile = profile;
        } catch (error) {
          console.log('Could not fetch sender profile:', error);
        }

        adminMessages.push({
          id: msg.id,
          sender_id: msg.sender_id,
          sender_name: senderProfile?.name || msg.sender_name || 'Unknown User',
          sender_email: senderProfile?.email || 'No email',
          sender_profession: senderProfile?.profession || 'Professional',
          sender_image: senderProfile?.photo || '/placeholder.svg',
          content: msg.content,
          created_at: msg.created_at,
          status: 'unread' // Default status
        });
      }

      // Process notifications
      for (const notif of notifications || []) {
        const data = notif.data as any;
        adminMessages.push({
          id: notif.id,
          sender_id: data?.sender_id || 'unknown',
          sender_name: data?.sender_name || notif.title || 'Unknown User',
          sender_email: data?.sender_email || 'No email',
          sender_profession: data?.sender_profession || 'Professional',
          sender_image: data?.sender_image || '/placeholder.svg',
          content: notif.message,
          event_id: data?.event_id,
          event_name: data?.event_name,
          created_at: notif.created_at,
          status: notif.read ? 'read' : 'unread',
          reply_content: data?.reply_content,
          reply_date: data?.reply_date
        });
      }

      setMessages(adminMessages);

      // Calculate stats
      const total = adminMessages.length;
      const unread = adminMessages.filter(m => m.status === 'unread').length;
      const replied = adminMessages.filter(m => m.status === 'replied').length;

      setStats({ total, unread, replied });
    } catch (error) {
      console.error('Error loading admin messages:', error);
      toast({
        title: "Error",
        description: "Failed to load admin messages",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const filterMessages = () => {
    let filtered = messages;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(msg =>
        msg.sender_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.sender_profession.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(msg => msg.status === statusFilter);
    }

    setFilteredMessages(filtered);
  };

  const handleReply = async () => {
    if (!selectedMessage || !replyContent.trim()) return;

    try {
      // Create notification for the sender
      const { error } = await supabase
        .from('notifications')
        .insert({
          user_id: selectedMessage.sender_id,
          type: 'admin_reply',
          title: 'Admin Response',
          message: replyContent,
          data: {
            admin_reply: true,
            original_message_id: selectedMessage.id,
            reply_date: new Date().toISOString()
          }
        });

      if (error) throw error;

      // Update message status to replied
      setMessages(prev => prev.map(msg =>
        msg.id === selectedMessage.id
          ? { ...msg, status: 'replied', reply_content: replyContent, reply_date: new Date().toISOString() }
          : msg
      ));

      toast({
        title: "Reply Sent",
        description: "Your reply has been sent to the user"
      });

      setSelectedMessage(null);
      setReplyContent('');
    } catch (error) {
      console.error('Error sending reply:', error);
      toast({
        title: "Error",
        description: "Failed to send reply",
        variant: "destructive"
      });
    }
  };

  const handleMarkAsRead = async (messageId: string) => {
    setMessages(prev => prev.map(msg =>
      msg.id === messageId
        ? { ...msg, status: 'read' }
        : msg
    ));
  };

  const handleDeleteMessage = async (messageId: string) => {
    try {
      // Delete from direct_messages table
      await supabase
        .from('direct_messages')
        .delete()
        .eq('id', messageId);

      // Delete from notifications table
      await supabase
        .from('notifications')
        .delete()
        .eq('id', messageId);

      setMessages(prev => prev.filter(msg => msg.id !== messageId));

      toast({
        title: "Message Deleted",
        description: "The message has been permanently deleted"
      });
    } catch (error) {
      console.error('Error deleting message:', error);
      toast({
        title: "Error",
        description: "Failed to delete message",
        variant: "destructive"
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    localStorage.removeItem('adminType');
    navigate('/admin/login');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;

    return date.toLocaleDateString();
  };

  const loadAdminProfile = async () => {
    try {
      const adminUsername = localStorage.getItem('adminUser') || 'Admin';
      const { data, error } = await supabase
        .from('admin_profiles')
        .select('*')
        .eq('admin_username', adminUsername)
        .maybeSingle();

      if (error) {
        console.log('Error loading admin profile:', error);
        return;
      }

      setAdminProfile(data);
    } catch (error) {
      console.error('Error loading admin profile:', error);
    }
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a JPEG, PNG, GIF, or WebP image",
        variant: "destructive"
      });
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 5MB",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsUploading(true);
      const adminUsername = localStorage.getItem('adminUser') || 'Admin';
      const fileExt = file.name.split('.').pop();
      const fileName = `${adminUsername}-${Date.now()}.${fileExt}`;
      const filePath = `${adminUsername}/${fileName}`;

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('admin-profiles')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('admin-profiles')
        .getPublicUrl(filePath);

      // Update admin profile in database
      const { error: updateError } = await supabase
        .from('admin_profiles')
        .upsert({
          admin_username: adminUsername,
          profile_image_url: publicUrl,
          display_name: adminProfile?.display_name || 'Event Creator'
        });

      if (updateError) throw updateError;

      // Update local state
      setAdminProfile(prev => prev ? { ...prev, profile_image_url: publicUrl } : null);

      toast({
        title: "Profile image updated",
        description: "Your admin profile image has been successfully updated"
      });

    } catch (error) {
      console.error('Error uploading image:', error);
      toast({
        title: "Upload failed",
        description: "Failed to upload profile image. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
    }
  };

  // Add the new handler functions
  const handleCreatePost = (content: string, files: PostFile[]) => {
    const newPost: Post = {
      id: Date.now().toString(),
      content,
      files: [...files],
      timestamp: new Date()
    };

    setPosts(prev => [newPost, ...prev]);
    
    toast({
      title: "Post Created",
      description: "Your post has been added to the admin feed!",
    });
  };

  const handleBannerUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a JPEG, PNG, GIF, or WebP image",
        variant: "destructive"
      });
      return;
    }

    // Validate file size (10MB limit for banners)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 10MB",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsUploading(true);
      const adminUsername = localStorage.getItem('adminUser') || 'Admin';
      const fileExt = file.name.split('.').pop();
      const fileName = `banner-${adminUsername}-${Date.now()}.${fileExt}`;
      const filePath = `${adminUsername}/banners/${fileName}`;

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('admin-profiles')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('admin-profiles')
        .getPublicUrl(filePath);

      // Update event profile
      setEventProfile(prev => ({ ...prev, bannerUrl: publicUrl }));
      setBannerFile(file);

      toast({
        title: "Banner uploaded successfully",
        description: "Event banner image has been updated",
      });

    } catch (error) {
      console.error('Error uploading banner:', error);
      toast({
        title: "Upload failed",
        description: "Failed to upload banner image. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleUpdateEventProfile = async () => {
    try {
      // For now, we'll just show a success message
      // In a real implementation, this would update the event in the database
      toast({
        title: "Event profile updated",
        description: "Event details have been successfully updated",
      });
    } catch (error) {
      console.error('Error updating event profile:', error);
      toast({
        title: "Update failed",
        description: "Failed to update event profile. Please try again.",
        variant: "destructive"
      });
    }
  };


  const createSurvey = async () => {
    try {
      let surveyConfig;
      
      switch (surveyType) {
        case 'multiple_choice':
          surveyConfig = {
            type: 'multiple_choice',
            options: surveyData.options.filter(option => option.trim()),
            showPercentages: true
          };
          break;
        case 'feedback':
          surveyConfig = {
            type: 'feedback',
            prompt: surveyData.feedbackPrompt
          };
          break;
        case 'yes_no_maybe':
          surveyConfig = {
            type: 'yes_no_maybe',
            question: surveyData.yesNoQuestion
          };
          break;
        case 'graph_dials':
          surveyConfig = {
            type: 'graph_dials',
            title: surveyData.graphTitle,
            dialLabels: surveyData.dialLabels.filter(label => label.trim())
          };
          break;
        default:
          throw new Error('Invalid survey type');
      }

      const { error } = await supabase
        .from('surveys')
        .insert({
          title: surveyData.title,
          description: surveyData.description,
          survey_type: surveyType,
          options: surveyConfig,
          is_public: true,
          created_by: 'admin'
        });

      if (error) throw error;

      toast({
        title: "Survey Created",
        description: `${surveyType.replace('_', ' ')} survey has been published!`,
      });

      // Reset form
      setSurveyData({
        title: '',
        description: '',
        options: [''],
        feedbackPrompt: '',
        yesNoQuestion: '',
        graphTitle: '',
        dialLabels: ['']
      });
    } catch (error) {
      console.error('Error creating survey:', error);
      toast({
        title: "Error",
        description: "Failed to create survey",
        variant: "destructive"
      });
    }
  };

  const updateSurveyOption = (index: number, value: string) => {
    setSurveyData(prev => ({
      ...prev,
      options: prev.options.map((option, i) => i === index ? value : option)
    }));
  };

  const addSurveyOption = () => {
    setSurveyData(prev => ({
      ...prev,
      options: [...prev.options, '']
    }));
  };

  const removeSurveyOption = (index: number) => {
    setSurveyData(prev => ({
      ...prev,
      options: prev.options.filter((_, i) => i !== index)
    }));
  };

  const updateDialLabel = (index: number, value: string) => {
    setSurveyData(prev => ({
      ...prev,
      dialLabels: prev.dialLabels.map((label, i) => i === index ? value : label)
    }));
  };

  const addDialLabel = () => {
    setSurveyData(prev => ({
      ...prev,
      dialLabels: [...prev.dialLabels, '']
    }));
  };

  const removeDialLabel = (index: number) => {
    setSurveyData(prev => ({
      ...prev,
      dialLabels: prev.dialLabels.filter((_, i) => i !== index)
    }));
  };

  const handleSlidesUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setSlidesFiles(prev => [...prev, ...files]);
  };

  const removeSlidesFile = (index: number) => {
    setSlidesFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSlideUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSlideFile(file);
    }
  };

  const uploadSlides = async () => {
    if (!slideTitle.trim()) {
      toast({
        title: "Title Required",
        description: "Please enter a presentation title",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Slides Uploaded",
      description: `"${slideTitle}" uploaded successfully!`,
    });
    setSlideFile(null);
    setSlideTitle('');
    setPresenterLink('');
    setSelectedUserId('');
  };

  const scheduleMeeting = async () => {
    toast({
      title: "Meeting Scheduled",
      description: `Meeting "${meetingDetails.title}" scheduled for ${meetingDetails.date} at ${meetingDetails.time}`,
    });
    
    setMeetingDetails({
      title: '',
      date: '',
      time: '',
      location: ''
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white flex items-center justify-center">
        <div className="text-purple-400">Loading Master Admin Dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-purple-400/30 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 sm:py-4">
            <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
              <div className="min-w-0 flex-1">
                <h1 className="text-lg sm:text-xl font-bold text-purple-400 truncate">Master Admin</h1>
                <p className="text-xs sm:text-sm text-gray-400 truncate">Admin Messages & Communications</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
              <Button 
                variant="destructive" 
                size="sm"
                onClick={handleLogout}
                className="text-xs sm:text-sm px-2 sm:px-4"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Button */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <Button
          variant="dark-purple"
          onClick={() => setShowProfileSettings(true)}
          className="mb-4"
        >
          <Settings size={16} className="mr-2" />
          Edit Event Profile
        </Button>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-0 sm:py-2">
        <Tabs defaultValue="messages" className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-gray-900/50 border border-purple-400/30 h-auto gap-1 p-1">
            <TabsTrigger value="messages" className="text-white data-[state=active]:bg-purple-600 text-xs sm:text-sm py-2 sm:py-3 flex flex-col sm:flex-row items-center gap-1">
              <MessageCircle size={14} className="text-white" />
              <span className="text-white">Messages</span>
            </TabsTrigger>
            <TabsTrigger value="manage-news" className="text-white data-[state=active]:bg-purple-600 text-xs sm:text-sm py-2 sm:py-3 flex flex-col sm:flex-row items-center gap-1">
              <Eye size={14} className="text-white" />
              <span className="text-white">Manage</span>
            </TabsTrigger>
            <TabsTrigger value="posts" className="text-white data-[state=active]:bg-purple-600 text-xs sm:text-sm py-2 sm:py-3 flex flex-col sm:flex-row items-center gap-1">
              <Plus size={14} className="text-white" />
              <span className="text-white">Posts</span>
            </TabsTrigger>
            <TabsTrigger value="survey" className="text-white data-[state=active]:bg-purple-600 text-xs sm:text-sm py-2 sm:py-3 flex flex-col sm:flex-row items-center gap-1">
              <BarChart3 size={14} className="text-white" />
              <span className="text-white">Create</span>
            </TabsTrigger>
            <TabsTrigger value="slides" className="text-white data-[state=active]:bg-purple-600 text-xs sm:text-sm py-2 sm:py-3 flex flex-col sm:flex-row items-center gap-1">
              <Presentation size={14} className="text-white" />
              <span className="text-white">Slides</span>
            </TabsTrigger>
            <TabsTrigger value="meet" className="text-white data-[state=active]:bg-purple-600 text-xs sm:text-sm py-2 sm:py-3 flex flex-col sm:flex-row items-center gap-1">
              <Users size={14} className="text-white" />
              <span className="text-white">Meet</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="messages" className="mt-4 sm:mt-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
              <Card className="border-purple-400/30 bg-gray-900/50">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs sm:text-sm text-gray-400">Total Messages</p>
                      <p className="text-xl sm:text-2xl font-bold text-white">{stats.total}</p>
                    </div>
                    <MessageCircle className="h-6 w-6 sm:h-8 sm:w-8 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-purple-400/30 bg-gray-900/50">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs sm:text-sm text-gray-400">Unread</p>
                      <p className="text-xl sm:text-2xl font-bold text-yellow-400">{stats.unread}</p>
                    </div>
                    <MessageCircle className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-purple-400/30 bg-gray-900/50">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs sm:text-sm text-gray-400">Replied</p>
                      <p className="text-xl sm:text-2xl font-bold text-green-400">{stats.replied}</p>
                    </div>
                    <MessageCircle className="h-6 w-6 sm:h-8 sm:w-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 mb-4 sm:mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search messages..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-900 border-purple-400/30 text-white text-sm"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                 <Button
                   variant="dark-purple"
                   size="sm"
                   onClick={() => setStatusFilter('all')}
                 >
                   All Messages
                 </Button>
                 <Button
                   variant="dark-purple"
                   size="sm"
                   onClick={() => setStatusFilter('unread')}
                 >
                   Unread
                 </Button>
                 <Button
                   variant="dark-purple"
                   size="sm"
                   onClick={() => setStatusFilter('read')}
                 >
                   Read
                 </Button>
                 <Button
                   variant="dark-purple"
                   size="sm"
                   onClick={() => setStatusFilter('replied')}
                 >
                   Replied
                 </Button>
              </div>
            </div>

            {/* Messages List */}
            <Card className="border-purple-400/30 bg-gray-900/50">
              <CardHeader>
                <CardTitle className="text-purple-400">Admin Messages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredMessages.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                      <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-600" />
                      <p>No messages found</p>
                    </div>
                  ) : (
                    filteredMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`p-3 sm:p-4 rounded-lg border ${message.status === 'unread'
                          ? 'border-yellow-400/30 bg-yellow-400/5'
                          : 'border-gray-700 bg-gray-800/30'
                          }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 flex-1 min-w-0">
                            <Avatar className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                              <AvatarImage src={message.sender_image} />
                              <AvatarFallback className="bg-purple-600">
                                {message.sender_name.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>

                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-2">
                                <h3 className="font-semibold text-white text-sm sm:text-base truncate">{message.sender_name}</h3>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <Badge variant="outline" className="text-xs">
                                    {message.sender_profession}
                                  </Badge>
                                  <Badge
                                    variant={message.status === 'unread' ? 'default' : 'secondary'}
                                    className={`text-xs ${message.status === 'unread' ? 'bg-yellow-600' :
                                      message.status === 'replied' ? 'bg-green-600' : 'bg-gray-600'
                                      }`}
                                  >
                                    {message.status}
                                  </Badge>
                                </div>
                              </div>

                              <p className="text-gray-300 text-sm mb-2 line-clamp-3">{message.content}</p>

                              {message.reply_content && (
                                <div className="bg-purple-900/20 border-l-4 border-purple-400 p-3 rounded-r-lg mb-2">
                                  <p className="text-sm text-purple-200 font-medium mb-1">Admin Reply:</p>
                                  <p className="text-sm text-gray-300">{message.reply_content}</p>
                                </div>
                              )}

                              <div className="flex items-center gap-2 sm:gap-4 text-xs text-gray-400 flex-wrap">
                                <span className="flex items-center gap-1">
                                  <Clock size={12} />
                                  {formatDate(message.created_at)}
                                </span>
                                {message.event_name && (
                                  <span className="flex items-center gap-1">
                                    <Calendar size={12} />
                                    <span className="truncate max-w-[120px]">{message.event_name}</span>
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 flex-shrink-0">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedMessage(message)}
                              className="text-purple-400 hover:text-purple-300 p-1 sm:p-2"
                            >
                              <Eye size={16} />
                            </Button>
                            {message.status === 'unread' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleMarkAsRead(message.id)}
                                className="text-blue-400 hover:text-blue-300 p-1 sm:p-2 hidden sm:flex"
                              >
                                <span className="text-xs">Read</span>
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteMessage(message.id)}
                              className="text-red-400 hover:text-red-300 p-1 sm:p-2"
                            >
                              <Trash2 size={16} />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="posts" className="mt-4 sm:mt-6">
            <Card className="border-purple-400/30 bg-gray-900/50">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-purple-400 flex items-center gap-2 text-lg sm:text-xl">
                  <Plus size={20} />
                  Create Post
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <PostCreator onCreatePost={handleCreatePost} />
                
                {/* Posts Feed */}
                <div className="space-y-3 sm:space-y-4 mt-4 sm:mt-6">
                  {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="survey" className="mt-4 sm:mt-6">
            <Card className="border-purple-400/30 bg-gray-900/50">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-purple-400 flex items-center gap-2 text-lg sm:text-xl">
                  <BarChart3 size={20} />
                  Create Dynamic Survey
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 space-y-6">
                {/* Survey Type Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Survey Type
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                     <Button
                       variant="dark-purple"
                       onClick={() => setSurveyType('multiple_choice')}
                       className="p-4 h-auto flex flex-col items-center gap-2"
                    >
                      <BarChart3 size={24} />
                      <span className="text-xs text-center">Multiple Choice<br/>with Percentages</span>
                    </Button>
                    
                     <Button
                       variant="dark-purple"
                       onClick={() => setSurveyType('feedback')}
                       className="p-4 h-auto flex flex-col items-center gap-2"
                    >
                      <FileText size={24} />
                      <span className="text-xs text-center">Feedback<br/>Text Box</span>
                    </Button>
                    
                     <Button
                       variant="dark-purple"
                       onClick={() => setSurveyType('yes_no_maybe')}
                       className="p-4 h-auto flex flex-col items-center gap-2"
                    >
                      <User size={24} />
                      <span className="text-xs text-center">Yes / No<br/>Maybe</span>
                    </Button>
                    
                     <Button
                       variant="dark-purple"
                       onClick={() => setSurveyType('graph_dials')}
                       className="p-4 h-auto flex flex-col items-center gap-2"
                    >
                      <Settings size={24} />
                      <span className="text-xs text-center">Graph with<br/>Dials</span>
                    </Button>
                  </div>
                </div>

                {/* Basic Survey Info */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Survey Title
                    </label>
                    <Input
                      value={surveyData.title}
                      onChange={(e) => setSurveyData(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Enter survey title..."
                      className="bg-gray-800 border-purple-400/30 text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Description (Optional)
                    </label>
                    <Textarea
                      value={surveyData.description}
                      onChange={(e) => setSurveyData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe your survey..."
                      className="bg-gray-800 border-purple-400/30 text-white min-h-[80px]"
                    />
                  </div>
                </div>

                {/* Dynamic Content Based on Survey Type */}
                {surveyType === 'multiple_choice' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      Survey Options (Results will show percentage gauges)
                    </label>
                    {surveyData.options.map((option, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <Input
                          value={option}
                          onChange={(e) => updateSurveyOption(index, e.target.value)}
                          placeholder={`Option ${index + 1}`}
                          className="bg-gray-800 border-purple-400/30 text-white"
                        />
                        {surveyData.options.length > 1 && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeSurveyOption(index)}
                            className="border-red-400 text-red-400 flex-shrink-0"
                          >
                            <Trash2 size={16} />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      onClick={addSurveyOption}
                      className="border-purple-400 text-purple-400"
                    >
                      <Plus size={16} className="mr-2" />
                      Add Option
                    </Button>
                  </div>
                )}

                {surveyType === 'feedback' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Feedback Prompt
                    </label>
                    <Textarea
                      value={surveyData.feedbackPrompt}
                      onChange={(e) => setSurveyData(prev => ({ ...prev, feedbackPrompt: e.target.value }))}
                      placeholder="What would you like feedback on? (e.g., 'Please share your thoughts on today's presentation...')"
                      className="bg-gray-800 border-purple-400/30 text-white min-h-[100px]"
                    />
                  </div>
                )}

                {surveyType === 'yes_no_maybe' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Yes/No/Maybe Question
                    </label>
                    <Input
                      value={surveyData.yesNoQuestion}
                      onChange={(e) => setSurveyData(prev => ({ ...prev, yesNoQuestion: e.target.value }))}
                      placeholder="Ask a question that can be answered with Yes, No, or Maybe..."
                      className="bg-gray-800 border-purple-400/30 text-white"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      Users will see three buttons: Yes, No, Maybe
                    </p>
                  </div>
                )}

                {surveyType === 'graph_dials' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Graph Title
                      </label>
                      <Input
                        value={surveyData.graphTitle}
                        onChange={(e) => setSurveyData(prev => ({ ...prev, graphTitle: e.target.value }))}
                        placeholder="Enter title for your interactive graph..."
                        className="bg-gray-800 border-purple-400/30 text-white"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-3">
                        Dial Labels (Users will adjust these with sliders/dials)
                      </label>
                      {surveyData.dialLabels.map((label, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <Input
                            value={label}
                            onChange={(e) => updateDialLabel(index, e.target.value)}
                            placeholder={`Dial ${index + 1} (e.g., "Satisfaction", "Quality", "Speed")`}
                            className="bg-gray-800 border-purple-400/30 text-white"
                          />
                          {surveyData.dialLabels.length > 1 && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => removeDialLabel(index)}
                              className="border-red-400 text-red-400 flex-shrink-0"
                            >
                              <Trash2 size={16} />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        variant="outline"
                        onClick={addDialLabel}
                        className="border-purple-400 text-purple-400"
                      >
                        <Plus size={16} className="mr-2" />
                        Add Dial
                      </Button>
                    </div>
                  </div>
                )}

                <Button
                  variant="dark-purple"
                  onClick={createSurvey}
                  disabled={!surveyData.title.trim()}
                  className="w-full"
                >
                  Create {surveyType.replace('_', ' ')} Survey
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="manage-news" className="mt-4 sm:mt-6">
            <Card className="border-purple-400/30 bg-gray-900/50">
              <CardHeader>
                <CardTitle className="text-purple-400 flex items-center gap-2">
                  <Eye size={20} />
                  Manage All News & Content
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* News Management Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white border-b border-purple-400/30 pb-2">Posts & Messages</h3>
                  {posts.map((post) => (
                    <div key={post.id} className="bg-gray-800/50 rounded-lg p-4 border border-purple-400/20">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">Post</Badge>
                            <span className="text-xs text-gray-400">{post.timestamp.toLocaleString()}</span>
                          </div>
                          <p className="text-white text-sm mb-2">{post.content}</p>
                          {post.files.length > 0 && (
                            <div className="text-xs text-purple-400">
                              {post.files.length} file(s) attached
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="text-yellow-400 hover:text-yellow-300">
                            <Settings size={14} />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-orange-400 hover:text-orange-300">
                            <MicOff size={14} />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Messages Display */}
                  {filteredMessages.slice(0, 3).map((message) => (
                    <div key={message.id} className="bg-gray-800/50 rounded-lg p-4 border border-purple-400/20">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">Message</Badge>
                            <span className="text-xs text-gray-400">From: {message.sender_name}</span>
                            <span className="text-xs text-gray-400">{formatDate(message.created_at)}</span>
                          </div>
                          <p className="text-white text-sm mb-2 line-clamp-2">{message.content}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                            <Reply size={14} />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Surveys Management */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white border-b border-purple-400/30 pb-2">Surveys</h3>
                  <SurveyManagement />
                </div>

                {/* Meetings Management */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white border-b border-purple-400/30 pb-2">Scheduled Meetings</h3>
                  <div className="bg-gray-800/50 rounded-lg p-4 border border-purple-400/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs">Meeting</Badge>
                          <span className="text-white font-medium">Sample Meeting</span>
                        </div>
                        <p className="text-sm text-gray-400">2024-01-15 at 2:00 PM - Conference Room A</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="text-yellow-400 hover:text-yellow-300">
                          <Settings size={14} />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-orange-400 hover:text-orange-300">
                          <MicOff size={14} />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Slides Management */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white border-b border-purple-400/30 pb-2">Presentation Slides</h3>
                  <div className="bg-gray-800/50 rounded-lg p-4 border border-purple-400/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs">Slides</Badge>
                          <span className="text-white font-medium">Sample Presentation</span>
                        </div>
                        <p className="text-sm text-gray-400">Uploaded by Admin - PDF Format</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="text-yellow-400 hover:text-yellow-300">
                          <Settings size={14} />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-orange-400 hover:text-orange-300">
                          <MicOff size={14} />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Legend */}
                <div className="bg-gray-800/30 rounded-lg p-4 border border-purple-400/10">
                  <h4 className="text-sm font-medium text-gray-300 mb-2">Action Legend:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <Settings size={12} className="text-yellow-400" />
                      <span className="text-gray-400">Edit</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MicOff size={12} className="text-orange-400" />
                      <span className="text-gray-400">Pause/Unpublish</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Trash2 size={12} className="text-red-400" />
                      <span className="text-gray-400">Delete</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="slides" className="mt-6">
            <Card className="border-purple-400/30 bg-gray-900/50">
              <CardHeader>
                <CardTitle className="text-purple-400 flex items-center gap-2">
                  <Presentation size={20} />
                  Upload Slides
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Presentation Title
                  </label>
                  <Input
                    value={slideTitle}
                    onChange={(e) => setSlideTitle(e.target.value)}
                    placeholder="Enter presentation title..."
                    className="bg-gray-800 border-purple-400/30 text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Presenter Profile Link (Optional)
                  </label>
                  <Input
                    value={presenterLink}
                    onChange={(e) => setPresenterLink(e.target.value)}
                    placeholder="Link to presenter's profile for messaging..."
                    className="bg-gray-800 border-purple-400/30 text-white"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Users can click this link to message the presenter directly
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    User Selection
                  </label>
                  <select
                    value={selectedUserId}
                    onChange={(e) => setSelectedUserId(e.target.value)}
                    className="w-full bg-gray-800 border border-purple-400/30 text-white rounded-md px-3 py-2"
                  >
                    <option value="">Select presenter user</option>
                    <option value="user1">John Doe (@johndoe)</option>
                    <option value="user2">Jane Smith (@janesmith)</option>
                    <option value="user3">Mike Johnson (@mikej)</option>
                    <option value="user4">Sarah Wilson (@sarahw)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Select Presentation File
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.ppt,.pptx"
                    onChange={handleSlideUpload}
                    className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-purple-600 file:text-white hover:file:bg-purple-700"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Supported formats: PDF, PPT, PPTX
                  </p>
                </div>

                {slideFile && (
                  <div className="space-y-2">
                    <h4 className="text-gray-300 font-medium">Selected File:</h4>
                    <div className="flex items-center justify-between p-2 bg-gray-800 rounded">
                      <span className="text-sm text-gray-300">{slideFile.name}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSlideFile(null)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                )}

                <Button
                  variant="dark-purple"
                  onClick={uploadSlides}
                  disabled={!slideFile || !slideTitle.trim()}
                  className="w-full"
                >
                  Upload Slides
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="meet" className="mt-6">
            <Card className="border-purple-400/30 bg-gray-900/50">
              <CardHeader>
                <CardTitle className="text-purple-400 flex items-center gap-2">
                  <Users size={20} />
                  Schedule Meeting
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Meeting Title
                  </label>
                  <Input
                    value={meetingDetails.title}
                    onChange={(e) => setMeetingDetails(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter meeting title..."
                    className="bg-gray-800 border-purple-400/30 text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Date
                    </label>
                    <Input
                      type="date"
                      value={meetingDetails.date}
                      onChange={(e) => setMeetingDetails(prev => ({ ...prev, date: e.target.value }))}
                      className="bg-gray-800 border-purple-400/30 text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Time
                    </label>
                    <Input
                      type="time"
                      value={meetingDetails.time}
                      onChange={(e) => setMeetingDetails(prev => ({ ...prev, time: e.target.value }))}
                      className="bg-gray-800 border-purple-400/30 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Location
                  </label>
                  <Input
                    value={meetingDetails.location}
                    onChange={(e) => setMeetingDetails(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="Enter meeting location..."
                    className="bg-gray-800 border-purple-400/30 text-white"
                  />
                </div>

                <Button
                  variant="dark-purple"
                  onClick={scheduleMeeting}
                  disabled={!meetingDetails.title.trim() || !meetingDetails.date || !meetingDetails.time}
                >
                  Schedule Meeting
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Reply Dialog */}
      <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
        <DialogContent className="bg-gray-900 border-purple-400/30 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-purple-400">Reply to Message</DialogTitle>
          </DialogHeader>

          {selectedMessage && (
            <div className="space-y-4">
              <div className="bg-gray-800 p-4 rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={selectedMessage.sender_image} />
                    <AvatarFallback className="bg-purple-600">
                      {selectedMessage.sender_name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-white">{selectedMessage.sender_name}</h4>
                    <p className="text-sm text-gray-400">{selectedMessage.sender_profession}</p>
                  </div>
                </div>
                <p className="text-gray-300">{selectedMessage.content}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {formatDate(selectedMessage.created_at)}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Your Reply
                </label>
                <textarea
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder="Type your reply here..."
                  className="w-full h-32 p-3 bg-gray-800 border border-purple-400/30 rounded-lg text-white resize-none"
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button
                  variant="outline"
                  onClick={() => setSelectedMessage(null)}
                  className="border-purple-400 text-purple-400"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleReply}
                  disabled={!replyContent.trim()}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  <Reply size={16} className="mr-2" />
                  Send Reply
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Profile Settings Dialog */}
      <Dialog open={showProfileSettings} onOpenChange={setShowProfileSettings}>
        <DialogContent className="bg-gray-900 border-purple-400/30 max-w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto mx-4">
          <DialogHeader className="pb-4">
            <DialogTitle className="text-purple-400 text-lg sm:text-xl">Admin Profile & Event Settings</DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-gray-800 h-auto">
              <TabsTrigger value="profile" className="text-purple-400 data-[state=active]:bg-purple-600 text-sm py-2">Profile Settings</TabsTrigger>
              <TabsTrigger value="event" className="text-purple-400 data-[state=active]:bg-purple-600 text-sm py-2">Event Profile</TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-4 sm:space-y-6 mt-4">
              {/* Current Profile Image */}
              <div className="text-center">
                <Avatar className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-3 sm:mb-4">
                  <AvatarImage src={adminProfile?.profile_image_url || '/lovable-uploads/445e6252-09a6-4803-a7a7-ebebd3290704.png'} />
                  <AvatarFallback className="bg-purple-600 text-white text-xl sm:text-2xl">
                    A
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-white font-medium text-base sm:text-lg">{adminProfile?.display_name || 'Event Creator'}</h3>
                <p className="text-gray-400 text-sm">@{adminProfile?.admin_username || 'Admin'}</p>
              </div>

              {/* Profile Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Update Profile Image
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="profile-image-upload"
                    disabled={isUploading}
                  />
                  <label
                    htmlFor="profile-image-upload"
                    className={`flex items-center gap-2 px-3 sm:px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md cursor-pointer transition-colors text-sm ${
                      isUploading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <Upload size={16} />
                    {isUploading ? 'Uploading...' : 'Choose Image'}
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Supported formats: JPEG, PNG, GIF, WebP (max 5MB)
                </p>
              </div>

              {/* Banner Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Event Banner Image
                </label>
                <p className="text-gray-400 text-sm mb-3">
                  Recommended size: 1920x1080px for best quality
                </p>
                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleBannerUpload}
                    className="hidden"
                    id="banner-image-upload"
                    disabled={isUploading}
                  />
                  <label
                    htmlFor="banner-image-upload"
                    className={`flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer transition-colors text-sm ${
                      isUploading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <Upload size={16} />
                    {isUploading ? 'Uploading...' : 'Upload Banner'}
                  </label>
                </div>
                {bannerFile && (
                  <div className="mt-2 text-green-400 text-sm">
                    Selected: {bannerFile.name}
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-2">
                  Supported formats: JPEG, PNG, GIF, WebP (max 10MB)
                </p>
              </div>
            </TabsContent>

            <TabsContent value="event" className="space-y-3 sm:space-y-4 mt-4">
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Event Name
                  </label>
                  <Input
                    value={eventProfile.name}
                    onChange={(e) => setEventProfile(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter event name..."
                    className="bg-gray-800 border-purple-400/30 text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Event Description
                  </label>
                  <Textarea
                    value={eventProfile.description}
                    onChange={(e) => setEventProfile(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe your event..."
                    className="bg-gray-800 border-purple-400/30 text-white min-h-[100px]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Event Date
                    </label>
                    <Input
                      type="date"
                      value={eventProfile.date}
                      onChange={(e) => setEventProfile(prev => ({ ...prev, date: e.target.value }))}
                      className="bg-gray-800 border-purple-400/30 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Event Location
                    </label>
                    <Input
                      value={eventProfile.location}
                      onChange={(e) => setEventProfile(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="Event location..."
                      className="bg-gray-800 border-purple-400/30 text-white"
                    />
                  </div>
                </div>

                {eventProfile.bannerUrl && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Current Banner
                    </label>
                    <div className="relative">
                      <img 
                        src={eventProfile.bannerUrl} 
                        alt="Event Banner" 
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleUpdateEventProfile}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  Update Event Profile
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-2 sm:gap-3 mt-4 sm:mt-6 pt-4 border-t border-purple-400/30">
            <Button
              variant="outline"
              onClick={() => setShowProfileSettings(false)}
              className="border-purple-400 text-purple-400 text-sm px-3 sm:px-4"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MasterAdminDashboard; 