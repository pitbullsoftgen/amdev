import React, { useRef, useState, useEffect } from 'react';

export const HowItWorks: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const steps = [
    { 
      num: '01', 
      title: 'Connect', 
      desc: 'Create an account or connect your existing Amazon account to unlock the Rewards Menu and Affiliate Earnings Dashboard.' 
    },
    { 
      num: '02', 
      title: 'Participate', 
      desc: 'Select a product provided by Amazon Wave, submit a review to start earning, or participate in quick surveys, spins, or product sharing on social media to earn instant rewards.' 
    },
    { 
      num: '03', 
      title: 'Earn', 
      desc: 'Each completed survey or sale earns instant rewards, with gift cards delivered by email and earnings added to your account immediately.' 
    },
  ];

  return (
    <section 
      id="how-it-works" 
      ref={sectionRef}
      className="py-32 relative bg-[#050507] overflow-hidden"
    >
       {/* Background Lines & Glows */}
       <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
       <div className="absolute top-1/2 left-0 w-1/3 h-full bg-amazon-orange/5 blur-[100px] -translate-x-1/2 pointer-events-none"></div>
       <div className="absolute bottom-0 right-0 w-1/3 h-full bg-blue-900/10 blur-[100px] translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="mb-20 text-center">
            <h2 className={`text-4xl md:text-5xl font-display font-semibold transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <span className="text-transparent bg-clip-text bg-[linear-gradient(90deg,#9ca3af,#ffffff,#93c5fd,#9ca3af)] bg-[length:200%_auto] animate-shimmer">How to start earning with</span> <br className="md:hidden" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amazon-orange to-yellow-200">Amazon Wave</span>
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className="relative group"
            >
                {/* Main Card Container */}
                <div 
                    className="relative h-full p-8 rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-sm transition-all duration-1000 ease-out hover:border-amazon-orange/30 hover:bg-white/[0.05]"
                    style={{
                        transitionDelay: `${idx * 200}ms`,
                        // Animation: Slide from RIGHT (translateX 100px -> 0)
                        transform: isVisible ? 'translateX(0)' : 'translateX(100px)',
                        opacity: isVisible ? 1 : 0
                    }}
                >
                    {/* Large Background Watermark Number */}
                    <div className="absolute -top-8 -right-4 text-9xl font-display font-bold text-white/[0.02] group-hover:text-white/[0.05] transition-colors select-none pointer-events-none">
                        {step.num}
                    </div>

                    {/* Header Section */}
                    <div className="relative z-10 mb-6">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-amazon-orange/20 to-transparent border border-amazon-orange/30 text-amazon-orange font-bold font-mono mb-4 shadow-[0_0_15px_rgba(255,153,0,0.1)]">
                            {step.num}
                        </div>
                        <h3 className="text-xl font-display font-medium text-white group-hover:text-amazon-orange transition-colors">
                            {step.title}
                        </h3>
                    </div>

                    {/* Description - Fades in from nothing */}
                    <p 
                        className="relative z-10 text-gray-400 text-sm leading-relaxed font-light transition-all duration-1000 ease-out"
                        style={{
                             transitionDelay: `${idx * 200 + 600}ms`,
                             opacity: isVisible ? 1 : 0,
                             filter: isVisible ? 'blur(0px)' : 'blur(4px)',
                             transform: isVisible ? 'translateY(0)' : 'translateY(10px)'
                        }}
                    >
                        {step.desc}
                    </p>

                    {/* Decorative Bottom Line */}
                    <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-amazon-orange to-transparent transition-all duration-700 ease-out ${isVisible ? 'w-full opacity-100' : 'w-0 opacity-0'}`} style={{ transitionDelay: `${idx * 200 + 800}ms` }}></div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};