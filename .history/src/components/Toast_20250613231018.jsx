import React, { useEffect, useState } from 'react';

export default function Toast({ show, message, onClose }) {
  const [visible, setVisible] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      setFadingOut(false);

      const hold = setTimeout(() => setFadingOut(true), 3000);
      const done = setTimeout(() => {
        setVisible(false);
        onClose();
      }, 4000);

      return () => {
        clearTimeout(hold);
        clearTimeout(done);
      };
    }
  }, [show]);

  if (!visible) return null;

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-998 transition-opacity duration-1000 ${
          fadingOut ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <div
        className={`fixed inset-0 flex items-center justify-center z-999 ${
          fadingOut ? 'animate-fade-out-up' : 'animate-fade-in-down'
        }`}
      >
        <div className="bg-brutalRed/95 text-white px-6 py-4 rounded-lg shadow-neon border-2 border-brutalRed max-w-md w-full space-y-2">
          {message}
        </div>
      </div>
    </>
  );
}
