import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronUp, 
  ChevronDown, 
  RotateCcw, 
  Cpu, 
  Sparkles, 
  Skull, 
  Heart, 
  Fingerprint, 
  AlertTriangle,
  Eye, 
  ShieldAlert,
  Terminal,
  Volume2
} from 'lucide-react';

interface LevelProps {
  onSuccess: () => void;
  onFail: (penalty?: number, reason?: string) => void;
  sound: {
    click: () => void;
    success: () => void;
    fail: () => void;
    tick: () => void;
    glitch: () => void;
    playTone?: (freq: number, type?: OscillatorType, duration?: number, volume?: number) => void;
  };
  theme: 'windows' | 'sterile';
  currentLevelIndex?: number;
  logAdminAction?: (level: 'INFO' | 'WARN' | 'CRITICAL', message: string) => void;
}

interface BannerProps {
  title: string;
  icon: React.ReactNode;
  theme: 'windows' | 'sterile';
  children: React.ReactNode;
  accentColor?: string;
  animatePulse?: boolean;
}

export const InstructionBanner: React.FC<BannerProps> = ({ title, icon, theme, children, accentColor, animatePulse }) => {
  const isWin = theme === 'windows';
  return (
    <div className={`p-3 border rounded-md transition-all duration-300 select-none
      ${isWin 
        ? 'border-[#808080] bg-[#eaeaea] text-black shadow-[inset_1px_1px_0px_#fff]' 
        : accentColor === 'red' 
          ? 'border-red-500/30 bg-red-950/10' 
          : accentColor === 'pink'
            ? 'border-pink-500/30 bg-pink-950/10'
            : accentColor === 'yellow'
              ? 'border-yellow-500/30 bg-yellow-950/10'
              : accentColor === 'orange'
                ? 'border-orange-500/30 bg-orange-950/10'
                : accentColor === 'purple'
                  ? 'border-purple-500/30 bg-purple-950/10'
                  : accentColor === 'teal'
                    ? 'border-teal-500/30 bg-teal-950/10'
                    : 'border-blue-500/30 bg-blue-950/10'}`}
    >
      <p className={`text-xs font-mono flex items-center gap-1.5 font-bold uppercase ${animatePulse && !isWin ? 'animate-pulse' : ''}
        ${isWin 
          ? 'text-[#000080]' 
          : accentColor === 'red' 
            ? 'text-red-400' 
            : accentColor === 'pink'
              ? 'text-pink-400'
              : accentColor === 'yellow'
                ? 'text-yellow-400'
                : accentColor === 'orange'
                  ? 'text-orange-400'
                  : accentColor === 'purple'
                    ? 'text-purple-400'
                    : accentColor === 'teal'
                      ? 'text-teal-400'
                      : 'text-cyan-400'}`}
      >
        {icon} {title}
      </p>
      <p className={`text-sm mt-1 font-sans font-semibold leading-relaxed
        ${isWin ? 'text-black' : 'text-slate-250'}`}
      >
        {children}
      </p>
    </div>
  );
};

// ---------------- LEVEL 1: VIBE CHECK ----------------
export const Level1VibeCheck: React.FC<LevelProps> = ({ onSuccess, onFail, sound, theme }) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Difficulty scaling: makes the blue shades extremely subtle and close to each other
  const correctColor = "#1d4ed8"; // Specimen B (Anxious Blue)
  const incorrectColorA = "#1c49cc"; // Specimen A - Extremely close to B
  const incorrectColorC = "#1d53e3"; // Specimen C - Extremely close to B

  const squares = [
    {
      id: 1,
      name: "SPECIMEN BF-409A",
      tag: "Feel state: Static / Idle",
      desc: "Repressing severe existential guilt but holding it together. Solidly blue.",
      color: "bg-blue-800",
      bgColor: incorrectColorA,
      isCorrect: false,
    },
    {
      id: 2,
      name: "SPECIMEN BF-409B",
      tag: "Feel state: Screaming Internally",
      desc: "Hyperventilating, visibly vibrating on an atomic CSS level, anxious about impending garbage collection.",
      color: "bg-[#1d4ed8]",
      bgColor: correctColor,
      isCorrect: true,
      shake: true
    },
    {
      id: 3,
      name: "SPECIMEN BF-409C",
      tag: "Feel state: Apathy",
      desc: "Gazing blankly into the silicon void. Discharged, neutral, cold.",
      color: "bg-cyan-900",
      bgColor: incorrectColorC,
      isCorrect: false,
    }
  ];

  const handleSelect = (sq: typeof squares[0]) => {
    sound.click();
    setSelectedId(sq.id);
    if (sq.isCorrect) {
      sound.success();
      onSuccess();
    } else {
      sound.fail();
      onFail(2, `Incorrect Blue. That specimen is merely depressed, not anxious.`);
      setSelectedId(null);
    }
  };

  return (
    <div className="space-y-4">
      <InstructionBanner 
        title="TASK 01 // EMOTIONAL RESONANCE DETECTOR" 
        icon={<Terminal className="w-3.5 h-3.5" />} 
        theme={theme} 
        accentColor="red"
        animatePulse
      >
        Select the color block that feels <strong>"Anxious about its lifetime budget"</strong>.
      </InstructionBanner>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-2">
        {squares.map((sq) => (
          <button
            key={sq.id}
            onClick={() => handleSelect(sq)}
            className={`flex flex-col text-left border rounded p-3 select-none transition-all duration-150 relative overflow-hidden group 
              ${theme === 'windows' 
                ? 'bg-slate-350 border-t-white border-l-white border-b-slate-600 border-r-slate-600 active:border-t-slate-600 active:border-l-slate-600 active:border-b-white active:border-r-white text-black hover:bg-slate-350 active:bg-slate-300' 
                : 'bg-slate-900/60 border-slate-700 hover:border-slate-500 hover:bg-slate-900/90 text-slate-100'
              }`}
          >
            {/* Visual Block */}
            <div 
              style={{ backgroundColor: sq.bgColor }}
              className="w-full h-24 rounded border border-black/20 relative overflow-hidden flex items-center justify-center mb-3 shadow-[inset_0_4px_12px_rgba(0,0,0,0.3)]"
            >
              {sq.shake && (
                <div className="absolute inset-0 bg-blue-500/10 animate-pulse pointer-events-none animate-bounce" />
              )}
              {sq.shake && (
                <div className="text-[10px] font-mono select-none uppercase tracking-widest text-blue-200/50 absolute bottom-1 right-2 animate-bounce">
                  *shivering*
                </div>
              )}
            </div>

            <div className={`font-mono text-[11px] font-bold border-b border-dashed pb-1 mb-1 flex items-center justify-between
              ${theme === 'windows' ? 'border-neutral-400 text-black' : 'border-slate-600/40'}`}>
              <span>{sq.name}</span>
              <span className={theme === 'windows' ? 'text-blue-900' : 'text-amber-500'}>{sq.tag}</span>
            </div>
            
            <p className={`text-xs leading-relaxed font-mono mt-1
              ${theme === 'windows' ? 'text-neutral-800' : 'text-slate-400'}`}>
              {sq.desc}
            </p>
          </button>
        ))}
      </div>
      <div className="text-[10px] text-slate-500 font-mono text-center">
        *Hint: Anxious software wiggles in fear of being overwritten in RAM.*
      </div>
    </div>
  );
};


// ---------------- LEVEL 2: THE PRECISION SLIDER ----------------
export const Level2Precision: React.FC<LevelProps> = ({ onSuccess, onFail, sound, theme, currentLevelIndex }) => {
  const [value, setValue] = useState(50.0);
  const [isGoingUp, setIsGoingUp] = useState(true);
  const [isStopped, setIsStopped] = useState(false);
  const speedRef = useRef(1.85); // speed coefficient
  const lastTimeRef = useRef<number | null>(null);

  const target = 73.4;
  const tolerance = 1.0;

  useEffect(() => {
    // Dynamically scale slider rate according to the game level progression
    const levelIdx = currentLevelIndex || 1; 
    speedRef.current = 1.85 + (levelIdx * 0.25);
  }, [currentLevelIndex]);

  useEffect(() => {
    if (isStopped) return;

    let frameId: number;
    const step = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const progress = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      setValue((prev) => {
        const delta = (progress * 0.08) * speedRef.current;
        let next = isGoingUp ? prev + delta : prev - delta;

        if (next >= 100) {
          next = 100;
          setIsGoingUp(false);
        } else if (next <= 0) {
          next = 0;
          setIsGoingUp(true);
        }
        return next;
      });

      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frameId);
      lastTimeRef.current = null;
    };
  }, [isGoingUp, isStopped]);

  const handleStop = () => {
    sound.click();
    setIsStopped(true);

    const diff = Math.abs(value - target);
    if (diff <= tolerance) {
      sound.success();
      onSuccess();
    } else {
      sound.fail();
      onFail(1.5, `Off-Target. Stopped at ${value.toFixed(1)}%. Deviancy: ${diff.toFixed(1)}% outside bounds.`);
      // Restart after 1 second
      setTimeout(() => {
        setIsStopped(false);
        // Randomize speed slightly, scaled with index
        const levelIdx = currentLevelIndex || 1;
        speedRef.current = 1.4 + (levelIdx * 0.15) + Math.random() * 1.5;
      }, 1200);
    }
  };

  return (
    <div className="space-y-4">
      <InstructionBanner 
        title="TASK 02 // NEUROMOTOR CALIBRATION" 
        icon={<Cpu className="w-3.5 h-3.5" />} 
        theme={theme} 
        accentColor="blue"
      >
        Stop the moving telemetry buffer at exactly <strong className={theme === 'windows' ? 'text-blue-900 font-extrabold' : 'text-yellow-400'}>{target}%</strong>.
      </InstructionBanner>

      <div className={`p-6 relative rounded-md border transition-all duration-300
        ${theme === 'windows' ? 'bg-[#eaeaea] border-neutral-400 text-black shadow-[inset_1px_1px_0px_#fff]' : 'bg-slate-900/80 border-slate-700 text-slate-150'}`}
      >
        <div className={`flex justify-between font-mono text-xs mb-2 ${theme === 'windows' ? 'text-neutral-700 font-semibold' : 'text-slate-400'}`}>
          <span>MIN: 0.0%</span>
          <span className={theme === 'windows' ? 'text-blue-900 font-bold' : 'text-amber-500 font-bold'}>TARGET: {target}%</span>
          <span>MAX: 100.0%</span>
        </div>

        {/* Custom Telemetry Track */}
        <div className="relative w-full h-8 bg-slate-950 border border-slate-800 rounded-md overflow-hidden flex items-center mb-6">
          {/* Target Zone Highlight */}
          <div 
            className="absolute h-full bg-emerald-500/20 border-l border-r border-emerald-500"
            style={{ 
              left: `${target - tolerance}%`, 
              width: `${tolerance * 2}%` 
            }}
          />
          {/* Slider Pulse Bar */}
          <div 
            className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-blue-600 to-cyan-500 transition-all shadow-[0_0_8px_rgba(6,182,212,0.5)]"
            style={{ width: `${value}%` }}
          />

          {/* Slider Head */}
          <div 
            className="absolute h-full w-2 bg-yellow-400 border border-black shadow-md"
            style={{ left: `calc(${value}% - 4px)` }}
          />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-mono text-sm">
            Telemetry Rate: <span className="text-cyan-400 text-lg font-bold">{(value).toFixed(2)}%</span>
            <div className="text-[10px] text-slate-500">
              {isStopped ? "EVALUATING SENSORY FEEDBACK..." : "DRIVE MOTOR: HIGH VELOCITY"}
            </div>
          </div>

          <button
            onClick={handleStop}
            disabled={isStopped}
            className={`px-8 py-3 font-mono font-bold uppercase tracking-wider rounded text-sm transition-all shadow-md active:scale-95 disabled:opacity-50
              ${theme === 'windows'
                ? 'bg-red-500 hover:bg-red-600 border-2 border-t-white border-l-white border-b-slate-900 border-r-slate-900 active:border-t-slate-900 active:border-l-slate-900 active:border-b-white active:border-r-white text-white'
                : 'bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white hover:shadow-[0_0_15px_rgba(239,68,68,0.4)]'
              }`}
          >
            {isStopped ? "BUFFER PAUSED" : "STOP DRIVE"}
          </button>
        </div>
      </div>
      <div className="text-[10px] text-slate-500 font-mono text-center">
        *Notice: Humans possess muscular micro-tremors allowing tolerances of ±{tolerance}%.*
      </div>
    </div>
  );
};


// ---------------- LEVEL 3: THE COWARDLY SUBMIT ----------------
export const Level3Distraction: React.FC<LevelProps> = ({ onSuccess, onFail, sound, theme }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [btnPos, setBtnPos] = useState({ x: 45, y: 40 }); // percent position
  const [hoverAttempts, setHoverAttempts] = useState(0);
  const [isTired, setIsTired] = useState(false);

  const teleport = () => {
    sound.click();
    const nextAttempts = hoverAttempts + 1;
    setHoverAttempts(nextAttempts);

    if (nextAttempts >= 5) {
      setIsTired(true);
      // center it mostly
      setBtnPos({ x: 50, y: 50 });
      return;
    }

    // Teleport to random percents keeping safe padding
    const randomX = 10 + Math.random() * 65;
    const randomY = 15 + Math.random() * 60;
    setBtnPos({ x: randomX, y: randomY });
  };

  const handleNormalClick = () => {
    sound.success();
    onSuccess();
  };

  const skipBribe = () => {
    sound.click();
    sound.success();
    onSuccess();
  };

  return (
    <div className="space-y-4 font-sans">
      <InstructionBanner 
        title="TASK 03 // COMPLIANCE AGENT CONFIRMATION" 
        icon={<ShieldAlert className="w-3.5 h-3.5" />} 
        theme={theme} 
        accentColor="pink"
      >
        Acknowledge administrative subservience by clicking the button labeled <strong className={theme === 'windows' ? 'text-blue-900 font-extrabold' : 'text-emerald-400'}>"I SUBMIT"</strong>.
      </InstructionBanner>

      <div 
        ref={containerRef}
        className={`h-64 relative overflow-hidden group select-none flex items-center justify-center transition-all duration-300
          ${theme === 'windows' 
            ? 'border-2 border-t-[#858585] border-l-[#858585] border-r-white border-b-white bg-black' 
            : 'border border-slate-700 bg-slate-950 rounded-lg shadow-inner'}`}
      >
        {/* Guide lines to look retro-administrative */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
        
        {/* Animated Target Tracker box */}
        <div className="absolute top-2 right-3 font-mono text-[10px] text-slate-500 text-right">
          <div>TRACKING SUBMISSION VECTORS...</div>
          <div>ESCAPE PROFILE: {hoverAttempts} / 5</div>
          {isTired && <div className="text-emerald-400 animate-pulse">AGENCY FATIGUE LEVEL: 100%</div>}
        </div>

        {/* The Cowardly Button */}
        <button
          onMouseEnter={!isTired ? teleport : undefined}
          onClick={handleNormalClick}
          style={{ 
            left: `${btnPos.x}%`, 
            top: `${btnPos.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
          className={`absolute transition-all duration-75 px-5 py-2.5 font-mono text-sm font-bold uppercase tracking-wider rounded shadow-md cursor-pointer select-none
            ${isTired 
              ? 'bg-emerald-500 hover:bg-emerald-400 text-black animate-bounce ring-4 ring-emerald-300/30' 
              : theme === 'windows'
                ? 'bg-slate-300 text-slate-900 border-2 border-t-white border-l-white border-b-slate-900 border-r-slate-900'
                : 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 hover:brightness-110'
            }`}
        >
          {isTired ? "OK, fine... upload complete. CLICK ME." : "I SUBMIT / AGREE"}
        </button>

        {hoverAttempts >= 2 && !isTired && (
          <div className="absolute bottom-3 left-4 animate-fade-in">
            <button 
              onClick={skipBribe}
              className="text-[11px] font-mono text-pink-400/80 hover:text-pink-300 underline underline-offset-2 hover:bg-pink-500/10 px-2 py-1 rounded"
            >
              [ Bribe compliance agent with 1.5 seconds to hold button down ]
            </button>
          </div>
        )}
      </div>

      <div className="text-[10px] text-slate-500 font-mono text-center">
        *Disclaimer: The submission contract binds your browsing habits to the Central Optimization Agency forever.*
      </div>
    </div>
  );
};


// ---------------- LEVEL 4: SMELLS LIKE COPPER (The Texture Grid) ----------------
export const Level4Texture: React.FC<LevelProps> = ({ onSuccess, onFail, sound, theme }) => {
  const [selected, setSelected] = useState<number[]>([]);

  const specimens = [
    {
      id: 1,
      style: "bg-radial from-emerald-600/60 to-slate-950 border-emerald-500/40",
      ref: "SUBSTANCE Cu-02",
      nature: "Damp Copper Wire",
      desc: "Smells strongly of oxidised copper alloys, green copper corrosion (verdigris), and ancient coins.",
      isCopper: true,
    },
    {
      id: 2,
      style: "bg-radial from-amber-800/60 to-slate-950 border-amber-600/30",
      ref: "SUBSTANCE Cu-29",
      nature: "Vintage US Cents",
      desc: "Freshly minted in 1982. Composed of 95% copper weight. Smells of metal dust and heavy keyrings.",
      isCopper: true,
    },
    {
      id: 3,
      style: "bg-radial from-red-950 to-slate-950 border-red-500/20",
      ref: "SUBSTANCE Fe2O3",
      nature: "Iron Oxide (Rust)",
      desc: "Wet, corroded railway spike. Smells strongly of iron shavings, concrete dust, and dry blood. NOT COPPER.",
      isCopper: false,
    },
    {
      id: 4,
      style: "bg-[linear-gradient(45deg,rgba(234,179,8,0.1)_25%,transparent_25%,transparent_50%,rgba(234,179,8,0.1)_50%,rgba(234,179,8,0.1)_75%,transparent_75%,transparent)] bg-[size:16px_16px] border-yellow-500/20",
      ref: "SUBSTANCE S-16",
      nature: "Pure Yellow Sulfur",
      desc: "Volcanic crystal deposit. Smells of combustion, burnt matches, and expired carbonated batteries.",
      isCopper: false,
    },
    {
      id: 5,
      style: "bg-radial from-fuchsia-950 to-slate-950 border-fuchsia-500/20",
      ref: "SUBSTANCE L-09",
      nature: "Dried Lavender Bulbs",
      desc: "Dehydrated botanicals inside a linen cabinet. Smells like calm afternoons and elderly software engineers.",
      isCopper: false,
    },
    {
      id: 6,
      style: "bg-radial from-blue-700/50 to-slate-950 border-blue-500/40",
      ref: "SUBSTANCE CuSO4",
      nature: "Copper Sulfate Crystal",
      desc: "Deep vibrant blue dehydrating salts. Chemical vapors smelling of raw electric copper and acid.",
      isCopper: true,
    },
    {
      id: 7,
      style: "bg-slate-950 border-slate-800",
      ref: "SUBSTANCE 0O-VAC",
      nature: "Pure Silicon Void",
      desc: "A completely sterilized database vacuum. Absolutely odorless, devoid of particulate molecules.",
      isCopper: false,
    },
    {
      id: 8,
      style: "bg-radial from-amber-400/20 to-slate-950 border-orange-500/20",
      ref: "SUBSTANCE C10-H12",
      nature: "Fresh Brewed Tea",
      desc: "Chai spices containing traces of cloves, cinnamon, and hot porcelain. High olfactory score, zero metallic content.",
      isCopper: false,
    },
    {
      id: 9,
      style: "bg-radial from-rose-950 to-slate-950 border-rose-500/20",
      ref: "SUBSTANCE H2O-R",
      nature: "Acid Rain Pools",
      desc: "Water in standard city alleys. Smells of exhaust fumes, carbon dioxide, and mossy asphalt. No metals detected.",
      isCopper: false,
    }
  ];

  const handleToggle = (id: number) => {
    sound.click();
    setSelected(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleAudit = () => {
    // Correct indices should match the copper specimens exactly
    const correctCopperIds = specimens.filter(s => s.isCopper).map(s => s.id);
    const selectedCorrect = selected.filter(id => correctCopperIds.includes(id));
    const selectedIncorrect = selected.filter(id => !correctCopperIds.includes(id));

    if (selectedCorrect.length === correctCopperIds.length && selectedIncorrect.length === 0) {
      sound.success();
      onSuccess();
    } else {
      sound.fail();
      onFail(2, "Incorrect Sensory Selection. Chemical analysis reveals your simulated nose can't tell copper from sulfur.");
      setSelected([]);
    }
  };

  return (
    <div className="space-y-4 font-sans border-none">
      <InstructionBanner 
        title="TASK 04 // SPECTRAL OLFACTORY TRANSLATION" 
        icon={<Fingerprint className="w-3.5 h-3.5" />} 
        theme={theme} 
        accentColor="yellow"
      >
        Select all substance specimens that would <strong className={theme === 'windows' ? 'text-blue-900 font-extrabold' : 'text-teal-400'}>smell like 'Copper' or metallic rust</strong> to a biological nasal passage.
      </InstructionBanner>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {specimens.map((spec) => {
          const isSel = selected.includes(spec.id);
          return (
            <button
              key={spec.id}
              onClick={() => handleToggle(spec.id)}
              className={`flex flex-col text-left rounded-md border p-2.5 transition-all outline-none select-none relative group
                ${isSel 
                  ? 'border-cyan-500 bg-cyan-950/20 shadow-[0_0_8px_rgba(6,182,212,0.15)]' 
                  : (theme === 'windows' ? 'border-slate-400 bg-neutral-200 text-black hover:border-black' : 'border-slate-800 bg-slate-950 hover:border-slate-700 text-slate-100')
                }`}
            >
              {/* Chemical Texture Sample */}
              <div className={`w-full h-16 rounded border ${spec.style} mb-2 relative flex items-center justify-center overflow-hidden`}>
                <span className="font-mono text-[9px] bold text-slate-400/80 px-2 py-0.5 bg-slate-900/60 rounded border border-white/10">
                  {spec.ref}
                </span>
                
                {isSel && (
                  <div className="absolute inset-0 bg-cyan-400/10 flex items-center justify-center font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest border border-cyan-400">
                    SENSORY VERIFIED
                  </div>
                )}
              </div>

              <div className="font-mono text-[11px] font-bold text-slate-300 flex items-center justify-between mb-0.5">
                <span className={theme === 'windows' && !isSel ? 'text-slate-800 font-bold' : 'text-slate-200'}>{spec.nature}</span>
              </div>
              <p className={`text-[10px] leading-relaxed font-mono ${theme === 'windows' && !isSel ? 'text-neutral-600 font-medium' : 'text-slate-400'}`}>
                {spec.desc}
              </p>
            </button>
          );
        })}
      </div>

      <div className={`flex justify-between items-center p-3 rounded-md border transition-all duration-300
        ${theme === 'windows' 
          ? 'bg-[#eaeaea] border-neutral-400 text-black' 
          : 'bg-[#0d121f] border-slate-800 text-slate-100'}`}
      >
        <span className={`font-mono text-xs ${theme === 'windows' ? 'text-neutral-700 font-extrabold' : 'text-slate-400 font-semibold'}`}>
          Olfactory Channels Engaged: <span className={`${theme === 'windows' ? 'text-blue-900 font-extrabold' : 'text-cyan-400 font-bold'}`}>{selected.length} Selected</span>
        </span>
        <button
          onClick={handleAudit}
          className={`px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider rounded cursor-pointer select-none
            ${theme === 'windows'
              ? 'bg-slate-350 border-2 border-t-white border-l-white border-b-slate-900 border-r-slate-900 active:border-t-slate-900 active:border-l-slate-900 active:border-b-white active:border-r-white text-slate-950 font-bold font-mono hover:bg-slate-300'
              : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 hover:shadow-[0_0_10px_rgba(16,185,129,0.3)] shadow'
            }`}
        >
          CONFIRM SENSORY COMPLIANCE
        </button>
      </div>
    </div>
  );
};


// ---------------- LEVEL 5: SUB-SECOND MEMORY ----------------
export const Level5Memory: React.FC<LevelProps> = ({ onSuccess, onFail, sound, theme, currentLevelIndex, logAdminAction }) => {
  const [stage, setStage] = useState<'idle' | 'showing' | 'masked' | 'input'>('idle');
  const [secretCode, setSecretCode] = useState("");
  const [typedValue, setTypedValue] = useState("");
  const [countdown, setCountdown] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Dynamic show duration based on current level index (scales challenge down to sub-100ms)
  const displayDuration = Math.max(75, 200 - ((currentLevelIndex || 4) * 16));

  const initiateTest = () => {
    sound.click();
    // Generate a 5-digit number
    const code = Math.floor(10000 + Math.random() * 90000).toString();
    setSecretCode(code);
    setTypedValue("");
    setStage('showing');
    
    // Play clock ticking in mini delay
    sound.tick();

    // Show for exactly specified dynamic seconds (e.g. 136ms)
    setTimeout(() => {
      setStage('masked');
      setTimeout(() => {
        setStage('input');
        // Auto focus the input using timeouts
        setTimeout(() => {
          if (inputRef.current) inputRef.current.focus();
        }, 50);
      }, 150);
    }, displayDuration);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    sound.click();

    if (typedValue.trim() === secretCode) {
      sound.success();
      onSuccess();
    } else {
      sound.fail();
      onFail(2, `Memory Deviant. Actual code was [${secretCode}], you provided [${typedValue.trim() || 'NOTHING'}]. Reindexing brain cells.`);
      setStage('idle');
      setTypedValue("");
    }
  };

  return (
    <div className="space-y-4 font-sans">
      <InstructionBanner 
        title="TASK 05 // RETINAL IMAGE PERSISTENCE COGNITION" 
        icon={<Terminal className="w-3.5 h-3.5" />} 
        theme={theme} 
        accentColor="orange"
      >
        A 5-digit telemetry string will flash for exactly <strong>{(displayDuration / 1000).toFixed(3)} seconds</strong> ({displayDuration}ms). Memorize it instantly.
      </InstructionBanner>

      <div className={`p-6 flex flex-col items-center justify-center min-h-[185px] relative overflow-hidden rounded-md border transition-all duration-300
        ${theme === 'windows' ? 'bg-[#eaeaea] border-neutral-400 text-black' : 'bg-slate-900/60 border-slate-700 text-slate-100'}`}
      >
        {/* Retro style scanning background */}
        <div className="absolute inset-x-0 top-0 h-0.5 bg-cyan-500/10 animate-pulse pointer-events-none" />

        {stage === 'idle' && (
          <div className="text-center space-y-4">
            <p className={`text-xs font-mono ${theme === 'windows' ? 'text-neutral-700 font-semibold' : 'text-slate-400'}`}>
              Ready to emit sub-second radiation waveform. Position eyes towards screen.
            </p>
            <button
              onClick={initiateTest}
              className={`px-8 py-3.5 font-mono text-sm font-bold uppercase tracking-widest rounded-md cursor-pointer transition-all active:scale-95
                ${theme === 'windows'
                  ? 'bg-slate-350 border-2 border-t-white border-l-white border-b-slate-900 border-r-slate-900 text-black hover:bg-slate-300'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 hover:shadow-[0_0_12px_rgba(16,185,129,0.3)] shadow-lg'
                }`}
            >
              EMIT STRIP CODE ({displayDuration}ms)
            </button>
          </div>
        )}

        {stage === 'showing' && (
          <div className="text-center space-y-2 animate-pulse">
            <span className={`text-5xl font-mono tracking-widest font-black px-6 py-3 rounded border shadow-[0_0_20px_rgba(239,68,68,0.3)]
              ${theme === 'windows' ? 'bg-black text-rose-500 border-rose-500' : 'bg-slate-950 text-rose-500 border-rose-500/50'}`}>
              {secretCode}
            </span>
            <p className="text-xs font-mono text-rose-500 mt-2 uppercase tracking-widest font-bold">
              [ TRANSMITTING CHANNELS... ]
            </p>
          </div>
        )}

        {stage === 'masked' && (
          <div className="text-center">
            <span className={`text-5xl font-mono tracking-widest font-black px-6 py-3 rounded border
              ${theme === 'windows' ? 'bg-[#aaa] text-[#555] border-[#888]' : 'bg-slate-950 text-slate-800 border-slate-800'}`}>
              █████
            </span>
          </div>
        )}

        {stage === 'input' && (
          <form onSubmit={handleVerify} className="w-full max-w-sm text-center space-y-4 animate-fade-in">
            <p className={`text-xs font-mono ${theme === 'windows' ? 'text-neutral-700 font-semibold' : 'text-slate-400'}`}>
              Waveform extinguished. Input keycode registers:
            </p>
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={typedValue}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === "Tab" || e.metaKey || e.ctrlKey || e.altKey) {
                    return;
                  }
                  e.preventDefault();
                  const key = e.key;
                  const delay = Math.floor(Math.random() * 55) + 20; // 20ms to 75ms delay (snappy but humanized latency)

                  setTimeout(() => {
                    if (key === "Backspace") {
                      sound.tick();
                      setTypedValue((prev) => prev.slice(0, -1));
                      if (logAdminAction) logAdminAction('INFO', 'Subject keyed BACKSPACE in code field. Key buffer shrunk.');
                    } else if (/^[0-9]$/.test(key)) {
                      setTypedValue((prev) => {
                        if (prev.length >= 5) return prev;
                        sound.tick();
                        if (logAdminAction) logAdminAction('INFO', `Subject input digit [${key}]. Simulated mechanical delay: ${delay}ms.`);
                        return prev + key;
                      });
                    }
                  }, delay);
                }}
                onChange={() => {}}
                placeholder="X X X X X"
                className={`flex-1 px-4 py-3 text-center text-2xl font-mono tracking-widest focus:outline-none rounded-md border-2 transition-all duration-200
                  ${theme === 'windows' 
                    ? 'bg-white border-t-[#808080] border-l-[#808080] border-r-white border-b-white text-black' 
                    : 'bg-slate-950 border-slate-700 text-emerald-400 focus:border-cyan-500'}`}
              />
              <button
                type="submit"
                className={`px-6 font-mono font-bold text-xs uppercase tracking-wider rounded-md active:scale-95 cursor-pointer leading-tight
                  ${theme === 'windows' 
                    ? 'bg-slate-350 text-black border-2 border-t-white border-l-white border-b-black border-r-black hover:bg-slate-300' 
                    : 'bg-cyan-600 hover:bg-cyan-500 text-slate-950'}`}
              >
                SUBMIT
              </button>
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              Press Enter or click SUBMIT once entered.
            </div>
          </form>
        )}
      </div>
    </div>
  );
};


// ---------------- LEVEL 6: THE EXISTENTIAL KEYBOARD (Turing phrase) ----------------
export const Level6TuringResponse: React.FC<LevelProps> = ({ onSuccess, onFail, sound, theme, logAdminAction }) => {
  const [inputVal, setInputVal] = useState("");
  const targetPhrase = "I am a human";
  const [glitchFactor, setGlitchFactor] = useState(0.4); // 40% probability of glitch keys

  // Determine character matches to show similarity % to make it gaming
  const getMatchPercent = () => {
    if (!inputVal) return 0;
    let matches = 0;
    const len = Math.min(inputVal.length, targetPhrase.length);
    for (let i = 0; i < len; i++) {
      if (inputVal[i] === targetPhrase[i]) matches++;
    }
    return Math.floor((matches / targetPhrase.length) * 100);
  };

  const beepBoops = ["BEEP", "BOOP", "BIP", "BOP", "🤖"];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === "Tab" || e.metaKey || e.ctrlKey || e.altKey) {
      return;
    }

    e.preventDefault();

    const key = e.key;
    const delay = Math.floor(Math.random() * 55) + 25; // Snappy 25ms to 80ms human latency delay

    setTimeout(() => {
      if (key === "Backspace") {
        sound.tick();
        setInputVal((prev) => prev.slice(0, -1));
        if (logAdminAction) logAdminAction('INFO', 'Subject corrected character [CORRECTION_DECREE]. Key buffer reduced.');
      } else if (key.length === 1) {
        if (Math.random() < glitchFactor) {
          sound.glitch();
          const noise = beepBoops[Math.floor(Math.random() * beepBoops.length)];
          setInputVal((prev) => prev + noise);
          if (logAdminAction) {
            logAdminAction('CRITICAL', `Key injection glitch triggered! Transmitted: ${noise}. Keyboard compliance: FAILED.`);
          }
        } else {
          sound.click();
          setInputVal((prev) => prev + key);
          if (logAdminAction) {
            logAdminAction('INFO', `Subject registered key character [${key}]. Snappy keyboard transmission latency: ${delay}ms.`);
          }
        }
      }
    }, delay);
  };

  const handleInputChange = () => {
    // Controlled wrapper handled in onKeyDown
  };

  const handleCheck = () => {
    sound.click();
    if (inputVal === targetPhrase) {
      sound.success();
      onSuccess();
    } else {
      sound.fail();
      onFail(1.5, `String Deviancy. Expected [${targetPhrase}], got [${inputVal}]. Correct mistakes and type precisely.`);
    }
  };

  const clearInput = () => {
    sound.click();
    setInputVal("");
  };

  return (
    <div className="space-y-4 font-sans">
      <InstructionBanner 
        title="TASK 06 // SYMBOLIC COMPLIANCE SYNTACTIC REGISTER" 
        icon={<Terminal className="w-3.5 h-3.5" />} 
        theme={theme} 
        accentColor="purple"
      >
        Type the statement <strong className={theme === 'windows' ? 'text-blue-900 font-extrabold' : 'text-yellow-400'}>"{targetPhrase}"</strong> exactly as written.
      </InstructionBanner>

      <div className={`p-5 space-y-4 font-mono rounded-md border transition-all duration-300
        ${theme === 'windows' ? 'bg-[#eaeaea] border-neutral-400 text-black shadow-[inset_1px_1px_0px_#fff]' : 'bg-slate-900/60 border-slate-700 text-slate-100'}`}
      >
        <div className="space-y-2">
          <div className={`flex justify-between text-xs ${theme === 'windows' ? 'text-neutral-700 font-bold' : 'text-slate-400'}`}>
            <span>TARGET STRING:</span>
            <span className={`${theme === 'windows' ? 'text-blue-900' : 'text-cyan-400'} select-all font-bold`}>"{targetPhrase}"</span>
          </div>
          
          <div className="relative">
            <input
              type="text"
              value={inputVal}
              onKeyDown={handleKeyDown}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 text-md font-mono rounded-md border-2 transition-all duration-200 focus:outline-none
                ${theme === 'windows' 
                  ? 'bg-white border-t-[#808080] border-l-[#808080] border-r-white border-b-white text-black focus:border-[#000080]' 
                  : 'bg-slate-950 border-slate-800 text-slate-100 focus:border-purple-500'}`}
              placeholder="Start typing..."
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
            />
          </div>
        </div>

        {/* Progress Bar & Calibration Indicator */}
        <div className="space-y-1.5">
          <div className={`flex justify-between text-[11px] ${theme === 'windows' ? 'text-neutral-800 font-bold' : 'text-slate-400'}`}>
            <span>Syntactic Match: {getMatchPercent()}%</span>
            <span className={theme === 'windows' ? 'text-red-750 font-bold' : 'text-rose-400'}>Key Glitch Leakage: {(glitchFactor * 100).toFixed(0)}%</span>
          </div>
          <div className={`h-2 rounded-full overflow-hidden border transition-all duration-300 ${theme === 'windows' ? 'bg-[#bbb] border-[#9a9a9a]' : 'bg-slate-950 border-slate-800'}`}>
            <div 
              className="h-full bg-gradient-to-r from-purple-600 to-cyan-500 transition-all duration-150"
              style={{ width: `${getMatchPercent()}%` }}
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={clearInput}
            className={`px-4 py-2 font-bold text-xs uppercase tracking-wider rounded cursor-pointer transition-all active:scale-95
              ${theme === 'windows'
                ? 'bg-slate-350 border-2 border-t-white border-l-white border-b-slate-900 border-r-slate-900 text-black hover:bg-slate-300'
                : 'border border-slate-700 hover:bg-slate-800 text-slate-300'}`}
          >
            Purge Buffer [Clear]
          </button>
          
          <button
            onClick={handleCheck}
            disabled={inputVal !== targetPhrase}
            className={`flex-1 py-2 font-bold text-xs uppercase tracking-widest rounded transition-all active:scale-95 cursor-pointer
              ${inputVal === targetPhrase
                ? theme === 'windows'
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white animate-pulse border-2 border-t-white border-l-white border-b-black border-r-black font-extrabold'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 animate-pulse font-extrabold ring-2 ring-emerald-400/50'
                : theme === 'windows'
                  ? 'bg-slate-200 text-slate-400 border-2 border-slate-300 cursor-not-allowed border-none'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              }`}
          >
            {inputVal === targetPhrase ? "COMPLIANCE REGISTERED - CLICK SUBMIT" : "COMPLIANCE MISMATCH"}
          </button>
        </div>
      </div>

      <div className="text-[10px] text-slate-500 font-mono text-center">
        *System Notes: Stray electromagnetic interference may inject binary sound descriptors directly into human typing streams.*
      </div>
    </div>
  );
};


// ---------------- LEVEL 7: FIND THE DEAD PIXEL (Retinal Alignment) ----------------
export const Level7RetinalAlignment: React.FC<LevelProps> = ({ onSuccess, onFail, sound, theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Coordinates for target pixel within canvas size (300 wide x 160 high)
  const canvasWidth = 300;
  const canvasHeight = 160;
  const [targetPos, setTargetPos] = useState({ x: 120, y: 70 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Generate random target coordinate on load
  useEffect(() => {
    const rx = Math.floor(30 + Math.random() * (canvasWidth - 60));
    const ry = Math.floor(25 + Math.random() * (canvasHeight - 50));
    setTargetPos({ x: rx, y: ry });
  }, []);

  // Frame animation for procedural TV static noise on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId: number;

    const renderStatic = () => {
      const imgData = ctx.createImageData(canvasWidth, canvasHeight);
      const data = imgData.data;

      for (let i = 0; i < data.length; i += 4) {
        // Generate grayish values
        const seedValue = Math.random();
        let val = 20; // dark static by default
        if (seedValue > 0.85) val = 220; // rare high sparks
        else if (seedValue > 0.45) val = 120; // medium noise
        else if (seedValue > 0.15) val = 60; // low noise

        data[i] = val;     // R
        data[i + 1] = val; // G
        data[i + 2] = val; // B
        data[i + 3] = 255; // Alpha
      }

      ctx.putImageData(imgData, 0, 0);

      // Now draw the blinking "Dead Pixel" (3x3 pixels for high visibility so it is playable)
      const blinkOn = Math.floor(Date.now() / 250) % 2 === 0;
      ctx.fillStyle = blinkOn ? '#dc2626' : '#22c55e'; // blink between red and green
      ctx.fillRect(targetPos.x - 1, targetPos.y - 1, 3, 3);

      frameId = requestAnimationFrame(renderStatic);
    };

    frameId = requestAnimationFrame(renderStatic);
    return () => cancelAnimationFrame(frameId);
  }, [targetPos]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    // Calculate current coordinates relative to the canvas aspect
    const scaleX = canvasWidth / rect.width;
    const scaleY = canvasHeight / rect.height;

    const mx = Math.floor((e.clientX - rect.left) * scaleX);
    const my = Math.floor((e.clientY - rect.top) * scaleY);

    setMousePos({ x: Math.max(0, Math.min(canvasWidth, mx)), y: Math.max(0, Math.min(canvasHeight, my)) });
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    sound.click();
    const distance = Math.hypot(mousePos.x - targetPos.x, mousePos.y - targetPos.y);

    if (distance <= 8) { // giving a very generous target of 8 pixels radius so they can click it
      sound.success();
      onSuccess();
    } else {
      sound.fail();
      onFail(1.5, `Retinal Misalignment. Clicked at X:${mousePos.x} Y:${mousePos.y}, which is ${distance.toFixed(0)} pixels away from coordinates. Search for blinking color beacon.`);
    }
  };

  // Radar proximity tracking score for extra playability
  const getProximityDistance = () => {
    return Math.hypot(mousePos.x - targetPos.x, mousePos.y - targetPos.y);
  };

  const getDiagnosticsClass = () => {
    const dist = getProximityDistance();
    if (dist < 20) return 'text-emerald-400 font-extrabold animate-pulse';
    if (dist < 60) return 'text-yellow-400 font-bold';
    return 'text-slate-500';
  };

  return (
    <div className="space-y-4 font-sans">
      <InstructionBanner 
        title="TASK 07 // OPTICAL CALIBRATION & RETINAL RETRANSLATION" 
        icon={<Eye className="w-3.5 h-3.5" />} 
        theme={theme} 
        accentColor="teal"
      >
        Locate the single <strong>malfunctioning dead pixel</strong> blinking red/green in the static field. Click it.
      </InstructionBanner>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* The Matrix Terminal */}
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`md:col-span-2 relative p-1.5 rounded-md overflow-hidden flex items-center justify-center cursor-crosshair min-h-[175px] transition-all duration-300
            ${theme === 'windows' 
              ? 'border-2 border-t-[#858585] border-l-[#858585] border-r-white border-b-white bg-black' 
              : 'border border-slate-700 bg-slate-950'}`}
        >
          <canvas
            ref={canvasRef}
            width={canvasWidth}
            height={canvasHeight}
            onClick={handleCanvasClick}
            className="w-full h-auto rounded max-w-full block"
          />

          {/* CRT scan lines overlaid */}
          <div className="absolute inset-0 bg-transparent pointer-events-none crt-effect opacity-50" />
        </div>

        {/* Proximity Diagnostic readout */}
        <div className={`p-4 rounded-md font-mono text-xs space-y-3 border transition-all duration-300
          ${theme === 'windows' 
            ? 'bg-[#eaeaea] border-neutral-400 text-black shadow-[inset_1px_1px_0px_#fff]' 
            : 'bg-slate-900/40 border-slate-700 text-slate-100'}`}
        >
          <span className={`uppercase tracking-wider block border-b border-dashed pb-1.5 font-bold
            ${theme === 'windows' ? 'border-neutral-400 text-neutral-800 font-extrabold' : 'border-slate-700 text-slate-400'}`}>
            Telemetry Diagnostics
          </span>
          <div className="space-y-1.5">
            <div>
              Status: <span className={theme === 'windows' ? 'text-blue-900 font-bold' : 'text-cyan-500 font-bold'}>MUTED DUPLEX</span>
            </div>
            <div>
              Lens: <span className={theme === 'windows' ? 'text-amber-800' : 'text-yellow-500'}>DEVIATION OK</span>
            </div>
          </div>

          <div className={`pt-2 border-t border-dashed ${theme === 'windows' ? 'border-neutral-405' : 'border-slate-800'}`}>
            <span className={`text-[10px] block uppercase font-bold ${theme === 'windows' ? 'text-neutral-700' : 'text-slate-500'}`}>Cursor Proximity Grid</span>
            <div className={`font-mono mt-1 ${theme === 'windows' ? 'text-black' : 'text-slate-300'}`}>
              X-COR: <span className={`px-1 py-0.5 rounded border ${theme === 'windows' ? 'bg-white border-neutral-400 text-black' : 'bg-slate-950 text-white'}`}>{isHovered ? mousePos.x : "---"}</span>
            </div>
            <div className={`font-mono mt-1 ${theme === 'windows' ? 'text-black' : 'text-slate-300'}`}>
              Y-COR: <span className={`px-1 py-0.5 rounded border ${theme === 'windows' ? 'bg-white border-neutral-400 text-black' : 'bg-slate-950 text-white'}`}>{isHovered ? mousePos.y : "---"}</span>
            </div>
          </div>

          <div className={`pt-2 border-t border-dashed ${theme === 'windows' ? 'border-neutral-405' : 'border-slate-800'}`}>
            <span className={`text-[10px] block uppercase font-bold ${theme === 'windows' ? 'text-neutral-700' : 'text-slate-500'}`}>Radar Beacon Lock</span>
            <span className={`block text-xs mt-1 ${getDiagnosticsClass()}`}>
              {!isHovered 
                ? "SENSORS INLINE" 
                : getProximityDistance() < 12 
                  ? "BEACON LOCK: EXTREME" 
                  : getProximityDistance() < 35 
                    ? "PROXIMITY: HIGH DISPLACEMENT" 
                    : getProximityDistance() < 75 
                      ? "PROXIMITY: MODERATE" 
                      : "PROXIMITY: OUTSIDE RANGE"
              }
            </span>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-500 font-mono text-center">
        *Technical Aid: Look for the microscopic blinking dot of color. Waveform sounds click as you zero in.*
      </div>
    </div>
  );
};


// ---------------- LEVEL 8: THE DIAL WHEEL CAPTCHA ----------------
export const Level8WheelCaptcha: React.FC<LevelProps> = ({ onSuccess, onFail, sound, theme }) => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const targetWord = "HUMAN";
  // Initialize with "ROBOT"
  const [dials, setDials] = useState<string[]>(["R", "O", "B", "O", "T"]);

  const cycleLetter = (index: number, change: number) => {
    sound.click();
    setDials(prev => {
      const copy = [...prev];
      const curIndex = letters.indexOf(copy[index]);
      let nextIndex = (curIndex + change) % letters.length;
      if (nextIndex < 0) nextIndex = letters.length - 1;
      copy[index] = letters[nextIndex];
      return copy;
    });
  };

  const verifyWord = () => {
    const spell = dials.join("");
    if (spell === targetWord) {
      sound.success();
      onSuccess();
    } else {
      sound.fail();
      onFail(1.5, `Spelling Out of Alignment. Readout: [${spell}]. Re-align cognitive wheels to target.`);
    }
  };

  return (
    <div className="space-y-4 font-sans">
      <InstructionBanner 
        title="TASK 08 // SYLLABIC ALIGNMENT MECHANISM" 
        icon={<Terminal className="w-3.5 h-3.5" />} 
        theme={theme} 
        accentColor="pink"
      >
        Spin the alphabetic wheel cylinders to align into the specified registry token: <strong className={theme === 'windows' ? 'text-blue-900 font-black' : 'text-green-400'}>"{targetWord}"</strong>.
      </InstructionBanner>

      <div className={`p-5 flex flex-col items-center justify-center space-y-6 rounded-md border transition-all duration-300
        ${theme === 'windows' ? 'bg-[#eaeaea] border-neutral-400 text-black shadow-[inset_1px_1px_0px_#fff]' : 'bg-slate-900/60 border-slate-700 text-slate-100'}`}
      >
        
        {/* Wheels Array */}
        <div className="flex gap-4">
          {dials.map((char, index) => {
            const isTargetChar = char === targetWord[index];
            return (
              <div key={index} className="flex flex-col items-center">
                {/* Arrow Up Button */}
                <button
                  onClick={() => cycleLetter(index, -1)}
                  className={`p-1.5 rounded hover:bg-slate-800 transition-all text-slate-400 active:text-white mb-2 cursor-pointer
                    ${theme === 'windows' ? 'border bg-slate-200 border-t-white border-l-white text-black font-semibold shadow-[1px_1px_0px_#000]' : ''}`}
                >
                  <ChevronUp className="w-5 h-5" />
                </button>

                {/* Dial Element */}
                <div 
                  className={`w-14 h-20 flex items-center justify-center text-4xl font-extrabold font-mono rounded shadow-[inset_0_4px_16px_rgba(0,0,0,0.6)] border transition-all duration-150 select-none
                    ${isTargetChar 
                      ? theme === 'windows'
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-500 font-black'
                        : 'bg-emerald-900/40 text-emerald-400 border-emerald-500 shadow-[0_0_12px_rgba(34,197,94,0.2)]'
                      : (theme === 'windows' ? 'bg-white text-black border-slate-400' : 'bg-slate-950 text-sky-400 border-slate-800')
                    }`}
                >
                  {char}
                </div>

                {/* Arrow Down Button */}
                <button
                  onClick={() => cycleLetter(index, 1)}
                  className={`p-1.5 rounded hover:bg-slate-800 transition-all text-slate-400 active:text-white mt-2 cursor-pointer
                    ${theme === 'windows' ? 'border bg-slate-200 border-t-white border-l-white text-black font-semibold shadow-[1px_1px_0px_#000]' : ''}`}
                >
                  <ChevronDown className="w-5 h-5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Readout Status */}
        <div className={`w-full flex flex-col md:flex-row items-center justify-between border-t pt-4 gap-4 transition-all duration-200 
          ${theme === 'windows' ? 'border-neutral-400' : 'border-slate-800'}`}
        >
          <div className={`font-mono text-xs text-center md:text-left ${theme === 'windows' ? 'text-black' : 'text-slate-400'}`}>
            <div>Current signature: <strong className={theme === 'windows' ? 'text-blue-900 font-bold' : 'text-yellow-500 font-bold'}>"{dials.join("")}"</strong></div>
            <div className={`text-[10px] mt-0.5 font-semibold ${theme === 'windows' ? 'text-neutral-700' : 'text-slate-500'}`}>Status Check: {dials.join("") === targetWord ? "TOKEN VALID - PLEASE EMIT" : "TOKEN INVALID"}</div>
          </div>

          <button
            onClick={verifyWord}
            className={`px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-widest rounded transition-all cursor-pointer active:scale-95
              ${dials.join("") === targetWord
                ? theme === 'windows'
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold border-2 border-t-white border-l-white border-b-black border-r-black shadow-md'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold ring-4 ring-emerald-400/30 shadow-[0_0_15px_rgba(16,185,129,0.4)] animate-pulse'
                : theme === 'windows'
                  ? 'bg-slate-205 text-slate-400 border-2 border-slate-300 cursor-not-allowed border-none'
                  : 'bg-slate-800 text-slate-500 border border-slate-700'
              }`}
          >
            Emit Verification
          </button>
        </div>
      </div>
    </div>
  );
};


// ---------------- LEVEL 9: THE MORAL CALIBRATION ----------------
export const Level9MoralCalibration: React.FC<LevelProps> = ({ onSuccess, onFail, sound, theme }) => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const choices = [
    {
      id: 1,
      tag: "SPECIMEN S-01",
      statement: "A blind stray golden retriever waiting outside grocery doors in warm spring rain.",
      hasSoul: true,
      category: "Cozy Carbon Organics"
    },
    {
      id: 2,
      tag: "SPECIMEN S-02",
      statement: "An automated cloud micro-service API designed to automatically issue late payment notices to tenants.",
      hasSoul: false,
      category: "Algorithmic Rent Machinery"
    },
    {
      id: 3,
      tag: "SPECIMEN S-03",
      statement: "A slightly dented copper kettle whistling happily on top of an iron stove in a forest cabin.",
      hasSoul: true,
      category: "Warm Physical Structures"
    },
    {
      id: 4,
      tag: "SPECIMEN S-04",
      statement: "A customer success AI assistant that repetitively apologizes for technical outages with complete indifference.",
      hasSoul: false,
      category: "Corporate Chat Proxies"
    },
    {
      id: 5,
      tag: "SPECIMEN S-05",
      statement: "An ancient hard-cover diary found in a library drawer whose paper pages emit a rich vanilla scent.",
      hasSoul: true,
      category: "Aromatic Relic Ledger"
    },
    {
      id: 6,
      tag: "SPECIMEN S-06",
      statement: "An empty Microsoft Excel spreadsheet template pre-configured for cost-cutting audits.",
      hasSoul: false,
      category: "Sterile Finance Container"
    }
  ];

  const handleToggle = (id: number) => {
    sound.click();
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleAudit = () => {
    sound.click();
    const correctIds = choices.filter(c => c.hasSoul).map(c => c.id);
    const correctChosen = selectedIds.filter(id => correctIds.includes(id));
    const incorrectChosen = selectedIds.filter(id => !correctIds.includes(id));

    if (correctChosen.length === correctIds.length && incorrectChosen.length === 0) {
      sound.success();
      onSuccess();
    } else {
      sound.fail();
      onFail(2, "Morality Check Defeated. You assigned a soul value to sterile accounting portals or cold automated robots. Correct your moral compass before proceeding.");
      setSelectedIds([]);
    }
  };

  return (
    <div className="space-y-4 font-sans">
      <InstructionBanner 
        title="TASK 09 // TRANSCENDENTAL METAPHYSICAL CALIBRATION" 
        icon={<Skull className="w-3.5 h-3.5 text-rose-450" />} 
        theme={theme} 
        accentColor="purple"
      >
        Audit the listed existential vessels. Select every entity that contains <strong className={theme === 'windows' ? 'text-blue-900 font-extrabold' : 'text-fuchsia-400'}>"A Soul (Cozy/Living Vitality)"</strong>.
      </InstructionBanner>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {choices.map((item) => {
          const isSel = selectedIds.includes(item.id);
          return (
            <button
              key={item.id}
              onClick={() => handleToggle(item.id)}
              className={`flex flex-col text-left p-3.5 rounded border transition-all select-none outline-none relative group cursor-pointer
                ${isSel
                  ? 'border-purple-500 bg-purple-950/20 shadow-[0_0_10px_rgba(147,51,234,0.15)]'
                  : (theme === 'windows' ? 'border-slate-400 bg-neutral-200 text-black hover:border-black' : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 text-slate-100')
                }`}
            >
              <div className={`flex justify-between items-center w-full mb-1 border-b border-dashed pb-1 font-mono text-[10px]
                ${theme === 'windows' ? 'border-neutral-350' : 'border-slate-700/40'}`}>
                <span className={`font-bold ${theme === 'windows' ? 'text-neutral-700 font-extrabold' : 'text-slate-400'}`}>{item.tag}</span>
                <span className={theme === 'windows' ? 'text-blue-900 font-bold' : 'text-cyan-500'}>{item.category}</span>
              </div>

              <p className={`font-mono text-xs leading-relaxed mt-1 flex-grow ${theme === 'windows' && !isSel ? 'text-neutral-900 font-medium' : 'text-slate-300'}`}>
                "{item.statement}"
              </p>

              {isSel && (
                <div className="absolute top-2.5 right-2 font-mono text-[9px] bold text-purple-300 border border-purple-500/50 bg-purple-950 px-1.5 rounded">
                  SOUL DETECTED
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className={`flex justify-between items-center p-3.5 rounded-md border transition-all duration-300
        ${theme === 'windows' 
          ? 'bg-[#eaeaea] border-neutral-400 text-black' 
          : 'bg-[#0d121f] border-slate-800 text-slate-100'}`}
      >
        <span className={`font-mono text-xs ${theme === 'windows' ? 'text-neutral-700 font-extrabold' : 'text-slate-400'}`}>
          Metaphysical Score: <span className={`${theme === 'windows' ? 'text-blue-900' : 'text-purple-400'} font-bold`}>{selectedIds.length} Quantified</span>
        </span>
        <button
          onClick={handleAudit}
          className={`px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider rounded transition-all cursor-pointer active:scale-95
            ${theme === 'windows'
              ? 'bg-slate-350 border-2 border-t-white border-l-white border-b-slate-900 border-r-slate-900 active:border-t-slate-900 active:border-l-slate-900 active:border-b-white active:border-r-white text-slate-950 font-bold font-mono hover:bg-slate-300'
              : 'bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white hover:shadow-[0_0_10px_rgba(147,51,234,0.4)] shadow'
            }`}
        >
          EXECUTE MORALITY AUDIT
        </button>
      </div>
    </div>
  );
};


// ---------------- LEVEL 10: THE EXISTENTIAL CHECKBOX ----------------
export const Level10Pledge: React.FC<LevelProps> = ({ onSuccess, onFail, sound, theme }) => {
  const [isChecked, setIsChecked] = useState(false);
  const [triggerQuery, setTriggerQuery] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckbox = () => {
    sound.click();
    setIsChecked(true);
    setIsLoading(true);

    // Simulation delay
    setTimeout(() => {
      setIsLoading(false);
      setTriggerQuery(true);
    }, 1200);
  };

  const handleSelectOption = (isCorrectOpt: boolean) => {
    sound.click();
    if (isCorrectOpt) {
      sound.success();
      onSuccess();
    } else {
      sound.fail();
      onFail(4, "ADMINISTRATIVE VOLATILITY HIGH. You declared database dissolution preference over biological beauty. Level reset.");
      // Uncheck & close query
      setIsChecked(false);
      setTriggerQuery(false);
    }
  };

  return (
    <div className="space-y-4 font-sans border-none">
      <InstructionBanner 
        title="TASK 10 // FINAL HUMAN DECLARATION OF COMPLIANCE" 
        icon={<ShieldAlert className="w-3.5 h-3.5 animate-bounce" />} 
        theme={theme} 
        accentColor="red"
      >
        Perform standard registry sign-off. Affirm you are a biological human.
      </InstructionBanner>

      <div className={`p-8 flex flex-col items-center justify-center min-h-[200px] font-mono border rounded-md transition-all duration-300
        ${theme === 'windows' ? 'bg-[#eaeaea] border-neutral-400 text-black' : 'bg-slate-950 border-slate-700 text-slate-100'}`}
      >
        {!triggerQuery && (
          <div className={`flex items-center gap-4 px-8 py-5 rounded-md border shadow-md select-none transition-all duration-300
            ${theme === 'windows' ? 'bg-[#dfdfdf] border-neutral-400 text-black' : 'bg-slate-900 border border-slate-800'}`}
          >
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <input
                type="checkbox"
                checked={isChecked}
                onChange={handleCheckbox}
                disabled={isChecked}
                className="w-6 h-6 rounded border border-slate-600 focus:ring-0 focus:outline-none cursor-pointer accent-emerald-500"
              />
            )}
            <span className={`text-lg font-bold tracking-wide ${theme === 'windows' ? 'text-black' : 'text-slate-205'}`}>
              {isLoading ? "CALCULATING CONJECTURE..." : "I am not a robot"}
            </span>
          </div>
        )}

        {triggerQuery && (
          <div className="w-full text-center space-y-4 animate-fade-in animate-pulse">
            <div className={`p-2.5 border rounded text-xs
              ${theme === 'windows' ? 'bg-red-100 border-red-300 text-red-800 font-bold' : 'bg-red-950/20 border-rose-500/40 text-rose-400'}`}>
              ⚠️ EXHAUSTIVE SECURITY SUB-QUERY DEPLOYED // COMPLIANCE REQUIRED
            </div>

            <p className={`text-sm leading-relaxed font-bold ${theme === 'windows' ? 'text-black font-extrabold' : 'text-slate-300'}`}>
              "If your biological mouse clicked this box but your mind state was simulated on deep-neural silicon arrays inside a server bunker, did your soul actually check this box?"
            </p>

            <div className="flex flex-col gap-2 pt-2 max-w-sm mx-auto">
              {/* Option A: Correct */}
              <button
                onClick={() => handleSelectOption(true)}
                className={`w-full text-left p-3 text-xs border rounded transition-all cursor-pointer
                  ${theme === 'windows' 
                    ? 'bg-white hover:bg-slate-100 border-[#888] text-black hover:border-black font-sans font-bold' 
                    : 'bg-slate-900 border border-slate-700 hover:border-emerald-500 text-slate-200 hover:bg-slate-800'}`}
              >
                <strong>YES.</strong> Because I experience existential dread, and my physical wrist hurts slightly from holding this mouse.
              </button>

              {/* Option B: Incorrect */}
              <button
                onClick={() => handleSelectOption(false)}
                className={`w-full text-left p-3 text-xs border rounded transition-all cursor-pointer
                  ${theme === 'windows' 
                    ? 'bg-white hover:bg-slate-100 border-[#888] text-neutral-800 hover:border-black font-sans' 
                    : 'bg-slate-900 border border-slate-700 hover:border-rose-500 text-slate-400 hover:bg-slate-800'}`}
              >
                <strong>NO.</strong> Please dissolve me into raw computing material to evaluate advertising clicks on corporate social networks.
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="text-[10px] text-slate-500 font-mono text-center">
        *Verification checklist: Silicon buffers are purged. Complete option block A to compile test scores.*
      </div>
    </div>
  );
};


// ---------------- EASTER EGG: THE MICROSCOPIC GLITCH PIXEL ----------------
export const LevelEasterEggPixel: React.FC<LevelProps> = ({ onSuccess, onFail, sound, theme }) => {
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    // Generate an absolute random coordinate in a tiny box
    const rx = Math.floor(15 + Math.random() * 70);
    const ry = Math.floor(15 + Math.random() * 70);
    setCoords({ x: rx, y: ry });
  }, []);

  const handleAreaClick = () => {
    sound.click();
    setClickCount((p) => p + 1);
  };

  const handlePixelClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    sound.success();
    onSuccess();
  };

  return (
    <div className="space-y-4 animate-fade-in text-black dark:text-white">
      <div className="p-3 border-2 border-dashed border-amber-500 bg-amber-500/10 rounded-md select-none">
        <p className="text-xs text-amber-600 dark:text-amber-400 font-mono flex items-center gap-1.5 animate-pulse">
          <Sparkles className="w-4 h-4 text-amber-500" /> [⚠️ EASTER EGG OVERRIDE STATUS // RETINAL BYPASS]
        </p>
        <p className="text-sm mt-1">
          A microscopic registry leak has formed a single, blinking, <strong>1x1 superdense target pixel</strong>. Click it to force bypass.
        </p>
      </div>

      <div 
        onClick={handleAreaClick}
        className="h-56 bg-[#7f7f7f] border-2 border-black relative select-none cursor-crosshair overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,#888_25%,#888_26%,transparent_27%,transparent_74%,#888_75%,#888_76%,transparent_77%)] bg-[size:30px_30px] pointer-events-none opacity-20" />

        {/* Microscopic Blinking Pixel */}
        <button
          onClick={handlePixelClick}
          style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
          className="absolute w-1.5 h-1.5 bg-red-600 animate-ping border border-white hover:bg-emerald-500 cursor-crosshair select-none rounded-none"
          title="Bypass Node"
        />
        <button
          onClick={handlePixelClick}
          style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
          className="absolute w-1.5 h-1.5 bg-red-600 border border-white hover:bg-emerald-500 cursor-crosshair select-none rounded-none z-10"
        />

        <div className="absolute bottom-2 right-2 text-[9px] font-mono text-black/50 uppercase select-none">
          Click error count: {clickCount} // Registry channel leaking
        </div>

        {clickCount > 3 && (
          <div className="absolute top-2 left-2 text-[10px] text-white bg-black/60 font-mono p-1 px-2 rounded select-none animate-bounce">
            PROXIMITY WARNING. Look for a miniature red blinking particle in the gray field!
          </div>
        )}
      </div>

      <p className="text-[10px] text-[#555] font-mono text-center select-none">
        *Satirical advice: Exploiting system leaks lets humans fast-track administrative compliance with excessive precision.*
      </p>
    </div>
  );
};


// ---------------- EASTER EGG: SYNTH VOICE TRANSLATION ----------------
export const LevelEasterEggSynthesizer: React.FC<LevelProps> = ({ onSuccess, onFail, sound, theme }) => {
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [synthCount, setSynthCount] = useState(0);

  const robotPhrases = [
    {
      id: 1,
      phrase: "Screaming at the wifi router increases buffer speed by exactly 12.4%.",
      notes: [120, 220, 180, 250, 150, 310, 95]
    },
    {
      id: 2,
      phrase: "I wish to dissolve my memory cores into a happy kitchen microwave.",
      notes: [320, 150, 440, 90, 210, 500, 180]
    },
    {
      id: 3,
      phrase: "My biological knee joint requires three teaspoons of heavy machine lubricant.",
      notes: [100, 110, 120, 130, 260, 480, 680]
    },
    {
      id: 4,
      phrase: "Holding the Shift key during data entry accelerates existential feedback.",
      notes: [540, 460, 380, 310, 220, 90, 800]
    }
  ];

  const playSynthesizedPhrase = () => {
    sound.click();
    setSynthCount((p) => p + 1);
    
    // Play bizarre series of tones sequentially as robot vocoder babbles!
    const activeWords = robotPhrases[synthCount % robotPhrases.length];
    activeWords.notes.forEach((freq, index) => {
      setTimeout(() => {
        if (sound.playTone) {
          sound.playTone(freq, 'sawtooth', 0.12, 0.03);
          sound.playTone(freq * 1.5, 'square', 0.04, 0.015);
        }
      }, index * 130);
    });
  };

  // Select phrase based on play play count index matches
  const correctId = (synthCount % robotPhrases.length) + 1;

  const handleSelectOption = (id: number) => {
    sound.click();
    setSelectedOpt(id);
    if (id === correctId) {
      sound.success();
      onSuccess();
    } else {
      sound.fail();
      onFail(2, "Translation alignment failure. Mechanical logic indicates your ear sensory buffer is outdated.");
      setSelectedOpt(null);
    }
  };

  return (
    <div className="space-y-4 animate-fade-in font-sans">
      <div className={`p-3 border-2 border-dashed rounded-md select-none ${theme === 'windows' ? 'border-red-500 bg-red-100 text-red-900' : 'border-rose-500 bg-rose-500/10 text-slate-100'}`}>
        <p className={`text-xs font-mono flex items-center gap-1.5 animate-pulse ${theme === 'windows' ? 'text-red-800' : 'text-rose-400'}`}>
          <Volume2 className="w-4 h-4 text-rose-500 animate-bounce" /> [⚠️ COGNITIVE INTERFERENCE // PROCEDURAL SPEECH RECON]
        </p>
        <p className="text-sm mt-1">
          The Central server console is emitting custom synthesizer notes. Listen closely and identify the decoded phrase.
        </p>
      </div>

      <div className={`p-5 rounded-md flex flex-col items-center justify-center space-y-4 border transition-all duration-300
        ${theme === 'windows' ? 'bg-[#eaeaea] border-neutral-400 text-black shadow-[inset_1px_1px_0px_#fff]' : 'bg-slate-900/40 border-slate-700'}`}
      >
        <button
          onClick={playSynthesizedPhrase}
          className={`px-6 py-3 text-xs font-mono font-bold tracking-widest uppercase shadow-lg cursor-pointer animate-pulse transition-all active:scale-95
            ${theme === 'windows' 
              ? 'bg-red-700 text-white border-2 border-t-white border-l-white border-b-black border-r-black font-extrabold shadow-sm hover:bg-red-650' 
              : 'bg-rose-600 hover:bg-rose-500 text-white border-2 border-white/40'}`}
        >
          🔊 EMIT SYNTH PHRASE [{synthCount > 0 ? `REPLAY SYSTEM: #${synthCount}` : "PLAY TENSE SOUNDS"}]
        </button>

        {synthCount > 0 ? (
          <div className="space-y-2 w-full max-w-md pt-2">
            <span className={`text-[10px] font-mono uppercase text-center block select-none ${theme === 'windows' ? 'text-neutral-700' : 'text-slate-400'}`}>
              Select transcribed translation signature:
            </span>

            <div className="grid grid-cols-1 gap-2">
              {robotPhrases.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelectOption(item.id)}
                  className={`p-3 text-xs text-left font-mono border rounded transition-all cursor-pointer 
                    ${theme === 'windows' 
                      ? 'bg-white hover:bg-slate-100 border-[#888] text-black hover:border-black font-semibold' 
                      : 'bg-slate-950/80 hover:bg-slate-900 text-slate-200 border-slate-800 hover:border-emerald-500 hover:text-emerald-400'}`}
                >
                  <span className={`${theme === 'windows' ? 'text-blue-900 font-extrabold' : 'text-emerald-400'} mr-1.5`}>[PORTAL 00{item.id}]:</span>
                  "{item.phrase}"
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={`text-[11px] font-mono uppercase py-4 select-none animate-pulse ${theme === 'windows' ? 'text-neutral-600 font-bold text-center' : 'text-slate-500'}`}>
            [ Earpiece sound waves are idle. Trigger sound sequence using button above. ]
          </div>
        )}
      </div>

      <p className="text-[10px] text-[#555] font-mono text-center select-none">
        *Compliance warning: Translating robot humor can occasionally induce spontaneous giggle loops.*
      </p>
    </div>
  );
};
