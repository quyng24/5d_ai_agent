import { useEffect, useRef } from 'react';

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number; // For snowflake (base radius), for balloon (width)
    height?: number; // Only for balloon
    speedY: number;
    speedX: number;
    swaySpeed: number;
    swayAmplitude: number;
    swayPhase: number;
    opacity: number;
    color?: string; // Hex or rgba color for balloons
    stringLength?: number; // String trail length for balloons
    isFadingOut: boolean; // Flag to fade out on effect end or switch
}

interface EffectsCanvasProps {
    effectType: 'snowflakes' | 'balloons' | null;
    spawnActive: boolean;
}

// Crisp elegant colors for a premium aesthetic
const BALLOON_COLORS = [
    { light: '#ff5c8a', dark: '#d91b5c' }, // Ruby Rose
    { light: '#4d94ff', dark: '#0052cc' }, // Sapphire Blue
    { light: '#26d07d', dark: '#008444' }, // Emerald Green
    { light: '#ffca36', dark: '#cc9600' }, // Amber Gold
    { light: '#a78bfa', dark: '#6d28d9' }, // Velvet Amethyst
    { light: '#f97316', dark: '#c2410c' }, // Crimson Orange
];

export default function EffectsCanvas({ effectType, spawnActive }: EffectsCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const effectTypeRef = useRef<'snowflakes' | 'balloons' | null>(effectType);
    const spawnActiveRef = useRef<boolean>(spawnActive);
    const particleIdCounter = useRef(0);

    // Sync refs so modern canvas frame draws have zero-friction access
    useEffect(() => {
        effectTypeRef.current = effectType;
    }, [effectType]);

    useEffect(() => {
        spawnActiveRef.current = spawnActive;
    }, [spawnActive]);

    // Handle switching/erasing effects smoothly
    useEffect(() => {
        // If we switched effects, fade out the old ones fast (300ms) to make room
        const currentParticles = particlesRef.current;
        if (currentParticles.length > 0) {
            const activeType = effectType;
            // Mark existing particles as fading out if they belong to a different type
            currentParticles.forEach((p) => {
                const isSnowflake = p.height === undefined;
                const belongsToCurrent = (isSnowflake && activeType === 'snowflakes') ||
                    (!isSnowflake && activeType === 'balloons');
                if (!belongsToCurrent) {
                    p.isFadingOut = true;
                }
            });
        }
    }, [effectType]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let localTime = 0;

        // High DPI sizing
        const handleResize = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            const dpr = window.devicePixelRatio || 1;

            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            ctx.restore();
            ctx.save();
            ctx.scale(dpr, dpr);
        };

        handleResize();
        window.addEventListener('resize', handleResize);

        const drawSnowflake = (c: CanvasRenderingContext2D, p: Particle) => {
            c.save();
            c.translate(p.x, p.y);
            c.globalAlpha = p.opacity;
            // Polar ice blue/white subtle clean color suited for formal backgrounds
            c.strokeStyle = 'rgba(224, 242, 254, 0.95)';
            c.lineWidth = 1.8;
            c.lineCap = 'round';

            const s = p.size; // Radiating length

            // Draw 6 elegant symmetric branches
            for (let i = 0; i < 6; i++) {
                c.rotate(Math.PI / 3);

                // Central rod
                c.beginPath();
                c.moveTo(0, 0);
                c.lineTo(0, s);
                c.stroke();

                // Dynamic decorative sub-veins for true high-fidelity formal snowflake
                c.beginPath();
                // Lower V branch
                c.moveTo(0, s * 0.45);
                c.lineTo(s * 0.25, s * 0.6);
                c.moveTo(0, s * 0.45);
                c.lineTo(-s * 0.25, s * 0.6);

                // Upper V branch
                c.moveTo(0, s * 0.75);
                c.lineTo(s * 0.15, s * 0.85);
                c.moveTo(0, s * 0.75);
                c.lineTo(-s * 0.15, s * 0.85);
                c.stroke();
            }
            c.restore();
        };

        const drawBalloon = (c: CanvasRenderingContext2D, p: Particle, timeSec: number) => {
            const w = p.size;
            const h = p.height || (p.size * 1.3);
            const strLen = p.stringLength || 45;

            c.save();
            c.translate(p.x, p.y);
            c.globalAlpha = p.opacity;

            // Color selection (gradient values)
            const colorScheme = BALLOON_COLORS.find(bc => bc.dark === p.color || bc.light === p.color) || BALLOON_COLORS[0];

            // Sophisticated radial spotlight to simulate elegant reflection and specular sheen
            const radGrad = c.createRadialGradient(-w * 0.15, -h * 0.2, w * 0.1, 0, 0, h * 0.6);
            radGrad.addColorStop(0, '#ffffff'); // Glinting spotlight reflection
            radGrad.addColorStop(0.2, colorScheme.light);
            radGrad.addColorStop(1, colorScheme.dark);

            // 1. Draw Balloon Body Shape (highly organic asymmetric egg curve)
            c.beginPath();
            c.moveTo(0, h * 0.5); // Bottom center pole of ribbon tie
            // Draw left half
            c.bezierCurveTo(-w * 0.55, h * 0.5, -w * 0.55, -h * 0.5, 0, -h * 0.5);
            // Draw right half
            c.bezierCurveTo(w * 0.55, -h * 0.5, w * 0.55, h * 0.5, 0, h * 0.5);

            c.fillStyle = radGrad;
            c.shadowColor = 'rgba(0, 0, 0, 0.15)';
            c.shadowBlur = 10;
            c.shadowOffsetY = 8;
            c.fill();
            c.shadowColor = 'transparent'; // Reset standard shadows immediately

            // 2. Draw Bottom Tie Knot (tiny neat triangle)
            c.beginPath();
            c.moveTo(0, h * 0.5);
            c.lineTo(-5, h * 0.5 + 5);
            c.lineTo(5, h * 0.5 + 5);
            c.closePath();
            c.fillStyle = colorScheme.dark;
            c.fill();

            // 3. Render 3D Glossy specular curved highlight notch
            c.beginPath();
            c.ellipse(-w * 0.22, -h * 0.22, w * 0.1, h * 0.15, Math.PI / 4, 0, Math.PI * 2);
            c.fillStyle = 'rgba(255, 255, 255, 0.35)';
            c.fill();

            // 4. Draw Organic String (delicately waving string trailing below)
            c.beginPath();
            c.moveTo(0, h * 0.5 + 4);

            const swayOffset = Math.sin(timeSec * 7 + p.swayPhase) * 6;
            c.bezierCurveTo(
                swayOffset, h * 0.5 + strLen * 0.3,
                -swayOffset, h * 0.5 + strLen * 0.7,
                swayOffset * 0.2, h * 0.5 + strLen
            );

            c.strokeStyle = 'rgba(203, 213, 225, 0.45)'; // Soft zinc-300 string lines
            c.lineWidth = 1.3;
            c.stroke();

            c.restore();
        };

        const runFrame = () => {
            localTime += 0.016; // Increment virtual seconds around 60fps
            const wWidth = window.innerWidth;
            const wHeight = window.innerHeight;

            // Clear the viewport clean of artifacts
            ctx.clearRect(0, 0, wWidth, wHeight);

            // 1. Spawning Mechanics
            if (spawnActiveRef.current && effectTypeRef.current) {
                if (effectTypeRef.current === 'snowflakes') {
                    // Keep a balanced count. Spawn snowflakes on a steady frequency
                    // Average density of 35-40 snowflakes on screen looks formal.
                    const maxSnow = 45;
                    const currentSnowCount = particlesRef.current.filter(p => p.height === undefined && !p.isFadingOut).length;

                    if (currentSnowCount < maxSnow && Math.random() < 0.25) {
                        // Medium size range: 11px to 17px radius
                        const size = 11 + Math.random() * 6;
                        particlesRef.current.push({
                            id: particleIdCounter.current++,
                            x: Math.random() * wWidth,
                            y: -size - 5,
                            size,
                            speedY: 1.1 + Math.random() * 1.5,
                            speedX: -0.3 + Math.random() * 0.6,
                            swaySpeed: 1.5 + Math.random() * 1.5,
                            swayAmplitude: 0.6 + Math.random() * 0.8,
                            swayPhase: Math.random() * Math.PI * 2,
                            opacity: 0, // Starts at 0, fades in beautifully as it enters
                            isFadingOut: false
                        });
                    }
                } else if (effectTypeRef.current === 'balloons') {
                    // Keep elegant density. Too many balloons looks cluttered, let's keep max 16-18 balloons.
                    const maxBalloons = 16;
                    const currentBalloonCount = particlesRef.current.filter(p => p.height !== undefined && !p.isFadingOut).length;

                    if (currentBalloonCount < maxBalloons && Math.random() < 0.09) {
                        // Medium size balloon width range: 34px to 44px
                        const size = 34 + Math.random() * 10;
                        const height = size * 1.28;
                        const stringLength = 40 + Math.random() * 20;
                        const randomColor = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)].dark;

                        particlesRef.current.push({
                            id: particleIdCounter.current++,
                            x: Math.random() * wWidth,
                            y: wHeight + height + stringLength + 10,
                            size,
                            height,
                            speedY: -1.3 - Math.random() * 1.4, // upward drift
                            speedX: -0.2 + Math.random() * 0.4,
                            swaySpeed: 1.2 + Math.random() * 1.6,
                            swayAmplitude: 0.4 + Math.random() * 0.6,
                            swayPhase: Math.random() * Math.PI * 2,
                            opacity: 0,
                            color: randomColor,
                            stringLength,
                            isFadingOut: false
                        });
                    }
                }
            }

            // 2. Physics & Draw loop
            particlesRef.current = particlesRef.current.map((p) => {
                const isSnowflake = p.height === undefined;

                // Transition opacity gracefully (fade in at birth, fade out at death)
                let opacity = p.opacity;
                if (p.isFadingOut || (!spawnActiveRef.current && opacity > 0)) {
                    opacity -= 0.035; // Beautiful smooth fade-out
                } else if (opacity < 1.0) {
                    opacity += 0.06; // Soft smooth entry fade-in
                    if (opacity > 1.0) opacity = 1.0;
                }

                // Apply general sway with trigonometric offset
                const sway = Math.sin(localTime * p.swaySpeed + p.swayPhase) * p.swayAmplitude;

                return {
                    ...p,
                    x: p.x + p.speedX + sway,
                    y: p.y + p.speedY,
                    opacity: Math.max(0, opacity),
                };
            });

            // Filter out dead particles
            particlesRef.current = particlesRef.current.filter((p) => {
                if (p.opacity <= 0) return false;

                const isSnowflake = p.height === undefined;
                if (isSnowflake) {
                    // Off screen limits
                    return p.y < wHeight + p.size + 10;
                } else {
                    // Balloons float off top
                    const stringLength = p.stringLength || 45;
                    const h = p.height || 50;
                    return p.y > -h - stringLength - 10;
                }
            });

            // Render remaining particles
            particlesRef.current.forEach((p) => {
                const isSnowflake = p.height === undefined;
                if (isSnowflake) {
                    drawSnowflake(ctx, p);
                } else {
                    drawBalloon(ctx, p, localTime);
                }
            });

            animationFrameRef.current = requestAnimationFrame(runFrame);
        };

        animationFrameRef.current = requestAnimationFrame(runFrame);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, []);

    return (
        <canvas
            id="effects-simulation-canvas"
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full pointer-events-none z-10"
        />
    );
}
