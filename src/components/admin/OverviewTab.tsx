
import StatCard from './StatCard';
import { Users, Calendar, MessageSquare, Video, DollarSign, UserPlus, Search, Heart, FileText } from 'lucide-react';

interface OverviewTabProps {
  data: {
    eventsCreated: number;
    totalUsers: number;
    contactsAdded: number;
    aiMatches: number;
    usersAddedToContacts: number;
    newsPosts: number;
    messagesSent: number;
    acceptedMeetups: number;
    videosUploaded: number;
    videoPlays: number;
    directMeetupRequests: number;
    paidUsers: number;
  };
}

const OverviewTab = ({ data }: OverviewTabProps) => {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value={data.totalUsers} icon={Users} />
        <StatCard title="Events Created" value={data.eventsCreated} icon={Calendar} />
        <StatCard title="Messages Sent" value={data.messagesSent} icon={MessageSquare} />
        <StatCard 
          title="Paid Users" 
          value={data.paidUsers} 
          icon={DollarSign} 
          subtitle={`${((data.paidUsers / data.totalUsers) * 100).toFixed(1)}% conversion`} 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Contacts Added" value={data.contactsAdded} icon={UserPlus} />
        <StatCard title="AI Matches" value={data.aiMatches} icon={Search} />
        <StatCard title="Accepted Meetups" value={data.acceptedMeetups} icon={Heart} />
        <StatCard title="Videos Uploaded" value={data.videosUploaded} icon={Video} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Video Plays" value={data.videoPlays} icon={Video} />
        <StatCard title="News Posts" value={data.newsPosts} icon={FileText} />
        <StatCard title="Meetup Requests" value={data.directMeetupRequests} icon={MessageSquare} />
        <StatCard title="Users in Contacts" value={data.usersAddedToContacts} icon={Users} />
      </div>
    </div>
  );
};

export default OverviewTab;
