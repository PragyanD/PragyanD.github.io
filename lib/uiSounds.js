/**
 * Tiny synthesized UI sounds for window actions — no audio assets needed.
 *
 * Each sound is a short pitched blip generated with the Web Audio API.
 * Loudness scales with the OS volume slider; volume 0 is fully silent.
 * The shared AudioContext is created lazily on first use, which always
 * follows a user gesture (click/keypress), so autoplay policies are satisfied.
 */

let ctx = null;

function getCtx() {
    if (typeof window === 'undefined') return null;
    if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => { });
    return ctx;
}

function blip({ from, to, duration, volume, peak, type = 'sine' }) {
    if (!volume || volume <= 0) return;
    const ac = getCtx();
    if (!ac) return;
    try {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        const t = ac.currentTime;
        osc.type = type;
        osc.frequency.setValueAtTime(from, t);
        osc.frequency.exponentialRampToValueAtTime(to, t + duration);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(peak * volume, t + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
        osc.connect(gain).connect(ac.destination);
        osc.start(t);
        osc.stop(t + duration + 0.02);
    } catch { /* audio is decorative — never let it break the UI */ }
}

/** Rising blip — window opens or restores. */
export function playOpenSound(volume) {
    blip({ from: 520, to: 760, duration: 0.09, volume, peak: 0.12 });
}

/** Falling blip — window closes. */
export function playCloseSound(volume) {
    blip({ from: 540, to: 320, duration: 0.11, volume, peak: 0.10 });
}

/** Quick descending swoop — window minimizes. */
export function playMinimizeSound(volume) {
    blip({ from: 600, to: 240, duration: 0.13, volume, peak: 0.08, type: 'triangle' });
}
