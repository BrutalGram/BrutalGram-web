import React from 'react';

export default function CreepShieldModal({ onConfirm, onReject, responses, setResponses }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 backdrop-blur-md z-50 flex items-center justify-center p-6">
      <div className="bg-brutalGray border-4 border-brutalRed p-6 max-w-xl w-full text-white font-[Anton] shadow-2xl text-center">
        <h2 className="text-brutalRed text-2xl font-bold mb-4 uppercase tracking-wide">
          🛑 Final Checkpoint: Creep Shield
        </h2>

        <p className="text-sm text-white mb-4">Answer truthfully. If you lie, you pay. If you're a creep, you're out.</p>

        <div className="space-y-3 text-left">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={responses.knowsTarget}
              onChange={(e) => setResponses({ ...responses, knowsTarget: e.target.checked })}
              className="form-checkbox text-brutalRed"
            />
            <span>I know this person in real life.</span>
          </label>

          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={responses.isCreeping}
              onChange={(e) => setResponses({ ...responses, isCreeping: e.target.checked })}
              className="form-checkbox text-brutalRed"
            />
            <span>I am creeping on someone who does NOT know me.</span>
          </label>

          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={responses.targetingPublicFigure}
              onChange={(e) => setResponses({ ...responses, targetingPublicFigure: e.target.checked })}
              className="form-checkbox text-brutalRed"
            />
            <span>This is about a public figure or influencer who doesn’t know me.</span>
          </label>

          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={responses.creepConfession}
              onChange={(e) => setResponses({ ...responses, creepConfession: e.target.checked })}
              className="form-checkbox text-brutalRed"
            />
            <span>I acknowledge I am a creep and consent to my info being logged and mocked.</span>
          </label>
        </div>

        <div className="mt-6 flex flex-col gap-3">
        <button
            onClick={() => {
              // 1. If they confessed to being a creep -> STONEWALL AND RESET LOCAL
              if (responses.isCreeping || responses.targetingPublicFigure || responses.creepConfession) {
                alert("🚨 CREEP DETECTED. ACCESS DENIED. REBOOTING SYSTEM...");
                localStorage.clear();
                window.location.href = "/";
                return;
              }

              // 2. If they didn't check the first box -> BLOCK PROGRESSION
              if (!responses.knowsTarget) {
                alert("❌ ACCESS DENIED: You must confirm you know this person in real life to proceed.");
                return;
              }

              // 3. Clean pass -> Let them generate
              onConfirm();
            }}
            className="bg-brutalRed text-black font-bold py-3 px-6 border-2 border-black hover:bg-red-800 uppercase tracking-widest cursor-pointer w-full"
          >
            Proceed with Brutalgram
          </button>
        </div>

        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
          className="bg-black text-brutalRed py-2 border-2 border-brutalRed hover:bg-red-900 uppercase tracking-wide cursor-pointer w-full mt-2"
        >
          Nope, I'm Out
        </button>
        </div>
    </div>
  );
}
