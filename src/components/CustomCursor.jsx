import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const pos     = useRef({ x: -100, y: -100 });
  const ring    = useRef({ x: -100, y: -100 });
  const raf     = useRef(null);

  useEffect(() => {
    if (window.innerWidth < 768) return;

    const dot  = dotRef.current;
    const ring = ringRef.current;

    const onMove = (e) => { pos.current = { x: e.clientX, y: e.clientY }; };

    const onEnter = () => ringRef.current?.classList.add('hovered');
    const onLeave = () => ringRef.current?.classList.remove('hovered');

    // Attach hover listeners to interactive elements
    const attachHover = () => {
      document.querySelectorAll('a, button, [data-hover], input, textarea').forEach((el) => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };

    let rx = -100, ry = -100;

    const loop = () => {
      // Dot: instant
      dot.style.left = pos.current.x + 'px';
      dot.style.top  = pos.current.y + 'px';

      // Ring: lerped follow
      rx += (pos.current.x - rx) * 0.1;
      ry += (pos.current.y - ry) * 0.1;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';

      raf.current = requestAnimationFrame(loop);
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    attachHover();
    raf.current = requestAnimationFrame(loop);

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cursor-dot  hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />
    </>
  );
}
