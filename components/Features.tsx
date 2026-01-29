import React, { useRef, useState } from 'react';
import { Star, ClipboardList, Disc, Share2 } from 'lucide-react';

interface EarningCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
}

const EarningCard: React.FC<EarningCardProps> = ({ icon, title, subtitle, description }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate rotation (limit to small degrees for subtlety)
    const rotateY = ((x / rect.width) - 0.5) * 10; // -5 to 5 deg
    const rotateX = ((y / rect.height) - 0.5) * -10; // -5 to 5 deg

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative h-full perspective-1000"
    >
      <div 
        className="h-full glass-panel p-8 rounded-3xl transition-all duration-500 ease-out group-hover:bg-white/[0.07] border border-white/5 group-hover:border-amazon-orange/30 shadow-lg group-hover:shadow-[0_0_30px_rgba(255,153,0,0.1)]"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.02, 1.02, 1.02)`,
          transition: 'transform 0.1s ease-out'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-amazon-orange/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-amazon-orange/20 group-hover:border-amazon-orange/50 transition-colors duration-300 shadow-[0_0_15px_rgba(0,0,0,0.2)]">
            <div className="text-gray-300 group-hover:text-amazon-orange transition-colors">
              {icon}
            </div>
          </div>
          
          <div className="mb-2">
            <p className="text-xs font-mono text-amazon-orange uppercase tracking-wider mb-1 opacity-80">{subtitle}</p>
            <h3 className="text-2xl font-display font-medium text-white group-hover:translate-x-1 transition-transform duration-300">
              {title}
            </h3>
          </div>
          
          <p className="text-gray-400 text-sm leading-relaxed font-light mt-auto pt-4 border-t border-white/5 group-hover:border-white/10 transition-colors">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export const Features: React.FC = () => {
  const methods = [
    {
      icon: <Star className="w-6 h-6" />,
      title: 'Review & Earn',
      subtitle: 'Verified Product Reviews',
      description: 'Submit a verified product review and earn Amazon gift card rewards ranging from $5 to $750 through our transparent rewards system.'
    },
    {
      icon: <ClipboardList className="w-6 h-6" />,
      title: 'Survey & Win',
      subtitle: 'Feedback Campaign',
      description: 'Complete a quick survey and receive a chance to win Amazon or digital gift cards worth $10 to $750 as a thank-you.'
    },
    {
      icon: <Disc className="w-6 h-6" />,
      title: 'Spin & Win',
      subtitle: 'Interactive Rewards',
      description: 'Complete a short survey and spin the interactive reward wheel for a chance to win coupons, cashback, or exclusive bonuses.'
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: 'Share & Earn',
      subtitle: 'Social Commission',
      description: 'Share selected product promotions on social media and earn bonus reward entries and $5 commission for every verified sale.'
    }
  ];

  return (
    <section id="rewards" className="py-32 relative bg-[#050507] overflow-hidden">
       {/* Background Noise Texture */}
       <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
       
       {/* Ambient Lighting - Top Left (Warm Amazon Orange) */}
       <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-amazon-orange/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-60 mix-blend-screen"></div>
       
       {/* Ambient Lighting - Bottom Right (Deep Blue/Purple for Contrast) */}
       <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-[#1a237e]/15 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 pointer-events-none mix-blend-screen"></div>

       {/* Central Subtle Highlight to lift the cards */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-gradient-to-b from-white/[0.02] to-transparent blur-[80px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="mb-16 md:flex md:items-end md:justify-between">
          <div className="relative">
             {/* Title Glow Spot */}
             <div className="absolute -left-12 -top-10 w-48 h-48 bg-amazon-orange/20 blur-[60px] rounded-full pointer-events-none opacity-50"></div>
            <h2 className="text-4xl md:text-5xl font-display font-semibold mb-4 relative z-10 text-transparent bg-clip-text bg-[linear-gradient(90deg,#9ca3af,#ffffff,#93c5fd,#9ca3af)] bg-[length:200%_auto] animate-shimmer">
              Unified Earning System
            </h2>
            <p className="text-gray-400 font-light text-lg relative z-10">Four premium ways to unlock value.</p>
          </div>
          <div className="hidden md:block h-px w-32 bg-gradient-to-r from-amazon-orange to-transparent mb-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {methods.map((method, index) => (
            <EarningCard key={index} {...method} />
          ))}
        </div>
      </div>
    </section>
  );
};