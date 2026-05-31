import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Send() {
  const navigate = useNavigate();
  const [roastText, setRoastText] = useState('');
  const [victimName, setVictimName] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Pull the generated data straight out of local storage
    const savedRoast = localStorage.getItem('brutalgram');
    const savedName = localStorage.getItem('brutalgramName');
    
    if (savedRoast) setRoastText(savedRoast);
    if (savedName) setVictimName(savedName);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(roastText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="relative w-screen min-h-screen bg-black text-white flex flex-col items-center justify-start pt-12 pb-12 px-4 overflow-y-auto font-mono">
      
      {/* Background aesthetics matching your brand */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/Images/bgicon.png')] bg-center bg-no-repeat bg-contain opacity-5 pointer-events-none z-0" />
      
      <div className="relative z-10 w-full max-w-sm flex flex-col items-center space-y-6">
        
        {/* Title */}
        <h1 className="text-xl md:text-2xl font-[Anton] tracking-widest uppercase text-center text-gray-300">
          Your Brutalgram
        </h1>

        {/* SCREENSHOT CARD FRAME */}
        <div id="capture-card" className="w-full bg-[#111111] border-4 border-brutalRed p-6 flex flex-col items-center relative shadow-[0_0_20px_rgba(255,0,0,0.15)]">
          
          {/* Top Skull Logo Header */}
          <div className="flex flex-col items-center mb-6 border-b-2 border-brutalRed/30 w-full pb-4">
            <img 
              src="/Images/bgicon.png" 
              alt="Brutalgram Skull" 
              className="w-14 h-14 drop-shadow-[0_0_5px_#ff0000] mb-2"
            />
            <span className="font-[Anton] text-xs tracking-[0.3em] uppercase text-brutalRed">
              OFFICIAL TAKEDOWN
            </span>
          </div>

          {/* Roast Body Content */}
          <div className="w-full text-left text-sm leading-relaxed text-gray-200 whitespace-pre-wrap font-mono min-h-[200px]">
            {roastText || "No venom found. Go back and generate some heat."}
          </div>

          {/* Bottom App Branding Watermark */}
          <div className="w-full mt-8 pt-3 border-t border-brutalRed/20 flex justify-between items-center text-[10px] tracking-widest text-brutalRed/60 uppercase font-bold">
            <span>TARGET: {victimName || 'UNKNOWN'}</span>
            <span>BRUTALGRAM.COM</span>
          </div>
        </div>

        {/* UTILITY BUTTONS BELOW THE CARD */}
        <div className="w-full flex flex-col gap-3 pt-2">
          <button
            onClick={handleCopy}
            className="w-full py-3 bg-white text-black font-[Anton] text-lg uppercase tracking-widest border-2 border-black hover:bg-gray-200 transition-all active:scale-[0.98]"
          >
            {copied ? '✓ Copied To Clipboard' : 'Copy Raw Text'}
          </button>

          <button
            onClick={() => navigate('/create', { state: { fromEdit: true } })}
            className="w-full py-2.5 bg-brutalRed text-black font-[Anton] text-md uppercase tracking-widest border-2 border-black hover:bg-red-700 hover:text-white transition-all active:scale-[0.98]"
          >
            Edit & Customize
          </button>
        </div>

      </div>
    </div>
  );
}