
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
      });
      gsap.to(followerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4,
      });
    };

    const hoverActive = () => {
      gsap.to(cursorRef.current, { scale: 1.5, backgroundColor: 'rgba(225, 29, 72, 0.8)' });
      gsap.to(followerRef.current, { scale: 3, opacity: 0.2 });
    };

    const hoverInactive = () => {
      gsap.to(cursorRef.current, { scale: 1, backgroundColor: '#ffffff' });
      gsap.to(followerRef.current, { scale: 1, opacity: 0.5 });
    };

    window.addEventListener('mousemove', moveCursor);
    
    const clickables = document.querySelectorAll('a, button, input, .clickable');
    clickables.forEach(el => {
      el.addEventListener('mouseenter', hoverActive);
      el.addEventListener('mouseleave', hoverInactive);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-8 h-8 border border-white/50 rounded-full pointer-events-none z-[9998] mix-blend-difference opacity-50"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
    </>
  );
};

export default CustomCursor;
