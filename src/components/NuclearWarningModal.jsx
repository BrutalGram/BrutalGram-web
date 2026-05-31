import React from 'react';

export default function NuclearWarningModal({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center px-6">
      <div className="bg-brutalGray border-4 border-brutalRed max-w-lg w-full p-6 text-white text-center space-y-4 shadow-lg">
        <h2 className="text-3xl font-[Anton] text-brutalRed uppercase tracking-widest">
          ☢️ Nuclear Warning
        </h2>
        <p className="text-base">
          This is a full <span className="text-brutalRed font-bold">reality-collapse</span> roast.
          It’s savage, scorched earth, and **meant** to leave scars.<br />
          Are you absolutely sure you want to do this?
        </p>
        <div className="flex justify-center space-x-4 pt-4">
          <button
            onClick={onCancel}
            className="bg-black border-2 border-brutalRed text-white px-4 py-2 font-[Anton] uppercase tracking-wide hover:bg-brutalRed hover:text-black transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="bg-brutalRed border-2 border-black text-black px-4 py-2 font-[Anton] uppercase tracking-wide hover:bg-black hover:text-brutalRed transition"
          >
            Go Nuclear
          </button>
        </div>
      </div>
    </div>
  );
}
