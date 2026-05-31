import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';

export default function Send() {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const [roastText, setRoastText] = useState('');
  const [victimName, setVictimName] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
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

  const handleDownloadImage = async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        useCORS: true,
        scale: 2, 
        backgroundColor: '#111111',
      });
      
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `brutalgram-${victimName || 'target'}.png`;
      link.href = image;
      link.click();
    } catch (err) {
      console.error('Image capture failed: ', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
  // SCREEN WRAPPER: Forces everything into a single, un-scrollable viewport frame
    <div className="fixed inset-0 w-full h-full bg-[#050505] text-white flex items-center justify-center p-3 font-mono overflow-hidden select-none z-50">
      
      {/* 9:16 MOBILE CONTAINER SIMULATOR: Swapped to a strict grid stack */}
      <div className="w-full h-full max-w-[360px] max-h-[640px] grid grid-rows-[40px_1fr_110px] bg-black border border-neutral-900 p-3 relative gap-2">
        
        {/* UPPER STATUS BRAND BAR */}
        <div className="w-full text-center flex items-center justify-center">
          <h1 className="text-[10px] font-[Anton] tracking-[0.3em] uppercase text-neutral-600">
            Preview Component
          </h1>
        </div>

        {/* COMPACT CARD FRAME: Forced into a fixed grid row allocation */}
        <div 
          ref={cardRef}
          id="capture-card" 
          className="w-full h-full bg-[#111111] border-4 border-brutalRed p-4 grid grid-rows-[auto_1fr_auto] relative overflow-hidden"
        >
          {/* Background Texture Layers */}
          <div className="absolute inset-0 bg-[url('/Images/grunge-texture.png')] opacity-10 mix-blend-overlay pointer-events-none z-20" />
          <div className="absolute inset-0 bg-[url('/Images/bgicon.png')] bg-center bg-no-repeat bg-contain opacity-5 pointer-events-none z-0" />
          
          {/* Card Skull Header */}
          <div className="flex flex-col items-center border-b-2 border-brutalRed/30 w-full pb-2 relative z-10 self-start">
            <img 
              src="/Images/bgicon.png" 
              alt="Brutalgram Skull" 
              className="w-9 h-9 drop-shadow-[0_0_5px_#ff0000] mb-0.5"
            />
            <span className="font-[Anton] text-[9px] tracking-[0.3em] uppercase text-brutalRed">
              OFFICIAL TAKEDOWN
            </span>
          </div>

          {/* DYNAMIC SCROLL SLIDER CONTAINER: Absolute height restriction inside the grid row */}
          <div className="w-full h-full relative z-10 py-2 overflow-hidden">
            <div 
              ref={textContainerRef}
              className="absolute inset-0 text-left text-xs leading-relaxed text-gray-200 whitespace-pre-wrap font-mono overflow-y-scroll pr-1"
            >
              {roastText || "No venom found. Go back and generate some heat."}
            </div>
          </div>

          {/* Card Branding Footer */}
          <div className="w-full pt-2 border-t border-brutalRed/20 flex justify-between items-center text-[9px] tracking-wider text-brutalRed/80 uppercase font-bold relative z-10 self-end">
            <span className="font-mono">TARGET: {victimName || 'UNKNOWN'}</span>
            <span className="font-[Anton] tracking-[0.15em] text-xs text-white drop-shadow-[0_0_2px_#ff0000]">
              BRUTALGRAM.COM
            </span>
          </div>
        </div>

        {/* CONTROLS ZONE: Locked to the bottom 20% of the viewport container */}
        <div className="w-full h-[18%] flex flex-col justify-end gap-1.5 relative z-30">
          <button
            onClick={handleDownloadImage}
            disabled={downloading}
            className="w-full py-2 bg-brutalRed text-black font-[Anton] text-sm uppercase tracking-widest border-2 border-black hover:bg-red-600 transition-all active:scale-[0.98] shadow-[0_2px_0_#000] cursor-pointer"
          >
            {downloading ? 'Processing PNG...' : 'Save Image To Device'}
          </button>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={handleCopy}
              className="w-full py-1.5 bg-white text-black font-[Anton] text-xs uppercase tracking-widest border border-black hover:bg-gray-200 transition-all active:scale-[0.98] cursor-pointer"
            >
              {copied ? '✓ Copied' : 'Copy Text'}
            </button>

            <button
              onClick={() => navigate('/create', { state: { fromEdit: true } })}
              className="w-full py-1.5 bg-neutral-900 text-gray-400 font-mono text-xs uppercase tracking-widest border border-neutral-800 hover:text-white transition-all cursor-pointer"
            >
              Modify Params
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}