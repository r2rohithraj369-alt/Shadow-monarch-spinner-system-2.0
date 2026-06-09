import { useEffect, useRef } from "react";

export default function GlintingBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Dynamic sizing helper
    const handleResize = () => {
      if (canvas) {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", handleResize);

    // Particle objects
    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
      pulseDirection: number;
    }

    const particles: Particle[] = [];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        color: Math.random() > 0.4 ? "#00D9FF" : "#7B2EFF", // glowing cyan / neon purple
        alpha: Math.random() * 0.5 + 0.2,
        pulseDirection: Math.random() > 0.5 ? 0.01 : -0.01,
      });
    }

    // Drawing loops
    const draw = () => {
      ctx.fillStyle = "rgba(5, 5, 5, 0.12)"; // Very deep monochrome backdrop trailing
      ctx.fillRect(0, 0, width, height);

      // Create a very subtle center radial glow of purple and cyan aura
      const radialGlow = ctx.createRadialGradient(
        width / 2,
        height / 2,
        width * 0.1,
        width / 2,
        height / 2,
        width * 0.8
      );
      radialGlow.addColorStop(0, "rgba(24, 15, 60, 0.12)");
      radialGlow.addColorStop(0.5, "rgba(5, 5, 5, 0)");
      radialGlow.addColorStop(1, "rgba(0, 0, 0, 0.1)");
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // Connect subtle network lines
      ctx.strokeStyle = "rgba(123, 47, 255, 0.04)";
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw and animate particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Bounce boundaries cleanly
        if (p.x < 0 || p.x > width) p.speedX *= -1;
        if (p.y < 0 || p.y > height) p.speedY *= -1;

        // Glow pulse
        p.alpha += p.pulseDirection;
        if (p.alpha > 0.75 || p.alpha < 0.15) {
          p.pulseDirection *= -1;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="portal-matrix-ambient"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
