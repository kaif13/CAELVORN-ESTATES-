import { useEffect, useState } from 'react';

export default function MouseGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (event) => setPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-[60] hidden h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/10 blur-3xl lg:block"
      style={{ left: position.x, top: position.y }}
    />
  );
}
