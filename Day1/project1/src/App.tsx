/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Snowflake, Cpu, Layers, ShieldCheck, Timer } from 'lucide-react';
import EffectsCanvas from './components/EffectCanvas';

export default function App() {
    const [activeEffect, setActiveEffect] = useState<'snowflakes' | 'balloons' | null>(null);
    const [spawnActive, setSpawnActive] = useState<boolean>(false);
    const [timeLeft, setTimeLeft] = useState<number>(0);

    // Keep references to active interval and timeouts for instant cancellations on rapid clicks
    const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
    const cleanupTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    // Clear timers on component unmount
    useEffect(() => {
        return () => {
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
            if (cleanupTimeoutRef.current) clearTimeout(cleanupTimeoutRef.current);
        };
    }, []);

    const triggerEffect = (effect: 'snowflakes' | 'balloons') => {
        // 1. Instantly clear any running simulations & pending cleanups
        if (timerIntervalRef.current) {
            clearInterval(timerIntervalRef.current);
            timerIntervalRef.current = null;
        }
        if (cleanupTimeoutRef.current) {
            clearTimeout(cleanupTimeoutRef.current);
            cleanupTimeoutRef.current = null;
        }

        // 2. Initialise new simulation state
        setActiveEffect(effect);
        setSpawnActive(true);
        setTimeLeft(5.0);

        // 3. Fluid high-performance decimal countdown (ticks down every 100ms)
        timerIntervalRef.current = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 0.1) {
                    if (timerIntervalRef.current) {
                        clearInterval(timerIntervalRef.current);
                        timerIntervalRef.current = null;
                    }

                    // Simulation duration limit reached. Turn off spawner.
                    setSpawnActive(false);

                    // Let existing elements float/fall completely off the screen over 3.2 seconds before putting canvas into deep sleep
                    cleanupTimeoutRef.current = setTimeout(() => {
                        setActiveEffect((current) => (current === effect ? null : current));
                    }, 3200);

                    return 0;
                }
                // Round to one decimal place precisely
                return Number((prev - 0.1).toFixed(1));
            });
        }, 100);
    };

    // Helper values for visual bar computation
    const activePercent = (timeLeft / 5.0) * 100;

    return (
        <div className="h-screen w-full flex flex-col bg-[#0A0A0C] text-[#D1D1D1] overflow-hidden relative font-sans select-none">

            {/* Dynamic Visual Particle Canvas Overlay */}
            <EffectsCanvas effectType={activeEffect} spawnActive={spawnActive} />

            {/* Elegant Nav Header */}
            <nav className="h-16 border-b border-zinc-800/70 flex items-center justify-between px-6 md:px-10 bg-[#141419]/40 backdrop-blur-md z-50">
                <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-sm border border-zinc-550 flex items-center justify-center">
                        <div className="w-2.5 h-2.5 bg-zinc-400"></div>
                    </div>
                    <span className="tracking-[0.25em] font-bold text-xs text-white font-display">AETHER.OS</span>
                </div>
                <div className="text-[9px] tracking-widest text-zinc-500 uppercase flex gap-4 md:gap-8 font-mono select-none">
                    <span className="hidden sm:inline">System Status: Optimal</span>
                    <span>Environment: Manual</span>
                    <span>Version: 4.0.2</span>
                </div>
            </nav>

            {/* Main Simulation View Area */}
            <main id="particle-container" className="flex-1 relative flex flex-col items-center justify-center p-6 gap-8">

                {/* Module Aesthetic Left & Right Sidemenu Accents */}
                <div className="absolute bottom-24 left-10 hidden xl:flex flex-col gap-2 z-10 select-none">
                    <span className="text-[10px] text-zinc-650 uppercase tracking-widest font-mono">Module 01</span>
                    <div className="h-[1px] w-48 bg-zinc-800/80"></div>
                    <span className="text-[11px] text-zinc-500 font-mono">Solid State Precipitation</span>
                </div>
                <div className="absolute bottom-24 right-10 hidden xl:flex flex-col gap-2 text-right z-10 select-none">
                    <span className="text-[10px] text-zinc-650 uppercase tracking-widest font-mono">Module 02</span>
                    <div className="h-[1px] w-48 bg-zinc-800/80"></div>
                    <span className="text-[11px] text-zinc-500 font-mono">Aero-Static Buoyancy</span>
                </div>

                {/* Ambient background glow rings for depth */}
                <div className="absolute w-[600px] h-[600px] bg-white/2 rounded-full blur-[140px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

                {/* Dynamic Title Headers matching Elegant Dark layout */}
                <div className="text-center z-10 select-none max-w-xl flex flex-col gap-3">
                    <h1 className="text-4xl md:text-5xl font-light tracking-tighter text-white font-display">
                        Atmospheric Interface
                    </h1>
                    <p className="text-zinc-500 leading-relaxed text-xs uppercase tracking-[0.25em] max-w-md mx-auto">
                        Precise environmental simulation controls for professional spatial aesthetics and atmospheric modeling.
                    </p>
                </div>

                {/* Glass Controls Console Card */}
                <div className="relative z-20 w-full max-w-md bg-[#141419]/70 backdrop-blur-xl border border-white/8 rounded-xl shadow-2xl p-6 flex flex-col gap-5">

                    {/* Header Status Bar inside control card */}
                    <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
                        <div className="flex items-center gap-1.5 text-[9px] font-mono text-zinc-400 uppercase tracking-widest">
                            <Cpu className="w-3 h-3 text-zinc-400" />
                            Engine Config
                        </div>

                        {/* Elegant live status indicator light */}
                        <div className="flex items-center gap-1.5">
                            <span className="relative flex h-2 w-2">
                                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${timeLeft > 0 ? 'bg-white' : 'bg-zinc-500'
                                    }`}></span>
                                <span className={`relative inline-flex rounded-full h-2 w-2 ${timeLeft > 0 ? 'bg-white' : 'bg-zinc-550'
                                    }`}></span>
                            </span>
                            <span className="text-[9px] font-mono text-zinc-400 tracking-wider">
                                {timeLeft > 0 ? `SIMULATING (${timeLeft}s)` : "STATE: STABLE"}
                            </span>
                        </div>
                    </div>

                    {/* Interactive Button Grid conforming strictly to Elegant Dark's custom bracketed aesthetics */}
                    <div className="grid grid-cols-2 gap-4">

                        {/* Snowflakes Button */}
                        <button
                            id="trigger-snowflakes-button"
                            onClick={() => triggerEffect('snowflakes')}
                            className={`group relative px-4 py-5 border transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-2 ${activeEffect === 'snowflakes' && spawnActive
                                    ? 'border-white bg-white/5 text-white'
                                    : 'border-zinc-800 bg-transparent text-zinc-400 hover:border-zinc-500 hover:text-white'
                                }`}
                        >
                            <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-zinc-500 group-hover:border-white transition-colors duration-300" />
                            <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-zinc-500 group-hover:border-white transition-colors duration-300" />

                            <Snowflake className={`w-5 h-5 transition-transform duration-500 ${activeEffect === 'snowflakes' && spawnActive ? 'animate-spin' : 'group-hover:scale-110'}`} style={{ animationDuration: '10s' }} />
                            <span className="text-xs tracking-[0.25em] uppercase font-medium">Snowflakes</span>
                            <span className="text-[9px] font-mono text-zinc-500 group-hover:text-zinc-400">Medium Size</span>
                        </button>

                        {/* Balloons Button */}
                        <button
                            id="trigger-balloons-button"
                            onClick={() => triggerEffect('balloons')}
                            className={`group relative px-4 py-5 border transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-2 ${activeEffect === 'balloons' && spawnActive
                                    ? 'border-white bg-white/5 text-white'
                                    : 'border-zinc-800 bg-transparent text-zinc-400 hover:border-zinc-500 hover:text-white'
                                }`}
                        >
                            <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-zinc-500 group-hover:border-white transition-colors duration-300" />
                            <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-zinc-500 group-hover:border-white transition-colors duration-300" />

                            <svg
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className={`w-5 h-5 transition-transform duration-300 ${activeEffect === 'balloons' && spawnActive ? 'animate-bounce' : 'group-hover:scale-110'}`}
                            >
                                <path d="M12 2a6 6 0 0 0-6 6c0 3.8 3 7 6 7s6-3.2 6-7a6 6 0 0 0-6-6z" />
                                <path d="m12 15-2 2.5h4z" />
                                <path d="M12 17.5c.5.8-1 1.5-1 2.5s2 1.5 2 2.5" fill="none" strokeWidth="1.5" />
                            </svg>
                            <span className="text-xs tracking-[0.25em] uppercase font-medium">Balloons</span>
                            <span className="text-[9px] font-mono text-zinc-500 group-hover:text-zinc-400 font-medium">Medium Size</span>
                        </button>

                    </div>

                    {/* Dynamic Countdown & Telemetry Details Frame */}
                    {activeEffect && (
                        <div className="flex flex-col gap-3 p-4 border border-zinc-800/80 bg-zinc-950/50 rounded-lg">
                            <div className="flex items-center justify-between text-[10px] font-mono">
                                <span className="text-zinc-400 flex items-center gap-1.5">
                                    <Timer className="w-3.5 h-3.5 text-zinc-500" />
                                    Spawn Duration
                                </span>
                                <span className="text-white font-semibold">{timeLeft.toFixed(1)}s left</span>
                            </div>

                            {/* Progress visual line */}
                            <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                                <div
                                    className="h-full bg-white transition-all duration-100 ease-linear"
                                    style={{ width: `${activePercent}%` }}
                                />
                            </div>

                            {/* Advanced telemetry list */}
                            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-900 text-[10px] font-mono text-zinc-500">
                                <div className="flex flex-col">
                                    <span>VECTOR SIMULATION</span>
                                    <span className="text-zinc-300 font-semibold capitalize">{activeEffect}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span>DISCHARGE TYPE</span>
                                    <span className={`font-semibold ${spawnActive ? 'text-white' : 'text-zinc-400'}`}>
                                        {spawnActive ? 'ACTIVE SPOOL' : 'FADING OUT'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Physical Environment Parameter specs */}
                    <div className="flex flex-col gap-2.5 p-4 rounded-lg border border-zinc-800/40 bg-zinc-950/10 text-[11px] leading-relaxed text-zinc-400">
                        <div className="flex items-center gap-1.5 text-zinc-300 font-medium font-mono text-[9px] uppercase tracking-wider">
                            <Layers className="w-3.5 h-3.5 text-zinc-500" />
                            Simulation Models
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex gap-2">
                                <span className="font-semibold text-white/90 shrink-0 font-mono">Precip:</span>
                                <span>Gravitational field vectors with lateral sine wave swaying.</span>
                            </div>
                            <div className="flex gap-2">
                                <span className="font-semibold text-white/90 shrink-0 font-mono">Aero:</span>
                                <span>Anti-gravity buoyancy vector dynamics with glossy 3D spot specularities.</span>
                            </div>
                        </div>
                    </div>

                </div>
            </main>

            {/* Persistent Glass Control Footer */}
            <footer className="h-16 border-t border-zinc-800/70 bg-[#141419]/40 backdrop-blur-md flex items-center justify-between px-6 md:px-10 z-50 text-[10px] text-zinc-500 font-mono select-none">
                <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-zinc-400" />
                    WebGL Unified Matrix Core
                </div>
                <span>AETHER v4.0.2</span>
            </footer>

        </div>
    );
}
