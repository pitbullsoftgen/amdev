import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';

const AmazonLogo = () => (
  <div className="flex flex-col items-center justify-center relative translate-y-[-5px]">
    <span className="font-display font-bold text-4xl md:text-5xl tracking-tight text-white z-10 drop-shadow-md">amazon</span>
    <div className="absolute top-full left-0 w-full h-8 -mt-2">
       <svg viewBox="0 0 100 30" className="w-full h-full overflow-visible drop-shadow-sm">
          {/* Smile Curve */}
          <path d="M15,5 Q50,22 85,8" fill="none" stroke="#FF9900" strokeWidth="4" strokeLinecap="round" />
          {/* Arrow Head */}
          <path d="M85,8 L78,5 M85,8 L81,14" fill="none" stroke="#FF9900" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
       </svg>
    </div>
  </div>
);

const GiftCard = ({ 
  index, 
  total, 
  rotate, 
  translateX, 
  translateY 
}: { 
  index: number; 
  total: number;
  rotate: number;
  translateX: number;
  translateY: number;
}) => {
  const isTop = index === total - 1;
  
  return (
    <div 
      className="absolute top-0 left-0 w-full h-full rounded-2xl transition-all duration-700 ease-out origin-bottom shadow-2xl"
      style={{
        transform: `rotate(${rotate}deg) translate(${translateX}px, ${translateY}px)`,
        zIndex: index,
        background: 'linear-gradient(135deg, #232F3E 0%, #151d26 100%)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
        border: '1px solid rgba(255,255,255,0.1)'
      }}
    >
      {/* Card Texture/Noise */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 rounded-2xl"></div>
      
      {/* Glossy Reflection */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-white/0 to-transparent rounded-2xl pointer-events-none"></div>
      
      {/* Content (Visible on all cards for the fan effect, but mainly styled for top) */}
      <div className="relative w-full h-full p-5 md:p-6 flex flex-col justify-between overflow-hidden">
        
        {/* Top Section: Amount */}
        <div className="flex justify-between items-start z-10">
            <span className={`font-sans font-bold text-lg md:text-xl tracking-tight ${isTop ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-yellow-200 to-white bg-[length:200%_auto] animate-shimmer' : 'text-white opacity-60'}`}>
              $750
            </span>
        </div>

        {/* Center: Logo */}
        <div className={`absolute inset-0 flex items-center justify-center z-10 transition-opacity duration-300 ${isTop ? 'opacity-100' : 'opacity-40'}`}>
             <AmazonLogo />
        </div>

        {/* Bottom: Label */}
        <div className="flex justify-between items-end z-10">
            <div className="flex gap-1"></div>
            <span className={`font-mono text-[10px] md:text-xs text-gray-400 tracking-[0.2em] uppercase ${isTop ? 'opacity-100' : 'opacity-60'}`}>
              Gift Card
            </span>
        </div>

        {/* Decorative Glow for Top Card */}
        {isTop && (
          <div className="absolute -top-20 -right-20 w-48 h-48 bg-amazon-orange/30 blur-[60px] rounded-full pointer-events-none mix-blend-screen animate-pulse-slow"></div>
        )}
      </div>
    </div>
  );
};

export const Hero: React.FC = () => {
  const { startNowUrl } = useConfig();

  const handleStartNow = () => {
    window.location.href = startNowUrl;
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      
      {/* Cinematic Background Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-amazon-orange/10 rounded-[100%] blur-[120px] pointer-events-none opacity-40"></div>
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* 3D Gift Card Fan Visual */}
        <div className="mb-16 relative w-[280px] md:w-[380px] h-[176px] md:h-[240px] mx-auto perspective-1000 group">
          <div className="w-full h-full relative preserve-3d transition-transform duration-500 hover:scale-105 animate-float">
             {/* Fan of Cards */}
             <GiftCard index={0} total={5} rotate={-15} translateX={-35} translateY={15} />
             <GiftCard index={1} total={5} rotate={-7.5} translateX={-18} translateY={8} />
             <GiftCard index={2} total={5} rotate={0} translateX={0} translateY={0} />
             <GiftCard index={3} total={5} rotate={7.5} translateX={18} translateY={8} />
             <GiftCard index={4} total={5} rotate={15} translateX={35} translateY={15} />
          </div>
          
          {/* Ambient Ground Glow */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[140%] h-12 bg-amazon-orange/30 blur-2xl rounded-full opacity-60 pointer-events-none"></div>
        </div>

        {/* Text Content */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-medium tracking-tight mb-6 text-white leading-[1.1]">
          Earn Up to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amazon-orange via-yellow-100 to-amazon-orange bg-[length:200%_auto] animate-shimmer">$750</span>
        </h1>
        
        {/* Updated: Increased max-width to max-w-5xl to show text wider on desktop */}
        <p className="max-w-5xl mx-auto text-lg md:text-xl text-gray-400 font-sans font-light tracking-wide leading-relaxed mb-10">
          A premium rewards platform designed by Amazon, allowing eligible users to turn reviews, surveys, spins, and sharing into real value and income.
        </p>

        {/* Updated: Button design to match footer (orange gradient, pulse, shimmer) with active press effect */}
        <div className="relative group cursor-pointer w-full sm:w-auto">
          {/* The Pulsing Aura (Ghost Layer) */}
          <div className="absolute -inset-1 bg-gradient-to-r from-amazon-orange to-orange-600 rounded-full blur-md opacity-30 group-hover:opacity-80 group-hover:blur-xl transition-all duration-500 ease-out animate-pulse-slow"></div>
          
          {/* Main Button */}
          <button 
            onClick={handleStartNow}
            className="relative z-10 w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-amazon-orange to-orange-600 text-white rounded-full font-display font-medium text-lg tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.3)] border border-white/10 group-hover:border-white/20"
          >
            
            <span className="relative z-10 drop-shadow-sm">Start Now</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform drop-shadow-sm" />
            
            {/* Internal Shimmer */}
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 z-0"></div>
            
            {/* Top Gloss Highlight */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none"></div>
          </button>
        </div>

      </div>
    </div>
  );
};