import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Home() {
  const location = useLocation();
  const [showConfirmation, setShowConfirmation] = useState(false);

  // 💣 Nukes localStorage on landing
  useEffect(() => {
    localStorage.removeItem('brutalgram');
    localStorage.removeItem('victimName');

    if (location.state?.sendConfirmed) {
      setShowConfirmation(true);
      setTimeout(() => setShowConfirmation(false), 3000);
      window.history.replaceState({}, document.title); // 👈 Prevents retrigger on reload
    }
  }, [location.state]);

  return (
    <div className="relative w-screen min-h-screen bg-brutalBlack text-white overflow-hidden">
      {showConfirmation && (
        <div className="fixed top-12 left-1/2 -translate-x-1/2 bg-brutalRed text-white px-4 py-2 rounded font-[Anton] text-sm z-50 drop-shadow animate-pulse">
          ✅ SEND CONFIRMED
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

      {/* Content */}
      <div className="relative z-30 flex flex-col items-center justify-center min-h-screen px-6 py-10 text-center space-y-6">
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
    </div>
  );
}
