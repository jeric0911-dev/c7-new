
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import C7LinkLogo from '@/components/C7LinkLogo';

const AdminUsersHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="border-b border-purple-400/30 bg-gray-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-4">
            <C7LinkLogo size="sm" />
            <h1 className="text-xl font-bold text-purple-400">Users Management</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => navigate('/admin/dashboard')} className="border-purple-400 text-purple-400">
              Back to Dashboard
            </Button>
            <Button variant="outline" onClick={() => navigate('/admin/events')} className="border-purple-400 text-purple-400">
              Manage Events
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUsersHeader;
