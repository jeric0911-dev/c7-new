
const PostActions = () => {
  return (
    <div className="border-t border-purple-500/20 px-4 py-3">
      <div className="flex items-center justify-between text-purple-200">
        <button className="flex items-center gap-2 hover:text-blue-400 transition-colors">
          <span>👍</span>
          <span className="text-sm">Like</span>
        </button>
        <button className="flex items-center gap-2 hover:text-blue-400 transition-colors">
          <span>💬</span>
          <span className="text-sm">Comment</span>
        </button>
        <button className="flex items-center gap-2 hover:text-blue-400 transition-colors">
          <span>📤</span>
          <span className="text-sm">Share</span>
        </button>
      </div>
    </div>
  );
};

export default PostActions;
