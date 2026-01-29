import React from 'react';

export const Intro: React.FC = () => {
  return (
    <section className="pt-24 pb-48 bg-[#050507] relative border-t border-white/5 overflow-hidden group">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-20">
        <h2 className="text-4xl md:text-[41.5px] font-display font-bold mb-8 drop-shadow-lg text-transparent bg-clip-text bg-[linear-gradient(90deg,#ffffff,#FF9900,#FFD700,#9ca3af,#ffffff)] bg-[length:200%_auto] animate-shimmer leading-tight">
          Your Actions Have Real Value
        </h2>
        <p className="max-w-7xl mx-auto text-gray-300 text-lg md:text-xl leading-relaxed font-light font-sans mb-8 drop-shadow-md">
          Our platform is a free-to-join, Amazon based rewards and affiliate engagement system designed to help eligible users earn through Amazon-related opportunities in a simple and transparent way. It functions as a participation and engagement hub that allows users to access earning opportunities connected to the Amazon Rewards system and the Amazon Affiliate Program, both of which operate independently.
        </p>
        <p className="max-w-7xl mx-auto text-gray-400 text-base leading-relaxed font-light font-sans drop-shadow-md">
          Users can register at no cost and take part in a variety of earning activities, including completing short surveys, submitting verified product reviews, participating in promotional reward campaigns, and sharing selected Amazon product links through unique referral URLs. Based on verified actions and eligibility criteria, users may earn <span className="text-white font-medium bg-amazon-orange/10 px-2 py-0.5 rounded border border-amazon-orange/20">Amazon gift cards, coupons, cashback rewards, or affiliate commissions</span>.
        </p>
      </div>

      {/* User Specified Wave Animation - Positioned at bottom */}
      <div className="absolute bottom-0 left-0 w-full leading-[0] z-10">
        <style>{`
          .parallax > use {
            animation: move-forever 25s cubic-bezier(.55,.5,.45,.5) infinite;
          }
          .parallax > use:nth-child(1) {
            animation-delay: -2s;
            animation-duration: 7s;
            fill: rgba(255, 153, 0, 0.4); /* Deep Orange */
          }
          .parallax > use:nth-child(2) {
            animation-delay: -3s;
            animation-duration: 10s;
            fill: rgba(255, 255, 255, 0.1); /* Subtle White */
          }
          .parallax > use:nth-child(3) {
            animation-delay: -4s;
            animation-duration: 13s;
            fill: rgba(255, 153, 0, 0.2); /* Vibrant Orange */
          }
          .parallax > use:nth-child(4) {
            animation-delay: -5s;
            animation-duration: 20s;
            fill: rgba(255, 255, 255, 0.05); /* Mist White */
          }
          @keyframes move-forever {
            0% {
              transform: translate3d(-90px,0,0);
            }
            100% { 
              transform: translate3d(85px,0,0);
            }
          }
        `}</style>
        <svg 
          className="relative w-full h-[15vh] min-h-[100px] max-h-[150px] max-md:h-[40px] max-md:min-h-[40px] mb-[-7px]"
          xmlns="http://www.w3.org/2000/svg" 
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 24 150 28" 
          preserveAspectRatio="none" 
          shapeRendering="auto"
        >
          <defs>
            <path id="onda" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352Z" />
          </defs>
          <g className="parallax">
            <use xlinkHref="#onda" x="48" y="0" />
            <use xlinkHref="#onda" x="48" y="3" />
            <use xlinkHref="#onda" x="48" y="5" />
            <use xlinkHref="#onda" x="48" y="7" />
          </g>
        </svg>
      </div>
    </section>
  );
};