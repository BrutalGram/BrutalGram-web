import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';

export default function Send() {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const textContainerRef = useRef(null); // Added ref for screenshot snapshotting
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
    if (!cardRef.current || !textContainerRef.current) return;
    setDownloading(true);

    // Save current styling properties before modifying for the snapshot
    const originalHeight = textContainerRef.current.style.height;
    const originalOverflow = textContainerRef.current.style.overflowY;

    try {
      // 📸 SCREENSHOT TRICK: Momentarily uncap the text box size so html2canvas 
      // captures the full text block without cutting off or including a scrollbar line
      textContainerRef.current.style.height = 'auto';
      textContainerRef.current.style.overflowY = 'visible';

      const canvas = await html2canvas(cardRef.current, {
        useCORS: true,
        scale: 2, 
        backgroundColor: '#111111',
      });
      
      // Instantly restore layout parameters to keep the screen UI stable
      textContainerRef.current.style.height = originalHeight;
      textContainerRef.current.style.overflowY = originalOverflow;

      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `brutalgram-${victimName || 'target'}.png`;
      link.href = image;
      link.click();
    } catch (err) {
      console.error('Image capture failed: ', err);
      // Fallback restore in case of execution failure
      textContainerRef.current.style.height = originalHeight;
      textContainerRef.current.style.overflowY = originalOverflow;
    } finally {
      setDownloading(false);
    }
  };

  return (
    // SCREEN WRAPPER: Centers the template layout tightly into the view window
    <div className="fixed inset-0 w-full h-full bg-black text-white flex flex-col items-center justify-center p-4 z-50 font-mono overflow-hidden">
      
      {/* Background aesthetics */}
      <div className="absolute inset-0 bg-[url('/Images/bgicon.png')] bg-center bg-no-repeat bg-contain opacity-5 pointer-events-none z-0" />
      
      {/* Ultra-Tight Container Stack */}
      <div className="relative z-10 w-full max-w-xs md:max-w-sm flex flex-col items-center space-y-3">
        
        <h1 className="text-lg md:text-xl font-[Anton] tracking-widest uppercase text-center text-gray-400">
          Your Brutalgram
        </h1>

        {/* COMPACT SCREENSHOT CARD FRAME */}
        <div 
          ref={cardRef}
          id="capture-card" 
          className="w-full bg-[#111111] border-4 border-brutalRed p-4 flex flex-col items-center relative shadow-[0_0_20px_rgba(255,0,0,0.15)]"
        >
          
          {/* Top Skull Logo Header */}
          <div className="flex flex-col items-center mb-3 border-b-2 border-brutalRed/30 w-full pb-2 relative">
            <img 
              src="/Images/bgicon.png" 
              alt="Brutalgram Skull" 
              className="w-10 h-10 drop-shadow-[0_0_5px_#ff0000] mb-1 relative z-10"
            />
            <span className="font-[Anton] text-[10px] tracking-[0.3em] uppercase text-brutalRed relative z-10">
              OFFICIAL TAKEDOWN
            </span>
          </div>

          {/* FIXED HEIGHT TEXT WINDOW: Forces layout to behave on screen regardless of AI character length */}
          <div 
            ref={textContainerRef}
            className="w-full text-left text-xs md:text-sm leading-relaxed text-gray-200 whitespace-pre-wrap font-mono overflow-y-scroll pr-1"
            style={{ height: '200px' }} // HARD FIX: Locks height to stop receipt elongation
          >
            {roastText || "No venom found. Go back and generate some heat."}
          </div>

          {/* Bottom App Branding Watermark */}
          <div className="w-full mt-4 pt-2 border-t border-brutalRed/20 flex justify-between items-center text-[10px] tracking-wider text-brutalRed/80 uppercase font-bold">
            <span className="font-mono">TARGET: {victimName || 'UNKNOWN'}</span>
            <span className="font-[Anton] tracking-[0.15em] text-xs text-white drop-shadow-[0_0_2px_#ff0000]">
              BRUTALGRAM.COM
            </span>
          </div>
        </div>

        {/* BUTTON HUB: Pulled up so it always sits comfortably above the taskbar */}
        <div className="w-full flex flex-col gap-2 w-full">
          <button
            onClick={handleDownloadImage}
            disabled={downloading}
            className="w-full py-2.5 bg-brutalRed text-black font-[Anton] text-md uppercase tracking-widest border-2 border-black hover:bg-red-600 transition-all active:scale-[0.98] shadow-[0_3px_0_#000] cursor-pointer"
          >
            {downloading ? 'Generating Asset...' : 'Save Image To Device'}
          </button>

          <button
            onClick={handleCopy}
            className="w-full py-2 bg-white text-black font-[Anton] text-sm uppercase tracking-widest border-2 border-black hover:bg-gray-200 transition-all active:scale-[0.98] cursor-pointer"
          >
            {copied ? '✓ Copied Text' : 'Copy Raw Text'}
          </button>

          <button
            onClick={() => navigate('/create', { state: { fromEdit: true } })}
            className="w-full py-1 bg-neutral-900 text-gray-400 font-mono text-xs uppercase tracking-widest border border-neutral-700 hover:text-white transition-all cursor-pointer"
          >
            Modify Parameters
          </button>
        </div>

      </div>
    </div>
  );
}