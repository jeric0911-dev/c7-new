
interface MessageLimitsProps {
  messageLength: number;
  maxLength?: number;
}

const MessageLimits = ({ messageLength, maxLength = 200 }: MessageLimitsProps) => {
  return (
    <div className="text-xs text-muted-foreground space-y-1">
      <div>Text messages: {messageLength}/{maxLength} characters</div>
      <div>Audio messages: 2 minute limit</div>
      <div>Saved custom messages: 3 message limit</div>
    </div>
  );
};

export default MessageLimits;
