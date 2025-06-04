
import { Card, CardContent } from '@/components/ui/card';
import { DollarSign, Activity, Users } from 'lucide-react';

interface RevenueTabProps {
  paidUsers: number;
  totalUsers: number;
}

const RevenueTab = ({ paidUsers, totalUsers }: RevenueTabProps) => {
  const accountBalance = paidUsers * 7.99;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="bg-gray-900 border-purple-400/30">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-300">Total Revenue</p>
              <p className="text-3xl font-bold text-green-400">${accountBalance.toFixed(2)}</p>
              <p className="text-xs text-gray-400">From {paidUsers} paid accounts</p>
            </div>
            <DollarSign className="h-8 w-8 text-green-400" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-900 border-purple-400/30">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-300">Monthly Recurring</p>
              <p className="text-3xl font-bold text-blue-400">${(paidUsers * 7.99).toFixed(2)}</p>
              <p className="text-xs text-gray-400">Per month at $7.99/user</p>
            </div>
            <Activity className="h-8 w-8 text-blue-400" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-900 border-purple-400/30">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-300">Conversion Rate</p>
              <p className="text-3xl font-bold text-yellow-400">{((paidUsers / totalUsers) * 100).toFixed(1)}%</p>
              <p className="text-xs text-gray-400">{paidUsers} of {totalUsers} users</p>
            </div>
            <Users className="h-8 w-8 text-yellow-400" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RevenueTab;
