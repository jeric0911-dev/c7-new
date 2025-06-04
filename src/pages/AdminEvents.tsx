
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Search, Download, Eye, MapPin, Users, Calendar } from 'lucide-react';
import C7LinkLogo from '@/components/C7LinkLogo';

// Mock events data
const mockEvents = [
  {
    id: 'EVT001',
    name: 'Tech Innovation Summit 2024',
    location: 'San Francisco, CA',
    date: '2024-06-15',
    users: 245,
    qrCode: '/api/qr/EVT001.jpg',
    overhead: '/uploads/summit-slide.jpg',
    activity: [
      { time: '09:00', checkins: 12 },
      { time: '10:00', checkins: 45 },
      { time: '11:00', checkins: 78 },
      { time: '12:00', checkins: 92 },
      { time: '13:00', checkins: 156 },
      { time: '14:00', checkins: 203 },
      { time: '15:00', checkins: 245 }
    ]
  },
  {
    id: 'EVT002',
    name: 'Healthcare Professionals Network',
    location: 'New York, NY',
    date: '2024-06-20',
    users: 189,
    qrCode: '/api/qr/EVT002.jpg',
    overhead: '/uploads/health-slide.jpg',
    activity: [
      { time: '08:00', checkins: 8 },
      { time: '09:00', checkins: 34 },
      { time: '10:00', checkins: 67 },
      { time: '11:00', checkins: 98 },
      { time: '12:00', checkins: 134 },
      { time: '13:00', checkins: 165 },
      { time: '14:00', checkins: 189 }
    ]
  },
  {
    id: 'EVT003',
    name: 'Digital Marketing Expo',
    location: 'Austin, TX',
    date: '2024-06-25',
    users: 312,
    qrCode: '/api/qr/EVT003.jpg',
    overhead: '/uploads/marketing-slide.jpg',
    activity: [
      { time: '09:00', checkins: 18 },
      { time: '10:00', checkins: 56 },
      { time: '11:00', checkins: 123 },
      { time: '12:00', checkins: 187 },
      { time: '13:00', checkins: 234 },
      { time: '14:00', checkins: 278 },
      { time: '15:00', checkins: 312 }
    ]
  }
];

const AdminEvents = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuthenticated');
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const filteredEvents = mockEvents.filter(event =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDownloadQR = (eventId: string) => {
    // In a real app, this would trigger a download
    console.log(`Downloading QR code for event: ${eventId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-purple-400/30 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <C7LinkLogo size="sm" />
              <h1 className="text-xl font-bold text-purple-400">Events Management</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={() => navigate('/admin/dashboard')} className="border-purple-400 text-purple-400">
                Back to Dashboard
              </Button>
              <Button variant="outline" onClick={() => navigate('/admin/users')} className="border-purple-400 text-purple-400">
                Manage Users
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search events by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
            <Table>
              <TableHeader>
                <TableRow className="border-purple-400/30">
                  <TableHead className="text-purple-300">Event ID</TableHead>
                  <TableHead className="text-purple-300">Name</TableHead>
                  <TableHead className="text-purple-300">Location</TableHead>
                  <TableHead className="text-purple-300">Date</TableHead>
                  <TableHead className="text-purple-300">Users</TableHead>
                  <TableHead className="text-purple-300">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEvents.map((event) => (
                  <TableRow key={event.id} className="border-purple-400/20">
                    <TableCell className="font-medium text-purple-400">{event.id}</TableCell>
                    <TableCell className="text-white">{event.name}</TableCell>
                    <TableCell className="text-gray-300">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {event.location}
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-300">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(event.date).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-300">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {event.users}
                      </div>
                    </TableCell>
                    <TableCell>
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
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminEvents;
