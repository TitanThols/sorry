/* A soft, original music-box tune generated live with Web Audio (no audio files). */
const Music = (() => {
  const STEP = 0.3; // seconds per note
  // MIDI notes; null = rest
  const MELODY = [
    76, 79, 84, 83,  81, 79, 76, 79,  77, 81, 79, 76,  74, 76, 72, null,
    76, 79, 84, 86,  84, 83, 81, 79,  77, 76, 74, 79,  72, null, null, null,
  ];
  const BASS = [48, 45, 41, 43]; // C, A, F, G
  const freq = (m) => 440 * Math.pow(2, (m - 69) / 12);

  let actx, master, timer;
  let step = 0, nextTime = 0;
  let enabled = true, playing = false;

  function pluck(f, t, dur, vol) {
    const o1 = actx.createOscillator();
    const o2 = actx.createOscillator();
    const g = actx.createGain();
    const g2 = actx.createGain();
    o1.type = "sine";
    o2.type = "triangle";
    o1.frequency.value = f;
    o2.frequency.value = f * 2;
    g2.gain.value = 0.15;
    o1.connect(g);
    o2.connect(g2).connect(g);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(master);
    o1.start(t); o2.start(t);
    o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }

  function schedule() {
    while (nextTime < actx.currentTime + 0.4) {
      const m = MELODY[step % MELODY.length];
      if (m) pluck(freq(m), nextTime, 1.4, 0.5);
      if (step % 4 === 0) {
        const b = BASS[Math.floor(step / 4) % BASS.length];
        pluck(freq(b), nextTime, 2.4, 0.35);
        pluck(freq(b + 7), nextTime + STEP * 2, 1.6, 0.18);
      }
      nextTime += STEP;
      step++;
    }
  }

  function setup() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    actx = new AC();
    master = actx.createGain();
    master.gain.value = 0.16;
    // gentle echo
    const delay = actx.createDelay();
    const feedback = actx.createGain();
    delay.delayTime.value = 0.33;
    feedback.gain.value = 0.28;
    master.connect(actx.destination);
    master.connect(delay);
    delay.connect(feedback).connect(delay);
    delay.connect(actx.destination);
    return true;
  }

  return {
    get enabled() { return enabled; },
    start() {
      if (!enabled || playing) return;
      if (!actx && !setup()) return;
      actx.resume();
      playing = true;
      nextTime = actx.currentTime + 0.1;
      schedule();
      timer = setInterval(schedule, 100);
    },
    stop() {
      playing = false;
      clearInterval(timer);
      if (actx) actx.suspend();
    },
    toggle() {
      if (enabled && !playing) { this.start(); return true; }
      enabled = !enabled;
      enabled ? this.start() : this.stop();
      return enabled;
    },
  };
})();
