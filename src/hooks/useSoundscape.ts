"use client";

import { useEffect, useRef, useState } from "react";

export function useSoundscape() {
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  
  // Nodes refs for ambient wind
  const windGainNodeRef = useRef<GainNode | null>(null);
  const windFilterNodeRef = useRef<BiquadFilterNode | null>(null);
  const windSourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const windLfoIntervalRef = useRef<number | null>(null);

  // Initialize Audio Context on demand
  const initAudio = () => {
    if (audioCtxRef.current) return audioCtxRef.current;
    
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return null;
    
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;
    return ctx;
  };

  // Generate White Noise Buffer
  const createNoiseBuffer = (ctx: AudioContext) => {
    const bufferSize = ctx.sampleRate * 2; // 2 seconds of noise
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  };

  // Start Wind Synthesizer
  const startWind = (ctx: AudioContext) => {
    try {
      // 1. Noise Source
      const noiseBuffer = createNoiseBuffer(ctx);
      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      // 2. Filter (to shape noise into wind)
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 400;
      filter.Q.value = 2.0;

      // 3. Gain (Volume control)
      const gainNode = ctx.createGain();
      gainNode.gain.value = 0.0; // Start silent, fade in

      // Connect
      source.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Start source
      source.start(0);
      
      // Store references
      windSourceNodeRef.current = source;
      windFilterNodeRef.current = filter;
      windGainNodeRef.current = gainNode;

      // Fade in wind
      gainNode.gain.setValueAtTime(0.0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 3.0); // Gentle background volume

      // LFO - simulate gusting wind
      let time = 0;
      const lfoInterval = window.setInterval(() => {
        if (!filter || !gainNode || ctx.state === "suspended") return;
        
        time += 0.1;
        // Natural wind has multiple overlapping frequencies
        const freq = 350 + Math.sin(time * 0.4) * 150 + Math.cos(time * 1.3) * 80;
        const resonance = 1.8 + Math.sin(time * 0.3) * 0.8;
        const volume = 0.07 + Math.sin(time * 0.2) * 0.05 + (Math.max(0, Math.cos(time * 0.9)) * 0.04);

        filter.frequency.setTargetAtTime(freq, ctx.currentTime, 0.2);
        filter.Q.setTargetAtTime(resonance, ctx.currentTime, 0.2);
        gainNode.gain.setTargetAtTime(volume, ctx.currentTime, 0.4);
      }, 100);

      windLfoIntervalRef.current = lfoInterval;
    } catch (e) {
      console.error("Failed to start wind synthesizer:", e);
    }
  };

  // Stop Wind Synthesizer
  const stopWind = () => {
    const ctx = audioCtxRef.current;
    
    // Clear LFO interval
    if (windLfoIntervalRef.current !== null) {
      window.clearInterval(windLfoIntervalRef.current);
      windLfoIntervalRef.current = null;
    }

    // Fade out wind source
    if (windGainNodeRef.current && ctx) {
      const currentGain = windGainNodeRef.current.gain.value;
      windGainNodeRef.current.gain.setValueAtTime(currentGain, ctx.currentTime);
      windGainNodeRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.0);
      
      // Stop and disconnect after fade out
      const source = windSourceNodeRef.current;
      setTimeout(() => {
        try {
          source?.stop();
          source?.disconnect();
        } catch (err) {}
      }, 1100);
    }

    windSourceNodeRef.current = null;
    windFilterNodeRef.current = null;
    windGainNodeRef.current = null;
  };

  // Toggle Soundscape (Enable / Disable)
  const toggleAudio = async () => {
    const ctx = initAudio();
    if (!ctx) return;

    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    if (!audioEnabled) {
      setAudioEnabled(true);
      startWind(ctx);
      // Play entrance gong
      playGong(ctx);
    } else {
      setAudioEnabled(false);
      stopWind();
    }
  };

  // 1. Play Gong/Deep bell sound (Sacred Shrine vibe)
  const playGong = (customCtx?: AudioContext) => {
    const ctx = customCtx || audioCtxRef.current;
    if (!ctx || ctx.state === "suspended" || (!audioEnabled && !customCtx)) return;

    const now = ctx.currentTime;
    
    // Deep fundamental tone
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(65.41, now); // C2

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(130.81, now); // C3
    // Detune slightly for rich chorus effect
    osc2.detune.setValueAtTime(8, now);

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.35, now + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 4.0); // Long decay

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    
    osc1.stop(now + 4.1);
    osc2.stop(now + 4.1);
  };

  // 2. Play Sword Slash/Swoosh Sound (Satisfying click/hover feedback)
  const playSlash = () => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state === "suspended" || !audioEnabled) return;

    const now = ctx.currentTime;

    // A. Pitch sweep oscillator (metallic draw)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1600, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.18);

    oscGain.gain.setValueAtTime(0.07, now);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    
    // B. Burst of shaped high-pass noise (the wind slash)
    const bufferSize = ctx.sampleRate * 0.15; // 150ms slice
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(3000, now);
    filter.frequency.exponentialRampToValueAtTime(800, now + 0.15);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.18, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    noiseSource.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    // Start all
    osc.start(now);
    noiseSource.start(now);

    // Cleanup
    osc.stop(now + 0.2);
    noiseSource.stop(now + 0.2);
  };

  // 3. Play Stance Switch (Heavy wood/drum strike + clean metal hum)
  const playStanceSwitch = (stanceIndex: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state === "suspended" || !audioEnabled) return;

    const now = ctx.currentTime;
    
    // A. Drum Strike (Tsuzumi/Taiko feel)
    // Low-frequency sine sweep
    const drumOsc = ctx.createOscillator();
    const drumGain = ctx.createGain();
    
    drumOsc.type = "triangle";
    // Change pitch slightly based on stance selected
    const baseFreq = 90 + stanceIndex * 20;
    drumOsc.frequency.setValueAtTime(baseFreq, now);
    drumOsc.frequency.exponentialRampToValueAtTime(35, now + 0.25);

    drumGain.gain.setValueAtTime(0.4, now);
    drumGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    drumOsc.connect(drumGain);
    drumGain.connect(ctx.destination);

    // B. Resonant metallic chime (combining a couple of high sines)
    const chime1 = ctx.createOscillator();
    const chime2 = ctx.createOscillator();
    const chimeGain = ctx.createGain();

    chime1.type = "sine";
    chime1.frequency.setValueAtTime(440 + stanceIndex * 110, now);
    
    chime2.type = "sine";
    chime2.frequency.setValueAtTime(659 + stanceIndex * 165, now);

    chimeGain.gain.setValueAtTime(0, now);
    chimeGain.gain.linearRampToValueAtTime(0.05, now + 0.02);
    chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    chime1.connect(chimeGain);
    chime2.connect(chimeGain);
    chimeGain.connect(ctx.destination);

    drumOsc.start(now);
    chime1.start(now);
    chime2.start(now);

    drumOsc.stop(now + 0.45);
    chime1.stop(now + 0.7);
    chime2.stop(now + 0.7);
  };

  // Clean up nodes on unmount
  useEffect(() => {
    return () => {
      if (windLfoIntervalRef.current !== null) {
        window.clearInterval(windLfoIntervalRef.current);
      }
      try {
        windSourceNodeRef.current?.stop();
        windSourceNodeRef.current?.disconnect();
      } catch (e) {}
    };
  }, []);

  return {
    audioEnabled,
    toggleAudio,
    playSlash,
    playStanceSwitch,
    playGong: () => playGong(),
  };
}
