// src/components/Toast.jsx
import React, { useEffect, useState } from 'react';

export default function Toast({ show, message, onClose }) {
  const [visible, setVisible]     = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (!show) return;

    setVisible(true);
    setFadingOut(false);

    // after 3s, start fade-out
    const hold = setTimeout(() => setFadingOut(true), 3000);
    // after fade-out completes (1s), hide and call onClose
    const done = setTimeout(() => {
      setVisible(false);
      onClose();
    }, 3000 + 1000);

    return () => {
      clearTimeout(hold);
      clearTimeout(done);
    };
  }, [show, onClose]);

  if (!visible) return null;

  return (
    <>
      {/* 1) Backdrop covers everything */}
      <div
        className={
          `fixed inset-0 bg-black/80 backdrop-blur-sm z-998
           ${fadingOut
             ? 'opacity-0 transition-opacity duration-1000'
             : 'opacity-100'}`
        }
      />

      {/* 2) Toast box */}
      <div
        className={
          `fixed inset-0 flex items-center justify-center z-999
           ${fadingOut ? 'animate-fade-out-up' : 'animate-fade-in-down'}`
        }
      >
        <div className="bg-brutalRed/95 text-white px-8 py-4 rounded-lg shadow-neon border-2 border-brutalRed text-center font-[Anton] uppercase tracking-wider">
          {message}
        </div>
      </div>
    </>
  );
}
