import { useState, useEffect, useRef, useCallback } from 'react';

const BOOT_LOG = [
    { text: 'BIOS Version 2.0.26 - Pragyan Labs', delay: 100 },
    { text: 'CPU: Pragyan Core™ i9 @ 5.2GHz', delay: 200 },
    { text: 'Memory Test: 65536MB OK', delay: 300 },
    { text: 'Detecting Primary Master... OK', delay: 150 },
    { text: 'Detecting Secondary Master... OK', delay: 100 },
    { text: 'Verifying DMI Pool Data...', delay: 400 },
    { text: 'Booting PDOS kernel...', delay: 200 },
    { text: 'Loading UI modules...', delay: 150 },
    { text: 'Mounting /Users/pragyan/desktop...', delay: 250 },
    { text: 'Starting XServer...', delay: 200 },
    { text: 'Welcome to PDOS!', delay: 100 },
];

export default function BootSequence({ onComplete }) {
    const [lines, setLines] = useState([]);
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState('bios');
    const [showSkipHint, setShowSkipHint] = useState(false);
    const containerRef = useRef(null);
    const skippedRef = useRef(false);

    const handleSkip = useCallback(() => {
        if (!skippedRef.current) {
            skippedRef.current = true;
            onComplete();
        }
    }, [onComplete]);

    // Auto-focus the container so keyboard events work immediately
    useEffect(() => {
        containerRef.current?.focus();
    }, []);

    // Respect prefers-reduced-motion: skip the animated boot entirely
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            handleSkip();
        }
    }, [handleSkip]);

    // Show the skip hint after 1 second
    useEffect(() => {
        const timer = setTimeout(() => setShowSkipHint(true), 1000);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        let cancelled = false;
        let currentIdx = 0;
        let timerId;
        const addLine = () => {
            if (cancelled) return;
            if (currentIdx < BOOT_LOG.length) {
                const entry = BOOT_LOG[currentIdx];
                currentIdx++;
                setLines(prev => [...prev, entry.text]);
                timerId = setTimeout(addLine, entry.delay);
            } else {
                timerId = setTimeout(() => { if (!cancelled) setPhase('loading'); }, 300);
            }
        };
        timerId = setTimeout(addLine, 0);
        return () => { cancelled = true; clearTimeout(timerId); };
    }, []);

    useEffect(() => {
        if (phase === 'loading') {
            const audio = new Audio('/startup.wav');
            audio.load();
            let completionTimer;
            const interval = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        completionTimer = setTimeout(() => {
                            audio.play().catch(() => { });
                            onComplete();
                        }, 500);
                        return 100;
                    }
                    return prev + 2;
                });
            }, 30);
            return () => {
                clearInterval(interval);
                clearTimeout(completionTimer);
            };
        }
    }, [phase, onComplete]);

    return (
        <div
            ref={containerRef}
            tabIndex={0}
            role="region"
            aria-label="Boot sequence — press any key to skip"
            onClick={handleSkip}
            onKeyDown={handleSkip}
            className="boot-screen fixed inset-0 z-[1000] bg-black text-[#00ff41] font-mono p-10 flex flex-col items-start justify-start select-none cursor-none outline-none"
        >
            {/* CRT scanlines */}
            <div className="absolute inset-0 pointer-events-none z-10" style={{
                background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)",
                mixBlendMode: "overlay",
            }} />
            {/* Vignette */}
            <div className="absolute inset-0 pointer-events-none z-10" style={{
                background: "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.35) 100%)",
            }} />

            {phase === 'bios' && (
                <div className="w-full">
                    {lines.map((line, i) => (
                        <div key={i} className="mb-1 leading-tight text-sm uppercase">
                            {line}{i === lines.length - 1 && <span className="animate-pulse">_</span>}
                        </div>
                    ))}
                </div>
            )}

            {phase === 'loading' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black">
                    <div className="text-white text-4xl font-bold tracking-[0.2em] mb-12 flex items-center gap-4">
                        <span className="text-blue-500 italic">Pragyan</span>
                        <span className="font-light">OS</span>
                    </div>

                    <div
                        className="w-64 h-2 bg-white/5 rounded-full overflow-hidden border border-white/10 p-[1px]"
                        role="progressbar"
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label="Boot progress"
                    >
                        <div
                            className="h-full bg-gradient-to-r from-blue-600 via-blue-400 to-blue-600 transition-all duration-100 ease-linear rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <div className="mt-6 text-xs text-white/30 uppercase tracking-widest font-light">
                        Kernel v2.0.26-release
                    </div>
                </div>
            )}

            {/* Skip hint */}
            {showSkipHint && (
                <div className="absolute bottom-8 left-0 right-0 text-center text-xs text-white/45 tracking-widest uppercase transition-opacity duration-700 animate-pulse">
                    Press any key or click to skip
                </div>
            )}
        </div>
    );
}
