import React from 'react';
import { useSwipeable } from 'react-swipeable';

export default function BrutalCard({ message, onVote }) {
  const handlers = useSwipeable({
    onSwipedLeft: () => onVote('down'),
    onSwipedRight: () => onVote('up'),
    preventDefaultTouchmoveEvent: true,
    trackMouse: true,
  });

  return (
    <div
      {...handlers}
      className="relative w-full max-w-xl bg-black border-4 border-brutalRed p-6 text-white text-left shadow-2xl backdrop-blur-sm font-mono text-base select-none"
    >
      <img
        src="/Images/buttonsplatter.png"
        alt="splatter"
        className="absolute top-0 left-0 w-full opacity-10 pointer-events-none"
      />
      <p className="relative z-10 whitespace-pre-line">{message}</p>
    </div>
  );
}
