// ==========================================================================
// Web Audio API Soundscapes & Tactile Audio FX
// Adaptive Student Life Assistant (Zero external MP3 dependencies)
// ==========================================================================

const SoundSystem = (function() {
  let ctx = null;
  let isMuted = false;
  let masterVolume = 0.7; // 0.0 - 1.0 user slider
  let masterGain = null;
  let sfxGain = null;
  let ambientBusGain = null;

  // Active ambient generator state
  let ambientNodes = null;
  let currentAmbientType = null;
  let isAmbientPlayingFlag = false;
  let startSessionToken = 0;

  function ensureGraph() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.45, ctx.currentTime);
      masterGain.connect(ctx.destination);

      sfxGain = ctx.createGain();
      sfxGain.gain.setValueAtTime(1.0, ctx.currentTime);
      sfxGain.connect(masterGain);

      ambientBusGain = ctx.createGain();
      ambientBusGain.gain.setValueAtTime(isMuted ? 0 : masterVolume, ctx.currentTime);
      ambientBusGain.connect(masterGain);
    }
    return ctx;
  }

  function initAudio() {
    const audioCtx = ensureGraph();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  async function ensureReadyAsync() {
    const audioCtx = ensureGraph();
    if (!audioCtx) return null;
    if (audioCtx.state === 'suspended') {
      try {
        await audioCtx.resume();
      } catch (e) {}
    }
    return audioCtx;
  }

  // --- Sound Effects ---
  function playPop(freq = 440) {
    try {
      const audioCtx = initAudio();
      if (!audioCtx || audioCtx.state === 'suspended') return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, audioCtx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(sfxGain);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.09);
    } catch (e) {}
  }

  function playSuccessChime() {
    try {
      const audioCtx = initAudio();
      if (!audioCtx) return;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const startTime = audioCtx.currentTime + idx * 0.09;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.18, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.45);

        osc.connect(gain);
        gain.connect(sfxGain);

        osc.start(startTime);
        osc.stop(startTime + 0.45);
      });
    } catch (e) {}
  }

  function playGentleBell() {
    try {
      const audioCtx = initAudio();
      if (!audioCtx) return;
      const freqs = [392.00, 784.00, 1176.00];
      freqs.forEach((f, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, audioCtx.currentTime);

        const initialVol = 0.22 / (i + 1);
        gain.gain.setValueAtTime(initialVol, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 3.0);

        osc.connect(gain);
        gain.connect(sfxGain);

        osc.start();
        osc.stop(audioCtx.currentTime + 3.0);
      });
    } catch (e) {}
  }

  function playFanfare() {
    try {
      const audioCtx = initAudio();
      if (!audioCtx) return;
      const arpeggio = [523.25, 659.25, 783.99, 1046.50, 1318.51];
      arpeggio.forEach((f, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const t = audioCtx.currentTime + i * 0.11;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.2, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
        osc.connect(gain);
        gain.connect(sfxGain);
        osc.start(t);
        osc.stop(t + 0.55);
      });
    } catch (e) {}
  }

  // --- Ambient Generators ---
  function disposeNodes(nodes) {
    if (!nodes) return;
    if (nodes.interval) clearInterval(nodes.interval);
    if (nodes.initialTimeout) clearTimeout(nodes.initialTimeout);
    if (nodes.gain && ctx) {
      try {
        nodes.gain.gain.cancelScheduledValues(ctx.currentTime);
        nodes.gain.gain.setValueAtTime(Math.max(0.0001, nodes.gain.gain.value), ctx.currentTime);
        nodes.gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.2);
      } catch (e) {}
    }
    setTimeout(() => {
      if (nodes.source) {
        try { nodes.source.stop(); } catch (e) {}
        try { nodes.source.disconnect(); } catch (e) {}
      }
      if (nodes.gain) {
        try { nodes.gain.disconnect(); } catch (e) {}
      }
    }, 230);
  }

  function stopAmbient() {
    startSessionToken++;
    if (ambientNodes) {
      disposeNodes(ambientNodes);
      ambientNodes = null;
    }
    currentAmbientType = null;
    isAmbientPlayingFlag = false;
  }

  async function startAmbient(type) {
    if (!type || type === 'off') {
      stopAmbient();
      return false;
    }

    const token = ++startSessionToken;
    const audioCtx = await ensureReadyAsync();
    if (!audioCtx || token !== startSessionToken) return false;

    // Stop any previous track without invalidating our own token
    if (ambientNodes) {
      disposeNodes(ambientNodes);
      ambientNodes = null;
    }

    currentAmbientType = type;
    isAmbientPlayingFlag = true;

    const ambientGain = audioCtx.createGain();
    ambientGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    ambientGain.gain.exponentialRampToValueAtTime(0.55, audioCtx.currentTime + 0.65);
    ambientGain.connect(ambientBusGain);

    if (type === 'rain') {
      const bufferSize = audioCtx.sampleRate * 2;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.09;
        b6 = white * 0.115926;
      }
      const rainSource = audioCtx.createBufferSource();
      rainSource.buffer = noiseBuffer;
      rainSource.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(950, audioCtx.currentTime);

      rainSource.connect(filter);
      filter.connect(ambientGain);
      rainSource.start();

      ambientNodes = { source: rainSource, gain: ambientGain };
      return true;
    }

    if (type === 'fireplace') {
      const bufferSize = audioCtx.sampleRate * 2;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * 0.06;
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480, audioCtx.currentTime);
      noise.connect(filter);
      filter.connect(ambientGain);
      noise.start();

      const spawnCrackle = () => {
        if (token !== startSessionToken || !isAmbientPlayingFlag || isMuted || audioCtx.state !== 'running') return;
        const osc = audioCtx.createOscillator();
        const popGain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220 + Math.random() * 1400, audioCtx.currentTime);
        popGain.gain.setValueAtTime(0.05 + Math.random() * 0.07, audioCtx.currentTime);
        popGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.025 + Math.random() * 0.04);
        osc.connect(popGain);
        popGain.connect(ambientGain);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.07);
      };

      const crackleInterval = setInterval(() => {
        if (Math.random() > 0.35) spawnCrackle();
      }, 170);

      ambientNodes = { source: noise, gain: ambientGain, interval: crackleInterval };
      return true;
    }

    if (type === 'cafe') {
      const bufferSize = audioCtx.sampleRate * 3;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * 0.065;
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(360, audioCtx.currentTime);
      filter.Q.setValueAtTime(1.3, audioCtx.currentTime);

      noise.connect(filter);
      filter.connect(ambientGain);
      noise.start();

      ambientNodes = { source: noise, gain: ambientGain };
      return true;
    }

    if (type === 'lofi') {
      const pentatonic = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
      let step = 0;
      const playNote = () => {
        if (token !== startSessionToken || !isAmbientPlayingFlag || isMuted || audioCtx.state !== 'running') return;
        const note = pentatonic[(step++) % pentatonic.length];
        const osc = audioCtx.createOscillator();
        const noteGain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note, audioCtx.currentTime);

        noteGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
        noteGain.gain.exponentialRampToValueAtTime(0.14, audioCtx.currentTime + 0.08);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.1);

        osc.connect(noteGain);
        noteGain.connect(ambientGain);
        osc.start();
        osc.stop(audioCtx.currentTime + 2.2);
      };

      // Play immediate opening note so user hears feedback right away
      const initialTimeout = setTimeout(playNote, 120);
      const lofiInterval = setInterval(playNote, 2200);

      ambientNodes = { gain: ambientGain, interval: lofiInterval, initialTimeout };
      return true;
    }

    if (type === 'birds') {
      const bufferSize = audioCtx.sampleRate * 2;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * 0.025;
      }
      const breeze = audioCtx.createBufferSource();
      breeze.buffer = noiseBuffer;
      breeze.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(460, audioCtx.currentTime);
      breeze.connect(filter);
      filter.connect(ambientGain);
      breeze.start();

      const spawnChirp = () => {
        if (token !== startSessionToken || !isAmbientPlayingFlag || isMuted || audioCtx.state !== 'running') return;
        const baseFreq = 2600 + Math.random() * 1200;
        const chirpCount = Math.random() > 0.45 ? 2 : 1;
        for (let c = 0; c < chirpCount; c++) {
          const osc = audioCtx.createOscillator();
          const chirpGain = audioCtx.createGain();
          const startTime = audioCtx.currentTime + c * 0.1;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(baseFreq, startTime);
          osc.frequency.exponentialRampToValueAtTime(baseFreq + 800 + Math.random() * 500, startTime + 0.045);
          osc.frequency.exponentialRampToValueAtTime(baseFreq - 200, startTime + 0.09);

          chirpGain.gain.setValueAtTime(0.001, startTime);
          chirpGain.gain.exponentialRampToValueAtTime(0.09, startTime + 0.02);
          chirpGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.095);

          osc.connect(chirpGain);
          chirpGain.connect(ambientGain);
          osc.start(startTime);
          osc.stop(startTime + 0.1);
        }
      };

      const initialTimeout = setTimeout(spawnChirp, 200);
      const birdInterval = setInterval(() => {
        if (Math.random() > 0.25) spawnChirp();
      }, 1450);

      ambientNodes = { source: breeze, gain: ambientGain, interval: birdInterval, initialTimeout };
      return true;
    }

    stopAmbient();
    return false;
  }

  function applyBusGain() {
    if (ambientBusGain && ctx) {
      const target = isMuted ? 0 : Math.max(0, Math.min(1, masterVolume));
      ambientBusGain.gain.setTargetAtTime(target, ctx.currentTime, 0.05);
    }
  }

  function toggleMute() {
    initAudio();
    isMuted = !isMuted;
    applyBusGain();
    return isMuted;
  }

  function setMuted(muted) {
    initAudio();
    isMuted = !!muted;
    applyBusGain();
    return isMuted;
  }

  function setVolume(level) {
    initAudio();
    const numeric = Number(level);
    if (!Number.isNaN(numeric)) {
      masterVolume = Math.max(0, Math.min(1, numeric));
      if (masterVolume > 0 && isMuted) {
        isMuted = false;
      }
      applyBusGain();
    }
    return masterVolume;
  }

  return {
    init: initAudio,
    ensureReadyAsync,
    playPop,
    playSuccessChime,
    playGentleBell,
    playFanfare,
    startAmbient,
    stopAmbient,
    toggleMute,
    setMuted,
    setVolume,
    getVolume: () => masterVolume,
    isMuted: () => isMuted,
    isAmbientPlaying: () => isAmbientPlayingFlag,
    getCurrentAmbient: () => currentAmbientType
  };
})();
