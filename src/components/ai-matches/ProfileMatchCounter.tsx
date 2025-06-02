
interface ProfileMatchCounterProps {
  count: number;
}

const ProfileMatchCounter = ({ count }: ProfileMatchCounterProps) => {
  return (
    <div className="mt-4 text-center">
      <div className="inline-flex items-center gap-2 bg-purple-800/30 border border-purple-600/50 rounded-full px-4 py-2">
        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
        <span className="text-purple-200 font-medium">
          {count} Profile{count !== 1 ? 's' : ''} Found
        </span>
      </div>
    </div>
  );
};

export default ProfileMatchCounter;
