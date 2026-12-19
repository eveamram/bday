let ctx: AudioContext | null = null;
let rainGain: GainNode | null = null;
let rainSource: AudioBufferSourceNode | null = null;
let ringTimer = 0;
let muted = false;

function context() {
  if (!ctx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function unlockAudio() {
  const audio = context();
  if (rainSource) return;
  const buffer = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.2;
  }
  const source = audio.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 800;
  rainGain = audio.createGain();
  rainGain.gain.value = muted ? 0 : 0.07;
  source.connect(filter);
  filter.connect(rainGain);
  rainGain.connect(audio.destination);
  source.start();
  rainSource = source;
}

export function setMuted(next: boolean) {
  muted = next;
  if (rainGain) rainGain.gain.value = next ? 0 : 0.07;
  if (next) stopRing();
}

export function isMuted() {
  return muted;
}

export function thunder() {
  if (!ctx || muted) return;
  const audio = ctx;
  const length = Math.floor(audio.sampleRate * 1.4);
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    const fade = Math.pow(1 - i / length, 2);
    data[i] = (Math.random() * 2 - 1) * fade;
  }
  const source = audio.createBufferSource();
  source.buffer = buffer;
  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 180;
  const gain = audio.createGain();
  gain.gain.value = 0.35;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);
  source.start();
}

export function slam() {
  if (!ctx || muted) return;
  const audio = ctx;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(90, audio.currentTime);
  osc.frequency.exponentialRampToValueAtTime(40, audio.currentTime + 0.25);
  gain.gain.setValueAtTime(0.2, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.3);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + 0.32);
}

export function startRing() {
  stopRing();
  if (!ctx || muted) return;
  const audio = ctx;
  let on = false;
  const tick = () => {
    if (!ctx || muted) return;
    on = !on;
    if (on) {
      [440, 480].forEach((freq) => {
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.frequency.value = freq;
        gain.gain.value = 0.03;
        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start();
        osc.stop(audio.currentTime + 0.4);
      });
    }
  };
  tick();
  ringTimer = window.setInterval(tick, 900);
}

export function stopRing() {
  if (ringTimer) window.clearInterval(ringTimer);
  ringTimer = 0;
}
