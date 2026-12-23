import { useEffect, useState, useRef } from 'react';

interface MousePosition {
  x: number;
  y: number;
}

export function RobotCompanion() {
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isHoveringButton, setIsHoveringButton] = useState(false);
  const clickTimeoutRef = useRef<number | null>(null);

  // Eye tracking based on cursor position
  const eyeOffsetX = mousePosition.x * 4;
  const eyeOffsetY = mousePosition.y * 3;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });

      // Check if hovering over interactive element
      const target = e.target;
      if (!(target instanceof Element)) {
        setIsHoveringButton(false);
        return;
      }

      const isInteractive =
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        !!target.closest('button') ||
        !!target.closest('a') ||
        window.getComputedStyle(target).cursor === 'pointer';

      setIsHoveringButton(isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Random blinking with proper unmount cleanup for both outer and inner timers
  useEffect(() => {
    let cancelled = false;
    let blinkTimeout: number | undefined;
    let unblinkTimeout: number | undefined;

    const scheduleBlink = () => {
      if (cancelled) return;
      const delay = 2000 + Math.random() * 3000;
      blinkTimeout = window.setTimeout(() => {
        if (cancelled) return;
        setIsBlinking(true);
        unblinkTimeout = window.setTimeout(() => {
          if (cancelled) return;
          setIsBlinking(false);
          scheduleBlink();
        }, 150);
      }, delay);
    };

    scheduleBlink();
    return () => {
      cancelled = true;
      if (blinkTimeout !== undefined) window.clearTimeout(blinkTimeout);
      if (unblinkTimeout !== undefined) window.clearTimeout(unblinkTimeout);
    };
  }, []);

  // Idle waving animation with proper unmount cleanup
  useEffect(() => {
    let waveTimeout: number | undefined;
    const waveInterval = window.setInterval(() => {
      if (Math.random() > 0.7) {
        setIsWaving(true);
        if (waveTimeout !== undefined) window.clearTimeout(waveTimeout);
        waveTimeout = window.setTimeout(() => setIsWaving(false), 1200);
      }
    }, 5000);

    return () => {
      window.clearInterval(waveInterval);
      if (waveTimeout !== undefined) window.clearTimeout(waveTimeout);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (clickTimeoutRef.current !== null) {
        window.clearTimeout(clickTimeoutRef.current);
      }
    };
  }, []);

  // Click handler for bounce reaction
  const handleClick = () => {
    setIsClicked(true);
    if (clickTimeoutRef.current !== null) {
      window.clearTimeout(clickTimeoutRef.current);
    }
    clickTimeoutRef.current = window.setTimeout(() => setIsClicked(false), 400);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Interactive robot companion"
      className="w-full h-64 md:h-80 lg:h-96 flex items-center justify-center cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <svg
        viewBox="0 0 200 280"
        className={`w-48 h-64 md:w-56 md:h-72 lg:w-64 lg:h-80 transition-transform duration-300 ${
          isClicked ? 'scale-110' : 'scale-100'
        }`}
        style={{
          animation: 'robot-float 3s ease-in-out infinite',
          filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))',
        }}
      >
        <defs>
          <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
          <linearGradient id="visorGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="headGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
        </defs>

        {/* Shadow */}
        <ellipse cx="100" cy="268" rx="35" ry="8" fill="#94a3b8" opacity="0.3" />

        {/* Body */}
        <g>
          {/* Main body */}
          <ellipse 
            cx="100" 
            cy="200" 
            rx="50" 
            ry="55" 
            fill="url(#bodyGradient)" 
            stroke="#475569" 
            strokeWidth="2"
          />
          
          {/* Body shine */}
          <ellipse cx="78" cy="175" rx="12" ry="18" fill="white" opacity="0.4" />
          
          {/* Cyan belt accent */}
          <path 
            d="M 60 215 L 75 218 L 85 215 L 95 218 L 105 215 L 115 218 L 125 215 L 140 218" 
            fill="none" 
            stroke="#67e8f9" 
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{
              filter: isHoveringButton ? 'drop-shadow(0 0 6px #67e8f9)' : 'none',
            }}
          />

          {/* Left arm */}
          <ellipse 
            cx="45" 
            cy="195" 
            rx="18" 
            ry="22" 
            fill="url(#bodyGradient)" 
            stroke="#475569" 
            strokeWidth="2"
            style={{
              transformOrigin: '55px 180px',
              transform: isWaving ? 'rotate(-30deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease-in-out',
            }}
          />

          {/* Right arm - waves */}
          <ellipse 
            cx="155" 
            cy="195" 
            rx="18" 
            ry="22" 
            fill="url(#bodyGradient)" 
            stroke="#475569" 
            strokeWidth="2"
            className={isWaving ? 'animate-robot-wave' : ''}
            style={{
              transformOrigin: '145px 180px',
            }}
          />
        </g>

        {/* Neck */}
        <ellipse cx="100" cy="138" rx="12" ry="8" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />

        {/* Head */}
        <g>
          {/* Main head shape */}
          <rect 
            x="35" 
            y="45" 
            width="130" 
            height="90" 
            rx="45" 
            ry="45" 
            fill="url(#headGradient)" 
            stroke="#475569" 
            strokeWidth="2"
          />
          
          {/* Head shine */}
          <ellipse cx="60" cy="60" rx="15" ry="12" fill="white" opacity="0.5" />

          {/* Left ear */}
          <rect 
            x="25" 
            y="75" 
            width="15" 
            height="30" 
            rx="7" 
            fill="#e2e8f0" 
            stroke="#475569" 
            strokeWidth="2"
          />

          {/* Right ear */}
          <rect 
            x="160" 
            y="75" 
            width="15" 
            height="30" 
            rx="7" 
            fill="#e2e8f0" 
            stroke="#475569" 
            strokeWidth="2"
          />

          {/* Antenna base */}
          <rect x="93" y="30" width="14" height="18" rx="5" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          
          {/* Antenna ball */}
          <circle 
            cx="100" 
            cy="22" 
            r="10" 
            fill={isHoveringButton ? "#f472b6" : "#e2e8f0"} 
            stroke="#475569" 
            strokeWidth="1.5"
            style={{
              filter: isHoveringButton ? 'drop-shadow(0 0 8px #f472b6)' : 'none',
              transition: 'all 0.3s ease',
            }}
          />

          {/* Visor/Face screen */}
          <rect 
            x="50" 
            y="60" 
            width="100" 
            height="55" 
            rx="25" 
            fill="url(#visorGradient)"
          />

          {/* Left eye */}
          <g style={{ transform: `translate(${eyeOffsetX}px, ${-eyeOffsetY}px)` }}>
            <ellipse 
              cx="75" 
              cy="88" 
              rx="12" 
              ry={isBlinking ? 2 : 10} 
              fill="#67e8f9"
              style={{
                filter: 'drop-shadow(0 0 4px #67e8f9)',
                transition: 'ry 0.1s ease',
              }}
            />
          </g>

          {/* Right eye */}
          <g style={{ transform: `translate(${eyeOffsetX}px, ${-eyeOffsetY}px)` }}>
            <ellipse 
              cx="125" 
              cy="88" 
              rx="12" 
              ry={isBlinking ? 2 : 10} 
              fill="#67e8f9"
              style={{
                filter: 'drop-shadow(0 0 4px #67e8f9)',
                transition: 'ry 0.1s ease',
              }}
            />
          </g>

          {/* Smile */}
          <path 
            d={isHoveringButton || isClicked 
              ? "M 85 102 Q 100 118 115 102" 
              : "M 88 100 Q 100 110 112 100"
            }
            fill="none" 
            stroke="#67e8f9" 
            strokeWidth="3"
            strokeLinecap="round"
            style={{
              filter: 'drop-shadow(0 0 3px #67e8f9)',
              transition: 'd 0.3s ease',
            }}
          />
        </g>

        <style>{`
          @keyframes robot-float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          
          @keyframes robot-wave {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-25deg); }
            75% { transform: rotate(15deg); }
          }
          
          .animate-robot-wave {
            animation: robot-wave 0.4s ease-in-out 3;
          }
        `}</style>
      </svg>
    </div>
  );
}
