import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';

const PrizeVisual = () => (
  <div className="w-full max-w-7xl mx-auto mb-12 md:mb-16 transform scale-95 md:scale-100 origin-center transition-transform duration-500 flex justify-center">
    <img 
      src="https://raw.githubusercontent.com/pitbullsoftgen/amdev/refs/heads/main/images/image0.png"
      alt="Amazon Rewards Vouchers - Win up to $1000"
      className="w-full max-w-[1100px] h-auto object-contain drop-shadow-[0_20px_60px_rgba(0,168,225,0.25)] hover:-translate-y-2 transition-transform duration-500"
    />
  </div>
);

// CSS Hexagon Badge Component with Unique Multi-Neon Borders
const HexBadge: React.FC<{ 
  title: string; 
  level: string; 
  gradient: string;
  glowColor: string;
  isBlinking?: boolean 
}> = ({ title, level, gradient, glowColor, isBlinking }) => (
  <div className={`relative w-28 h-28 md:w-32 md:h-32 flex items-center justify-center shrink-0 transition-all duration-500 ${isBlinking ? 'scale-110 z-10' : 'hover:scale-110'} cursor-default group`}>
    {/* Dynamic Neon Glow */}
    <div 
      className={`absolute inset-0 blur-2xl transition-all duration-700 ${isBlinking ? 'opacity-90 scale-110' : 'opacity-20 group-hover:opacity-60'}`}
      style={{ background: isBlinking ? gradient : glowColor }}
    ></div>
    
    {/* Multi-Color Neon Border */}
    <div 
      className={`absolute inset-0 transition-opacity duration-500 ${isBlinking ? 'opacity-100' : 'opacity-90'}`} 
      style={{ 
        clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
        background: gradient
      }}
    ></div>
    
    {/* Inner Cutout */}
    <div 
      className="absolute inset-[2px] bg-[#0A0A0C] transition-colors duration-500" 
      style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
    ></div>
    
    <div className="relative z-10 flex flex-col items-center justify-center text-center p-2">
      <div className="flex flex-col items-center mb-1.5">
         <div className="flex items-center justify-center relative">
            <span className="text-white font-bold text-sm md:text-base leading-none tracking-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">aws</span>
            <div className="absolute -top-1 -right-2 text-[8px] text-white">
              <Check size={8} strokeWidth={4} />
            </div>
         </div>
         <span className="text-[6px] md:text-[7px] text-white/70 uppercase tracking-widest scale-75 origin-center">certified</span>
      </div>
      <span className="text-white font-medium text-[8px] md:text-[9px] leading-tight max-w-[70px] mb-1 drop-shadow-sm">
        {title}
      </span>
      {level && (
        <span 
          className="text-[7px] md:text-[8px] uppercase tracking-wider font-bold"
          style={{ color: isBlinking ? '#fff' : 'inherit', filter: 'brightness(1.5)' }}
        >
          {level}
        </span>
      )}
    </div>
    
    {/* Internal Gloss Overlay */}
    <div 
      className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
      style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
    ></div>
  </div>
);

export const FinalCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [blinkingIndex, setBlinkingIndex] = useState<number | null>(null);
  const [activeTrustIndex, setActiveTrustIndex] = useState<number | null>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { startNowUrl } = useConfig();

  // Unique multi-neon gradient themes for each of the 8 hexagons
  const certifications = [
    { 
      name: 'Security', 
      level: 'Specialty', 
      gradient: 'linear-gradient(135deg, #FF007F 0%, #A020F0 50%, #00F5FF 100%)',
      glowColor: '#A020F0'
    },
    { 
      name: 'Advanced Networking', 
      level: 'Specialty', 
      gradient: 'linear-gradient(135deg, #00BFFF 0%, #4B0082 50%, #9400D3 100%)',
      glowColor: '#4B0082'
    },
    { 
      name: 'DevOps Engineer', 
      level: 'Professional', 
      gradient: 'linear-gradient(135deg, #39FF14 0%, #00C957 50%, #00CED1 100%)',
      glowColor: '#00C957'
    },
    { 
      name: 'Solutions Architect', 
      level: 'Professional', 
      gradient: 'linear-gradient(135deg, #FF6700 0%, #FFD700 50%, #E5E4E2 100%)',
      glowColor: '#FF6700'
    },
    { 
      name: 'Cloud Practitioner', 
      level: 'Foundational', 
      gradient: 'linear-gradient(135deg, #C0C0C0 0%, #87CEEB 50%, #FFFFFF 100%)',
      glowColor: '#87CEEB'
    },
    { 
      name: 'SysOps Administrator', 
      level: 'Associate', 
      gradient: 'linear-gradient(135deg, #FF0000 0%, #FF00FF 50%, #8B008B 100%)',
      glowColor: '#FF00FF'
    },
    { 
      name: 'Developer', 
      level: 'Associate', 
      gradient: 'linear-gradient(135deg, #00FFFF 0%, #32CD32 50%, #FFFF00 100%)',
      glowColor: '#32CD32'
    },
    { 
      name: 'Solutions Architect', 
      level: 'Associate', 
      gradient: 'linear-gradient(135deg, #CD7F32 0%, #FF8C00 50%, #FF4500 100%)',
      glowColor: '#FF8C00'
    },
  ];

  const trustBadges = [
    { label: "SSL SECURE", color: "bg-green-500", shadow: "shadow-[0_0_8px_rgba(34,197,94,0.6)]" },
    { label: "VERIFIED PAYOUTS", color: "bg-blue-500", shadow: "shadow-[0_0_8px_rgba(59,130,246,0.6)]" },
    { label: "256-BIT ENCRYPTION", color: "bg-purple-500", shadow: "shadow-[0_0_8px_rgba(168,85,247,0.6)]" },
    { label: "INSTANT DELIVERY", color: "bg-yellow-500", shadow: "shadow-[0_0_8px_rgba(234,179,8,0.6)]" }
  ];

  useEffect(() => {
    const triggerBlink = () => {
      const randomIndex = Math.floor(Math.random() * certifications.length);
      setBlinkingIndex(randomIndex);
      setTimeout(() => setBlinkingIndex(null), 1200);
    };
    const blinkInterval = setInterval(triggerBlink, 3000);
    return () => clearInterval(blinkInterval);
  }, [certifications.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * trustBadges.length);
      setActiveTrustIndex(randomIndex);
    }, 2000);
    return () => clearInterval(interval);
  }, [trustBadges.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (badgesRef.current) observer.observe(badgesRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = sectionRef.current;
    if (!canvas || !container) return;
    const gl = canvas.getContext("webgl2", { alpha: true });
    if (!gl) return;

    const vsSource = `#version 300 es
      layout(location = 0) in vec2 aPosition;
      out vec2 vUV;
      void main() { vUV = aPosition * 0.5 + 0.5; gl_Position = vec4(aPosition, 0.0, 1.0); }`;

    const fsSource = `#version 300 es
      precision mediump float;
      in vec2 vUV;
      uniform float uTime;
      uniform vec2 uResolution;
      out vec4 fragColor;
      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }
      float snoise(vec2 v) {
          const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
          vec2 i = floor(v + dot(v, C.yy));
          vec2 x0 = v - i + dot(i, C.xx);
          vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
          vec4 x12 = x0.xyxy + C.xxzz;
          x12.xy -= i1;
          i = mod289(i);
          vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
          vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
          m = m * m; m = m * m;
          vec3 x = 2.0 * fract(p * C.www) - 1.0;
          vec3 h = abs(x) - 0.5;
          vec3 ox = floor(x + 0.5);
          vec3 a0 = x - ox;
          m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
          vec3 g;
          g.x = a0.x * x0.x + h.x * x0.y;
          g.yz = a0.yz * x12.xz + h.yz * x12.yw;
          return 130.0 * dot(m, g);
      }
      float fbm(vec2 p) {
          float v = 0.0; float a = 0.5;
          mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.50));
          for (int i = 0; i < 4; ++i) { v += a * snoise(p); p = rot * p * 2.0 + 100.0; a *= 0.5; }
          return v;
      }
      void main() {
          vec2 p = vUV * 3.0 * vec2(1.0, uResolution.y/uResolution.x);
          float n = fbm(p + uTime * 0.1);
          n = smoothstep(0.3, 0.8, fbm(p + n + uTime * 0.05));
          fragColor = vec4(mix(vec3(0.0), vec3(1.0, 0.84, 0.0), n), 1.0);
      }`;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s); return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSource));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSource));
    gl.linkProgram(prog); gl.useProgram(prog);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const tLoc = gl.getUniformLocation(prog, "uTime");
    const rLoc = gl.getUniformLocation(prog, "uResolution");
    const render = (t: number) => {
      gl.uniform1f(tLoc, t * 0.001);
      gl.uniform2f(rLoc, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      requestAnimationFrame(render);
    };
    const resize = () => {
      canvas.width = container.clientWidth; canvas.height = container.clientHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    window.addEventListener('resize', resize); resize(); render(0);
    return () => { window.removeEventListener('resize', resize); gl.deleteProgram(prog); };
  }, []);

  return (
    <section ref={sectionRef} id="cta" className="py-20 md:py-32 relative overflow-hidden bg-[#050507]">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-20 mix-blend-screen z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050507] via-transparent to-[#050507] pointer-events-none z-0"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <PrizeVisual />
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-semibold mb-6 md:mb-10 tracking-tight leading-tight text-transparent bg-clip-text bg-[linear-gradient(90deg,#9ca3af,#ffffff,#93c5fd,#9ca3af)] bg-[length:200%_auto] animate-shimmer">
          Start Your Premium <br className="md:hidden"/>
          Reward Journey
        </h2>
        <p className="max-w-7xl mx-auto text-base sm:text-lg md:text-xl text-gray-300 font-sans font-medium leading-relaxed mb-10 md:mb-12 drop-shadow-md px-2 md:px-0">
          Amazon Wave is a next-level rewards platform packed with four powerful earning opportunities and over eight instant ways to make money. Earn fast through product reviews, quick surveys, spins, affiliate sharing, and exclusive actions. Every move pays off instantly. Plus, the adrenaline doesn’t stop there—every 100 participants unlock a chance for one lucky winner to score a massive $750 gift card, turning everyday actions into big wins.
        </p>
        <div className="flex justify-center w-full sm:w-auto mb-16">
          <div className="relative group cursor-pointer w-full sm:w-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-amazon-orange to-orange-600 rounded-full blur-md opacity-30 group-hover:opacity-80 group-hover:blur-xl transition-all duration-500 ease-out animate-pulse-slow"></div>
            <button onClick={() => window.location.href = startNowUrl} className="relative z-10 w-full sm:w-auto px-8 md:px-12 py-4 md:py-5 bg-gradient-to-r from-amazon-orange to-orange-600 text-white rounded-full font-display font-medium text-lg tracking-wide transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.3)] border border-white/10 group-hover:border-white/20">
              <span className="relative z-10 drop-shadow-sm">Start Now</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform drop-shadow-sm" />
              <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 z-0"></div>
            </button>
          </div>
        </div>
        <div ref={badgesRef} className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-3 md:gap-x-8 md:gap-y-4 mb-20">
          {trustBadges.map((badge, index) => {
            const isActive = index === activeTrustIndex;
            return (
              <div key={index} className={`flex gap-2 items-center text-[10px] sm:text-xs font-mono tracking-wide transform transition-all duration-1000 ease-out ${isVisible ? 'translate-x-0' : '-translate-x-12 opacity-0'} ${isActive ? 'grayscale-0 opacity-100 text-white scale-110 drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]' : 'grayscale-0 opacity-90 text-white/90'}`}>
                 <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${badge.color} ${badge.shadow} transition-transform duration-500 ${isActive ? 'scale-125' : 'scale-100'}`}></div>
                 {badge.label}
              </div>
            );
          })}
        </div>
        <div className="border-t border-white/5 pt-16 relative">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-amazon-orange/50 to-transparent"></div>
           <h3 className="text-sm font-mono uppercase tracking-[0.3em] mb-10 text-transparent bg-clip-text bg-gradient-to-r from-gray-600 from-40% via-amazon-orange via-50% to-gray-600 to-60% bg-[length:200%_auto] animate-[shimmer_1.3s_linear_infinite] opacity-100 drop-shadow-sm">Strategic Partners & Certifications</h3>
           <div className="flex flex-wrap justify-center items-center w-full px-4 gap-6 md:gap-8 transition-opacity">
              {certifications.map((cert, index) => (
                <HexBadge key={index} {...cert} isBlinking={index === blinkingIndex} />
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};