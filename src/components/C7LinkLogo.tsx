
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

interface C7LinkLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const C7LinkLogo = ({ size = 'md', className }: C7LinkLogoProps) => {
  const navigate = useNavigate();
  
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-16',
    lg: 'h-24',
    xl: 'h-32'
  };

  const handleClick = () => {
    navigate('/');
  };

  return (
    <div 
      className={cn("flex items-center justify-center cursor-pointer", className)}
      onClick={handleClick}
    >
      <img 
        src="/lovable-uploads/91e6d178-6cdf-416e-861b-12832667b615.png"
        alt="C7Link Logo"
        className={cn("object-contain", sizeClasses[size])}
      />
    </div>
  );
};

export default C7LinkLogo;
