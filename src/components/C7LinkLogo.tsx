
import { cn } from '@/lib/utils';

interface C7LinkLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const C7LinkLogo = ({ size = 'md', className }: C7LinkLogoProps) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-16',
    lg: 'h-24',
    xl: 'h-32'
  };

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <img 
        src="/lovable-uploads/ca8b2203-dd9a-4001-aceb-6e349f616999.png"
        alt="C7Link Logo"
        className={cn("object-contain", sizeClasses[size])}
      />
    </div>
  );
};

export default C7LinkLogo;
