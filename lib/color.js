/**
 * Color utilities for deriving the OS accent color from the active wallpaper.
 *
 * The accent is exposed as CSS custom properties on <html>:
 *   --accent-r / --accent-g / --accent-b  (numeric channels for rgba() composition)
 *   --os-accent                            (resolved color, used by focus styles)
 */

/** CSS var triple for composing accent colors: `rgba(${ACCENT_RGB}, 0.25)` */
export const ACCENT_RGB = "var(--accent-r), var(--accent-g), var(--accent-b)";

/** Default accent (Windows blue) used before sampling and as extraction fallback. */
export const DEFAULT_ACCENT = { r: 0, g: 120, b: 212 };

function rgbToHsl(r, g, b) {
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const l = (max + min) / 2;
    if (max === min) return { h: 0, s: 0, l };
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h;
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0));
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    return { h: h * 60, s, l };
}

function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r, g, b;
    if (h < 60) [r, g, b] = [c, x, 0];
    else if (h < 120) [r, g, b] = [x, c, 0];
    else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c];
    else if (h < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    return { r: r + m, g: g + m, b: b + m };
}

/**
 * Pick a vibrant accent color from RGBA canvas pixel data.
 *
 * Builds a hue histogram weighted by saturation x value so the dominant
 * *colorful* region wins (a blue sky beats a larger gray road), averages
 * the winning bin's pixels, then clamps lightness/saturation into a band
 * that stays readable on the dark taskbar glass.
 */
export function extractVibrantColor(data) {
    const BINS = 36;
    const weights = new Array(BINS).fill(0);
    const sums = Array.from({ length: BINS }, () => [0, 0, 0, 0]); // r, g, b, count

    for (let i = 0; i < data.length; i += 4) {
        const r = data[i] / 255, g = data[i + 1] / 255, b = data[i + 2] / 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        const v = max;
        const s = max === 0 ? 0 : (max - min) / max;
        if (s < 0.25 || v < 0.3) continue; // skip washed-out pixels

        const d = max - min;
        let h;
        if (d === 0) h = 0;
        else if (max === r) h = ((g - b) / d + 6) % 6;
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        const bin = Math.floor((h * 60) / (360 / BINS)) % BINS;

        weights[bin] += s * v;
        sums[bin][0] += data[i];
        sums[bin][1] += data[i + 1];
        sums[bin][2] += data[i + 2];
        sums[bin][3] += 1;
    }

    let best = -1, bestWeight = 0;
    for (let i = 0; i < BINS; i++) {
        if (weights[i] > bestWeight) { bestWeight = weights[i]; best = i; }
    }
    if (best === -1) return { ...DEFAULT_ACCENT };

    const [sr, sg, sb, n] = sums[best];
    const hsl = rgbToHsl(sr / n / 255, sg / n / 255, sb / n / 255);
    hsl.s = Math.min(0.85, Math.max(0.5, hsl.s));
    hsl.l = Math.min(0.58, Math.max(0.45, hsl.l));
    const out = hslToRgb(hsl.h, hsl.s, hsl.l);
    return {
        r: Math.round(out.r * 255),
        g: Math.round(out.g * 255),
        b: Math.round(out.b * 255),
    };
}
