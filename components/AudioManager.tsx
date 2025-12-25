
import React, { useEffect, useRef, useState, createContext, useContext } from 'react';
import gsap from 'gsap';

interface AudioContextType {
  isMuted: boolean;
  toggleMute: () => void;
  playWhoosh: () => void;
  setSection: (section: string) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio must be used within an AudioProvider');
  return context;
};

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMuted, setIsMuted] = useState(true);
  const [currentSection, setCurrentSection] = useState('hero');
  
  const audioCtx = useRef<AudioContext | null>(null);
  const masterBus = useRef<GainNode | null>(null);
  const reverbNode = useRef<ConvolverNode | null>(null);
  
  const padLayer = useRef<GainNode | null>(null);
  const sparkleLayer = useRef<GainNode | null>(null);
  const breathLayer = useRef<GainNode | null>(null);
  const melodyLayer = useRef<GainNode | null>(null);
  const heartbeatLayer = useRef<GainNode | null>(null);

  const initEngine = () => {
    if (audioCtx.current) return;

    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    audioCtx.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    masterBus.current = master;

    const length = ctx.sampleRate * 6;
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const data = impulse.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 4);
      }
    }
    const rev = ctx.createConvolver();
    rev.buffer = impulse;
    rev.connect(master);
    reverbNode.current = rev;

    const pGain = ctx.createGain();
    pGain.connect(rev);
    padLayer.current = pGain;

    const createOsc = (freq: number, vol: number, detune: number = 0) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.detune.value = detune;
      g.gain.value = vol;
      
      const lfo = ctx.createOscillator();
      const lfoG = ctx.createGain();
      lfo.frequency.value = 0.1 + Math.random() * 0.1;
      lfoG.gain.value = vol * 0.3;
      lfo.connect(lfoG);
      lfoG.connect(g.gain);
      lfo.start();

      osc.connect(g);
      g.connect(pGain);
      osc.start();
      return osc;
    };

    createOsc(130.81, 0.3, 0);   // C3
    createOsc(164.81, 0.2, 3);   // E3
    createOsc(196.00, 0.2, -3);  // G3
    createOsc(246.94, 0.15, 5);  // B3
    createOsc(293.66, 0.1, -5);  // D4

    const sGain = ctx.createGain();
    sGain.connect(rev);
    sparkleLayer.current = sGain;

    const spawnSparkle = () => {
      if (isMuted || !audioCtx.current) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      const freq = [1046, 1174, 1318, 1567, 1760][Math.floor(Math.random() * 5)];
      osc.frequency.setValueAtTime(freq, now);
      env.gain.setValueAtTime(0, now);
      env.gain.linearRampToValueAtTime(0.05, now + 0.5);
      env.gain.exponentialRampToValueAtTime(0.001, now + 2);
      osc.connect(env);
      env.connect(sGain);
      osc.start(now);
      osc.stop(now + 2.1);
    };
    const sparkleInterval = setInterval(spawnSparkle, 3000);

    const bGain = ctx.createGain();
    bGain.connect(rev);
    breathLayer.current = bGain;

    const bFilter = ctx.createBiquadFilter();
    bFilter.type = 'lowpass';
    bFilter.frequency.value = 300;
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < ctx.sampleRate; i++) noiseData[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;
    const breathLfo = ctx.createOscillator();
    const breathLfoG = ctx.createGain();
    breathLfo.frequency.value = 0.12; 
    breathLfoG.gain.value = 250;
    breathLfo.connect(breathLfoG);
    breathLfoG.connect(bFilter.frequency);
    breathLfo.start();
    noise.connect(bFilter);
    bFilter.connect(bGain);
    noise.start();

    const mGain = ctx.createGain();
    mGain.connect(rev);
    melodyLayer.current = mGain;

    const spawnRomanticPluck = () => {
      if (isMuted || !audioCtx.current) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.50]; // C Major
      osc.frequency.setValueAtTime(notes[Math.floor(Math.random() * notes.length)], now);
      env.gain.setValueAtTime(0, now);
      env.gain.linearRampToValueAtTime(0.08, now + 0.05);
      env.gain.exponentialRampToValueAtTime(0.001, now + 4);
      osc.connect(env);
      env.connect(mGain);
      osc.start(now);
      osc.stop(now + 4.1);
    };
    const melInterval = setInterval(spawnRomanticPluck, 6000);

    const hGain = ctx.createGain();
    hGain.connect(master);
    heartbeatLayer.current = hGain;

    const scheduleHeartbeat = () => {
      if (isMuted || !audioCtx.current) return;
      const now = ctx.currentTime;
      const beat = (time: number, power: number) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.frequency.setValueAtTime(60, time);
        osc.frequency.exponentialRampToValueAtTime(30, time + 0.1);
        env.gain.setValueAtTime(0, time);
        env.gain.linearRampToValueAtTime(power, time + 0.02);
        env.gain.exponentialRampToValueAtTime(0.001, time + 0.2);
        osc.connect(env);
        env.connect(hGain);
        osc.start(time);
        osc.stop(time + 0.2);
      };
      beat(now, 0.06);
      beat(now + 0.3, 0.03);
    };
    const heartInterval = setInterval(scheduleHeartbeat, 3500);

    return () => {
      clearInterval(sparkleInterval);
      clearInterval(melInterval);
      clearInterval(heartInterval);
      breathLfo.stop();
    };
  };

  const toggleMute = async () => {
    if (!audioCtx.current) initEngine();
    if (audioCtx.current?.state === 'suspended') await audioCtx.current.resume();
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (masterBus.current) {
      gsap.to(masterBus.current.gain, { value: nextMute ? 0 : 0.8, duration: 3, ease: "power1.inOut" });
    }
  };

  useEffect(() => {
    if (!padLayer.current || !sparkleLayer.current || !breathLayer.current || !melodyLayer.current || !heartbeatLayer.current) return;
    let pV = 0.3, sV = 0.1, bV = 0.1, mV = 0.05, hV = 0.02;
    switch (currentSection) {
      case 'hero': pV = 0.6; sV = 0.2; bV = 0.2; mV = 0.2; hV = 0.04; break;
      case 'spotlight': pV = 0.4; sV = 0.15; bV = 0.2; mV = 0.1; hV = 0.03; break;
      case 'narrative': pV = 0.4; sV = 0.05; bV = 0.6; mV = 0.4; hV = 0.03; break;
      case 'cta': pV = 0.8; sV = 0.4; bV = 0.3; mV = 0.5; hV = 0.08; break;
      default: pV = 0.3; sV = 0.1; bV = 0.1; mV = 0.1; hV = 0.02;
    }
    const layers = [
      { ref: padLayer, val: pV }, { ref: sparkleLayer, val: sV },
      { ref: breathLayer, val: bV }, { ref: melodyLayer, val: mV },
      { ref: heartbeatLayer, val: hV }
    ];
    layers.forEach(l => {
      if (l.ref.current) gsap.to(l.ref.current.gain, { value: l.val, duration: 4, ease: "sine.inOut" });
    });
  }, [currentSection]);

  const playWhoosh = () => {
    if (isMuted || !audioCtx.current || !masterBus.current) return;
    const ctx = audioCtx.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(100, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2000, ctx.currentTime + 0.4);
    filter.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 1.8);
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8);
    osc.type = 'sine';
    osc.frequency.value = 180;
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterBus.current);
    osc.start();
    osc.stop(ctx.currentTime + 1.8);
  };

  const setSection = (section: string) => {
    if (section !== currentSection) setCurrentSection(section);
  };

  return (
    <AudioContext.Provider value={{ isMuted, toggleMute, playWhoosh, setSection }}>
      {children}
    </AudioContext.Provider>
  );
};
