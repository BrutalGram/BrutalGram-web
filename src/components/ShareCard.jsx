import React from 'react';

export default function ShareCard({ text, victim }) {
  return (
    <div className="w-full max-w-[400px] bg-black border-4 border-brutalRed p-6 flex flex-col justify-between relative shadow-[0_0_30px_rgba(255,0,0,0.15)] font-mono min-h-[550px]">
      
      {/* Decorative Cyber Grid Background Text Elements */}
      <div className="absolute top-2 right-3 text-[9px] text-brutalRed/30 select-none tracking-widest">
        SYS_STATUS: ARMED
      </div>
      
      {/* Header Branding Zone */}
      <div className="border-b border-brutalRed/40 pb-4 mb-4 flex flex-col items-center">
        <img 
          src="/Images/whtTRANSlogo.png" 
          alt="Skull Logo" 
          className="w-12 h-auto block mb-1 invert-0"
        />
        <h2 className="font-[Anton] text-2xl tracking-widest text-white uppercase">
          BRUTALGRAM.COM
        </h2>
        <div className="text-[10px] uppercase text-gray-500 tracking-wider mt-1">
          Tactical Emotional Strike Delivery
        </div>
      </div>

      {/* Main Content Area - Unscrollable, raw, auto-expanding text */}
      <div className="flex-grow flex flex-col justify-center py-2">
        <p className="text-white text-sm md:text-base leading-relaxed whitespace-pre-line text-left tracking-wide selection:bg-brutalRed selection:text-black">
          {text}
        </p>
      </div>

      {/* Footer Branding / Watermark Zone */}
      <div className="border-t border-brutalRed/40 pt-4 mt-4 flex justify-between items-center text-[10px] text-gray-500 tracking-widest uppercase">
        <span>Target: {victim || 'UNKNOWN'}</span>
        <span className="text-brutalRed font-bold animate-pulse">● RECORDED</span>
      </div>

    </div>
  );
}