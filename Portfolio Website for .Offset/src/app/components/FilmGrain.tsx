import { useEffect, useRef } from 'react';

export function FilmGrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Generate grain
    const generateGrain = () => {
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const buffer = new Uint32Array(imageData.data.buffer);

      for (let i = 0; i < buffer.length; i++) {
        if (Math.random() < 0.015) {
          const value = Math.random() * 30;
          buffer[i] = (255 << 24) | (value << 16) | (value << 8) | value;
        }
      }

      ctx.putImageData(imageData, 0, 0);
    };

    // Animate grain
    let animationId: number;
    let frame = 0;
    const animate = () => {
      frame++;
      if (frame % 3 === 0) {
        generateGrain();
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-[0.015]"
      style={{ mixBlendMode: 'overlay' }}
    />
  );
}
