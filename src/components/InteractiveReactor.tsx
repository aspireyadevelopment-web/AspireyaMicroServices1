import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Sparkles, Activity, ShieldCheck, Zap, Orbit } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  vx: number;
  vy: number;
  vz: number;
  color: string;
  size: number;
  angle: number;
  radius: number;
  speed: number;
}

export default function InteractiveReactor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Core configuration states
  const [engineMode, setEngineMode] = useState<'GRAVITY_WELL' | 'NEURAL_NEXUS' | 'QUANTUM_WAVE'>('NEURAL_NEXUS');
  const [signalCount, setSignalCount] = useState(0);
  const [stability, setStability] = useState(99.98);
  const [voltage, setVoltage] = useState(1.21);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, hover: false });
  const [burstParticles, setBurstParticles] = useState<{ x: number; y: number; vx: number; vy: number; color: string; size: number; alpha: number }[]>([]);

  // Telemetry logs
  const [logs, setLogs] = useState<string[]>([
    "SYS_INIT: Quantum core calibrated",
    "NET_STAT: Routing neural synaptech"
  ]);

  // Handle resizing of the canvas based on container dimensions
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateSize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        canvas.width = rect.width;
        canvas.height = 240; // Maintain custom height
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Update live metrics randomly to feel organic
  useEffect(() => {
    const interval = setInterval(() => {
      setStability(prev => {
        const delta = (Math.random() - 0.5) * 0.04;
        return parseFloat(Math.max(99.2, Math.min(100.0, prev + delta)).toFixed(2));
      });
      setVoltage(prev => {
        const delta = (Math.random() - 0.5) * 0.02;
        return parseFloat(Math.max(1.15, Math.min(1.28, prev + delta)).toFixed(2));
      });

      // Update log periodically
      if (Math.random() > 0.7) {
        const availableLogs = [
          `OPTIMIZE: Stabilized core sync to ${stability}%`,
          `VOLT_CHECK: Running core transformer at ${voltage} GW`,
          "SIGNAL_FLUX: Quantum telemetry parsed successfully",
          "SECURE_TUNNEL: Real-time neural pathways validated",
          "REACTIVE_DYNAMICS: Gravity fields balanced"
        ];
        const randomLog = availableLogs[Math.floor(Math.random() * availableLogs.length)];
        setLogs(prev => [randomLog, prev[0]].slice(0, 2));
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [stability, voltage]);

  // Main canvas animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const particles: Particle[] = [];
    const colors = ['#a855f7', '#06b6d4', '#3b82f6', '#ec4899'];

    // Generate core base particles
    const particleCount = 45;
    for (let i = 0; i < particleCount; i++) {
      const radius = 40 + Math.random() * 60;
      const angle = (i / particleCount) * Math.PI * 2;
      particles.push({
        x: 0,
        y: 0,
        z: 0,
        baseX: Math.cos(angle) * radius,
        baseY: Math.sin(angle) * radius,
        baseZ: (Math.random() - 0.5) * 40,
        vx: 0,
        vy: 0,
        vz: 0,
        color: colors[i % colors.length],
        size: Math.max(1.2, Math.random() * 3),
        angle,
        radius,
        speed: 0.01 + Math.random() * 0.015,
      });
    }

    let globalRotation = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      globalRotation += 0.008;

      // Handle interactive mouse parallax
      const targetPitch = mousePos.hover ? (mousePos.y - cy) * 0.003 : 0.4;
      const targetYaw = mousePos.hover ? (mousePos.x - cx) * 0.003 : 0.3;

      // Draw concentric neon backdrop grid or outer ring
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.1)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 110, 45, targetPitch, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(6, 182, 212, 0.08)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 140, 60, -targetPitch * 0.5, 0, Math.PI * 2);
      ctx.stroke();

      // Render quantum core sphere glow
      const radialGlow = ctx.createRadialGradient(cx, cy, 5, cx, cy, 75);
      radialGlow.addColorStop(0, 'rgba(168, 85, 247, 0.15)');
      radialGlow.addColorStop(0.5, 'rgba(6, 182, 212, 0.05)');
      radialGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = radialGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 80, 0, Math.PI * 2);
      ctx.fill();

      // Update and project particles in pseudo-3D
      particles.forEach((p, idx) => {
        p.angle += p.speed;

        // Apply physics mode behavior
        if (engineMode === 'GRAVITY_WELL') {
          // Spiraling inwards and outwards
          const currentRadius = p.radius + Math.sin(p.angle * 2) * 15;
          p.baseX = Math.cos(p.angle) * currentRadius;
          p.baseY = Math.sin(p.angle) * currentRadius;
          p.baseZ = Math.cos(p.angle * 3) * 20;
        } else if (engineMode === 'NEURAL_NEXUS') {
          // Smooth orbital loops
          p.baseX = Math.cos(p.angle) * p.radius;
          p.baseY = Math.sin(p.angle) * p.radius;
          p.baseZ = Math.sin(p.angle) * 30;
        } else if (engineMode === 'QUANTUM_WAVE') {
          // Double helix waveform
          const waveX = (idx / particles.length) * 200 - 100;
          p.baseX = waveX;
          p.baseY = Math.sin(p.angle + idx * 0.25) * 35;
          p.baseZ = Math.cos(p.angle + idx * 0.25) * 35;
        }

        // Apply 3D coordinate rotation
        // Rotation around Y (Yaw)
        let x1 = p.baseX * Math.cos(targetYaw) - p.baseZ * Math.sin(targetYaw);
        let z1 = p.baseX * Math.sin(targetYaw) + p.baseZ * Math.cos(targetYaw);

        // Rotation around X (Pitch)
        let y2 = p.baseY * Math.cos(targetPitch) - z1 * Math.sin(targetPitch);
        let z2 = p.baseY * Math.sin(targetPitch) + z1 * Math.cos(targetPitch);

        // Simple perspective projection
        const scale = 200 / (200 + z2);
        const screenX = cx + x1 * scale;
        const screenY = cy + y2 * scale;
        const finalSize = Math.max(0.2, p.size * scale);

        // Glow tail on key core nodes
        if (idx % 4 === 0) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(screenX, screenY, finalSize, 0, Math.PI * 2);
        ctx.fill();

        // Connected lines if Neural mode is active
        if (engineMode === 'NEURAL_NEXUS' && idx % 3 === 0) {
          ctx.shadowBlur = 0;
          const nextIndex = (idx + 3) % particles.length;
          const nextP = particles[nextIndex];
          
          let nx1 = nextP.baseX * Math.cos(targetYaw) - nextP.baseZ * Math.sin(targetYaw);
          let nz1 = nextP.baseX * Math.sin(targetYaw) + nextP.baseZ * Math.cos(targetYaw);
          let ny2 = nextP.baseY * Math.cos(targetPitch) - nz1 * Math.sin(targetPitch);
          let nz2 = nextP.baseY * Math.sin(targetPitch) + nz1 * Math.cos(targetPitch);
          
          const nScale = 200 / (200 + nz2);
          const nextScreenX = cx + nx1 * nScale;
          const nextScreenY = cy + ny2 * nScale;

          // Compute distance
          const dist = Math.hypot(screenX - nextScreenX, screenY - nextScreenY);
          if (dist < 75) {
            ctx.strokeStyle = `rgba(6, 182, 212, ${Math.max(0.01, 0.15 - dist / 500)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(screenX, screenY);
            ctx.lineTo(nextScreenX, nextScreenY);
            ctx.stroke();
          }
        }
      });

      // Clear shadows for subsequent rendering
      ctx.shadowBlur = 0;

      // Draw mouse gravity pull visualization
      if (mousePos.hover) {
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.2)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 4]);
        ctx.beginPath();
        ctx.arc(mousePos.x, mousePos.y, 25, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Render interactive burst particles (from mouse clicks)
      setBurstParticles(prev => {
        const next: typeof prev = [];
        prev.forEach(bp => {
          const newBp = {
            ...bp,
            x: bp.x + bp.vx,
            y: bp.y + bp.vy,
            alpha: bp.alpha - 0.035,
            size: Math.max(0.1, bp.size * 0.96)
          };
          if (newBp.alpha > 0) {
            ctx.fillStyle = newBp.color.replace(')', `, ${newBp.alpha})`);
            ctx.beginPath();
            ctx.arc(newBp.x, newBp.y, newBp.size, 0, Math.PI * 2);
            ctx.fill();
            next.push(newBp);
          }
        });
        return next;
      });

      // Ambient center energy sphere
      const energyPulse = 18 + Math.sin(globalRotation * 4) * 2;
      const energyGradient = ctx.createRadialGradient(cx, cy, 1, cx, cy, energyPulse);
      energyGradient.addColorStop(0, '#ffffff');
      energyGradient.addColorStop(0.2, 'rgba(168, 85, 247, 0.9)');
      energyGradient.addColorStop(0.6, 'rgba(6, 182, 212, 0.3)');
      energyGradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
      
      ctx.fillStyle = energyGradient;
      ctx.beginPath();
      ctx.arc(cx, cy, energyPulse, 0, Math.PI * 2);
      ctx.fill();

      // Glowing crosshairs inside the core
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      // center cross
      ctx.moveTo(cx - 6, cy); ctx.lineTo(cx + 6, cy);
      ctx.moveTo(cx, cy - 6); ctx.lineTo(cx, cy + 6);
      ctx.stroke();

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [engineMode, mousePos]);

  // Handle canvas clicks to explode custom glowing nodes
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Trigger instant burst
    const newBursts = [];
    const colors = ['rgba(168, 85, 247', 'rgba(6, 182, 212', 'rgba(236, 72, 153', 'rgba(255, 255, 255'];
    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 3;
      newBursts.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 3 + Math.random() * 3,
        alpha: 1.0
      });
    }

    setBurstParticles(prev => [...prev, ...newBursts]);
    setSignalCount(c => c + 1);
    setStability(s => Math.min(100, s + 0.1));
    setLogs(prev => [`CLICK_BURST: Kinetic particle injection registered [Count: ${signalCount + 1}]`, prev[0]].slice(0, 2));
  };

  const injectSignal = () => {
    // Generate streaming particles cascading inwards
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    const streamBursts = [];
    for (let i = 0; i < 15; i++) {
      const angle = Math.random() * Math.PI * 2;
      const outerX = cx + Math.cos(angle) * 140;
      const outerY = cy + Math.sin(angle) * 70;
      streamBursts.push({
        x: outerX,
        y: outerY,
        vx: -Math.cos(angle) * 2.8,
        vy: -Math.sin(angle) * 2.8,
        color: 'rgba(6, 182, 212',
        size: 2.5 + Math.random() * 2,
        alpha: 1.0
      });
    }

    setBurstParticles(prev => [...prev, ...streamBursts]);
    setSignalCount(c => c + 1);
    setVoltage(v => Math.min(1.5, v + 0.05));
    setLogs(prev => [`SIGNAL_INJECTED: Propagated data wave with 15 channels`, prev[0]].slice(0, 2));
  };

  return (
    <div 
      ref={containerRef}
      className="p-6 rounded-2xl bg-white border border-slate-200 max-w-sm w-full space-y-4 shadow-2xl relative z-10 hover:border-purple-300 transition-all group select-none text-left"
      id="interactive-reactor-card"
    >
      {/* HEADER CONTROLS */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Orbit className="w-4 h-4 text-cyan-600 animate-spin-slow" />
          <span className="text-[10px] text-cyan-600 tracking-wider font-mono font-bold">QUANTUM CO-PROCESSOR</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] text-emerald-600 font-mono tracking-wider font-bold">ACTIVE</span>
        </div>
      </div>

      {/* CORE DISPLAY CANVAS */}
      <div className="relative rounded-xl overflow-hidden bg-slate-50 border border-slate-200 h-[240px]">
        <canvas
          ref={canvasRef}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setMousePos({
              x: e.clientX - rect.left,
              y: e.clientY - rect.top,
              hover: true
            });
          }}
          onMouseLeave={() => setMousePos(prev => ({ ...prev, hover: false }))}
          onClick={handleCanvasClick}
          className="w-full h-full cursor-crosshair block relative z-10"
        />
        <div className="absolute top-2 left-2 pointer-events-none font-mono text-[9px] text-slate-400 font-bold space-y-0.5">
          <p>ENGINE: {engineMode}</p>
          <p>STABIL: {stability}%</p>
        </div>
        <div className="absolute bottom-2 right-2 pointer-events-none font-mono text-[9px] text-cyan-600 font-bold animate-pulse">
          TAP CANVAS TO INJECT ENTROPY
        </div>
      </div>

      {/* THREE INTERACTIVE ENGINE SWITCHES */}
      <div className="grid grid-cols-3 gap-1.5">
        {(['NEURAL_NEXUS', 'GRAVITY_WELL', 'QUANTUM_WAVE'] as const).map(mode => (
          <button
            key={mode}
            onClick={() => {
              setEngineMode(mode);
              setLogs(prev => [`MODE_SWITCH: Transferred core state to ${mode}`, prev[0]].slice(0, 2));
            }}
            className={`py-1.5 rounded text-[9px] font-mono font-bold tracking-tight transition-all border ${
              engineMode === mode
                ? 'bg-purple-100 text-purple-700 border-purple-300 shadow-sm'
                : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100 hover:text-slate-700'
            }`}
          >
            {mode.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* CORE METRICS AND TELEMETRY */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-[10px] font-semibold">Core Voltage</span>
          </div>
          <p className="text-sm font-mono font-bold text-slate-800">{voltage} <span className="text-[10px] text-slate-500 font-medium">GW</span></p>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-[10px] font-semibold">System Sync</span>
          </div>
          <p className="text-sm font-mono font-bold text-emerald-600">{stability}%</p>
        </div>
      </div>

      {/* LIVE DECRYPTED CONSOLE LOGS */}
      <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 font-mono text-[10px] text-purple-700 space-y-1 min-h-[52px] flex flex-col justify-center">
        {logs.map((log, lIdx) => (
          <p key={lIdx} className={lIdx === 0 ? "text-purple-600 font-medium" : "text-slate-400 text-[9px]"}>
            <span className="text-cyan-500 font-bold">&gt;&gt;</span> {log}
          </p>
        ))}
      </div>

      {/* INTERACTIVE SIGNAL INJECTION ACTION BUTTON */}
      <button
        onClick={injectSignal}
        className="w-full py-2.5 bg-gradient-to-r from-purple-100 to-cyan-100 hover:from-purple-200 hover:to-cyan-200 border border-purple-200 rounded-xl text-xs font-bold text-purple-900 transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98]"
      >
        <Activity className="w-3.5 h-3.5 text-cyan-600 animate-pulse" />
        Inject Synaptic Signal
      </button>
    </div>
  );
}
