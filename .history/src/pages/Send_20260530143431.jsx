import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';

export default function Send() {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const textContainerRef = useRef(null);
  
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
        useCORS: true, // Prevents external assets from spoiling or breaking the capture matrix
        allowTaint: true,
        backgroundColor: '#000000',
        scale: 3, // Premium print resolution for vector trace/Illustrator
        logging: false,
      });

      const image = canvas.toDataURL('image/jpeg', 0.95);
      const link = document.createElement('a');
      link.download = `brutalgram-${victimName || 'burn'}.jpg`;
      link.href = image;
      link.click();
    } catch (error) {
      console.error('Canvas capture failed:', error);
    } finally {
      setDownloading(false);
    }
  };

  return (
    // SCREEN WRAPPER: Centers everything and allows natural vertical movement if needed
    <div className="min-h-screen w-full bg-[#050505] text-white flex flex-col items-center justify-center p-4 font-mono select-none relative overflow-hidden">
      
      {/* LIVE GLITCH BACKGROUND VIDEO LAYER */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30 mix-blend-screen"
        >
          <source src="/videos/background-video.mp4" type="video/mp4" />
        </video>
        {/* Scanline overlay matching the site design */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]" />
      </div>

      {/* THE INTEGRATED CARD: Standard sizing that expands cleanly up to 666 characters */}
      <div 
        ref={cardRef}
        id="capture-card" 
        className="w-full max-w-[350px] bg-[#111111] border-4 border-brutalRed p-5 flex flex-col justify-between relative shadow-lg z-10"
      >
        {/* Background Texture Layers */}
        <div className="absolute inset-0 bg-[url('/Images/grunge-texture.png')] opacity-10 mix-blend-overlay pointer-events-none z-20" />
        <div className="absolute inset-0 bg-[url('/Images/bgicon.png')] bg-center bg-no-repeat bg-contain opacity-5 pointer-events-none z-0" />
        
        {/* Card Skull Header */}
        <div className="flex flex-col items-center border-b-2 border-brutalRed/30 w-full pb-3 relative z-10 flex-shrink-0">
          <img 
            src="/Images/bgicon.png" 
            alt="Brutalgram Skull" 
            className="w-9 h-9 drop-shadow-[0_0_5px_#ff0000] mb-0.5"
          />
          <h2 className="font-[Anton] text-xl tracking-wider text-white drop-shadow-[0_0_5px_#ff0000] uppercase mt-0.5">
            Brutalgram
          </h2>
        </div>

        {/* TEXT CONTAINER FRAME: Completely natural padding, no clipping, no layout caps */}
        <div className="w-full relative z-10 my-5 block">
          <div 
            ref={textContainerRef}
            className="w-full text-left text-xs leading-relaxed text-gray-200 whitespace-pre-wrap font-mono"
          >
            {roastText || "No venom found. Go back and generate some heat."}
          </div>
        </div>

       {/* CARD BRANDING FOOTER ZONE */}
          <div className="w-full pt-3 border-t border-brutalRed/20 flex justify-between items-center text-[9px] tracking-wider font-mono text-white relative z-10 flex-shrink-0">
            <span>Say What You Shouldn't.</span>
            
            {/* 👇 UPDATED DOT COM TO BE A FUNCTIONAL NAV BUTTON 👇 */}
            <button
              onClick={() => navigate('/')}
              className="font-[Anton] tracking-[0.15em] text-xs text-white uppercase hover:text-brutalRed transition-colors cursor-pointer"
            >
              BRUTALGRAM.COM
            </button>
          </div>
      </div>

      {/* CONTROLS ZONE: Placed directly below the card layout safely outside the screenshot selector */}
      <div className="w-full max-w-[350px] mt-4 flex flex-col gap-2 z-30">
        <button
          onClick={handleDownloadImage}
          disabled={downloading}
          className="w-full py-2.5 bg-brutalRed text-black font-[Anton] text-sm uppercase tracking-widest border-2 border-black hover:bg-red-600 transition-all active:scale-[0.98] shadow-[0_2px_0_#000] cursor-pointer"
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
            EDIT BRUTALGRAM
          </button>
        </div>
      </div>

    </div>
  );
}