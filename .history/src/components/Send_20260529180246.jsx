import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ShareCard from './ShareCard'; // <-- Integrated your custom card asset

export default function Send() {
  const [brutalgram, setBrutalgram] = useState('');
  const [recipient, setRecipient] = useState('');
  const [targetName, setTargetName] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);   
  const [showBareHome, setShowBareHome] = useState(false); 
  const [copied, setCopied] = useState(false); // Action utility state

  const [showVaultModal, setShowVaultModal] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem('brutalgram');
    setBrutalgram(saved || '');

    // Pulling the victim's name matching the localStorage keys in Create.jsx
    const name = localStorage.getItem('bg_victimName') || localStorage.getItem('brutalgramName');
    setTargetName(name || '');

    localStorage.removeItem('brutalgramSubmitted');
  }, []);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(brutalgram);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleSend = async () => {
    if (!recipient || !brutalgram) return;
    setSending(true);

    try {
      const res = await fetch('http://localhost:3111/send-brutalgram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipient,
          toName: targetName || 'Target',
          message: brutalgram,
          from: anonymous ? 'Anonymous' : 'A Brutalgram User',
        }),
      });

      const data = await res.json(); 

      if (data.status === 'success') {
        localStorage.removeItem('brutalgram');
        setFadeOut(true);

        setTimeout(() => {
          setShowBareHome(true);
          setTimeout(() => {
            setSending(false); 
            navigate('/', { state: { sendConfirmed: true, bareMode: true } });
          }, 3000);
        }, 500);
      } else {
        alert('❌ Sending failed. Try again.');
        setSending(false);
      }
    } catch (err) {
      console.error('Email send error:', err);
      alert('❌ Error sending. Try again.');
      setSending(false); 
    }
  };

  const handleVaultSubmit = async () => {
    try {
      const res = await fetch('http://localhost:3111/vault/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: brutalgram,
          author: anonymous ? 'Anonymous' : 'A Brutalgram User',
          tone: 'Not specified',
          category: 'Not specified',
          share: true,
        }),
      });

      if (!res.ok) {
        const err = await res.text();
        alert('❌ Vault submission failed:\n' + err);
        return;
      }

      setShowVaultModal(true);
    } catch (err) {
      console.error('Vault error:', err);
      alert('❌ Vault submission failed.');
    }
  };

  const handleEdit = () => {
    navigate('/create', { state: { fromEdit: true } }); 
  };

  const handleGenerateAnother = () => {
    localStorage.removeItem('brutalgram');
    navigate('/create', { state: { fromEdit: false } }); 
  };

  if (sending) {
    return (
      <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center space-y-6">
        <img
          src="/Images/bgicon.png"
          alt="Sending..."
          className="w-28 h-28 animate-rage-boil drop-shadow-[0_0_10px_#ff0000]"
        />
        <p className="text-brutalRed text-2xl font-[Anton] uppercase animate-pulse">
          Sending...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brutalBlack text-white p-6 flex flex-col items-center justify-start space-y-6">

      <div className="flex flex-col items-center space-y-2 mt-6">
        <img
          src="/Images/whtTRANSlogo.png"
          alt="Back to Home"
          className="w-20 h-auto object-contain hover:opacity-80 transition-opacity cursor-pointer"
          onClick={() => {
            localStorage.removeItem('brutalgram');
            localStorage.removeItem('brutalgramName');
            window.location.href = '/';
          }}
        />
        <h1 className="text-xl md:text-2xl text-gray-300 font-mono tracking-tight">
          Send What You Shouldn't?
        </h1>
      </div>

      {/* Embedded Render of the Custom ShareCard Component Layout Asset */}
      <div className="w-full flex flex-col items-center space-y-3">
        <ShareCard text={brutalgram} victim={targetName} />
        
        {/* Quick Utility Action Shortcut Hook */}
        <button
          onClick={handleCopyText}
          className="text-xs font-mono tracking-widest text-gray-400 hover:text-brutalRed transition-colors bg-black border border-gray-800 px-4 py-1.5 uppercase"
        >
          {copied ? '✓ Text Copied to Clipboard' : '📋 Copy Raw Text String'}
        </button>
      </div>

      <div className="w-full max-w-[400px] space-y-4">
        <input
          type="email"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="Recipient email address"
          className="w-full p-2 bg-black border border-brutalRed text-white font-mono text-sm"
        />
        <label className="flex items-center space-x-2 text-sm">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
            className="accent-brutalRed"
          />
          <span className="font-mono text-gray-300">Send Anonymously</span>
        </label>
        <p className="text-brutalRed text-xs font-mono leading-tight">
          ⚠️ This cannot be undone. You are about to deliver a tactical emotional strike.
        </p>

        <button
          onClick={handleSend}
          className="w-full py-3 bg-brutalRed text-black font-[Anton] text-xl uppercase tracking-widest border-2 border-black hover:bg-red-700 transition-colors"
        >
          Unleash Hell
        </button>

        <div className="w-full flex justify-center pt-2">
          <div className="flex flex-wrap justify-center gap-2 border-t border-brutalRed/30 pt-4 w-full">
            <button
              onClick={handleVaultSubmit}
              className="button-brutal text-xs px-3 py-2 flex-1 min-w-[110px]"
            >
              Submit to Vault
            </button>
            <button
              onClick={handleEdit}
              className="button-brutal text-xs px-3 py-2 flex-1 min-w-[110px]"
            >
              Edit & Go Back
            </button>
            <button
              onClick={handleGenerateAnother}
              className="button-brutal text-xs px-3 py-2 flex-1 min-w-[110px]"
            >
              Fresh Form
            </button>
          </div>
        </div>
      </div>

      {showVaultModal && (
        <div className="fixed inset-0 bg-black/80 z-[9999] flex items-center justify-center p-4">
          <div className="bg-brutalGray border-4 border-brutalRed p-6 max-w-md w-full text-center space-y-6">
            <h2 className="text-xl font-[Anton] uppercase bg-brutalRed text-black border-2 border-black px-4 py-2 tracking-widest">
              ✅ Submitted to Vault
            </h2>
            <p className="text-white font-mono text-sm">Your Brutalgram made it to the Vault. What’s next?</p>
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button
                onClick={() => navigate('/vault')}
                className="w-full py-2.5 bg-brutalRed hover:bg-red-800 text-black font-[Anton] text-md uppercase tracking-widest border-2 border-black transition-all"
              >
                View in Vault
              </button>
              <button
                onClick={() => setShowVaultModal(false)}
                className="w-full py-2.5 bg-black text-brutalRed font-[Anton] text-md uppercase border-2 border-brutalRed hover:bg-brutalRed hover:text-black transition-all"
              >
                Execute send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}