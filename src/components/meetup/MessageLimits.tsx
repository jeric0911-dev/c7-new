
interface MessageLimitsProps {
  messageLength: number;
}

const MessageLimits = ({ messageLength }: MessageLimitsProps) => {
  return (
    <div className="text-xs text-muted-foreground space-y-1">
      <div>Text messages: {messageLength}/200 characters</div>
      <div>Audio messages: 2 minute limit</div>
    </div>
  );
};

export default MessageLimits;
