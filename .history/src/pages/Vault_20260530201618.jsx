import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Vault() {
  const [vaultEntries, setVaultEntries] = useState([]);
  const [voted, setVoted] = useState(() => {
    const stored = localStorage.getItem('brutalgramVotes');
    return stored ? JSON.parse(stored) : {};
  });
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showScrollButtons, setShowScrollButtons] = useState(false); // ✅ FIXED
const [showVaultModal, setShowVaultModal] = useState(false);
  const [justSubmitted, setJustSubmitted] = useState(false);

 useEffect(() => {
  if (localStorage.getItem('brutalgramSubmitted') === 'true') {
    setShowVaultModal(true);
    localStorage.removeItem('brutalgramSubmitted');
  }
}, []);

  // Enable page scroll on this route
  useEffect(() => {
    document.body.style.overflow = 'auto';
    return () => {
      document.body.style.overflow = 'hidden';
    };
  }, []);

  // Combined scroll listener for button visibility
 useEffect(() => {
  const handleScroll = () => {
    const scrollY = window.scrollY;
    setShowTopBtn(scrollY > 100);
    setShowScrollTop(scrollY > window.innerHeight / 2);
    setShowScrollButtons(scrollY > window.innerHeight / 2);
  };

  // Call once on mount
  handleScroll();

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);

  // Fetch entries
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('http://localhost:3111/vault/all');
        setVaultEntries(await res.json());
      } catch (err) {
        console.error('Vault load error:', err);
      }
    })();
  }, []);

  const handleVote = async (id, delta) => {
    if (voted[id]) return;
    try {
      const res = await fetch('http://localhost:3111/vault/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, delta }),
      });
      const { success, newVotes } = await res.json();
      if (success) {
        setVaultEntries(prev =>
          prev.map(e => (e.id === id ? { ...e, votes: newVotes } : e))
        );
        const updated = { ...voted, [id]: true };
        setVoted(updated);
        localStorage.setItem('brutalgramVotes', JSON.stringify(updated));
      }
    } catch (err) {
      console.error('Vote error:', err);
    }
  };

 return (
    <div className="relative min-h-screen w-screen text-white font-mono bg-black overflow-x-hidden">
      
      {/* 🎬 LOOPING BACKGROUND VIDEO CONTAINER */}
      <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-[1.05]" // Subtle scale removes edge artifacts
        >
          <source src="/videos/background-video.mp4" type="video/mp4" />
        </video>
        
        {/* 🕶️ BLACKED-OUT OVERLAY: Controls video darkness (bg-black/85) */}
        <div className="absolute inset-0 bg-black/85 mix-blend-multiply" />
        
        {/* 💥 BRUTALIST GRIT & TEXTURE MASK */}
        <div className="absolute inset-0 bg-grit opacity-15 mix-blend-soft-light" />
      </div>

      {/* 🏠 RETURN HOME BRANDING BUTTON */}
      <Link to="/" className="absolute top-8 left-1/2 transform -translate-x-1/2 z-50">
        <img
          src="/Images/whtTRANSlogo.png"
          alt="Back to Home"
          className="w-16 md:w-20 hover:opacity-80 transition-opacity duration-200 drop-shadow-brutal"
        />
      </Link>

      <div className="relative z-20 p-6 pt-36 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-[Anton] text-brutalRed uppercase tracking-widest mb-10 drop-shadow-brutal text-center">
          The Brutalgram Vault
        </h1>

        {vaultEntries.length === 0 ? (
          <p className="text-brutalRed text-lg text-center mt-8">
            🧱 No Brutalgrams yet. Go create one!
          </p>
        ) : (
          <div className="w-full max-w-xl space-y-8">
           {vaultEntries.map(entry => (
          <div
            key={entry.id}
            className="bg-brutalGray/90 border-2 border-brutalRed rounded shadow-xl p-6 hover:scale-[1.01] transition-transform"
          >
            <p className="text-lg mb-4 leading-relaxed whitespace-pre-line">
              {entry.brutalgram || entry.content || "Brutalgram data missing..."}
            </p>
                <div className="flex justify-between items-center mt-4">
                  <div className="flex gap-3">
                    <button
                      disabled={voted[entry.id]}
                      onClick={() => handleVote(entry.id, 1)}
                      className={`px-4 py-2 ${
                        voted[entry.id] ? 'bg-gray-700 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
                      } text-black font-extrabold uppercase border-2 border-black text-xs tracking-wider`}
                    >
                      🚬 Left a Mark
                    </button>
                    <button
                      disabled={voted[entry.id]}
                      onClick={() => handleVote(entry.id, -1)}
                      className={`px-4 py-2 ${
                        voted[entry.id] ? 'bg-gray-700 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'
                      } text-black font-extrabold uppercase border-2 border-black text-xs tracking-wider`}
                    >
                      🧊 Weak Sauce
                    </button>
                  </div>
                  <span className="text-brutalRed font-bold tracking-widest text-lg">🔥 {entry.votes}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      
    <button
  onClick={() => {
    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.scrollTo({ top: 0, behavior: 'smooth' });
  }}
  className="fixed bottom-6 right-6 z-50 flex flex-col items-center group"
  title="Back to Top"
>
  <img
    src="/Images/bgicon.png"
    alt="Back to Top"
    className="h-12 w-auto drop-shadow hover:scale-110 transition-transform duration-200"
  />
  <span className="mt-1 text-xs text-brutalRed font-bold uppercase tracking-wider opacity-80 group-hover:opacity-100">
    Back to Top
  </span>
</button>

{showVaultModal && (
  <div className="fixed inset-0 bg-black/80 z-[9999] flex items-center justify-center">
    <div className="bg-brutalGray border-4 border-brutalRed p-6 max-w-md w-full text-center drop-shadow-brutal rounded-lg space-y-6">
      <h2 className="text-2xl font-[Anton] text-brutalRed">Brutalgram Submitted</h2>
      <p className="text-white font-mono">Your Brutalgram made it to the Vault. What’s next?</p>
      <div className="flex justify-around pt-4 gap-4">
        <button
          onClick={() => navigate('/vault')}
          className="flex-1 py-3 bg-brutalRed text-black font-[Anton] text-lg uppercase border-2 border-black hover:bg-black hover:text-brutalRed transition-all"
        >
          View in Vault
        </button>
        <button
          onClick={() => setShowVaultModal(false)}
          className="flex-1 py-3 bg-black text-brutalRed font-[Anton] text-lg uppercase border-2 border-brutalRed hover:bg-brutalRed hover:text-black transition-all"
        >
          Keep Sending
        </button>
      </div>
    </div>
  </div>
)}




    </div>
  );
}
