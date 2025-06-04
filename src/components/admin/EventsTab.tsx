
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Search, Eye, Download, Calendar, MapPin, Users } from 'lucide-react';

interface Event {
  id: string;
  name: string;
  location: string;
  date: string;
  users: number;
  qrCode: string;
  overhead: string;
  activity: Array<{
    time: string;
    checkins: number;
  }>;
}

interface EventsTabProps {
  events: Event[];
}

const EventsTab = ({ events }: EventsTabProps) => {
  const [eventSearchTerm, setEventSearchTerm] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(eventSearchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(eventSearchTerm.toLowerCase())
  );

  const handleDownloadQR = (eventId: string) => {
    console.log(`Downloading QR code for event: ${eventId}`);
  };

  return (
    <div className="space-y-6">
      {/* Events Search and Filters */}
      <div className="mb-6">
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search events by name or location..."
              value={eventSearchTerm}
              onChange={(e) => setEventSearchTerm(e.target.value)}
              className="pl-10 border-purple-400 bg-gray-900 text-white"
            />
          </div>
        </div>
      </div>

      {/* Events Table */}
      <Card className="bg-gray-900 border-purple-400/30">
        <CardHeader>
          <CardTitle className="text-purple-400">All Events ({filteredEvents.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-purple-400/30">
                  <th className="text-left py-3 px-4 text-purple-300">Event ID</th>
                  <th className="text-left py-3 px-4 text-purple-300">Name</th>
                  <th className="text-left py-3 px-4 text-purple-300">Location</th>
                  <th className="text-left py-3 px-4 text-purple-300">Date</th>
                  <th className="text-left py-3 px-4 text-purple-300">Users</th>
                  <th className="text-left py-3 px-4 text-purple-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map((event) => (
                  <tr key={event.id} className="border-b border-purple-400/20">
                    <td className="py-3 px-4 font-medium text-purple-400">{event.id}</td>
                    <td className="py-3 px-4 text-white">{event.name}</td>
                    <td className="py-3 px-4 text-gray-300">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {event.location}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-300">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(event.date).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-300">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {event.users}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedEvent(event)}
                              className="border-purple-400 text-purple-400"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="bg-gray-900 border-purple-400/30 max-w-4xl">
                            <DialogHeader>
                              <DialogTitle className="text-purple-400">
                                Event Details: {selectedEvent?.name}
                              </DialogTitle>
                            </DialogHeader>
                            {selectedEvent && (
                              <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <h3 className="font-semibold text-white mb-2">Event Information</h3>
                                    <div className="space-y-2 text-sm">
                                      <p><span className="text-purple-300">ID:</span> {selectedEvent.id}</p>
                                      <p><span className="text-purple-300">Location:</span> {selectedEvent.location}</p>
                                      <p><span className="text-purple-300">Date:</span> {new Date(selectedEvent.date).toLocaleDateString()}</p>
                                      <p><span className="text-purple-300">Total Users:</span> {selectedEvent.users}</p>
                                    </div>
                                  </div>
                                  <div>
                                    <h3 className="font-semibold text-white mb-2">Downloads</h3>
                                    <div className="space-y-2">
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleDownloadQR(selectedEvent.id)}
                                        className="w-full border-purple-400 text-purple-400"
                                      >
                                        <Download className="h-4 w-4 mr-2" />
                                        Download QR Code
                                      </Button>
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        className="w-full border-purple-400 text-purple-400"
                                      >
                                        <Download className="h-4 w-4 mr-2" />
                                        Download Overhead Slide
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                                
                                <div>
                                  <h3 className="font-semibold text-white mb-4">Event Activity</h3>
                                  <ResponsiveContainer width="100%" height={300}>
                                    <LineChart data={selectedEvent.activity}>
                                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                      <XAxis dataKey="time" stroke="#9CA3AF" />
                                      <YAxis stroke="#9CA3AF" />
                                      <Tooltip 
                                        contentStyle={{ 
                                          backgroundColor: '#1F2937', 
                                          border: '1px solid #7C3AED',
                                          borderRadius: '8px',
                                          color: '#fff'
                                        }} 
                                      />
                                      <Line 
                                        type="monotone" 
                                        dataKey="checkins" 
                                        stroke="#8B5CF6" 
                                        strokeWidth={2}
                                        name="Check-ins"
                                      />
                                    </LineChart>
                                  </ResponsiveContainer>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownloadQR(event.id)}
                          className="border-green-400 text-green-400"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EventsTab;
