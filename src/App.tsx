import React, { useState, useEffect, useRef } from 'react';
import { 
  Level1VibeCheck, 
  Level2Precision, 
  Level3Distraction, 
  Level4Texture, 
  Level5Memory, 
  Level6TuringResponse, 
  Level7RetinalAlignment, 
  Level8WheelCaptcha, 
  Level9MoralCalibration, 
  Level10Pledge,
  LevelEasterEggPixel,
  LevelEasterEggSynthesizer
} from './components/Levels';
import { sound } from './utils/audio';
import { 
  Tv, 
  Volume2, 
  VolumeX, 
  Clock, 
  AlertOctagon, 
  RotateCcw, 
  Fingerprint, 
  Share2, 
  Download, 
  Sparkles, 
  ShieldCheck, 
  Terminal,
  Cpu,
  Trophy,
  UserCheck
} from 'lucide-react';

const TOTAL_LEVELS = 10;


export default function App() {
  const [gameState, setGameState] = useState<'intro' | 'active' | 'completed'>('intro');
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [personalBest, setPersonalBest] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [theme, setTheme] = useState<'windows' | 'sterile'>('windows');
  const [penaltyMessage, setPenaltyMessage] = useState<string | null>(null);
  const [isBeatingPb, setIsBeatingPb] = useState(false);
  const [copyAck, setCopyAck] = useState(false);

  // Difficulty selection mode modifying base timer speed
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');

  // Diagnostic administrative console log state
  const [showAdminLogs, setShowAdminLogs] = useState(false);
  const [adminLogs, setAdminLogs] = useState<Array<{ id: string; timestamp: string; level: 'INFO' | 'WARN' | 'CRITICAL'; message: string }>>([
    {
      id: "boot-1",
      timestamp: new Date(Date.now() - 3200).toTimeString().split(' ')[0] + ".028",
      level: "INFO",
      message: "Secure server handshake: Port 3000 online. Verifying biological interface node standard."
    },
    {
      id: "boot-2",
      timestamp: new Date(Date.now() - 2500).toTimeString().split(' ')[0] + ".119",
      level: "INFO",
      message: "Biomarker scanning initialized. Eye-tracking grids set to maximum compliance standard."
    },
    {
      id: "boot-3",
      timestamp: new Date(Date.now() - 1100).toTimeString().split(' ')[0] + ".843",
      level: "INFO",
      message: "Administrative security subroutines: active. Synthesized stress generators calibrated."
    }
  ]);

  // Temporary screenshake & chromatic aberration glitch trigger
  const [glitchActive, setGlitchActive] = useState(false);

  const addAdminLog = (level: 'INFO' | 'WARN' | 'CRITICAL', message: string) => {
    const now = new Date();
    const ms = now.getMilliseconds().toString().padStart(3, '0');
    const timeStr = `${now.toTimeString().split(' ')[0]}.${ms}`;
    const newLog = {
      id: Math.random().toString(36).substring(2, 11),
      timestamp: timeStr,
      level,
      message
    };
    setAdminLogs((prev) => [newLog, ...prev].slice(0, 100));
  };

  const triggerGlitchOverlay = () => {
    setGlitchActive(true);
    addAdminLog('CRITICAL', 'Biometric out-of-bounds infraction triggered by biological tremor deviation.');
    setTimeout(() => {
      setGlitchActive(false);
    }, 500);
  };

  // Dynamic Level Specific Decreasing Countdown Timer limit
  const [levelTimeLeft, setLevelTimeLeft] = useState(45.0);

  // Rare Anomalous Easter Egg States
  const [easterEggType, setEasterEggType] = useState<'pixel' | 'synths' | null>(null);
  const [easterEggLevelIndex, setEasterEggLevelIndex] = useState<number | null>(null);

  const getLevelTimeLimit = (levelIdx: number) => {
    // Symmetrically starts with 45s and decreases per level down to 18s at level 10
    const base = Math.max(12, 45 - (levelIdx * 3.0));
    if (difficulty === 'easy') return Math.round(base * 1.5);
    if (difficulty === 'hard') return Math.round(base * 0.6);
    return base;
  };

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load high score from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('THE_HUMAN_TEST_PB');
      if (saved) {
        setPersonalBest(parseFloat(saved));
      }
    } catch (e) {
      console.warn("Could not load highscore from localStorage", e);
    }
  }, []);

  // Timer loop when active
  useEffect(() => {
    if (gameState === 'active') {
      sound.startAmbient();
      timerRef.current = setInterval(() => {
        setElapsedTime((prev) => {
          const nextVal = prev + 0.1;
          // Trigger periodic subtle scan ticking sound
          if (Math.round(nextVal * 10) % 20 === 0) {
            sound.tick();
          }
          return nextVal;
        });

        setLevelTimeLeft((prevLeft) => {
          if (prevLeft <= 0.1) {
            sound.fail();
            setMistakes((m) => m + 1);
            setElapsedTime((t) => t + 4.0); // 4 seconds time penalty to total
            setPenaltyMessage("TIME OUT INFRACTION DEPLOYED (+4.0s penalty, refreshing biological senses)");
            triggerGlitchOverlay();
            return getLevelTimeLimit(currentLevelIndex);
          }
          return prevLeft - 0.1;
        });
      }, 100);
    } else {
      sound.pauseAmbient();
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      sound.pauseAmbient();
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [gameState, currentLevelIndex, difficulty]);

  // Sync Level specific countdown
  useEffect(() => {
    if (gameState === 'active') {
      setLevelTimeLeft(getLevelTimeLimit(currentLevelIndex));
    }
  }, [currentLevelIndex, gameState, difficulty]);

  // Calculate stress level and stress modifier
  const getStressPct = () => {
    // 0% at 0s, 100% at 90s plus
    return Math.min(100, (elapsedTime / 90) * 100);
  };

  const getGlitchStyle = () => {
    if (glitchActive) {
      return {
        filter: 'invert(0.15) contrast(1.9) saturate(2.2) hue-rotate(95deg) blur(0.4px)',
        transform: `translate(${(Math.random() - 0.5) * 18}px, ${(Math.random() - 0.5) * 18}px) scale(1.025)`,
      };
    }
    const stress = getStressPct();
    if (stress < 25) return {};

    // Generate dynamic values mapping to stress
    const blurAmount = ((stress - 25) / 75) * 0.4; // up to 0.4px
    const contrastAmount = 1 + ((stress - 25) / 75) * 0.12; // up to 1.12x
    const rotateAmount = ((stress - 25) / 75) * 2.8; // up to 2.8 degrees
    const saturateAmount = 1 + ((stress - 25) / 75) * 0.15; // up to 1.15x

    return {
      filter: `blur(${blurAmount}px) contrast(${contrastAmount}) hue-rotate(${rotateAmount}deg) saturate(${saturateAmount})`,
    };
  };

  // Sound mute synchronizer
  const handleToggleMute = () => {
    const nextVal = !isMuted;
    setIsMuted(nextVal);
    sound.setMute(nextVal);
    sound.click();
    addAdminLog('INFO', `Auditory channel configuration updated. Audio: ${nextVal ? 'MUTED' : 'UNMUTED'}.`);
  };

  const handleStartGame = () => {
    sound.click();
    sound.levelUp();
    setElapsedTime(0);
    setMistakes(0);
    setCurrentLevelIndex(0);
    setGameState('active');
    setPenaltyMessage(null);
    
    // Clear log buffer and push starting logs
    setAdminLogs([
      {
        id: "start-1",
        timestamp: new Date().toTimeString().split(' ')[0] + ".000",
        level: "INFO",
        message: `Assessment started. Difficulty protocol: ${difficulty.toUpperCase()}. Speed baseline loaded.`
      }
    ]);

    // Roll for Anomalous glitch Easter Eggs (28% probability per level run)
    if (Math.random() < 0.28) {
      const eggType = Math.random() < 0.5 ? 'pixel' : 'synths';
      const eggLevel = Math.floor(2 + Math.random() * 6);
      setEasterEggType(eggType);
      setEasterEggLevelIndex(eggLevel);
      addAdminLog('WARN', `Anomalous system backdoor deployed: bypass bypasses to Task 0${eggLevel + 1} with ${eggType.toUpperCase()}`);
    } else {
      setEasterEggType(null);
      setEasterEggLevelIndex(null);
    }
  };

  const handleLevelSuccess = () => {
    const timeSpent = getLevelTimeLimit(currentLevelIndex) - levelTimeLeft;
    addAdminLog('INFO', `TASK 0${currentLevelIndex + 1} compliance registry finalized in ${timeSpent.toFixed(1)}s.`);
    
    if (currentLevelIndex < TOTAL_LEVELS - 1) {
      sound.levelUp();
      setCurrentLevelIndex((prev) => prev + 1);
      setPenaltyMessage(null);
    } else {
      // Completed!
      sound.success();
      setGameState('completed');
      
      const score = calculateHumanityScore();
      addAdminLog('INFO', `All statutory motor & moral CAPTCHAs completed! Verification timestamp committed.`);
      addAdminLog('INFO', `CONFORMANCE FINAL RATINGS: Humanity Index: ${score}%, Chronometer: ${elapsedTime.toFixed(2)}s, Mistakes: ${mistakes}.`);
      
      // Calculate Personal Best
      const finalTime = Math.round(elapsedTime * 10) / 10;
      const cachedPB = localStorage.getItem('THE_HUMAN_TEST_PB');
      if (!cachedPB || finalTime < parseFloat(cachedPB)) {
        localStorage.setItem('THE_HUMAN_TEST_PB', finalTime.toString());
        setPersonalBest(finalTime);
        setIsBeatingPb(true);
        addAdminLog('INFO', `★ NEW REGISTRY RECORD SET! CONFIRMED CONFORMANCE TIME: ${finalTime.toFixed(2)}s ★`);
      } else {
        setIsBeatingPb(false);
      }
    }
  };

  const handleLevelFail = (penaltySeconds: number = 2.0, reason?: string) => {
    setMistakes((prev) => prev + 1);
    // Add time penalty
    setElapsedTime((prev) => prev + penaltySeconds);
    triggerGlitchOverlay();
    
    if (reason) {
      setPenaltyMessage(`INFRACTION DETECTED: ${reason} (Time penalty: +${penaltySeconds}s added to baseline)`);
      addAdminLog('WARN', `Compliance infraction registered: ${reason}. System integrity offset updated.`);
      // Flash auto fade penalty banner
      setTimeout(() => {
        setPenaltyMessage((prev) => prev?.includes(reason) ? null : prev);
      }, 5000);
    }
  };

  const calculateHumanityScore = () => {
    // Base is 100. Minus 1% for every second over 20s. Minus 4% for every mistake.
    const timeOverRating = Math.max(0, elapsedTime - 20) * 0.55;
    const errorRating = mistakes * 4.5;
    const rawScore = 100 - timeOverRating - errorRating;
    const score = Math.max(12, Math.min(99, Math.round(rawScore))); // Cap at 99% because "no human is perfect"
    return score;
  };

  // Share card generator PNG download
  const handleDownloadCertificate = () => {
    sound.click();
    const score = calculateHumanityScore();
    const finalTime = elapsedTime;
    const finalMistakes = mistakes;

    const canvas = document.createElement('canvas');
    canvas.width = 650;
    canvas.height = 420;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background Gradient dark retro charcoal
    const gradient = ctx.createRadialGradient(325, 210, 50, 325, 210, 400);
    gradient.addColorStop(0, '#111827');
    gradient.addColorStop(1, '#030712');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 650, 420);

    // Dynamic color based on score
    const humanColor = score > 75 ? '#10b981' : score > 50 ? '#f59e0b' : '#ef4444';

    // Highlight outer border
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, 630, 400);

    ctx.strokeStyle = humanColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, 610, 380);

    // Mini static grids in background corners
    ctx.fillStyle = 'rgba(255, 255, 255, 0.015)';
    for (let x = 30; x < 620; x += 30) {
      for (let y = 30; y < 390; y += 30) {
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Title Block
    ctx.fillStyle = humanColor;
    ctx.font = 'bold 18px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚡ THE DIVISION OF CYBERNETIC INTEGRITY ⚡', 325, 55);

    ctx.fillStyle = '#9ca3af';
    ctx.font = 'bold 22px Arial, sans-serif';
    ctx.fillText('HUMAN CONFORMANCE RECORD', 325, 88);

    // Dividers
    ctx.strokeStyle = 'rgba(156, 163, 175, 0.15)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 105);
    ctx.lineTo(610, 105);
    ctx.stroke();

    // Context metadata
    ctx.fillStyle = '#6b7280';
    ctx.font = '10px Courier New, monospace';
    ctx.fillText(`ISSUED BY ARCHIVE CORE DIRECTORY // SYSTEM_PORTAL_3000 // RECORD_${Math.floor(100000 + Math.random() * 899999)}`, 325, 125);

    // Main Test Result Statement
    ctx.fillStyle = '#e5e7eb';
    ctx.font = '14px Arial, sans-serif';
    ctx.fillText('This document certifies that the biological neural network operating this cursor in', 325, 162);
    ctx.fillText('good faith has passed 10 administrative motor and moral CAPTCHA checkpoints.', 325, 185);

    // Big score readout stamp
    ctx.fillStyle = humanColor;
    ctx.font = 'bold 50px Arial, sans-serif';
    ctx.fillText(`${score}% HUMAN`, 325, 250);

    // Margin error stamp
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 11px Arial, sans-serif';
    ctx.fillText(`[MARGIN OF ERROR: ${100 - score}% SILICON SYNTHESIS / ROBOT]`, 325, 280);

    // Performance Stats list
    ctx.fillStyle = '#9ca3af';
    ctx.font = '13px Courier New, monospace';
    ctx.fillText(`METRICS: COMPLETION_SPEED: ${finalTime.toFixed(1)}s  |  INTEGRITY_ERRORS: ${finalMistakes}`, 325, 315);

    // Seal of Authenticity bottom center
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
    ctx.lineWidth = 1;
    ctx.strokeRect(235, 335, 180, 32);
    ctx.fillStyle = '#34d399';
    ctx.font = '9px Arial, sans-serif';
    ctx.fillText('SECURE INTEGRITY SEAL', 325, 347);
    ctx.fillText('DEPARTMENT OF HARSH ALGORITHMS', 325, 359);

    // Trigger direct download of the image
    const link = document.createElement('a');
    link.download = `human_test_certification_${score}pct.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // Copy share text to Clipboard
  const handleCopyShare = () => {
    sound.click();
    const score = calculateHumanityScore();
    const finalTime = elapsedTime.toFixed(1);
    const finalMistakes = mistakes;
    const currentUrl = window.location.href;

    const shareText = `🤖 I just scored ${score}% on THE HUMAN TEST in ${finalTime}s with ${finalMistakes} infractions! Prove your humanity here: ${currentUrl}`;
    
    navigator.clipboard.writeText(shareText).then(() => {
      setCopyAck(true);
      setTimeout(() => setCopyAck(false), 2500);
    }).catch(() => {
      // Fallback
    });
  };

  const getLevelComponent = () => {
    const props = {
      onSuccess: handleLevelSuccess,
      onFail: handleLevelFail,
      sound: sound,
      theme: theme,
      currentLevelIndex: currentLevelIndex,
      logAdminAction: addAdminLog
    };

    if (currentLevelIndex === easterEggLevelIndex && easterEggType) {
      if (easterEggType === 'pixel') {
        return <LevelEasterEggPixel {...props} />;
      } else {
        return <LevelEasterEggSynthesizer {...props} />;
      }
    }

    switch (currentLevelIndex) {
      case 0: return <Level1VibeCheck {...props} />;
      case 1: return <Level2Precision {...props} />;
      case 2: return <Level3Distraction {...props} />;
      case 3: return <Level4Texture {...props} />;
      case 4: return <Level5Memory {...props} />;
      case 5: return <Level6TuringResponse {...props} />;
      case 6: return <Level7RetinalAlignment {...props} />;
      case 7: return <Level8WheelCaptcha {...props} />;
      case 8: return <Level9MoralCalibration {...props} />;
      case 9: return <Level10Pledge {...props} />;
      default: return null;
    }
  };

  return (
    <div 
      className={`crt-effect min-h-screen w-full flex flex-col items-center justify-center relative overflow-x-hidden p-4 select-none transition-all duration-300
        ${theme === 'windows' ? 'bg-[#008080]' : 'bg-[#090d16] text-[#f8fafc]'}`} 
      style={getGlitchStyle()}
    >
      {/* Absolute scanline overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-5 mix-blend-overlay" style={{ backgroundImage: "repeating-linear-gradient(0deg, #000, #000 1px, transparent 1px, transparent 2px)" }}></div>

      {/* Retro desktop icons decoration (Classic My Computer & Recycle Bin look to fill empty spaces) */}
      {theme === 'windows' && (
        <div className="absolute top-4 left-4 hidden md:flex flex-col gap-6 opacity-30 select-none text-white font-mono text-[10px] items-center pointer-events-none">
          <div className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 bg-white border border-black grid place-items-center rounded-sm">
              <div className="w-4 h-4 border border-black bg-[#c0c0c0] flex items-center justify-center">🖥️</div>
            </div>
            <span>My Computer</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 bg-white border border-black grid place-items-center rounded-sm">
              <div className="w-4 h-4 border border-black bg-[#c0c0c0] flex items-center justify-center">🗑️</div>
            </div>
            <span>Recycle Bin</span>
          </div>
        </div>
      )}

      {/* The Central Program Window */}
      <div className={`w-[820px] max-w-full flex flex-col z-10 transition-all duration-300
        ${theme === 'windows' 
          ? 'bg-[#c0c0c0] shadow-[4px_4px_0px_#000] border-t-2 border-l-2 border-[#ffffff] border-r-2 border-b-2 border-[#808080] rounded-none'
          : 'bg-[#0f172a] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-800 rounded-xl overflow-hidden'
        }`}
      >
        
        {/* TITLE BAR */}
        {theme === 'windows' ? (
          <div className="bg-gradient-to-r from-[#000080] to-[#1084d0] p-1 px-2 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-white opacity-80 grid place-items-center">
                <div className="w-2.5 h-2.5 border border-black"></div>
              </div>
              <span className="text-white font-bold text-xs tracking-wide select-none font-mono">OFFICIAL_HUMAN_VERIFICATION_v4.02.exe</span>
            </div>
            <div className="flex gap-1 select-none">
              <button onClick={() => sound.click()} className="w-5 h-5 bg-[#c0c0c0] border-t border-l border-white border-r border-[#404040] border-b border-[#404040] text-[10px] font-bold pb-1 text-black cursor-pointer">_</button>
              <button onClick={() => sound.click()} className="w-5 h-5 bg-[#c0c0c0] border-t border-l border-white border-r border-[#404040] border-b border-[#404040] text-[10px] font-bold text-black cursor-pointer">□</button>
              <button onClick={() => sound.click()} className="w-5 h-5 bg-[#c0c0c0] border-t border-l border-white border-r border-b border-black text-[10px] font-bold text-black cursor-pointer">×</button>
            </div>
          </div>
        ) : (
          <div className="bg-[#070a13] border-b border-slate-800/80 p-3 px-4 flex items-center justify-between select-none text-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700 block"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700 block"></span>
              </div>
              <span className="font-bold text-xs tracking-wider uppercase font-mono text-emerald-400">SYSTEM_PORTAL: V4.02 // VERIFY_BIO</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono bg-[#0b0f19] text-slate-400 px-3 py-0.5 rounded border border-slate-800 tracking-wider leading-none hidden sm:inline uppercase">
                Enforcement Node Active
              </span>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            </div>
          </div>
        )}

        {/* MENUBAR CHROME & CONTROLS */}
        <div className={`flex items-center justify-between p-2 px-4 border-b select-none transition-all duration-300 gap-2
          ${theme === 'windows' 
            ? 'border-b-2 border-b-[#808080] bg-[#c0c0c0] text-xs font-mono text-black' 
            : 'border-b border-slate-800/60 bg-[#0d121f] text-xs font-sans text-slate-300'}`}
        >
          <div className="flex gap-4">
            <span className={`cursor-pointer hover:underline font-semibold ${theme === 'sterile' ? 'hover:text-white' : ''}`} onClick={() => sound.click()}>File_Audit</span>
            <span className={`cursor-pointer hover:underline font-semibold ${theme === 'sterile' ? 'hover:text-white' : ''}`} onClick={() => sound.click()}>Calibration</span>
            <span className={`cursor-pointer hover:underline font-semibold ${theme === 'sterile' ? 'hover:text-white' : ''}`} onClick={() => sound.click()}>Conformity</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-[11px]">
              <span className={`font-bold uppercase ${theme === 'windows' ? 'text-black font-mono' : 'text-slate-400 font-sans'}`}>THEME:</span>
              {theme === 'windows' ? (
                <>
                  <button 
                    onClick={() => { sound.click(); setTheme('sterile'); }}
                    className="px-1.5 py-0.5 border text-[10px] font-bold cursor-pointer bg-[#c0c0c0] border-[#808080] text-black hover:bg-[#d8d8d8] font-mono"
                  >
                    STERILE
                  </button>
                  <button 
                    onClick={() => { sound.click(); setTheme('windows'); }}
                    className="px-1.5 py-0.5 border text-[10px] font-bold cursor-pointer bg-[#000080] text-white border-white font-mono"
                  >
                    WIN95
                  </button>
                </>
              ) : (
                <div className="flex bg-[#0b0f19] p-0.5 rounded-lg border border-slate-800">
                  <button 
                    onClick={() => { sound.click(); setTheme('sterile'); }}
                    className="px-2.5 py-1 text-[10px] font-extrabold cursor-pointer bg-slate-800 text-emerald-400 rounded-md border border-slate-700"
                  >
                    STERILE
                  </button>
                  <button 
                    onClick={() => { sound.click(); setTheme('windows'); }}
                    className="px-2.5 py-1 text-[10px] font-bold cursor-pointer text-slate-400 hover:text-white"
                  >
                    WIN95
                  </button>
                </div>
              )}
            </div>

            <div className={`w-[1px] h-4 ${theme === 'windows' ? 'bg-[#808080]' : 'bg-slate-800'}`} />
            
            {theme === 'windows' ? (
              <button
                onClick={handleToggleMute}
                className="p-1 px-2 border-t border-l border-white border-r border-b border-[#404040] bg-[#c0c0c0] text-[10px] font-bold font-sans flex items-center gap-1 active:border-t-[#404040] active:border-l-[#404040] active:border-r-white active:border-b-white text-black cursor-pointer hover:bg-[#d8d8d8]"
              >
                {isMuted ? "🔈 UNMUTE" : "🔊 MUTE"}
              </button>
            ) : (
              <button
                onClick={handleToggleMute}
                className="p-1 px-3 border border-slate-800 rounded-lg bg-slate-800 hover:bg-slate-700 hover:border-slate-600 text-[10px] font-extrabold flex items-center gap-1 text-slate-200 cursor-pointer shadow-sm"
              >
                {isMuted ? "🔈 UNMUTE" : "🔊 MUTE"}
              </button>
            )}
          </div>
        </div>

        {/* CONTAINER SHELL CONTENT */}
        <div className="p-6 space-y-6">
          
          {/* WINDOW RETRO HEADER SECTION with Digital Ticker */}
          <div className={`flex justify-between items-end pb-4 gap-4 flex-wrap select-none transition-all duration-300
            ${theme === 'windows' ? 'border-b-2 border-[#808080]' : 'border-b border-slate-800/60'}`}
          >
            <div className="space-y-1">
              <h1 className={`text-3xl font-extrabold uppercase tracking-tight 
                ${theme === 'windows' ? 'text-black' : 'text-white'}`}
              >
                THE HUMAN TEST
              </h1>
              <p className={`text-xs font-mono tracking-wide ${theme === 'windows' ? 'text-[#404040]' : 'text-slate-400'}`}>
                DEPARTMENT OF COGNITIVE INTEGRITY // ID: 882-X9
              </p>
            </div>
            <div className="flex items-center gap-4">
              {gameState === 'active' && (
                <div className="text-right">
                  <div className={`text-[10px] font-semibold tracking-wide uppercase mb-1 font-sans ${theme === 'windows' ? 'text-amber-600' : 'text-slate-400'}`}>
                    LEVEL TIME BUFFER
                  </div>
                  {theme === 'windows' ? (
                    <div className="bg-black text-[#ffaa00] font-mono text-3xl px-4 py-1 border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-[#ffffff] inline-block font-bold tracking-widest min-w-[110px]">
                      {levelTimeLeft.toFixed(1)}s
                    </div>
                  ) : (
                    <div className="bg-black text-emerald-400 border border-slate-800 font-mono text-3xl px-4 py-1.5 rounded-lg inline-block font-extrabold tracking-widest min-w-[110px]">
                      {levelTimeLeft.toFixed(1)}s
                    </div>
                  )}
                </div>
              )}
              <div className="text-right">
                <div className={`text-[10px] font-semibold tracking-wide uppercase mb-1 font-sans ${theme === 'windows' ? 'text-black' : 'text-slate-400'}`}>
                  {gameState === 'intro' ? 'RECORD TIME LIMIT' : gameState === 'completed' ? 'FINAL ELAPSED TIME' : 'ELAPSED SECONDS'}
                </div>
                {theme === 'windows' ? (
                  <div className="bg-black text-[#ff0000] font-mono text-3xl px-4 py-1 border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-[#ffffff] inline-block font-bold tracking-widest min-w-[120px]">
                    {elapsedTime.toFixed(2)}
                  </div>
                ) : (
                  <div className="bg-black text-rose-500 border border-slate-800 font-mono text-3xl px-4 py-1.5 rounded-lg inline-block font-extrabold tracking-widest min-w-[120px]">
                    {elapsedTime.toFixed(2)}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* INNER RECESSED MAIN COMPONENT PANEL */}
          <div className={`p-6 md:p-8 min-h-[430px] flex flex-col justify-between transition-all duration-200
            ${theme === 'windows'
              ? 'bg-[#c0c0c0] text-black border-t-2 border-l-2 border-r-2 border-b-2 border-t-[#808080] border-l-[#808080] border-r-white border-b-white rounded-none font-sans'
              : 'bg-[#0b0f19] text-slate-100 border border-slate-800/80 rounded-xl shadow-inner font-sans'
            }`}
          >
            
            {/* VIEW 1: INTRO PAGE */}
            {gameState === 'intro' && (
              <div className="text-center relative space-y-6">
                
                <div className={`inline-block text-xs font-bold px-3 py-1 border uppercase select-none
                  ${theme === 'windows' ? 'bg-[#ffff00] border-black text-black' : 'bg-[#070a13] border-slate-800 text-emerald-400 rounded-md'}`}
                >
                  COGNITIVE VERIFICATION PROTOCOL v4.02
                </div>

                <div className="space-y-1.5">
                  <h2 className={`text-2xl font-black tracking-tight uppercase ${theme === 'windows' ? 'text-black' : 'text-white'}`}>
                    REGISTRY COGNITIVE COMPLIANCE
                  </h2>
                  <p className={`text-xs uppercase tracking-widest font-mono ${theme === 'windows' ? 'text-[#555] font-semibold' : 'text-slate-400 font-bold'}`}>
                    A SATIRICAL MOTOR & MORAL CAPTCHA ASSESSMENT
                  </p>
                </div>

                {/* Personal Best Display */}
                <div className={`py-3 border-y border-dashed max-w-md mx-auto flex items-center justify-center gap-3 transition-all duration-300
                  ${theme === 'windows' ? 'border-[#808080]/50 text-black' : 'border-slate-800/65 text-slate-300'}`}
                >
                  <Trophy className="w-5 h-5 text-amber-500 animate-pulse" />
                  <div className="text-left text-xs">
                    <div className={`uppercase font-bold tracking-wide ${theme === 'windows' ? 'text-[#404040]' : 'text-slate-400'}`}>SYSTEM RECORDED HIGH INTEGRITY TIME:</div>
                    <div className={`font-extrabold font-mono ${theme === 'windows' ? 'text-black' : 'text-emerald-400'}`}>
                      {personalBest ? `${personalBest.toFixed(2)}s (QUALIFIED BIO-SPEED)` : "NO LOCAL REGISTRY FOUND"}
                    </div>
                  </div>
                </div>

                <p className={`text-sm max-w-lg mx-auto leading-relaxed transition-all duration-300 font-sans
                  ${theme === 'windows' ? 'text-[#222]' : 'text-slate-300 font-medium'}`}
                >
                  Welcome, Carbon lifeform. Due to extensive robot leakage on democratic comment grids, we must audit your biological authenticity. You will complete <strong>10 increasingly absurd tasks</strong> under relentless temporal velocity.
                </p>

                {/* REAL-TIME DIFFICULTY SYSTEM SELECTOR */}
                <div className={`max-w-md mx-auto p-4 border transition-all duration-300 text-left
                  ${theme === 'windows' 
                    ? 'border-[#808080] bg-[#eaeaea] shadow-[inset_1px_1px_0px_#fff]' 
                    : 'border-slate-800 bg-[#0d121f] rounded-lg shadow-sm font-sans'}`}
                >
                  <span className={`text-[10px] block font-bold mb-2.5 uppercase tracking-wider font-mono
                    ${theme === 'windows' ? 'text-black font-extrabold' : 'text-slate-400'}`}
                  >
                    CHRONOMETRIC DIFFICULTY MODULE:
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {/* Easy Mode */}
                    <button
                      onClick={() => { sound.click(); setDifficulty('easy'); addAdminLog('INFO', 'Target velocity parameter: EASY selected. Time budget scaled higher.'); }}
                      className={`px-3 py-2 text-[11px] font-bold uppercase transition-all duration-150 cursor-pointer text-center border-2 rounded-sm
                        ${difficulty === 'easy'
                          ? theme === 'windows'
                            ? 'bg-[#000080] text-white border-white'
                            : 'bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold shadow-[0_0_12px_rgba(16,185,129,0.35)]'
                          : theme === 'windows'
                            ? 'bg-[#c0c0c0] text-[#555] border-t-white border-l-white border-b-slate-700 border-r-slate-700 active:bg-slate-300 font-mono'
                            : 'bg-slate-900/60 text-slate-450 border-slate-800 hover:text-slate-300 hover:border-slate-700'}`}
                    >
                      EASY (1.5x)
                    </button>
                    {/* Medium Mode */}
                    <button
                      onClick={() => { sound.click(); setDifficulty('medium'); addAdminLog('INFO', 'Target velocity parameter: MEDIUM selected. Time budget at default baseline.'); }}
                      className={`px-3 py-2 text-[11px] font-bold uppercase transition-all duration-150 cursor-pointer text-center border-2 rounded-sm
                        ${difficulty === 'medium'
                          ? theme === 'windows'
                            ? 'bg-[#000080] text-white border-white'
                            : 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold shadow-[0_0_12px_rgba(245,158,11,0.35)]'
                          : theme === 'windows'
                            ? 'bg-[#c0c0c0] text-[#555] border-t-white border-l-white border-b-slate-700 border-r-slate-700 active:bg-slate-300 font-mono'
                            : 'bg-slate-900/60 text-slate-450 border-slate-800 hover:text-slate-300 hover:border-slate-700'}`}
                    >
                      MEDIUM (1.0x)
                    </button>
                    {/* Hard Mode */}
                    <button
                      onClick={() => { sound.click(); setDifficulty('hard'); addAdminLog('INFO', 'Target velocity parameter: ROBOT-MODE selected. Senses time budget reduced by 40%.'); }}
                      className={`px-3 py-2 text-[11px] font-bold uppercase transition-all duration-150 cursor-pointer text-center border-2 rounded-sm
                        ${difficulty === 'hard'
                          ? theme === 'windows'
                            ? 'bg-[#000080] text-white border-white'
                            : 'bg-rose-500 text-slate-950 border-rose-400 font-extrabold shadow-[0_0_12px_rgba(244,63,94,0.35)] animate-pulse'
                          : theme === 'windows'
                            ? 'bg-[#c0c0c0] text-[#555] border-t-white border-l-white border-b-slate-700 border-r-slate-700 active:bg-slate-300 font-mono'
                            : 'bg-slate-900/60 text-slate-450 border-slate-800 hover:text-slate-300 hover:border-slate-700'}`}
                    >
                      ROBOT-MODE 🤖
                    </button>
                  </div>
                  <p className={`text-[10px] mt-2.5 font-mono leading-relaxed transition-all duration-200
                    ${theme === 'windows' ? 'text-neutral-700 font-bold' : 'text-slate-400'}`}
                  >
                    {difficulty === 'easy' && "★ EASY PROTOCOL: System timing registers extended. Lower stress, suited for carbon lifeforms."}
                    {difficulty === 'medium' && "★ MEDIUM PROTOCOL: Standard timed velocity bounds. Typical human reaction constraints."}
                    {difficulty === 'hard' && "★ ROBOT-MODE: Timers decreased by 40%. Requires nanosecond computational logic."}
                  </p>
                </div>

                <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-md mx-auto p-4 transition-all duration-300
                  ${theme === 'windows'
                    ? 'font-mono text-xs text-[#333] border border-[#808080] bg-[#f8f8f8]'
                    : 'font-sans text-xs text-slate-300 border border-slate-800/80 bg-[#0d121f] rounded-lg shadow-sm'
                  }`}
                >
                  <div className="flex gap-2 items-start">
                    <span className={`${theme === 'windows' ? 'text-[#000080]' : 'text-emerald-500'} font-bold`}>»</span>
                    <span><strong>10 Checkpoints</strong> spanning cognitive recall, motor alignment, moral verification.</span>
                  </div>
                  <div className="flex gap-2 items-start">
                    <span className={`${theme === 'windows' ? 'text-[#000080]' : 'text-emerald-500'} font-bold`}>»</span>
                    <span><strong>Temporal penalties</strong> added for mistakes (+2s penalty per failure).</span>
                  </div>
                  <div className="flex gap-2 items-start">
                    <span className={`${theme === 'windows' ? 'text-[#000080]' : 'text-emerald-500'} font-bold`}>»</span>
                    <span><strong>Stress distortions</strong>: screen static interference the slower you perform.</span>
                  </div>
                  <div className="flex gap-2 items-start">
                    <span className={`${theme === 'windows' ? 'text-[#000080]' : 'text-emerald-500'} font-bold`}>»</span>
                    <span><strong>Official Conformance stamp</strong> certificate provided for sharing at completed state.</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={handleStartGame}
                    className={`px-10 py-3 font-bold transition-all duration-200 select-none cursor-pointer text-sm uppercase tracking-wider
                      ${theme === 'windows'
                        ? 'bg-[#c0c0c0] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-black active:border-t-black active:border-l-black active:border-r-white active:border-b-white text-black hover:bg-[#d8d8d8] shadow-sm font-bold font-mono'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-lg hover:shadow-[0_4px_16px_rgba(16,185,129,0.3)] shadow-md hover:-translate-y-0.5 active:translate-y-0'
                      }`}
                  >
                    BEGIN COGNITIVE ASSESSMENT
                  </button>
                </div>

                <div className={`text-[10px] font-mono select-none ${theme === 'windows' ? 'text-[#666]' : 'text-slate-500'}`}>
                  *Administrative Notice 3000: Initializing triggers the real-time high-velocity diagnostic testing ticker.*
                </div>

              </div>
            )}

            {/* VIEW 2: ACTIVE GAME RECESSED */}
            {gameState === 'active' && (
              <div className="flex flex-col h-full justify-between space-y-6 select-none font-sans">
                
                {/* Level indicators inside white/dark frame */}
                <div className={`flex flex-col sm:flex-row justify-between items-center p-2 border-b select-none transition-all duration-300 gap-2
                  ${theme === 'windows' 
                    ? 'bg-[#c0c0c0] border-b-2 border-b-[#808080] text-black font-mono text-xs' 
                    : 'bg-[#0d121f] border-b border-slate-800/60 text-slate-300 rounded-lg text-xs font-sans'}`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-0.5 border uppercase select-none
                      ${theme === 'windows' ? 'bg-[#ffff00] border-black text-black font-mono' : 'bg-[#070a13] border-slate-800 text-emerald-400 rounded-md font-mono'}`}
                    >
                      {currentLevelIndex === easterEggLevelIndex ? "⚠️ BYPASS" : `TASK ${currentLevelIndex + 1} / ${TOTAL_LEVELS}`}
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 border uppercase select-none
                      ${theme === 'windows'
                        ? 'border-[#808080] bg-[#eaeaea] text-[#111] font-mono font-bold'
                        : difficulty === 'easy'
                          ? 'border-emerald-500/50 text-emerald-400 bg-emerald-950/25'
                          : difficulty === 'hard'
                            ? 'border-rose-500/50 text-rose-450 bg-rose-950/25 animate-pulse'
                            : 'border-amber-500/50 text-amber-450 bg-amber-950/25'}`}
                    >
                      {difficulty === 'hard' ? "ROBOT-MODE 🤖" : difficulty.toUpperCase()}
                    </span>
                    <span className={`font-bold transition-all duration-300 ${theme === 'windows' ? 'text-[#000080]' : 'text-slate-100 font-sans'}`}>
                      {currentLevelIndex === easterEggLevelIndex ? (
                        easterEggType === 'pixel' ? "⚠️ SYSTEM EXPLOIT: MICRO-GLITCH EXTERMINATOR" : "⚠️ DATA RECOVERY: VOCODE SIGNAL ANALYSIS"
                      ) : (
                        <>
                          {currentLevelIndex === 0 && "EMOTIONAL RESONANCE DETECTOR"}
                          {currentLevelIndex === 1 && "NEUROMOTOR MOTOR CALIBRATION"}
                          {currentLevelIndex === 2 && "COMPLIANCE CONFIRMATION VECTORS"}
                          {currentLevelIndex === 3 && "SPECTRAL OLFACTORY TRANSLATION"}
                          {currentLevelIndex === 4 && "IMAGE PERSISTENCE COGNITION"}
                          {currentLevelIndex === 5 && "SYMBOLIC COMPLIANCE REGISTER"}
                          {currentLevelIndex === 6 && "OPTICAL RE-ALIGNMENT FIELD"}
                          {currentLevelIndex === 7 && "CYLINDER SPIN PROTOCOL"}
                          {currentLevelIndex === 8 && "METAPHYSICAL CONFORMANCE ASSESSMENT"}
                          {currentLevelIndex === 9 && "FINAL STATUTORY DOCUMENT PROTOCOL"}
                        </>
                      )}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-bold font-mono">
                    <span className={`px-1.5 py-0.5 rounded transition-all duration-300
                      ${theme === 'windows' 
                        ? 'text-rose-700 bg-red-100 border border-red-300 font-mono text-[11px]' 
                        : 'text-rose-400 bg-rose-950/40 border border-rose-900/30 text-xs'}`}
                    >
                      {mistakes} INFRACTIONS REGEXP
                    </span>
                  </div>
                </div>

                {/* Micro Penalty Banner Toast */}
                {penaltyMessage && (
                  <div className={`p-2.5 border text-xs flex items-center justify-between gap-4 font-mono
                    ${theme === 'windows' 
                      ? 'bg-red-50 border-red-600 text-red-900' 
                      : 'bg-red-950/20 border-red-900/60 text-red-300 rounded-lg'}`}
                  >
                    <div className="flex items-center gap-2 font-bold">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
                      <span>{penaltyMessage}</span>
                    </div>
                    <button 
                      onClick={() => setPenaltyMessage(null)} 
                      className="text-red-500 hover:text-red-400 underline font-black cursor-pointer text-xs"
                    >
                      DISMISS
                    </button>
                  </div>
                )}

                {/* Level challenge goes here */}
                <div className="flex-1 py-1">
                  {getLevelComponent()}
                </div>

                {/* Active assessment controls */}
                <div className={`border-t border-dashed mt-4 pt-3 flex justify-between items-center text-[10px] select-none transition-all duration-300
                  ${theme === 'windows' ? 'border-[#808080]/30 text-[#555] font-mono' : 'border-slate-850 text-slate-400 font-sans font-medium'}`}
                >
                  <span>SYSTEM_PORTAL: LIVE // PORTAL_3000 // BIOMETRIC_MATCH</span>
                  <button
                    onClick={() => {
                      sound.click();
                      sound.fail();
                      if (confirm("Reset the current check and reload standard buffer?")) {
                        handleStartGame();
                      }
                    }}
                    className={`flex items-center gap-1 font-bold underline transition-all cursor-pointer
                      ${theme === 'windows' ? 'text-[#1084d0] hover:text-red-600' : 'text-emerald-500 hover:text-rose-400'}`}
                  >
                    <RotateCcw className="w-3" /> [Hard Reboot Registry]
                  </button>
                </div>

              </div>
            )}

            {/* VIEW 3: COMPLETED RESULTS VIEW */}
            {gameState === 'completed' && (
              <div className="text-center space-y-6 relative select-none">
                
                <div className="absolute top-0 right-0 text-emerald-600 animate-pulse pointer-events-none opacity-20">
                  <Sparkles className="w-12 h-12" />
                </div>

                <div className={`inline-block text-xs font-bold px-3 py-1 border uppercase select-none
                  ${theme === 'windows' ? 'bg-[#ffff00] border-black text-black font-mono' : 'bg-[#070a13] border-slate-800 text-emerald-400 rounded-md font-mono'}`}
                >
                  REGISTRY AUDIT: COMPLETE
                </div>

                <div className="space-y-1.5">
                  <span className={`text-xs block uppercase font-mono ${theme === 'windows' ? 'text-[#555]' : 'text-slate-400'}`}>Administrative Classification Registry</span>
                  <h2 className={`text-3xl font-extrabold tracking-tight uppercase ${theme === 'windows' ? 'text-[#000080]' : 'text-white'}`}>
                    CLASSIFICATION: {calculateHumanityScore()}% HUMAN
                  </h2>
                  <span className="text-[11px] font-mono text-rose-500 block uppercase font-bold">
                    (MARGIN OF ERROR: {100 - calculateHumanityScore()}% CONTRABAND SILICON CHANNELS DETECTED)
                  </span>
                  {calculateHumanityScore() > 80 ? (
                    <span className={`inline-block text-xs px-3 py-1 font-bold mt-1.5
                      ${theme === 'windows' ? 'bg-emerald-100 border border-emerald-500 text-emerald-800 font-mono' : 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/30 rounded-md font-sans'}`}
                    >
                      🟢 STATUS: BIO-AUTHENTICITY ENFORCED
                    </span>
                  ) : (
                    <span className={`inline-block text-xs px-3 py-1 font-bold mt-1.5
                      ${theme === 'windows' ? 'bg-yellow-100 border border-yellow-600 text-yellow-800 font-mono' : 'bg-amber-950/40 text-amber-400 border border-amber-900/30 rounded-md font-sans'}`}
                    >
                      ⚠️ STATUS: ELEVATED MECHANICAL CONFORMITY FLAGGED
                    </span>
                  )}
                </div>

                {/* Statistics Box */}
                <div className={`grid grid-cols-2 gap-4 max-w-sm mx-auto py-4 text-left transition-all duration-300
                  ${theme === 'windows' ? 'border-y-2 border-[#808080] font-mono' : 'border-y border-slate-800'}`}
                >
                  <div className={`p-2.5 transition-all duration-300 ${theme === 'windows' ? 'bg-[#f8f8f8] border border-[#808080]' : 'bg-[#0d121f] border border-slate-800 rounded-lg shadow-sm font-sans'}`}>
                    <span className={`text-[10px] block uppercase font-bold ${theme === 'windows' ? 'text-[#555] font-mono' : 'text-slate-400 font-mono'}`}>Total speed score:</span>
                    <span className={`text-lg font-bold block ${theme === 'windows' ? 'text-black font-mono' : 'text-slate-100 font-mono'}`}>{elapsedTime.toFixed(2)}s</span>
                  </div>
                  <div className={`p-2.5 transition-all duration-300 ${theme === 'windows' ? 'bg-[#f8f8f8] border border-[#808080]' : 'bg-[#0d121f] border border-slate-800 rounded-lg shadow-sm font-sans'}`}>
                    <span className={`text-[10px] block uppercase font-bold ${theme === 'windows' ? 'text-[#555] font-mono' : 'text-slate-400 font-mono'}`}>Mistake penalties:</span>
                    <span className={`text-lg font-bold block ${theme === 'windows' ? 'text-black font-mono' : 'text-slate-100 font-mono'}`}>{mistakes} infractions</span>
                  </div>
                </div>

                {/* PB Beat Banner */}
                {isBeatingPb && (
                  <div className={`p-3 border text-xs flex items-center justify-center gap-2 max-w-sm mx-auto font-bold animate-pulse
                    ${theme === 'windows' 
                      ? 'bg-green-50 border-green-600 text-green-800 font-mono' 
                      : 'bg-emerald-950/20 border-emerald-900/40 text-emerald-400 rounded-lg font-sans'}`}
                  >
                    <Trophy className="w-4 h-4 text-amber-500 animate-bounce" /> 
                    <span>NEW HIGH SPEED INDEX COMMITTED TO LOCAL DRIVES</span>
                  </div>
                )}

                {/* Export / Share widgets */}
                <div className="space-y-3.5 max-w-md mx-auto pt-2">
                  <span className={`text-xs block font-semibold ${theme === 'windows' ? 'font-mono text-[#404040]' : 'font-sans text-slate-400'}`}>Export your official credentials to local storage or clipboards:</span>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleDownloadCertificate}
                      className={`flex-1 py-3 font-bold text-xs uppercase cursor-pointer flex items-center justify-center gap-1.5 transition-all duration-200
                        ${theme === 'windows'
                          ? 'bg-[#c0c0c0] border-t-2 border-l-2 border-white border-[#000] border-r-2 border-b-2 text-black active:translate-x-0.5 active:translate-y-0.5 hover:bg-[#d8d8d8] font-mono'
                          : 'bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-200 hover:bg-slate-750 shadow-sm rounded-lg hover:-translate-y-0.5 active:translate-y-0 font-sans'
                        }`}
                    >
                      <Download className={`w-4 h-4 ${theme === 'windows' ? 'text-[#000080]' : 'text-emerald-400'}`} /> DOWNLOAD CERTIFICATE
                    </button>

                    <button
                      onClick={handleCopyShare}
                      className={`flex-1 py-3 font-bold text-xs uppercase cursor-pointer flex items-center justify-center gap-1.5 transition-all duration-200
                        ${theme === 'windows'
                          ? 'bg-[#c0c0c0] border-t-2 border-l-2 border-white border-[#000] border-r-2 border-b-2 text-black active:translate-x-0.5 active:translate-y-0.5 hover:bg-[#d8d8d8] font-mono'
                          : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-sm rounded-lg hover:-translate-y-0.5 active:translate-y-0 font-sans font-extrabold'
                        }`}
                    >
                      <Share2 className={`w-4 h-4 ${theme === 'windows' ? 'text-[#000080]' : 'text-slate-950'}`} /> {copyAck ? "SCORECARD COPIED!" : "SHARE INDEX DATA"}
                    </button>
                  </div>

                  {copyAck && (
                    <p className="text-[11px] font-mono text-emerald-400 font-bold animate-pulse text-center">
                      Buffer loaded! Clean score summary formatted for easy channel distribution.
                    </p>
                  )}
                </div>

                {/* Reset Form */}
                <div className={`pt-4 border-t border-dashed ${theme === 'windows' ? 'border-[#808080]/50' : 'border-slate-800/60'}`}>
                  <button
                    onClick={handleStartGame}
                    className={`px-6 py-2 transition-all duration-200 text-xs font-bold cursor-pointer inline-flex items-center gap-1.5
                      ${theme === 'windows'
                        ? 'bg-[#c0c0c0] border-t border-l border-white border-r-[#404040] border-b-[#404040] border text-black hover:bg-[#d8d8d8] active:border-t-[#404040] active:border-l-[#404040] active:border-r-white active:border-b-white font-mono'
                        : 'bg-slate-800 hover:bg-slate-700 hover:border-slate-600 text-slate-200 rounded-lg shadow-sm border border-slate-700/50'
                      }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Run Biometric Audit Again
                  </button>
                </div>

              </div>
            )}

          </div>

          {/* ADMINISTRATIVE COMPLIANCE DIAGNOSTIC CONSOLE */}
          <div className="mt-3">
            <div className={`border transition-all duration-300 overflow-hidden flex flex-col
              ${theme === 'windows' 
                ? 'bg-[#c0c0c0] border-[#808080]' 
                : 'bg-[#090d16] border border-slate-800 rounded-lg shadow-sm'}`}
            >
              {/* Header of Logs Drawer */}
              <button
                onClick={() => { sound.click(); setShowAdminLogs(!showAdminLogs); }}
                className={`w-full p-2.5 text-left uppercase text-[10px] font-bold tracking-wider flex items-center justify-between cursor-pointer transition-all duration-150 select-none
                  ${theme === 'windows' 
                    ? 'bg-[#808080] text-white border-b-2 border-b-white font-mono' 
                    : 'bg-[#0f172a] text-slate-200 border-b border-slate-800 hover:bg-slate-800/80 hover:text-white'}`}
              >
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span>ADMINISTRATIVE COGNITIVE METRICS CONSOLE</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[9px]">
                  <span className={`px-1.5 py-0.5 rounded-sm bg-black text-emerald-405 border ${theme === 'windows' ? 'border-[#808080] text-emerald-400' : 'border-slate-800 text-emerald-400'}`}>
                    {adminLogs.length} EVENTS
                  </span>
                  <span>{showAdminLogs ? "▼ [COLLAPSE]" : "▲ [EXPAND LOGS]"}</span>
                </div>
              </button>

              {/* Real-time Ticker list */}
              {showAdminLogs && (
                <div 
                  className={`p-3 h-44 overflow-y-auto font-mono text-[11px] space-y-2 select-text transition-all duration-300
                    ${theme === 'windows' 
                      ? 'bg-white text-black border-t-2 border-t-[#808080]' 
                      : 'bg-[#04060b] text-[#34d399] border-t border-slate-800'}`}
                >
                  {adminLogs.map((log) => (
                    <div key={log.id} className="flex gap-2 items-start border-b border-dotted pb-1 hover:bg-[#808080]/5 transition-colors duration-100 border-neutral-700/10">
                      <span className="text-gray-500 font-bold select-none">{log.timestamp}</span>
                      <span className={`font-black select-none
                        ${log.level === 'CRITICAL' 
                          ? 'text-red-500 font-extrabold' 
                          : log.level === 'WARN' 
                            ? 'text-amber-500 font-extrabold' 
                            : theme === 'windows' ? 'text-blue-900 font-extrabold' : 'text-cyan-400 font-extrabold'}`}
                      >
                        [{log.level}]
                      </span>
                      <span className={theme === 'windows' && log.level === 'CRITICAL' ? 'text-red-700 font-bold' : 'text-slate-300'}>
                        {log.message}
                      </span>
                    </div>
                  ))}
                  {adminLogs.length === 0 && (
                    <div className="text-gray-500 text-center py-6">
                      [ WAITING FOR PLAYER COGNITIVE MOTOR SUB-EMISSIONS... ]
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* LOWER OPERATIONAL BAR - WINDOW FOOTER */}
          <div className={`flex justify-between items-center p-2 text-xs select-none transition-all duration-300
            ${theme === 'windows' 
              ? 'bg-[#c0c0c0] border border-t-[#808080] border-l-[#808080] border-r-white border-b-white text-black font-mono' 
              : 'bg-[#0d121f] border border-slate-800/80 rounded-xl text-slate-400 font-sans'}`}
          >
            <div className={`flex items-center gap-4 text-[10px] font-bold uppercase ${theme === 'windows' ? 'px-2 text-black' : 'text-slate-400 font-sans'}`}>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse border border-black"></div>
                <span>COMMUNICATIONS ONLINE</span>
              </div>
              <div className="hidden sm:inline">REGISTRANT: ASSET_9022</div>
              <div className="hidden md:inline">CELL: CH-3000</div>
            </div>
            <div className={`text-[10px] pr-2 ${theme === 'windows' ? 'font-mono text-black' : 'font-mono text-slate-400 font-semibold'}`}>
              BEST SEC CONFORMANCE: {personalBest ? `${personalBest.toFixed(2)} SEC` : "00:00.00 SEC"}
            </div>
          </div>

        </div>

      </div>


      {/* DEVELOPER ATTRIBUTION EXTRA SPECIAL BAR */}
      <div className={`mt-4 px-4 py-2 text-[10px] sm:text-xs font-mono flex flex-wrap gap-x-4 gap-y-1 items-center justify-center select-text tracking-wide transition-all duration-300 z-10
        ${theme === 'windows'
          ? 'bg-[#c0c0c0] border border-b-[#808080] border-r-[#808080] border-t-white border-l-white text-black shadow-[1px_1px_0px_#000] font-bold'
          : 'bg-slate-900/40 border border-slate-800/60 text-slate-400 rounded-lg backdrop-blur-xs'}`}
      >
        <span>
          BUILT BY{" "}
          <a
            href="https://harishkotra.me"
            target="_blank"
            rel="noopener noreferrer"
            className={`font-semibold underline transition-colors cursor-pointer
              ${theme === 'windows'
                ? 'text-[#000080] hover:text-blue-700'
                : 'text-emerald-400 hover:text-emerald-300'}`}
          >
            HARISH KOTRA
          </a>
        </span>
        <span className={theme === 'windows' ? 'text-[#808080]' : 'text-slate-600'}>|</span>
        <span>
          CHECKOUT MY OTHER BUILDS:{" "}
          <a
            href="https://dailybuild.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className={`font-semibold underline transition-colors cursor-pointer
              ${theme === 'windows'
                ? 'text-[#000080] hover:text-blue-700'
                : 'text-cyan-400 hover:text-cyan-300'}`}
          >
            DAILYBUILD.XYZ
          </a>
        </span>
      </div>

      {/* FOOTNOTE DECORATIONS */}
      {theme === 'windows' && (
        <div className="mt-4 flex gap-8 items-center opacity-40 grayscale select-none text-black">
          <div className="w-12 h-12 border-2 border-black flex items-center justify-center font-bold font-sans">C-B</div>
          <div className="w-12 h-12 border-2 border-black flex items-center justify-center font-bold font-sans">Ω</div>
          <div className="w-12 h-12 border-2 border-black flex items-center justify-center font-bold font-sans">SEC</div>
        </div>
      )}

      {/* FULLSCREEN CLINICAL GLITCH OVERLAY ON ERROR */}
      {glitchActive && (
        <div className="fixed inset-0 z-50 pointer-events-none glitch-overlay-active flex flex-col items-center justify-center font-mono p-4">
          <div className="bg-black/95 p-6 border-4 border-red-650 text-red-500 shadow-[0_0_50px_rgba(220,38,38,0.85)] animate-pulse uppercase tracking-widest text-center select-none max-w-sm">
            <div className="text-md font-extrabold text-red-500">⚠️ INTERRUPT: SENSE FAULT ⚠️</div>
            <div className="text-[9px] text-red-400 mt-2 font-mono">[BIOMETRIC OUT-OF-BOUNDS INTERFERENCE SYSTEM ACTIVATED]</div>
            <div className={`text-[9px] mt-2 border-t border-red-900/40 pt-1.5 text-neutral-500 font-mono`}>
              *RECALIBRATING TELEMETRY CHANNELS (+PENALTY DEPLOYED)*
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
