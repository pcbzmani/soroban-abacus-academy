/* ==========================================================================
   Web Audio API Synthesized Wooden Soroban Sound Effects (Zero external files)
   ========================================================================== */

(function () {
  let ctx = null;
  let enabled = true;

  function getCtx() {
    if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtor();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function setEnabled(val) {
    enabled = Boolean(val);
  }

  function isEnabled() {
    return enabled;
  }

  // Crisp dry wooden bead clack
  function playBeadClack(pitchBoost = 0) {
    if (!enabled) return;
    const ac = getCtx();
    if (!ac) return;
    const now = ac.currentTime;

    // Short filtered noise burst for wood knock
    const bufferSize = Math.floor(ac.sampleRate * 0.032);
    const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
    }

    const noise = ac.createBufferSource();
    noise.buffer = buffer;

    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1150 + pitchBoost * 160, now);
    filter.Q.setValueAtTime(2.6, now);

    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.42, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);

    // Subtle resonant body tone
    const osc = ac.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(420 + pitchBoost * 45, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.025);

    const oscGain = ac.createGain();
    oscGain.gain.setValueAtTime(0.16, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.026);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);

    osc.connect(oscGain);
    oscGain.connect(ac.destination);

    noise.start(now);
    osc.start(now);
    osc.stop(now + 0.03);
  }

  // Mechanical reset button sweep sound
  function playReset() {
    if (!enabled) return;
    for (let i = 0; i < 4; i++) {
      setTimeout(() => playBeadClack(-1 + i * 0.5), i * 26);
    }
  }

  // Warm two-note chime for correct answers
  function playSuccess() {
    if (!enabled) return;
    const ac = getCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.085);
      g.gain.setValueAtTime(0.001, now + idx * 0.085);
      g.gain.linearRampToValueAtTime(0.14, now + idx * 0.085 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.085 + 0.28);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(now + idx * 0.085);
      osc.stop(now + idx * 0.085 + 0.3);
    });
  }

  // Soft low tone for gentle correction
  function playGentleError() {
    if (!enabled) return;
    const ac = getCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.linearRampToValueAtTime(195, now + 0.16);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  // Clean wooden tick for Flash Anzan numbers
  function playFlashTick() {
    if (!enabled) return;
    const ac = getCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  window.SorobanSound = {
    setEnabled,
    isEnabled,
    playBeadClack,
    playReset,
    playSuccess,
    playGentleError,
    playFlashTick,
  };
})();
