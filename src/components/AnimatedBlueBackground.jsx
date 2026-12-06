import { useEffect, useRef } from 'react';

// Lightweight animated halftone field. Draws at a capped frame rate and
// uses a sparse cached dot grid to keep the hero smooth on everyday laptops.
export default function AnimatedBlueBackground({ compact = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let dots = [];
    let lastFrame = 0;
    let time = 0;
    let dpr = 1;
    const frameInterval = 1000 / 30; // 30fps is enough for this ambient effect
    const spacing = compact ? 22 : 19;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      // Cap pixel density to reduce the amount of work on high-DPI displays.
      dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = 0; y < height; y += spacing) {
        for (let x = 0; x < width; x += spacing) {
          const dx = x - width * 0.66;
          const dy = y - height * 0.52;
          const distance = Math.sqrt(dx * dx + dy * dy);
          dots.push({
            x, y,
            // Precompute the spatial field once; only opacity changes per frame.
            globe: Math.max(0, 1 - Math.abs(distance - Math.min(width * .47, height * .92) * .78) / (Math.min(width * .47, height * .92) * .32)),
            wave: (x * .018 + y * .012),
            phase: ((x * 13 + y * 7) % 97) / 97 * Math.PI * 2
          });
        }
      }
    };

    const draw = (timestamp) => {
      if (timestamp - lastFrame >= frameInterval) {
        const elapsed = Math.min((timestamp - lastFrame) / 1000 || 1 / 30, .05);
        lastFrame = timestamp;
        time += elapsed;

        const bg = ctx.createLinearGradient(0, 0, width, height);
        bg.addColorStop(0, '#2520bd');
        bg.addColorStop(.56, '#2925d6');
        bg.addColorStop(1, '#11118c');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < dots.length; i++) {
          const p = dots[i];
          const wave = Math.max(0, Math.sin(p.wave - time * 1.7));
          const sweep = Math.max(0, Math.sin(p.x * .012 - p.y * .024 + time));
          const field = Math.max(p.globe * .86, wave * .20, sweep * .13);
          if (field < .075) continue;
          const pulse = (Math.sin(time * 1.35 + p.phase) + 1) * .5;
          const alpha = Math.min(.98, field * (.58 + pulse * .38));
          if (alpha < .12) continue;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = '#F4F6FF';
          ctx.shadowColor = '#BFCBFF';
          ctx.shadowBlur = compact ? 5 : 7;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(1.7, field * (compact ? 2.7 : 3.1)), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;

        // A small number of subtle orbital strokes, rather than many animated paths.
        ctx.save();
        ctx.globalAlpha = .28;
        ctx.strokeStyle = '#dce6ff';
        ctx.lineWidth = 1;
        for (let i = 0; i < 3; i++) {
          const offset = (time * 24 + i * height * .28) % (height * 1.4) - height * .2;
          ctx.beginPath();
          ctx.ellipse(width * .65, offset + height * .42, width * .48, height * .17 + i * 8, -.42, Math.PI * .08, Math.PI * 1.08);
          ctx.stroke();
        }
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);

    let resizeTimer;
    const onResize = () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        lastFrame = 0;
        raf = requestAnimationFrame(draw);
      }, 120);
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Pause the canvas when the tab is hidden to save CPU and battery.
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        lastFrame = 0;
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [compact]);

  return <canvas ref={canvasRef} className="animated-blue-bg" aria-hidden="true" />;
}
