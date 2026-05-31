import { Link, useNavigate, useLocation } from 'react-router-dom';
import Toast from '../components/Toast';
import CreepShieldModal from '../components/CreepShieldModal';
import NuclearWarningModal from '../components/NuclearWarningModal';
import React, { useState, useEffect } from 'react';

const toneInstructions = {
  'Disappointed Parent': 'Write like someone who expected better and isn’t mad — just deeply let down.',
  'Corporate HR Sniper': 'Use passive-aggressive corporate-speak to destroy them professionally.',
  'Shakespearean Villain': 'Write this like a vengeful noble in a tragedy.',
  'Unhinged Therapist': 'Channel a deeply inappropriate therapist.',
  'Southern Aunt with a Vendetta': 'Imagine a sweet-tea-sippin’ aunt who’s ready to throw hands.',
  'Cultsplainy Ex-Boyfriend': 'Sounds like a guy who quotes Eckhart Tolle but rage-punches drywall.',
  'True Crime Narrator': 'As if narrating a grisly Netflix doc with eerie calm.',
  '☢️ Nuclear (Reality Collapse)': 'This is an all-out scorched-earth roast intended to leave psychic scars. Use only if they *really* deserve it.',
};

const subtypePromptMap = {
  Coworker: "What's their role in the workplace warzone?",
  Boss: "Which flavor of tyrant are we grilling?",
  Spouse: "What kind of domestic chaos are we unpacking?",
  Ex: "How did this romantic dumpster fire manifest?",
  Family: "What branch of the family tree needs pruning?",
  Neighbor: "What brand of local menace is this?",
  Politician: "Which elected disappointment are we targeting?",
  AssortedAsshats: "What's their variety of general public nuisance?",
};

const targetSubtypes = {
  Coworker: [
    'Middle Manager', 'Tool‑Hider in the Workshop', 'Spreadsheet Guy',
    'Forklift Daredevil', 'HR Snitch', 'Wears Hi‑Vis Like It’s a Personality',
    'Fish‑Microwaver (Breakroom Terrorist)', 'Clock‑Watcher Who Judges Overtime',
    'Burnt Popcorn Arsonist', 'Guy Who Thinks OSHA is a Suggestion',
    'Keurig Hog', 'Won’t Train the New Guy, Then Complains He’s Dumb',
    'Passive Fridge Note Author', 'Takes 45‑Minute Smokes on a 15‑Minute Break',
    'Calls in Sick Then Posts from the Lake', 'Steel‑Toe Know‑It‑All',
    'Work Boot Stomper Who Never Sneaks Up', 'Reply‑All Overachiever',
    'Speakerphone on the Shop Floor Dude', 'Tool Borrower Who Never Returns',
    'Custom (fill in your own damn label)',
  ],
  Boss: [
    'Micro‑Manager Who Breathes Down Your Neck',
    'Safety Briefing Rambler Who Ignores His Own Rules',
    'Zoom Yeller Who Doesn’t Mute',
    'Union‑Busting Soft Talker',
    'Startup Cult Leader in a Patagonia Vest',
    'Thinks “Mandatory Saturday” Builds Character',
    'Reply‑All Commander',
    'Shop Floor Ghost Who Shows Up Only to Yell',
    'Vision Board Evangelist',
    'Takes Credit for Work He Didn’t Know Was Happening',
    'Monday Motivator Meme Blaster',
    'Still Thinks Yelling = Leadership',
    'Calendar Invite Tyrant',
    'Forgets Your Name but Knows Your Timecard Code',
    'Says “We’re a Family” Then Lays Off Half the Team',
    'Blames HR for Everything He Approved',
    'Tracks Your Breaks Like an NSA Agent',
    'Won’t Buy Tools but Demands “Craftsmanship”',
    'Custom (fill in your own damn label)',
  ],
  Spouse: [
    'Serial Snoozer Who Sets 9 Alarms',
    'Thermostat Dictator with Cold Feet',
    'Dishwasher Denier Who "Rinses Thoroughly"',
    'Backseat Driver Who Can’t Drive Straight',
    'Remote Gatekeeper — Holds It Like a Throne',
    'Gaslight & Ghostlight Gaslighter',
    'Home Project Starter, Never Finisher',
    'Leaves 2 Sips of Milk in the Fridge',
    'Lawn Chair Therapist (Talks, Never Listens)',
    'Competes in Arguments Like It’s the Olympics',
    'Silent Treatment Black Belt',
    'Laundry Goblin Who Never Sorts Colors',
    'Weaponizes the Phrase “I’m Fine”',
    'Sleep‑Talker Who Accuses You in Their Dreams',
    'Budget Hawk Who Orders DoorDash Daily',
    'Won’t Unpack from a Trip for 2 Weeks',
    'Thinks “Helping” Means Watching You Do It',
    'Custom (fill in your own damn label)',
  ],
  Ex: [
    'Cheated While I Was Grieving',
    'Used My Insecurities as Punchlines',
    'Turned Gaslighting Into a Personality Trait',
    'Weaponized Therapy Speak to Justify Abuse',
    'Ghosted After Meeting My Family',
    'Said "I Love You" Then Vanished for 3 Weeks',
    'Made Me Question My Reality for Sport',
    'Used My Secrets as Ammo',
    'Got Engaged 10 Days After We Split',
    'Made Me Apologize for Their Affair',
    'Left While I Slept — No Note, Just Silence',
    'Turned Our Friends Against Me with Lies',
    'Romanticized Me in Public, Demonized Me in Private',
    'Always Said “You’re Too Sensitive” After a Verbal Takedown',
    'Blocked Me, Then Watched My Stories from a Finsta',
    'Therapy‑Goer Who Learned Nothing',
    'Weaponized Nostalgia to Crawl Back',
    'Jealous of My Growth, Tried to Undermine It',
    'Had a “Soulmate” the Week After Breaking Up',
    'Said "They Didn’t Believe in Labels" — Were Dating 4 People',
    'Texted Me “U up?” After Posting Their New Partner',
    'Custom (enter your own)',
  ],
  Family: [
    'Dad', 'Mom', 'Stepdad', 'Stepmom', 'Brother', 'Sister',
    'Older Brother', 'Younger Brother', 'Older Sister', 'Younger Sister',
    'Twin', 'Cousin', 'Uncle', 'Aunt', 'Grandma', 'Grandpa',
    'Great Grandma', 'Great Grandpa', 'Mother‑in‑Law',
    'Father‑in‑Law', 'Brother‑in‑Law', 'Sister‑in‑Law',
    'Son', 'Daughter', 'Stepson', 'Stepdaughter', 'Estranged Parent',
    'Family Group Chat Admin', 'Guardian', 'Legal Custodian',
    'Godparent', 'Nephew', 'Niece', 'Custom (fill in your own damn label)',
  ],
  Neighbor: [
    'Lawn Mower at 6AM', 'Chronic Speed Demon', 'Fireworks Every Weekend',
    'Loud Bedroom Wall Banger', 'DIY Addict with No Skills',
    'Power Washer Philosopher', 'Passive‑Aggressive Note Dropper',
    'Stank‑Ass BBQ Smoke Lord', 'Feral Children Horde',
    'Dog That Won’t Shut Up', 'Never Picks Up Dog Poop',
    'Parked in My Spot Again', 'Curbside Hoarder', 'Holiday Lights in July',
    'Chain Smoker on Shared Balcony', 'Garage Band That Thinks They’re Famous',
    'Nosy Binocular Creep', 'Calls the HOA on Everything',
    'Weed Cloud Ambassador', 'Fart Cannon Muffler Guy', 'Leaf Blower Warrior',
    'Karen in Every Way', 'Drunk Uncle Energy on Weeknights',
    'Backyard Chicken Cult Leader', 'Raised a Rooster on Purpose',
    'Plays Cornhole at Midnight', 'Wears Socks with Crocs (and Judges You)',
    'Bouncy Castle Landlord (Every Weekend)', 'Eagle Flag But Anti‑Mailman',
    'Screaming at Sports Guy', 'Emergency Generator Flexer',
    'Trash Day Opportunist (Dumps in Your Bin)', 'Nextdoor App Vigilante',
    'Ring Camera Drama Producer', 'Talks to You While You’re in Headphones',
    'Airbnb Slumlord', 'Peeled Out During a Kid’s Birthday',
    'Practices Saxophone at 11PM', 'Chainsaws Wood for “Therapy”',
    'Bonfire Bro in July Heat', 'Thinks They Own the Cul‑de‑sac',
    'Petty Fence Disputer', 'Has a “No Trespassing” Sign But Always Trespasses',
    'Yells at Squirrels Like They Owe Him Money', 'Custom (fill in your own damn label)',
  ],
  Politician: [
    'City Council Ego Tripper', 'Photo Op Parasite', 'Flag Pin Collector, Civic Duty Dodger',
    'Public Servant, Private Agenda', 'Congressional Seat Warmer', 'Press Conference Junkie',
    'Patriot Until It’s Inconvenient', 'Career Campaigner, Results Unknown',
    'Handshake Hustler at County Fairs', 'Thinks “Transparency” Means Filters',
    'Budget Cut Crusader (Except Their Perks)', 'Lobbyist Lapdog',
    'District Ghost — Absent Since Election Night', 'Thinks “Bipartisan” Means Two‑Faced',
    'Uses “Thoughts & Prayers” as Policy', 'Votes Against Bills They Didn’t Read',
    'Red Tape Artisan', 'Kisses Babies, Screws Voters',
    'Blames Bureaucracy While Creating It', 'Freedom Talker, Surveillance Walker',
    'Protest Photo Opportunist', 'Campaign Trail Marathoner, Office Sprinter',
    'Claps for Themselves at Speeches', 'Civic Grifter in a Power Suit',
    'Backpedals for Cardio', 'Constituent Ignorer‑in‑Chief',
    '“We Hear You” Then Forgets Your Name', 'Out‑of‑Touch Boomer in Youth Outreach',
    'Legislative Gaslighter', 'Thinks Infrastructure is a Twitter Thread',
    'Custom (fill in your own damn label)',
  ],
  AssortedAsshats: [
    'TikTok Prankster Who Harasses Strangers for Likes',
    'Crypto Evangelist Who Lost It All But Still Preaches',
    'Flat Earther with WiFi and a GED',
    'Girls Named After Seasons Who Sell Crystals',
    'Guy Who Says “Just Asking Questions” Then Spouts Conspiracies',
    'Gym Bro Who Records Himself Yelling at Mirrors',
    '#VanLife Influencer Who Parks in Handicap Spots',
    'Self‑Proclaimed “Alpha” in a Rented Lambo',
    'Dude Who Thinks Owning a Drone Makes Him Spielberg',
    'Comment Section Troll With 3 Burner Accounts',
    'Guy Who Tells Women to Smile Then Screams “Free Speech”',
    'Anti‑Vaxxer with a God Complex and a Ring Light',
    'Instagram Model Who Tags National Parks Then Trashes Them',
    'YouTube Apology Video Repeat Offender',
    'Guy Who Buys a Mic and Thinks He’s a Podcast God',
    'LinkedIn Hustler Who Calls Himself a “Disruptor”',
    'Facebook Uncle Who Thinks Memes Are Legal Arguments',
    'Drunk Wedding DJ Who Thinks He’s Changing Lives',
    'Facebook Marketplace Ghoster', 'Guy Who Says “I Have a Black Friend” Then Proves He Doesn’t',
    'Crypto Scam Victim Who Became a Scam Mentor', 'Motorcycle Revver at Red Lights',
    'Garage Band Lead Singer Who Refuses to Get a Job',
    'Custom (fill in your own damn label)',
  ],
};

const dynamicSubtypeLabels = {
  Coworker: 'What kind of coworker are we torching?',
  Boss: 'Pick their leadership “style”...',
  Spouse: 'What’s their relationship crime?',
  Ex: 'What kind of ex are we dismembering?',
  Family: 'What branch of the family tree needs pruning?',
  Neighbor: 'What flavor of suburban menace?',
  Politician: 'What kind of parasite wears a flag pin?',
  AssortedAsshats: 'Pick your freak:',
};

export default function Create() {
  const navigate = useNavigate();
  const location = useLocation();
  const [toast, setToast] = useState({ show: false, message: '' });
  const [victimName, setVictimName] = useState('');
  const [nameError, setNameError] = useState(false);
  const [targetType, setTargetType] = useState('');
  const [targetSubtype, setTargetSubtype] = useState('');
  const [customSubtype, setCustomSubtype] = useState('');
  const [dirt, setDirt] = useState('');
  const [intensity, setIntensity] = useState(3);
  const [tone, setTone] = useState('');
  const [toneDisplay, setToneDisplay] = useState('');
  const [signature, setSignature] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [consentToShare, setConsentToShare] = useState(false);
  const [showCreepModal, setShowCreepModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [creepCheckResponses, setCreepCheckResponses] = useState({
    knowsTarget: false,
    isCreeping: false,
    targetingPublicFigure: false,
    creepConfession: false,
  });
  const [showNuclearModal, setShowNuclearModal] = useState(false);
  const [pendingTone, setPendingTone] = useState('');
  const [roastStyle, setRoastStyle] = useState('');

  const state = location.state || {};
  const fromEdit = state.fromEdit === true;
  const fromHome = state.fromHome === true;

  function resetFormState() {
    setVictimName('');
    setTargetType('');
    setTargetSubtype('');
    setCustomSubtype('');
    setDirt('');
    setIntensity(3);
    setTone('');
    setToneDisplay('');
    setRoastStyle('');
    setSignature('');
    setAnonymous(false);
    setConsentToShare(false);
  }

  useEffect(() => {
    const path = location.pathname;
    const comingFromHome = location.state?.fromHome;
    const comingFromEdit = location.state?.fromEdit;

    console.log('🧭 Path:', path, 'From Home:', comingFromHome, 'From Edit:', comingFromEdit);

    if (path === '/') {
      localStorage.clear();
      resetFormState();
      return;
    }

    if (path === '/create') {
      if (!comingFromEdit) {
        resetFormState();
        return;
      }

      const savedName = localStorage.getItem('bg_victimName');
      const savedTarget = localStorage.getItem('bg_targetType');
      const savedSubtype = localStorage.getItem('bg_targetSubtype');
      const savedCustomSubtype = localStorage.getItem('bg_customSubtype');
      const savedDirt = localStorage.getItem('bg_dirt');
      const savedIntensity = localStorage.getItem('bg_intensity');
      const savedTone = localStorage.getItem('bg_tone');
      const savedRoast = localStorage.getItem('bg_roastStyle');
      const savedSig = localStorage.getItem('bg_signature');
      const savedAnon = localStorage.getItem('bg_anonymous');
      const savedConsent = localStorage.getItem('bg_consentToShare');

      if (savedName) setVictimName(savedName);
      if (savedTarget) setTargetType(savedTarget);
      if (savedSubtype) setTargetSubtype(savedSubtype);
      if (savedCustomSubtype) setCustomSubtype(savedCustomSubtype);
      if (savedDirt) setDirt(savedDirt);
      if (savedIntensity) setIntensity(Number(savedIntensity));
      if (savedTone) {
        setTone(savedTone);
        setToneDisplay(savedTone);
      }
      if (savedRoast) setRoastStyle(savedRoast);
      if (savedSig) setSignature(savedSig);
      if (savedAnon !== null) setAnonymous(savedAnon === 'true');
      if (savedConsent !== null) setConsentToShare(savedConsent === 'true');
    }
  }, [location]);

  const generateBrutalgram = async () => {
    if (!victimName.trim()) return setNameError(true);
    if (!targetType) return setToast({ show: true, message: 'Select a category.' });

    setNameError(false);
    setLoading(true);

    const adjustedTone = toneInstructions[tone] || tone;
    const finalSubtype = targetSubtype.includes('Custom') ? customSubtype : targetSubtype;

    const payload = {
      name: victimName,
      who: targetType,
      which: finalSubtype,
      why: ['they exist', 'lack basic decency', 'rancid vibes'],
      description: dirt,
      intensity,
      personalityTraits: ['petty', 'spiteful', intensity >= 4 ? 'emotionally devastating' : ''].filter(Boolean),
      tone: anonymous
        ? adjustedTone + " CRITICAL SYSTEM REQUIREMENT: Keep the entire output sharp, brutal, and strictly under 500 characters so it fits the display frame completely."
        : adjustedTone + " CRITICAL SYSTEM REQUIREMENT: Keep the entire output sharp, brutal, and strictly under 500 characters so it fits the display frame completely. Sign as: " + (signature || 'Anonymous'),
      style: roastStyle,
      share: consentToShare,
    };

    try {
      const res = await fetch('https://brutalgram-server.onrender.com/generate-brutalgram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      localStorage.setItem('brutalgram', data.brutalgram || '');
      localStorage.setItem('brutalgramName', victimName.trim());

      setLoading(false);
      setSending(true);

      setTimeout(() => {
        navigate('/send', { replace: true });
      }, 1500);
    } catch {
      setToast({ show: true, message: '🔥 Summoning failed—try again.' });
      setLoading(false);
    }
  };

  const handleCreepCheckComplete = () => {
    setShowCreepModal(false);
    generateBrutalgram();
  };

 const handleNuclearPrompt = () => {
    console.log('💥 Nuclear prompt triggered');
    setToast({
      show: true,
      message: (
        /* OVERRIDE CONTAINER: Forces the layout to be black with a brutal red border */
        <div className="bg-black border-4 border-brutalRed p-6 space-y-6 font-mono text-white max-w-sm mx-auto shadow-[0_0_15px_rgba(255,0,0,0.3)]">
          <p className="text-base text-white leading-relaxed">
            ☢️ <strong className="font-[Anton] uppercase tracking-wider text-xl text-white">Go Nuclear?</strong>
            <br />
            <span className="text-gray-300 text-sm block mt-2">This one scorches earth. You sure?</span>
          </p>
          
          <div className="flex justify-end items-center gap-6 pt-2">
            {/* CANCEL BUTTON */}
            <button
              onClick={() => {
                setTone('');
                setToneDisplay('');
                setPendingTone('');
                setToast({ show: false, message: null });
              }}
              className="text-gray-400 hover:text-white underline text-xs tracking-wide cursor-pointer transition-colors"
            >
              Cancel
            </button>

            {/* CONFIRM BUTTON */}
            <button
              onClick={() => {
                setTone('☢️ Nuclear (Reality Collapse)');
                setToneDisplay('☢️ Nuclear (Reality Collapse)');
                setPendingTone('');
                setToast({ show: false, message: null });
              }}
              className="bg-brutalRed text-black font-[Anton] uppercase tracking-widest text-sm px-5 py-2 border-2 border-black hover:bg-red-700 hover:text-white transition-all cursor-pointer"
            >
              Burn it all down.
            </button>
          </div>
        </div>
      ),
      centered: true
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!victimName.trim()) {
      setNameError(true);
      return;
    }
    localStorage.setItem('bg_victimName', victimName);
    localStorage.setItem('bg_targetType', targetType);
    localStorage.setItem('bg_targetSubtype', targetSubtype);
    localStorage.setItem('bg_customSubtype', customSubtype);
    localStorage.setItem('bg_dirt', dirt);
    localStorage.setItem('bg_intensity', intensity);
    localStorage.setItem('bg_tone', tone);
    localStorage.setItem('bg_roastStyle', roastStyle);
    localStorage.setItem('bg_signature', signature);
    localStorage.setItem('bg_anonymous', anonymous);
    localStorage.setItem('bg_consentToShare', consentToShare);
    setShowCreepModal(true);
  };

  return (
    <div className="relative w-screen h-screen bg-brutalBlack text-white overflow-hidden">
      <Toast
        show={toast.show}
        message={toast.message}
        onClose={() => setToast({ show: false, message: null })}
        centered={toast.centered}
      />
      <video autoPlay loop muted playsInline className="absolute top-0 left-0 w-full h-full object-cover z-0">
        <source src="/videos/background-video.mp4" type="video/mp4" />
      </video>
      <div className="absolute top-0 left-0 w-full h-full bg-black/95 backdrop-blur-sm z-10 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/Images/bgicon.png')] bg-center bg-no-repeat bg-contain opacity-5 pointer-events-none z-15" />
      <div className="absolute top-0 left-0 w-full h-full bg-grit opacity-20 mix-blend-soft-light z-20 pointer-events-none" />
      
      {!loading && !sending && (
        <Link
          to="/"
          state={{ fromHome: true }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] pointer-events-auto cursor-pointer transition-opacity duration-[2000ms]"
        >
          <img
            src="/Images/whtTRANSlogo.png"
            alt="Brutalgram Home"
            className="w-24 hover:opacity-80 block pointer-events-none"
          />
        </Link>
      )}

      {loading && (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center space-y-6">
          <img src="/Images/bgicon.png" alt="Summoning..." className="w-28 h-28 animate-rage-boil drop-shadow-[0_0_10px_#ff0000]" />
          <p className="text-brutalRed text-2xl font-[Anton] uppercase animate-pulse">Summoning...</p>
        </div>
      )}

      {sending && (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center space-y-6">
          <img src="/Images/bgicon.png" alt="Sending..." className="w-28 h-28 animate-rage-boil drop-shadow-[0_0_10px_#ff0000]" />
          <p className="text-brutalRed text-2xl font-[Anton] uppercase animate-pulse">Sending...</p>
        </div>
      )}

      <div className="relative z-30 flex flex-col items-center justify-start h-full pt-28 md:pt-40 space-y-4 px-4 overflow-y-auto pb-10">
        <h1 className="text-gray-300 font-mono text-xl md:text-2xl tracking-tight">Say What You Shouldn't.</h1>
        
        <form onSubmit={handleFormSubmit} className="w-full max-w-xl bg-brutalGray/90 border-4 border-brutalRed p-6 space-y-4">
          <input
            value={victimName}
            onChange={e => setVictimName(e.target.value)}
            placeholder="Marked for Brutality (Who did you wrong?)"
            className="w-full p-2 bg-black border border-brutalRed uppercase text-white font-mono"
          />

          {nameError && (
            <div className="flex items-center space-x-3 mt-2 text-brutalRed text-lg font-[Anton] uppercase tracking-wider animate-pulse">
              <span>NO NAME, NO FLAME. WHO’S CATCHING HEAT?</span>
            </div>
          )}

          <select
            value={targetType}
            onChange={e => { setTargetType(e.target.value); setTargetSubtype(''); }}
            className="w-full p-2 bg-black border border-brutalRed uppercase text-white font-mono"
          >
            <option value="">{subtypePromptMap[targetType] || 'What kind of menace are they?'}</option>
            {Object.keys(targetSubtypes).map(cat => (
              <option key={cat} value={cat}>
                {cat === 'AssortedAsshats' ? 'Assorted Asshats' : cat}
              </option>
            ))}
          </select>

          {targetType && (
            <select
              value={targetSubtype}
              onChange={e => setTargetSubtype(e.target.value)}
              className="w-full p-2 bg-black border border-brutalRed uppercase text-white font-mono"
            >
              <option value="">{subtypePromptMap[targetType] || 'Subtype'}</option>
              {targetSubtypes[targetType].map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          )}

          {targetSubtype.includes('Custom') && (
            <textarea
              value={customSubtype}
              onChange={e => setCustomSubtype(e.target.value)}
              placeholder="Custom subtype"
              className="w-full p-2 bg-black border border-brutalRed uppercase text-white font-mono"
            />
          )}

          <div className="w-full relative">
            <textarea
              rows={3}
              maxLength={666}
              value={dirt}
              onChange={e => setDirt(e.target.value)}
              placeholder="What did they DO? Be specific, get personal!!"
              className="w-full p-2 bg-black border border-brutalRed uppercase pr-16 font-mono text-sm text-white"
            />
            <div className="absolute bottom-2 right-2 text-[10px] font-mono text-brutalRed/60 tracking-wider">
              {dirt.length}/666
            </div>
          </div>

          <input
            type="range"
            min="1"
            max="5"
            value={intensity}
            onChange={e => setIntensity(+e.target.value)}
            className={`slider-ramp w-full slider-intensity-${intensity}`}
          />

          <div className="mt-2 w-full px-1 text-[11px] text-white font-mono tracking-wide flex justify-between">
            <span className={intensity === 1 ? 'text-yellow-300 font-bold' : 'text-white'}>Snarky Slap</span>
            <span className={intensity === 2 ? 'text-orange-300 font-bold' : 'text-white'}>Verbal Shank</span>
            <span className={intensity === 3 ? 'text-orange-500 font-bold' : 'text-white'}>Soul Erosion</span>
            <span className={intensity === 4 ? 'text-red-500 font-bold' : 'text-white'}>Ancestral Curse</span>
            <span className={intensity === 5 ? 'text-red-800 font-bold' : 'text-white'}>💀 Obliteration</span>
          </div>

          <select
            value={roastStyle}
            onChange={e => setRoastStyle(e.target.value)}
            className="w-full p-2 bg-black border border-brutalRed uppercase text-white font-mono"
          >
            <option value="">Choose Your Style</option>
            <option value="Surgical">Surgical</option>
            <option value="Theatrical">Theatrical</option>
            <option value="Petty Gremlin">Petty Gremlin</option>
            <option value="Academic Roast">Academic Roast</option>
            <option value="Relentless Spiral">Relentless Spiral</option>
            <option value="Elegantly Vicious">Elegantly Vicious</option>
          </select>

          <select
            value={toneDisplay}
            onChange={(e) => {
              const selected = e.target.value;
              if (selected === '☢️ Nuclear (Reality Collapse)') {
                setPendingTone(selected);
                setToneDisplay(selected); 
                handleNuclearPrompt();
              } else {
                setTone(selected);
                setToneDisplay(selected);
              }
            }}
            className="w-full p-2 bg-black border border-brutalRed uppercase text-white font-mono"
          >
            <option value="">Select Your Savage</option>
            {Object.keys(toneInstructions).map(tn => (
              <option key={tn} value={tn}>{tn}</option>
            ))}
          </select>

          <input
            value={signature}
            onChange={e => setSignature(e.target.value)}
            placeholder="Sign off as"
            disabled={anonymous}
            className="w-full p-2 bg-black border border-brutalRed uppercase text-white font-mono disabled:opacity-50"
          />

          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-2 sm:space-y-0 text-white font-mono text-sm">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={e => setAnonymous(e.target.checked)}
                className="accent-brutalRed"
              />
              <span>Keep Anonymous</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={consentToShare}
                onChange={e => setConsentToShare(e.target.checked)}
                className="accent-brutalRed"
              />
              <span>Consent to share to Vault</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-brutalRed text-black font-[Anton] text-xl uppercase tracking-widest border-2 border-black hover:bg-red-600 transition-all cursor-pointer"
          >
            Generate Brutalgram
          </button>
        </form>
      </div>

      {showCreepModal && (
        <CreepShieldModal
          onClose={() => setShowCreepModal(false)}
          onConfirm={handleCreepCheckComplete}
          responses={creepCheckResponses}
          setResponses={setCreepCheckResponses}
        />
      )}
    </div>
  );
}