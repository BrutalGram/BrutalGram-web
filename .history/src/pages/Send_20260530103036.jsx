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
    // FULLSCREEN BACKDROP: Dark viewport wrapper that centers the mobile canvas
    <div className="fixed inset-0 w-full h-full bg-[#050505] text-white flex items-center justify-center p-2 md:p-6 font-mono overflow-hidden select-none">
      
      {/* STRICT 9:16 MOBILE SIMULATOR DEVICE:
        This wrapper locks the entire viewport layout to a perfect phone scale on desktop 
        and scales down naturally on actual mobile screens.
      */}
      <div className="w-full h-full max-w-[380px] max-h-[760px] flex flex-col justify-between bg-black border border-neutral-900 p-4 relative shadow-[0_0_50px_rgba(0,0,0,0.8)] rounded-md">
        
        {/* HEADER BRANDING TICKER */}
        <div className="w-full text-center pt-1 pb-2">
          <h1 className="text-sm font-[Anton] tracking-[0.25em] uppercase text-gray-500">
            PREVIEW COMPONENT
          </h1>
        </div>

        {/* THE PERFECT 9:16 GENERATION CARD:
          This element is scaled to match typical mobile portrait shares. 
          This is exactly what html2canvas captures.
        */}
        <div 
          ref={cardRef}
          id="capture-card" 
          className="w-full flex-grow bg-[#111111] border-4 border-brutalRed p-4 flex flex-col justify-between relative overflow-hidden aspect-[9/16]"
        >
          {/* DISTRESS / GRUNGE TEXTURE OVERLAY FOUNDATION */}
          <div className="absolute inset-0 bg-[url('/Images/grunge-texture.png')] opacity-10 mix-blend-overlay pointer-events-none z-20" />
          
          {/* Background Skull Symbol */}
          <div className="absolute inset-0 bg-[url('/Images/bgicon.png')] bg-center bg-no-repeat bg-contain opacity-5 pointer-events-none z-0" />
          
          {/* Card Top Header Section */}
          <div className="flex flex-col items-center border-b-2 border-brutalRed/30 w-full pb-2 relative z-10">
            <img 
              src="/Images/bgicon.png" 
              alt="Brutalgram Skull" 
              className="w-12 h-12 drop-shadow-[0_0_5px_#ff0000] mb-1"
            />
            <span className="font-[Anton] text-[10px] tracking-[0.3em] uppercase text-brutalRed">
              OFFICIAL TAKEDOWN
            </span>
          </div>

          {/* Dynamic Roast Output Box: Scales cleanly into the 9:16 core block */}
          <div className="w-full text-left text-xs sm:text-sm leading-relaxed text-gray-200 whitespace-pre-wrap font-mono my-auto py-4 relative z-10 overflow-y-auto">
            {roastText || "No venom found. Go back and generate some heat."}
          </div>

          {/* Card Bottom Branding Footer */}
          <div className="w-full pt-2 border-t border-brutalRed/20 flex justify-between items-center text-[10px] tracking-wider text-brutalRed/80 uppercase font-bold relative z-10">
            <span className="font-mono">TARGET: {victimName || 'UNKNOWN'}</span>
            <span className="font-[Anton] tracking-[0.15em] text-sm text-white drop-shadow-[0_0_2px_#ff0000]">
              BRUTALGRAM.COM
            </span>
          </div>
        </div>

        {/* UTILITY BUTTON ACTION ROW: Anchored perfectly to the base of the simulation view frame */}
        <div className="w-full flex flex-col gap-2 pt-3 mt-1 relative z-30">
          <button
            onClick={handleDownloadImage}
            disabled={downloading}
            className="w-full py-2.5 bg-brutalRed text-black font-[Anton] text-md uppercase tracking-widest border-2 border-black hover:bg-red-600 transition-all active:scale-[0.98] shadow-[0_2px_0_#000] cursor-pointer"
          >
            {downloading ? 'Processing PNG...' : 'Save Image To Device'}
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleCopy}
              className="w-full py-2 bg-white text-black font-[Anton] text-xs uppercase tracking-widest border border-black hover:bg-gray-200 transition-all active:scale-[0.98] cursor-pointer"
            >
              {copied ? '✓ Copied' : 'Copy Text'}
            </button>

            <button
              onClick={() => navigate('/create', { state: { fromEdit: true } })}
              className="w-full py-2 bg-neutral-900 text-gray-400 font-mono text-xs uppercase tracking-widest border border-neutral-800 hover:text-white transition-all cursor-pointer"
            >
              Modify Params
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}