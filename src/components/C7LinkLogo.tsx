
import { cn } from '@/lib/utils';

interface C7LinkLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const C7LinkLogo = ({ size = 'md', className }: C7LinkLogoProps) => {
  const sizeClasses = {
    sm: 'text-2xl',
    md: 'text-4xl',
    lg: 'text-6xl',
    xl: 'text-8xl'
  };

  const moonSizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  return (
    <div className={cn("relative flex flex-col items-center", className)}>
      {/* Rising Moon */}
      <div className="relative mb-2">
        {/* Moon Glow Effect */}
        <div 
          className={cn(
            "absolute inset-0 rounded-full blur-xl opacity-60",
            "bg-gradient-to-t from-purple-600/40 via-purple-400/60 to-purple-300/80",
            moonSizes[size]
          )}
          style={{ transform: 'scale(1.5)' }}
        />
        
        {/* Main Moon */}
        <div 
          className={cn(
            "relative rounded-full shadow-2xl",
            "bg-gradient-to-br from-purple-200 via-purple-300 to-purple-400",
            "border border-purple-300/50",
            moonSizes[size]
          )}
          style={{
            boxShadow: `
              0 0 20px rgba(147, 51, 234, 0.4),
              inset -4px -4px 8px rgba(0, 0, 0, 0.3),
              inset 4px 4px 8px rgba(255, 255, 255, 0.2)
            `
          }}
        >
          {/* Moon Craters/Texture */}
          <div className="absolute top-2 left-2 w-1 h-1 bg-purple-400/60 rounded-full opacity-70" />
          <div className="absolute bottom-3 right-2 w-1.5 h-1.5 bg-purple-400/40 rounded-full opacity-50" />
          <div className="absolute top-1/2 left-1/3 w-0.5 h-0.5 bg-purple-500/60 rounded-full opacity-80" />
        </div>
      </div>

      {/* C7LInk Text */}
      <div className="relative">
        {/* Text Shadow/Glow */}
        <div 
          className={cn(
            "absolute inset-0 font-['Nasalization',sans-serif] font-bold",
            "text-purple-400/30 blur-sm",
            sizeClasses[size]
          )}
          style={{ 
            textShadow: '0 0 20px rgba(147, 51, 234, 0.6)',
            transform: 'translateY(2px)'
          }}
        >
          C7LInk
        </div>
        
        {/* Main Text */}
        <div 
          className={cn(
            "relative font-['Nasalization',sans-serif] font-bold",
            "bg-gradient-to-b from-purple-200 via-purple-300 to-purple-400 bg-clip-text text-transparent",
            sizeClasses[size]
          )}
          style={{
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.8)',
            letterSpacing: '0.05em'
          }}
        >
          C7LInk
        </div>
      </div>

      {/* Subtle Rising Effect Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute top-1/2 left-1/2 w-px h-8 bg-gradient-to-t from-transparent via-purple-400/20 to-transparent"
          style={{ transform: 'translateX(-50%) translateY(-100%)' }}
        />
        <div 
          className="absolute top-1/2 left-1/2 w-px h-6 bg-gradient-to-t from-transparent via-purple-400/15 to-transparent"
          style={{ transform: 'translateX(-30px) translateY(-90%)' }}
        />
        <div 
          className="absolute top-1/2 left-1/2 w-px h-6 bg-gradient-to-t from-transparent via-purple-400/15 to-transparent"
          style={{ transform: 'translateX(30px) translateY(-90%)' }}
        />
      </div>
    </div>
  );
};

export default C7LinkLogo;
