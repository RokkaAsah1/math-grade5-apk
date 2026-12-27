// 期末冲刺大作战 - Web Audio 合成音效模块（零外部依赖）
(function () {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.14, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  window.SoundFX = {
    isEnabled() {
      return enabled;
    },
    setEnabled(val) {
      enabled = !!val;
    },
    toggle() {
      enabled = !enabled;
      if (enabled) this.click();
      return enabled;
    },
    click() {
      playTone(620, 0.06, 'triangle', 0.09);
    },
    correct(streak = 1) {
      const boost = Math.min(streak - 1, 6) * 35;
      playTone(523.25 + boost, 0.12, 'triangle', 0.15, 0);
      playTone(659.25 + boost, 0.14, 'triangle', 0.16, 0.09);
      if (streak >= 3) {
        playTone(783.99 + boost, 0.2, 'sine', 0.16, 0.18);
      }
    },
    wrong() {
      playTone(260, 0.16, 'sawtooth', 0.09, 0);
      playTone(200, 0.22, 'sawtooth', 0.09, 0.12);
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        playTone(n, 0.22, 'triangle', 0.16, i * 0.11);
      });
    },
    star() {
      playTone(880, 0.12, 'sine', 0.13, 0);
      playTone(1174.66, 0.22, 'sine', 0.15, 0.1);
    }
  };
})();
