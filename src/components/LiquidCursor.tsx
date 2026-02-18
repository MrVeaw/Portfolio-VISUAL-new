import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

interface CursorState {
  isHovering: boolean;
  hoverElement: string | null;
}

export function LiquidCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [cursorState, setCursorState] = useState<CursorState>({
    isHovering: false,
    hoverElement: null,
  });
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 400 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const ringSpringConfig = { damping: 20, stiffness: 200 };
  const ringXSpring = useSpring(cursorX, ringSpringConfig);
  const ringYSpring = useSpring(cursorY, ringSpringConfig);

  useEffect(() => {
    // Check if touch device
    const checkTouch = () => {
      setIsTouchDevice(window.matchMedia('(pointer: coarse)').matches);
    };
    checkTouch();
    window.addEventListener('resize', checkTouch);

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverable = target.closest('[data-cursor-hover]');
      if (hoverable) {
        const hoverType = hoverable.getAttribute('data-cursor-hover');
        setCursorState({ isHovering: true, hoverElement: hoverType });
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverable = target.closest('[data-cursor-hover]');
      if (hoverable) {
        setCursorState({ isHovering: false, hoverElement: null });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
      window.removeEventListener('resize', checkTouch);
    };
  }, [cursorX, cursorY]);

  if (isTouchDevice) return null;

  const getCursorSize = () => {
    if (!cursorState.isHovering) return 40;
    switch (cursorState.hoverElement) {
      case 'button':
        return 60;
      case 'card':
        return 80;
      case 'link':
        return 50;
      default:
        return 60;
    }
  };

  const getCursorColor = () => {
    if (!cursorState.isHovering) return 'rgba(255, 255, 255, 0.5)';
    switch (cursorState.hoverElement) {
      case 'button':
        return 'rgba(99, 102, 241, 0.8)';
      case 'card':
        return 'rgba(139, 92, 246, 0.6)';
      case 'link':
        return 'rgba(168, 85, 247, 0.8)';
      default:
        return 'rgba(99, 102, 241, 0.8)';
    }
  };

  return (
    <>
      {/* Cursor Dot */}
      <motion.div
        ref={cursorDotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          className="rounded-full bg-white"
          animate={{
            width: cursorState.isHovering ? 12 : 8,
            height: cursorState.isHovering ? 12 : 8,
          }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>

      {/* Cursor Ring */}
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: ringXSpring,
          y: ringYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          className="rounded-full border-2"
          animate={{
            width: getCursorSize(),
            height: getCursorSize(),
            borderColor: getCursorColor(),
            scale: cursorState.isHovering ? 1.1 : 1,
          }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          style={{
            backdropFilter: cursorState.isHovering ? 'blur(2px)' : 'none',
          }}
        />
      </motion.div>

      {/* Cursor Glow Effect */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9997]"
        style={{
          x: ringXSpring,
          y: ringYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          className="rounded-full"
          animate={{
            width: getCursorSize() * 2,
            height: getCursorSize() * 2,
            opacity: cursorState.isHovering ? 0.15 : 0,
          }}
          transition={{ duration: 0.3 }}
          style={{
            background: `radial-gradient(circle, ${getCursorColor()} 0%, transparent 70%)`,
          }}
        />
      </motion.div>
    </>
  );
}
