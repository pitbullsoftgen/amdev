import React, { useState, useEffect, useRef } from 'react';
import { Send, CheckCircle, Loader2, Gift, Ticket, Coins, Zap, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

const FloatingIcon = ({ Icon, delay, className, size = 48 }: { Icon: any, delay: string, className: string, size?: number }) => (
  <div 
    className={`absolute opacity-20 animate-float pointer-events-none z-10 ${className}`}
    style={{ animationDelay: delay }}
  >
    <Icon size={size} strokeWidth={1} className="text-amazon-orange/80" />
  </div>
);

export const Waitlist: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };
    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#FF9900', '#FFFFFF', '#FFD700', '#232F3E']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#FF9900', '#FFFFFF', '#FFD700', '#232F3E']
      });
    }, 250);
  };

  useEffect(() => {
    if (status === 'success') {
      triggerConfetti();
    }
  }, [status]);

  // Gold Liquid WebGL Shader Logic
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = sectionRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext("webgl2", {
      powerPreference: "high-performance",
      antialias: false,
      depth: false,
      stencil: false,
      alpha: true
    });

    if (!gl) return;

    const vertexShaderSource = `#version 300 es
      layout(location = 0) in vec2 aPosition;
      out vec2 vUV;
      void main() {
          vUV = aPosition * 0.5 + 0.5;
          gl_Position = vec4(aPosition, 0.0, 1.0);
      }`;

    const fragmentShaderSource = `#version 300 es
      precision mediump float;
      in vec2 vUV;
      uniform float uTime;
      uniform vec2 uResolution;
      out vec4 fragColor;

      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

      float snoise(vec2 v) {
          const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                          -0.577350269189626, 0.024390243902439);
          vec2 i = floor(v + dot(v, C.yy));
          vec2 x0 = v - i + dot(i, C.xx);
          vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
          vec4 x12 = x0.xyxy + C.xxzz;
          x12.xy -= i1;
          i = mod289(i);
          vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
              + i.x + vec3(0.0, i1.x, 1.0));
          vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
          m = m * m;
          m = m * m;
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
          float v = 0.0;
          float a = 0.5;
          vec2 shift = vec2(100.0);
          mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.50));
          for (int i = 0; i < 4; ++i) {
              v += a * snoise(p);
              p = rot * p * 2.0 + shift;
              a *= 0.5;
          }
          return v;
      }

      void main() {
          vec2 aspect = vec2(1.0, uResolution.y/uResolution.x);
          vec2 p = vUV * 3.0 * aspect;
          float n = fbm(p + uTime * 0.1);
          float d = fbm(p + n + uTime * 0.05);
          n = fbm(p + d);
          n = smoothstep(0.2, 0.9, n);
          
          // Rich Gold Liquid Color mix
          vec3 gold = vec3(1.0, 0.84, 0.0); 
          vec3 highlight = vec3(1.0, 0.95, 0.4);
          vec3 baseColor = mix(vec3(0.02), gold, n);
          baseColor = mix(baseColor, highlight, pow(n, 3.0));
          
          fragColor = vec4(baseColor, 1.0);
      }`;

    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const program = gl.createProgram();
    if (!program) return;
    
    const vs = createShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fs = createShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
    if (!vs || !fs) return;

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const timeLocation = gl.getUniformLocation(program, "uTime");
    const resolutionLocation = gl.getUniformLocation(program, "uResolution");

    let animationFrameId: number;
    let lastTime = performance.now();
    const targetFPS = 30;
    const frameTime = 1000 / targetFPS;

    const resize = () => {
      if (!canvas || !container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(resolutionLocation, w, h);
    };

    const render = (now: number) => {
      const deltaTime = now - lastTime;
      if (deltaTime >= frameTime) {
        lastTime = now - (deltaTime % frameTime);
        gl.uniform1f(timeLocation, now * 0.001);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    resize();
    render(performance.now());

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <section ref={sectionRef} id="waitlist" className="py-32 relative overflow-hidden bg-[#050507]">
      {/* Gold Liquid WebGL Background */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full pointer-events-none opacity-25 mix-blend-screen z-0"
      />
      
      {/* Dark Overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050507] via-transparent to-[#050507] pointer-events-none z-0"></div>

      {/* Floating Elements (Rewards & Icons) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        <FloatingIcon Icon={Gift} delay="0s" className="top-20 left-[5%]" size={64} />
        <FloatingIcon Icon={Gift} delay="1.5s" className="top-40 left-[20%]" size={32} />
        <FloatingIcon Icon={Gift} delay="3s" className="bottom-20 left-[10%]" size={48} />
        <FloatingIcon Icon={Gift} delay="0.5s" className="top-10 right-[15%]" size={56} />
        <FloatingIcon Icon={Gift} delay="4s" className="bottom-40 right-[10%]" size={40} />
        <FloatingIcon Icon={Gift} delay="2.5s" className="top-1/2 right-[20%]" size={32} />
        <FloatingIcon Icon={Gift} delay="5s" className="bottom-10 left-1/2" size={38} />
        
        <FloatingIcon Icon={Ticket} delay="2s" className="top-1/4 left-[30%]" size={36} />
        <FloatingIcon Icon={Coins} delay="3.5s" className="bottom-1/3 right-[25%]" size={42} />
        <FloatingIcon Icon={Zap} delay="1s" className="top-60 right-[5%]" size={44} />
        <FloatingIcon Icon={Trophy} delay="4.5s" className="bottom-10 right-[35%]" size={50} />
      </div>

      <div className="relative z-20 max-w-4xl mx-auto px-4 text-center">
        <div className="glass-panel p-10 md:p-16 rounded-3xl border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.8)] bg-black/70 backdrop-blur-3xl">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Join the <span className="text-amazon-orange">Evolution</span>
          </h2>
          <p className="text-gray-300 mb-10 max-w-xl mx-auto font-sans leading-relaxed text-lg">
            Subscribe Now to Secure Your Spot and Unlock Exclusive Rewards, Free Amazon Prime, and Amazon Gift Cards.
          </p>

          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center p-8 bg-green-500/10 rounded-xl border border-green-500/30 animate-in fade-in zoom-in duration-300">
              <CheckCircle className="w-12 h-12 text-green-400 mb-4" />
              <h3 className="text-xl font-bold text-white">Transmission Received</h3>
              <p className="text-green-300">You have been queued for intake.</p>
              <button onClick={() => setStatus('idle')} className="mt-6 text-sm text-gray-400 hover:text-white underline decoration-dotted transition-colors">
                Register another entity
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative max-w-md mx-auto">
              <div className="relative group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER NEURAL ID (EMAIL)"
                  className="w-full bg-[#050507]/80 border border-white/20 text-white px-6 py-4 rounded-lg focus:outline-none focus:border-amazon-orange focus:ring-1 focus:ring-amazon-orange/50 placeholder-gray-600 font-mono tracking-wider transition-all"
                  required
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="absolute right-2 top-2 bottom-2 px-6 bg-white hover:bg-amazon-orange text-[#050507] hover:text-white font-bold rounded flex items-center justify-center transition-all disabled:opacity-50 group-hover:shadow-[0_0_15px_rgba(255,153,0,0.4)]"
                >
                  {status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                </button>
              </div>
              <p className="mt-4 text-xs text-gray-600 font-mono">
                * By joining, you accept the Adwave Data Processing Terms.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};