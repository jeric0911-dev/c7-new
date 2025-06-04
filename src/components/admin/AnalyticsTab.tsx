
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie } from 'recharts';

interface AnalyticsTabProps {
  usageData: Array<{
    month: string;
    users: number;
    events: number;
    messages: number;
  }>;
  overallData: {
    totalUsers: number;
    paidUsers: number;
  };
}

const AnalyticsTab = ({ usageData, overallData }: AnalyticsTabProps) => {
  return (
    <div className="space-y-6">
      <Card className="bg-gray-900 border-purple-400/30">
        <CardHeader>
          <CardTitle className="text-purple-400">App Usage Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={usageData}>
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
              <Line type="monotone" dataKey="users" stroke="#8B5CF6" strokeWidth={2} name="Users" />
              <Line type="monotone" dataKey="events" stroke="#06B6D4" strokeWidth={2} name="Events" />
              <Line type="monotone" dataKey="messages" stroke="#10B981" strokeWidth={2} name="Messages" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900 border-purple-400/30">
          <CardHeader>
            <CardTitle className="text-purple-400">User Activity Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={usageData}>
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
                <Bar dataKey="users" fill="#8B5CF6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-purple-400/30">
          <CardHeader>
            <CardTitle className="text-purple-400">User Type Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'Free Users', value: overallData.totalUsers - overallData.paidUsers, fill: '#6B7280' },
                    { name: 'Paid Users', value: overallData.paidUsers, fill: '#8B5CF6' }
                  ]}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #7C3AED',
                    borderRadius: '8px',
                    color: '#fff'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AnalyticsTab;
