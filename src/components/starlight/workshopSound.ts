export type WorkshopSound = 'select' | 'open' | 'collect' | 'complete' | 'switch';

const notes: Record<WorkshopSound, number[]> = {
  select: [660], open: [523, 659], collect: [784, 1047], complete: [523, 659, 784, 1047, 1319, 1568], switch: [440, 587]
};

let context: AudioContext | undefined;
let enabled = false;

export function setWorkshopSoundEnabled(value: boolean) {
  enabled = value;
  if (!value || typeof window === 'undefined') return;
  try {
    context ??= new AudioContext();
    if (context.state === 'suspended') void context.resume().catch(() => {});
    playWorkshopSound('switch');
  } catch { /* Audio is an optional enhancement. */ }
}

export function playWorkshopSound(sound: WorkshopSound) {
  if (!enabled || !context || context.state !== 'running') return;
  const start = context.currentTime;
  notes[sound].forEach((frequency, index) => {
    const oscillator = context!.createOscillator();
    const gain = context!.createGain();
    const time = start + index * (sound === 'complete' ? .12 : .075);
    oscillator.type = 'triangle';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(.035, time + .008);
    gain.gain.exponentialRampToValueAtTime(.001, time + .085);
    oscillator.connect(gain);
    gain.connect(context!.destination);
    oscillator.start(time);
    oscillator.stop(time + .09);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
  });
}

export function announceWorkshopSound(sound: WorkshopSound) {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('workshop-sound', { detail: sound }));
}
