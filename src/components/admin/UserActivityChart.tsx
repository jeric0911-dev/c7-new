
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

interface UserActivityChartProps {
  activity: Array<{
    month: string;
    events: number;
    messages: number;
    connections: number;
  }>;
}

const UserActivityChart = ({ activity }: UserActivityChartProps) => {
  return (
    <div>
      <h3 className="font-semibold text-white mb-4">User Activity Graph</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={activity}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="month" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1F2937', 
              border: '1px solid #7C3AED',
              borderRadius: '8px',
              color: '#fff'
            }} 
          />
          <Bar dataKey="events" fill="#8B5CF6" name="Events" />
          <Bar dataKey="messages" fill="#06B6D4" name="Messages" />
          <Bar dataKey="connections" fill="#10B981" name="Connections" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UserActivityChart;
