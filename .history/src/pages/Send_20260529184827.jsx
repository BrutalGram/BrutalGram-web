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
    
    // NUCLEAR OVERRIDE: Force the body element to allow scrolling while on this page
    document.body.style.overflow = 'auto';
    document.body.style.height = 'auto';
    
    return () => {
      // Clean up when leaving the page
      document.body.style.overflow = '';
      document.body.style.height = '';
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
    // FIXED: Swapped inline styles to completely smash any global 100vh restrictions 
    <div 
      className="bg-black text-white font-mono relative z-30 px-4"
      style={{ 
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        minHeight: '100vh',
        overflowY: 'auto',
        display: 'block'
      }}
    >
      
      {/* Global background aesthetics */}
      <div className="absolute inset-0 bg-[url('/Images/bgicon.png')] bg-center bg-no-repeat bg-contain opacity-5 pointer-events-none z-0" />
      
      {/* Inner Content Container */}
      <div className="w-full max-w-sm mx-auto flex flex-col items-center pt-12 pb-24 relative z-10 space-y-6">
        
        <h1 className="text-xl md:text-2xl font-[Anton] tracking-widest uppercase text-center text-gray-300">
          Your Brutalgram
        </h1>

        {/* SCREENSHOT CARD FRAME */}
        <div 
          ref={cardRef}
          id="capture-card" 
          className="w-full bg-[#111111] border-4 border-brutalRed p-6 flex flex-col items-center relative shadow-[0_0_20px_rgba(255,0,0,0.15)]"
        >
          
          {/* Top Skull Logo Header with TV Snow/Distress FX Layer */}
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

          {/* Bottom App Branding Watermark with Bold Branded Font Styling */}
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
            className="w-full py-3.5 bg-brutalRed text-black font-[Anton] text-xl uppercase tracking-widest border-2 border-black hover:bg-red-600 transition-all active:scale-[0.98] shadow-[0_4px_0_#000]"
          >
            {downloading ? 'Generating Asset...' : 'Save Image To Device'}
          </button>

          <button
            onClick={handleCopy}
            className="w-full py-2.5 bg-white text-black font-[Anton] text-md uppercase tracking-widest border-2 border-black hover:bg-gray-200 transition-all active:scale-[0.98]"
          >
            {copied ? '✓ Copied Text' : 'Copy Raw Text'}
          </button>

          <button
            onClick={() => navigate('/create', { state: { fromEdit: true } })}
            className="w-full py-2 bg-neutral-900 text-gray-400 font-mono text-xs uppercase tracking-widest border border-neutral-700 hover:text-white transition-all"
          >
            Modify Parameters
          </button>
        </div>

      </div>
    </div>
  );
}