import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Home() {
  const location = useLocation();
  const [showBareBg, setShowBareBg] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showUI, setShowUI] = useState(true);

  // 💣 Nukes localStorage on landing
  useEffect(() => {
    localStorage.removeItem('brutalgram');
    localStorage.removeItem('victimName');

    if (location.state?.sendConfirmed && location.state?.bareMode) {
      // Start in "bare" mode
      setShowUI(false);
      setShowBareBg(true);

      // Wait a bit, then show toast
      setTimeout(() => {
        setShowToast(true);

        // Hold toast
        setTimeout(() => {
          setShowToast(false);

          // Fade in UI
          setTimeout(() => {
            setShowUI(true);
          }, 500); // toast fade duration
        }, 2000); // toast hold duration
      }, 500); // initial fade in duration

      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <div className="relative w-screen min-h-screen bg-brutalBlack text-white overflow-hidden">
      {/* Toast */}
      {showToast && (
  <div
    className="
      fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
      bg-brutalRed text-black border-2 border-black px-6 py-4
      font-[Anton] uppercase tracking-widest text-lg
      drop-shadow-[0_4px_0_#000] z-[9999]
      transition-opacity duration-500
    "
  >
    ✅ Brutalgram Delivered
  </div>
)}


      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/background-video.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/80 backdrop-blur-sm z-10" />

      {/* Grunge Texture */}
      <div className="absolute top-0 left-0 w-full h-full bg-grit opacity-69 mix-blend-soft-light z-20 pointer-events-none" />

      {/* Main UI content */}
      {showUI && (
        <div className="relative z-30 flex flex-col items-center justify-center min-h-screen px-6 py-10 text-center space-y-6 transition-opacity duration-700">
          {/* Logo */}
          <img
            src="/Images/whtTRANSlogo.png"
            alt="Brutalgram Logo"
            className="w-48 md:w-64 drop-shadow-deep"
          />

          {/* Slogan */}
          <h1 className="text-gray-300 font-mono text-sm md:text-base tracking-tight">
            Say What You Shouldn't.
          </h1>

          {/* Buttons */}
          <div className="mt-8 w-full max-w-sm space-y-4">
            <Link
              to="/create"
              className="w-full block text-center py-4 bg-brutalRed hover:bg-red-800 text-black font-[Anton] text-xl uppercase tracking-widest border-2 border-black transition-all duration-200"
            >
              Create Brutalgram
            </Link>
            <Link
              to="/vault"
              className="w-full block text-center py-4 bg-brutalRed hover:bg-red-800 text-black font-[Anton] text-xl uppercase tracking-widest border-2 border-black transition-all duration-200"
            >
              Vault
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
