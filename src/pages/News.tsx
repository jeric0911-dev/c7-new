
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';

const News = () => {
  const navigate = useNavigate();

  // Sample news content - this would normally come from the event data
  const newsItems = [
    {
      id: 1,
      title: "Welcome to Surge 2025!",
      content: "We're excited to have you join us for this year's event. Check out the schedule and don't miss our keynote speakers.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=200&fit=crop",
      date: "2025-01-15"
    },
    {
      id: 2,
      title: "Event Schedule Update",
      content: "Please note that the networking session has been moved to the main hall. Coffee will be served starting at 9 AM.",
      date: "2025-01-14"
    },
    {
      id: 3,
      title: "Parking Information",
      content: "Free parking is available in the west lot. Please display your event badge on your dashboard.",
      date: "2025-01-13"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white">
      {/* Header */}
      <div className="flex items-center p-6 border-b border-gray-800">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => navigate(-1)}
          className="text-white hover:bg-white/10 p-2 mr-3"
        >
          <ArrowLeft size={20} />
        </Button>
        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          Event News
        </h1>
      </div>

      {/* News Content */}
      <div className="p-6 space-y-4">
        {newsItems.map((item) => (
          <Card key={item.id} className="bg-card border-border backdrop-blur-sm">
            <CardContent className="p-6">
              {item.image && (
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              )}
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-lg font-semibold text-card-foreground">{item.title}</h2>
                <span className="text-sm text-muted-foreground">{item.date}</span>
              </div>
              <p className="text-card-foreground leading-relaxed">{item.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default News;
