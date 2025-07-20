import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, ChevronLeft, ChevronRight, User, Calendar, Clock, Briefcase, MessageSquare, X, Smile, MapPin, XCircle, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { format, addDays, startOfWeek, addWeeks, subWeeks, isSameDay } from 'date-fns';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import FloatingQRButton from '@/components/FloatingQRButton';

interface MeetupEvent {
  id: string;
  sender_id: string; // Add sender_id to store the actual user ID
  name: string;
  image: string;
  date: string;
  time: string;
  profession: string;
  location?: string;
  notes?: string;
}

const MeetupCalendar = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<Date>(new Date());
  const [selectedMeetup, setSelectedMeetup] = useState<MeetupEvent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showCancelBox, setShowCancelBox] = useState(false);
  const [cancelMessage, setCancelMessage] = useState('');
  const [acceptedMeetups, setAcceptedMeetups] = useState<MeetupEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Helper function to format time to am/pm
  const formatTimeAmPm = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'pm' : 'am';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes}${ampm}`;
  };

  // Function to open location in maps
  const openInMaps = (location: string) => {
    const encodedLocation = encodeURIComponent(location);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedLocation}`;
    window.open(mapsUrl, '_blank');
  };

  // Fetch accepted meetups from database
  useEffect(() => {
    const fetchAcceptedMeetups = async () => {
      if (!user) return;

      try {
        setIsLoading(true);

        // Fetch notifications that are meetup requests and have been accepted
        const { data: notifications, error } = await supabase
          .from('notifications')
          .select('*')
          .eq('user_id', user.id)
          .eq('type', 'new_meetup_request')
          .order('created_at', { ascending: false });

        if (error) throw error;

        // Transform notifications to MeetupEvent format
        const meetups: MeetupEvent[] = [];

        for (const notification of notifications || []) {
          const data = notification.data as any;
          if (data && data.date && data.time) {
            // Try to get sender's profile image
            let senderImage = data.sender_image || '/placeholder.svg';
            try {
              const { data: profileData } = await supabase
                .from('profiles')
                .select('photo')
                .eq('id', data.sender_id)
                .single();

              if (profileData?.photo) {
                senderImage = profileData.photo;
              }
            } catch (error) {
              console.log('Could not fetch sender profile image:', error);
            }

            meetups.push({
              id: notification.id,
              sender_id: data.sender_id, // Add the sender's user ID
              name: data.sender_name || 'Unknown User',
              image: senderImage,
              date: data.date,
              time: data.time,
              profession: data.sender_profession || 'Professional',
              location: data.location || undefined,
              notes: data.full_message || undefined
            });
          }
        }

        setAcceptedMeetups(meetups);
      } catch (error) {
        console.error('Error fetching meetups:', error);
        toast({
          title: "Error",
          description: "Failed to load meetups. Please try again.",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchAcceptedMeetups();
  }, [user, toast]);

  // Generate time slots (30-minute intervals from 8:00 AM to 8:00 PM)
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 8; hour <= 20; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
      if (hour < 20) {
        slots.push(`${hour.toString().padStart(2, '0')}:30`);
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  // Get 3 days starting from today
  const get3Days = () => {
    const startDate = startOfWeek(currentWeek, { weekStartsOn: 1 });
    return Array.from({ length: 3 }, (_, index) => addDays(startDate, index));
  };

  const threeDays = get3Days();

  const getMeetupForSlot = (date: Date, time: string) => {
    const dateString = format(date, 'yyyy-MM-dd');
    return acceptedMeetups.find(meetup => meetup.date === dateString && meetup.time === time);
  };

  const handlePreviousWeek = () => {
    setCurrentWeek(subWeeks(currentWeek, 1));
    setSelectedDay(subWeeks(selectedDay, 1));
  };

  const handleNextWeek = () => {
    setCurrentWeek(addWeeks(currentWeek, 1));
    setSelectedDay(addWeeks(selectedDay, 1));
  };

  const handleDaySelect = (day: Date) => {
    setSelectedDay(day);
  };

  const handleProfileClick = (meetup: MeetupEvent) => {
    setSelectedMeetup(meetup);
    setIsModalOpen(true);
    setShowCancelBox(false);
    setCancelMessage('');
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMeetup(null);
    setShowCancelBox(false);
    setCancelMessage('');
  };

  const handleMessageClick = (meetupId: string) => {
    // Find the meetup by ID to get the sender's information
    const meetup = acceptedMeetups.find(m => m.id === meetupId);
    if (meetup) {
      navigate('/direct-message', {
        state: {
          contact: {
            id: meetup.sender_id, // Use the actual sender's user ID
            name: meetup.name,
            profession: meetup.profession,
            image: meetup.image,
            mission: meetup.notes || 'No additional information available.'
          }
        }
      });
    } else {
      toast({
        title: "Error",
        description: "Could not find meetup information.",
        variant: "destructive"
      });
    }
  };

  const handleCancelMeetup = async () => {
    if (selectedMeetup && user) {
      try {
        // Update the notification to mark it as cancelled
        const { error } = await supabase
          .from('notifications')
          .update({
            data: {
              ...selectedMeetup,
              status: 'cancelled',
              cancel_message: cancelMessage.trim() || undefined
            }
          })
          .eq('id', selectedMeetup.id)
          .eq('user_id', user.id);

        if (error) throw error;

        // Remove from local state
        setAcceptedMeetups(prev => prev.filter(meetup => meetup.id !== selectedMeetup.id));

        toast({
          title: "Meetup Cancelled",
          description: `Your meetup with ${selectedMeetup.name} has been cancelled.`,
        });

        handleCloseModal();
      } catch (error) {
        console.error('Error cancelling meetup:', error);
        toast({
          title: "Error",
          description: "Failed to cancel meetup. Please try again.",
          variant: "destructive"
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Header */}
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center gap-3 sm:gap-4 mb-6">
          <Button variant="ghost" onClick={() => navigate('/')} className="text-gray-400 hover:text-white p-2">
            <ArrowLeft size={24} />
          </Button>
          <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Meetup Calendar
          </h1>
        </div>

        {/* Upcoming Meetups - moved above calendar */}
        <Card className="bg-gray-900 border-gray-800 mb-6">
          <CardHeader>
            <CardTitle className="text-white text-sm">Upcoming Meetups</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {isLoading ? (
                <div className="flex items-center justify-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-400 mr-3"></div>
                  <p className="text-gray-400 text-sm">Loading meetups...</p>
                </div>
              ) : (
                <>
                  {acceptedMeetups.map((meetup) => (
                    <div key={meetup.id} className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={meetup.image} alt={meetup.name} />
                        <AvatarFallback className="bg-gray-700 text-gray-300">
                          <User size={12} />
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="text-sm text-white">{meetup.name}</div>
                        <div className="text-xs text-gray-400">{meetup.profession}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-xs text-purple-400">
                          {format(new Date(meetup.date), 'MMM d')} at {formatTimeAmPm(meetup.time)}
                        </div>
                        <Button
                          onClick={() => handleMessageClick(meetup.id)}
                          className="bg-black hover:bg-gray-800 text-white px-2 py-1 h-6"
                          size="sm"
                        >
                          <MessageSquare size={12} />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {acceptedMeetups.length === 0 && (
                    <p className="text-gray-400 text-sm">No meetups scheduled yet.</p>
                  )}
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Week Navigation and Day Selection */}
        <Card className="bg-gray-900 border-gray-800 mb-6">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between mb-4">
              <Button variant="ghost" onClick={handlePreviousWeek} className="text-gray-400 hover:text-white">
                <ChevronLeft size={20} />
              </Button>
              <CardTitle className="text-white text-lg">
                {format(threeDays[0], 'MMM d')} - {format(threeDays[2], 'MMM d, yyyy')}
              </CardTitle>
              <Button variant="ghost" onClick={handleNextWeek} className="text-gray-400 hover:text-white">
                <ChevronRight size={20} />
              </Button>
            </div>

            {/* Circular Day Buttons */}
            <div className="flex justify-center gap-6">
              {threeDays.map((day, index) => (
                <div key={index} className="flex flex-col items-center">
                  <Button
                    onClick={() => handleDaySelect(day)}
                    variant="ghost"
                    className={`w-16 h-16 rounded-full flex flex-col items-center justify-center p-2 ${isSameDay(day, selectedDay)
                      ? 'bg-purple-600 hover:bg-purple-700 text-white'
                      : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                      }`}
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-medium">
                        {format(day, 'EEE')}
                      </span>
                      <span className="text-lg font-bold">
                        {format(day, 'd')}
                      </span>
                    </div>
                  </Button>
                </div>
              ))}
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Calendar Grid */}
      <div className="px-4 sm:px-6 pb-6">
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <div className="min-w-[400px]">
                {/* Header Row */}
                <div className="grid grid-cols-2 border-b border-gray-800">
                  <div className="p-3 border-r border-gray-800">
                    <span className="text-sm font-medium text-gray-400">Time</span>
                  </div>
                  <div className="p-3 text-center">
                    <div className="text-sm font-medium text-white">
                      {format(selectedDay, 'EEEE')}
                    </div>
                    <div className="text-lg font-bold text-purple-400">
                      {format(selectedDay, 'MMM d')}
                    </div>
                  </div>
                </div>

                {/* Time Slots */}
                {timeSlots.map((time) => {
                  const meetup = getMeetupForSlot(selectedDay, time);
                  return (
                    <div key={time} className="grid grid-cols-2 border-b border-gray-800 last:border-b-0">
                      <div className="p-3 border-r border-gray-800 bg-gray-800/50">
                        <span className="text-sm text-gray-400">{formatTimeAmPm(time)}</span>
                      </div>
                      <div className="p-2 h-16 flex items-center justify-center">
                        {meetup && (
                          <div
                            className="flex flex-col items-center cursor-pointer hover:opacity-80 transition-opacity"
                            onClick={() => handleProfileClick(meetup)}
                          >
                            <Avatar className="w-8 h-8 mb-1">
                              <AvatarImage src={meetup.image} alt={meetup.name} />
                              <AvatarFallback className="bg-gray-700 text-gray-300">
                                <User size={12} />
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-xs text-white truncate max-w-full">
                              {meetup.name}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Meetup Details Modal */}
      {selectedMeetup && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={handleCloseModal}
        >
          <Card className="bg-gray-900 border-gray-800 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={selectedMeetup.image} alt={selectedMeetup.name} />
                  <AvatarFallback className="bg-gray-700 text-gray-300">
                    <User size={24} />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-white text-lg">{selectedMeetup.name}</CardTitle>
                  <p className="text-gray-400 text-sm">{selectedMeetup.profession}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-gray-300">
                <Calendar size={16} />
                <span className="text-sm">
                  {format(new Date(selectedMeetup.date), 'EEEE, MMMM d, yyyy')}
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Clock size={16} />
                <span className="text-sm">{formatTimeAmPm(selectedMeetup.time)}</span>
              </div>
              {selectedMeetup.location && (
                <div className="flex items-center gap-2 text-gray-300">
                  <Briefcase size={16} />
                  <span className="text-sm flex-1">{selectedMeetup.location}</span>
                  <Button
                    onClick={() => openInMaps(selectedMeetup.location!)}
                    variant="ghost"
                    size="sm"
                    className="text-purple-400 hover:text-purple-300 p-1"
                  >
                    <MapPin size={16} />
                  </Button>
                </div>
              )}
              {selectedMeetup.notes && (
                <div className="bg-gray-800 p-3 rounded-lg">
                  <p className="text-gray-300 text-sm">{selectedMeetup.notes}</p>
                </div>
              )}

              {showCancelBox && (
                <div className="space-y-2">
                  <Textarea
                    placeholder="Optional cancellation message..."
                    value={cancelMessage}
                    onChange={(e) => setCancelMessage(e.target.value)}
                    className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                    rows={3}
                  />
                </div>
              )}

              <div className="space-y-2">
                <Button
                  onClick={() => handleMessageClick(selectedMeetup.id)}
                  className="w-full bg-black hover:bg-gray-800 text-white"
                >
                  <MessageSquare size={16} className="mr-2" />
                  Message
                </Button>
                {!showCancelBox ? (
                  <Button
                    onClick={() => setShowCancelBox(true)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white"
                  >
                    <X size={16} className="mr-2" />
                    Cancel Meetup
                  </Button>
                ) : (
                  <div className="space-y-2">
                    <Button
                      onClick={handleCancelMeetup}
                      className="w-full bg-red-900 hover:bg-red-800 text-white"
                    >
                      <XCircle size={16} className="mr-2" />
                      Confirm Cancel
                    </Button>
                    <Button
                      onClick={() => {
                        setShowCancelBox(false);
                        setCancelMessage('');
                      }}
                      className="w-full bg-purple-900 hover:bg-purple-800 text-white"
                    >
                      <Smile size={16} className="mr-2" />
                      Keep Meetup
                    </Button>
                  </div>
                )}
                <Button
                  onClick={handleCloseModal}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <FooterNavigation />

      {/* Floating QR Scanner Button */}
      <FloatingQRButton />
    </div>
  );
};

export default MeetupCalendar;
