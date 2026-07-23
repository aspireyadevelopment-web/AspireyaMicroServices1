/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';

/**
 * CareerBackground — replaces the old sci-fi star/brain animation.
 * Renders soft, elegant floating orbs in orange and purple tones
 * on a white/light background — communicating career growth and education.
 */
export default function Visual3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    // Career-themed floating orbs — soft, elegant
    interface Orb {
      x: number;
      y: number;
      radius: number;
      color: string;
      vx: number;
      vy: number;
      alpha: number;
      pulseSpeed: number;
      pulsePhase: number;
    }

    const orbColors = [
      'rgba(255, 122, 0,',   // Orange
      'rgba(168, 85, 247,',  // Purple
      'rgba(255, 154, 60,',  // Light orange
      'rgba(139, 92, 246,',  // Medium purple
      'rgba(251, 146, 60,',  // Warm orange
    ];

    const orbs: Orb[] = [];
    for (let i = 0; i < 12; i++) {
      orbs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 80 + Math.random() * 180,
        color: orbColors[i % orbColors.length],
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        alpha: 0.03 + Math.random() * 0.05,
        pulseSpeed: 0.003 + Math.random() * 0.004,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // Tiny floating particles — very subtle
    interface Particle {
      x: number;
      y: number;
      size: number;
      color: string;
      vx: number;
      vy: number;
      alpha: number;
      life: number;
      maxLife: number;
    }

    const particles: Particle[] = [];
    const particleColors = [
      'rgba(255, 122, 0,',
      'rgba(168, 85, 247,',
      'rgba(255, 180, 100,',
    ];

    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 1.5 + Math.random() * 2.5,
        color: particleColors[i % particleColors.length],
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.2 - Math.random() * 0.5,
        alpha: 0.1 + Math.random() * 0.3,
        life: Math.random() * 300,
        maxLife: 300 + Math.random() * 300,
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    let frame = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      frame++;

      // Draw soft glowing orbs
      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;
        orb.pulsePhase += orb.pulseSpeed;

        // Bounce at edges with soft wrap
        if (orb.x < -orb.radius) orb.x = width + orb.radius;
        if (orb.x > width + orb.radius) orb.x = -orb.radius;
        if (orb.y < -orb.radius) orb.y = height + orb.radius;
        if (orb.y > height + orb.radius) orb.y = -orb.radius;

        const pulsedRadius = orb.radius * (1 + Math.sin(orb.pulsePhase) * 0.08);
        const pulsedAlpha = orb.alpha * (1 + Math.sin(orb.pulsePhase * 1.3) * 0.3);

        const gradient = ctx.createRadialGradient(
          orb.x, orb.y, 0,
          orb.x, orb.y, pulsedRadius
        );
        gradient.addColorStop(0, `${orb.color}${pulsedAlpha})`);
        gradient.addColorStop(0.5, `${orb.color}${pulsedAlpha * 0.5})`);
        gradient.addColorStop(1, `${orb.color}0)`);

        ctx.beginPath();
        ctx.arc(orb.x, orb.y, pulsedRadius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      // Draw tiny floating particles
      for (const p of particles) {
        p.life += 1;
        if (p.life > p.maxLife) {
          p.life = 0;
          p.x = Math.random() * width;
          p.y = height + 10;
          p.vy = -0.2 - Math.random() * 0.5;
        }

        p.x += p.vx;
        p.y += p.vy;

        const lifeRatio = p.life / p.maxLife;
        const fadeAlpha = lifeRatio < 0.2
          ? p.alpha * (lifeRatio / 0.2)
          : lifeRatio > 0.8
          ? p.alpha * (1 - (lifeRatio - 0.8) / 0.2)
          : p.alpha;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${fadeAlpha})`;
        ctx.fill();
      }

      // Very subtle connecting threads between nearby particles (career network)
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (dist < 100) {
            const threadAlpha = (1 - dist / 100) * 0.06;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 122, 0, ${threadAlpha})`;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-100 z-0"
      aria-hidden="true"
    />
  );
}
