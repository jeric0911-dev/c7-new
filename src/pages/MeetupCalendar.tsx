
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { format, addDays, startOfWeek, addWeeks, subWeeks } from 'date-fns';
import FooterNavigation from '@/components/FooterNavigation';

interface MeetupEvent {
  id: string;
  name: string;
  image: string;
  date: string;
  time: string;
  profession: string;
}

const MeetupCalendar = () => {
  const navigate = useNavigate();
  const [currentWeek, setCurrentWeek] = useState(new Date());

  // Mock accepted meetup data - in a real app this would come from a backend
  const acceptedMeetups: MeetupEvent[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
      date: format(new Date(), 'yyyy-MM-dd'),
      time: '14:00',
      profession: 'Software Developer'
    },
    {
      id: '2',
      name: 'David Kim',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      date: format(addDays(new Date(), 2), 'yyyy-MM-dd'),
      time: '10:30',
      profession: 'Marketing Manager'
    }
  ];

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

  // Get week days starting from Monday
  const getWeekDays = () => {
    const startOfCurrentWeek = startOfWeek(currentWeek, { weekStartsOn: 1 });
    return Array.from({ length: 7 }, (_, index) => addDays(startOfCurrentWeek, index));
  };

  const weekDays = getWeekDays();

  const getMeetupForSlot = (date: Date, time: string) => {
    const dateString = format(date, 'yyyy-MM-dd');
    return acceptedMeetups.find(meetup => meetup.date === dateString && meetup.time === time);
  };

  const handlePreviousWeek = () => {
    setCurrentWeek(subWeeks(currentWeek, 1));
  };

  const handleNextWeek = () => {
    setCurrentWeek(addWeeks(currentWeek, 1));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-20">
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

        {/* Week Navigation */}
        <Card className="bg-secondary/10 border-border mb-6">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <Button variant="ghost" onClick={handlePreviousWeek} className="text-gray-400 hover:text-white">
                <ChevronLeft size={20} />
              </Button>
              <CardTitle className="text-white text-lg">
                {format(weekDays[0], 'MMM d')} - {format(weekDays[6], 'MMM d, yyyy')}
              </CardTitle>
              <Button variant="ghost" onClick={handleNextWeek} className="text-gray-400 hover:text-white">
                <ChevronRight size={20} />
              </Button>
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Calendar Grid */}
      <div className="px-4 sm:px-6 pb-6">
        <Card className="bg-secondary/10 border-border">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <div className="min-w-[800px]">
                {/* Header Row - Days */}
                <div className="grid grid-cols-8 border-b border-border">
                  <div className="p-3 border-r border-border">
                    <span className="text-sm font-medium text-gray-400">Time</span>
                  </div>
                  {weekDays.map((day, index) => (
                    <div key={index} className="p-3 text-center border-r border-border last:border-r-0">
                      <div className="text-sm font-medium text-white">
                        {format(day, 'EEE')}
                      </div>
                      <div className="text-lg font-bold text-purple-400">
                        {format(day, 'd')}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Time Slots */}
                {timeSlots.map((time) => (
                  <div key={time} className="grid grid-cols-8 border-b border-border last:border-b-0">
                    <div className="p-3 border-r border-border bg-secondary/5">
                      <span className="text-sm text-gray-400">{time}</span>
                    </div>
                    {weekDays.map((day, dayIndex) => {
                      const meetup = getMeetupForSlot(day, time);
                      return (
                        <div key={dayIndex} className="p-2 border-r border-border last:border-r-0 h-16 flex items-center justify-center">
                          {meetup && (
                            <div className="flex flex-col items-center">
                              <Avatar className="w-8 h-8 mb-1">
                                <AvatarImage src={meetup.image} alt={meetup.name} />
                                <AvatarFallback className="bg-muted text-muted-foreground">
                                  <User size={12} />
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-xs text-white truncate max-w-full">
                                {meetup.name}
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Legend */}
        <Card className="bg-secondary/10 border-border mt-4">
          <CardHeader>
            <CardTitle className="text-white text-sm">Upcoming Meetups</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {acceptedMeetups.map((meetup) => (
                <div key={meetup.id} className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={meetup.image} alt={meetup.name} />
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      <User size={12} />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="text-sm text-white">{meetup.name}</div>
                    <div className="text-xs text-gray-400">{meetup.profession}</div>
                  </div>
                  <div className="text-xs text-purple-400">
                    {format(new Date(meetup.date), 'MMM d')} at {meetup.time}
                  </div>
                </div>
              ))}
              {acceptedMeetups.length === 0 && (
                <p className="text-gray-400 text-sm">No meetups scheduled yet.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <FooterNavigation />
    </div>
  );
};

export default MeetupCalendar;
