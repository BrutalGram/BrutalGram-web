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
    
    // ATOMIC LAYOUT OVERRIDE: Brute-forces every window wrapper to unleash scrollbars
    const forceScroll = () => {
      const rootElements = [document.documentElement, document.body, document.getElementById('root')];
      rootElements.forEach(el => {
        if (el) {
          el.style.setProperty('overflow', 'auto', 'important');
          el.style.setProperty('overflow-y', 'auto', 'important');
          el.style.setProperty('height', 'auto', 'important');
          el.style.setProperty('max-height', 'none', 'important');
        }
      });
    };

    forceScroll();
    // Run it a second time just in case Vite hot-reloads dynamically
    const timer = setTimeout(forceScroll, 100);

    return () => {
      clearTimeout(timer);
    };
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
    // CHANGED: Dropped all fixed position tracking. It's now a natural flow container that forces document expansion
    <div className="w-full min-h-screen bg-black text-white relative z-30 pt-12 pb-32 px-4 block">
      
      {/* Background aesthetics */}
      <div className="absolute inset-0 bg-[url('/Images/bgicon.png')] bg-center bg-no-repeat bg-contain opacity-5 pointer-events-none z-0" />
      
      {/* Centered Column Content */}
      <div className="relative z-10 w-full max-w-sm mx-auto flex flex-col items-center space-y-6">
        
        <h1 className="text-xl md:text-2xl font-[Anton] tracking-widest uppercase text-center text-gray-300">
          Your Brutalgram
        </h1>

        {/* SCREENSHOT CARD FRAME */}
        <div 
          ref={cardRef}
          id="capture-card" 
          className="w-full bg-[#111111] border-4 border-brutalRed p-6 flex flex-col items-center relative shadow-[0_0_20px_rgba(255,0,0,0.15)]"
        >
          
          {/* Top Skull Logo Header */}
          <div className="flex flex-col items-center mb-6 border-b-2 border-brutalRed/30 w-full pb-4 relative">
            <img 
              src="/Images/bgicon.png" 
              alt="Brutalgram Skull" 
              className="w-14 h-14 drop-shadow-[0_0_5px_#ff0000] mb-2 relative z-10"
            />
            <div className="absolute top-0 w-14 h-14 opacity-20 mix-blend-overlay pointer-events-none bg-grit z-20" />
            <span className="font-[Anton] text-xs tracking-[0.3em] uppercase text-brutalRed relative z-10">
              OFFICIAL TAKEDOWN
            </span>
          </div>

          {/* Roast Body Content */}
          <div className="w-full text-left text-sm leading-relaxed text-gray-200 whitespace-pre-wrap font-mono min-h-[150px]">
            {roastText || "No venom found. Go back and generate some heat."}
          </div>

          {/* Bottom App Branding Watermark */}
          <div className="w-full mt-8 pt-4 border-t border-brutalRed/20 flex justify-between items-center text-[11px] tracking-wider text-brutalRed/80 uppercase font-bold">
            <span className="font-mono">TARGET: {victimName || 'UNKNOWN'}</span>
            <span className="font-[Anton] tracking-[0.15em] text-sm text-white drop-shadow-[0_0_2px_#ff0000]">
              BRUTALGRAM.COM
            </span>
          </div>
        </div>

        {/* ACTIONS AND UTILITY HUB */}
        <div className="w-full flex flex-col gap-3 pt-2">
          <button
            onClick={handleDownloadImage}
            disabled={downloading}
            className="w-full py-3.5 bg-brutalRed text-black font-[Anton] text-xl uppercase tracking-widest border-2 border-black hover:bg-red-600 transition-all active:scale-[0.98] shadow-[0_4px_0_#000] cursor-pointer"
          >
            {downloading ? 'Generating Asset...' : 'Save Image To Device'}
          </button>

          <button
            onClick={handleCopy}
            className="w-full py-2.5 bg-white text-black font-[Anton] text-md uppercase tracking-widest border-2 border-black hover:bg-gray-200 transition-all active:scale-[0.98] cursor-pointer"
          >
            {copied ? '✓ Copied Text' : 'Copy Raw Text'}
          </button>

          <button
            onClick={() => navigate('/create', { state: { fromEdit: true } })}
            className="w-full py-2 bg-neutral-900 text-gray-400 font-mono text-xs uppercase tracking-widest border border-neutral-700 hover:text-white transition-all cursor-pointer"
          >
            Modify Parameters
          </button>
        </div>

      </div>
    </div>
  );
}