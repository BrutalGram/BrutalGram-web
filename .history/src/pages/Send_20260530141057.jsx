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
        useCORS: true,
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
    // SCREEN WRAPPER: Forces everything into a single, un-scrollable viewport frame
    <div className="fixed inset-0 w-full h-full bg-[#050505] text-white flex items-center justify-center p-3 font-mono overflow-hidden select-none z-50">
      
      {/* 9:16 MOBILE CONTAINER SIMULATOR */}
      <div className="w-full h-full max-w-[360px] max-h-[640px] flex flex-col bg-black border border-neutral-900 p-3 relative justify-between">
        
        {/* CHANGE THE HEIGHT CLASS ON THIS WRAPPER FROM h-[75%] TO h-[82%] */}
<div 
  ref={cardRef}
  id="capture-card" 
  className="w-full h-[82%] bg-[#111111] border-4 border-brutalRed p-4 flex flex-col justify-between relative overflow-hidden"
>
          {/* Background Texture Layers */}
          <div className="absolute inset-0 bg-[url('/Images/grunge-texture.png')] opacity-10 mix-blend-overlay pointer-events-none z-20" />
          <div className="absolute inset-0 bg-[url('/Images/bgicon.png')] bg-center bg-no-repeat bg-contain opacity-5 pointer-events-none z-0" />
          
          {/* Card Skull Header */}
          <div className="flex flex-col items-center border-b-2 border-brutalRed/30 w-full pb-2 relative z-10 flex-shrink-0">
            <img 
              src="/Images/bgicon.png" 
              alt="Brutalgram Skull" 
              className="w-9 h-9 drop-shadow-[0_0_5px_#ff0000] mb-0.5"
            />
            <h2 className="font-[Anton] text-xl tracking-wider text-white drop-shadow-[0_0_5px_#ff0000] uppercase mt-0.5">
              Brutalgram
            </h2>
          </div>

          {/* TEXT CONTAINER FRAME: Expanded to fit all 666 characters naturally without scroll clipping */}
         {/* TEXT CONTAINER FRAME: Standard height limits to prevent footer crowding */}
          <div className="w-full h-[260px] max-h-[260px] relative z-10 py-1 mb-2 block overflow-hidden">
            <div 
              ref={textContainerRef}
              className="w-full h-full text-left text-xs leading-relaxed text-gray-200 whitespace-pre-wrap font-mono"
            >
              {roastText || "No venom found. Go back and generate some heat."}
            </div>
          </div>
          </div>

          {/* CARD BRANDING FOOTER ZONE */}
          <div className="w-full py-2 border-t border-brutalRed/20 flex justify-between items-center text-[9px] tracking-wider font-mono text-white relative z-10 flex-shrink-0">
            
            {/* 👇 FIXED FONT CASING AND TEXT UTILITY HERE 👇 */}
            <span>Say What You Shouldn't.</span>
            
            <span className="font-[Anton] tracking-[0.15em] text-xs text-white uppercase">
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
              EDIT BRUTALGRAM
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}