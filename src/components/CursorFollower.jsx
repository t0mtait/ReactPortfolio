import { useEffect, useRef, useState } from 'react';

/**
 * Interactive ambient spotlight and fluid cursor trail.
 * Automatically disables on touch/mobile devices for optimal performance.
 */
function CursorFollower() {
    const cursorDotRef = useRef(null);
    const cursorRingRef = useRef(null);
    const spotlightRef = useRef(null);

    const [isPointerDevice, setIsPointerDevice] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const isVisibleRef = useRef(false);
    const isHoveredRef = useRef(false);

    // Effect 1: track pointer type and reduced-motion preference reactively
    useEffect(() => {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
            return undefined;
        }

        const pointerQuery = window.matchMedia('(pointer: fine)');
        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setIsPointerDevice(pointerQuery.matches);
        setPrefersReducedMotion(motionQuery.matches);

        const onPointerChange = (e) => setIsPointerDevice(e.matches);
        const onMotionChange = (e) => setPrefersReducedMotion(e.matches);
        pointerQuery.addEventListener('change', onPointerChange);
        motionQuery.addEventListener('change', onMotionChange);

        return () => {
            pointerQuery.removeEventListener('change', onPointerChange);
            motionQuery.removeEventListener('change', onMotionChange);
        };
    }, []);

    // Effect 2: attach listeners only while a fine pointer and motion are allowed
    useEffect(() => {
        if (!isPointerDevice || prefersReducedMotion) {
            return undefined;
        }

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let ringX = mouseX;
        let ringY = mouseY;
        let spotlightX = mouseX;
        let spotlightY = mouseY;
        let hasInitialized = false;
        let animationFrameId = null;

        const stopLoop = () => {
            if (animationFrameId !== null) {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
            }
        };

        // Smooth physics loop; only runs while positions are still settling
        const render = () => {
            ringX += (mouseX - ringX) * 0.18;
            ringY += (mouseY - ringY) * 0.18;
            spotlightX += (mouseX - spotlightX) * 0.09;
            spotlightY += (mouseY - spotlightY) * 0.09;

            const settled =
                Math.abs(mouseX - ringX) < 0.1 &&
                Math.abs(mouseY - ringY) < 0.1 &&
                Math.abs(mouseX - spotlightX) < 0.1 &&
                Math.abs(mouseY - spotlightY) < 0.1;

            if (settled) {
                ringX = spotlightX = mouseX;
                ringY = spotlightY = mouseY;
            }

            if (cursorDotRef.current) {
                cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
            }
            if (cursorRingRef.current) {
                cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
            }
            if (spotlightRef.current) {
                spotlightRef.current.style.transform = `translate3d(${spotlightX}px, ${spotlightY}px, 0)`;
            }

            animationFrameId = settled ? null : requestAnimationFrame(render);
        };

        const startLoop = () => {
            if (animationFrameId === null) {
                animationFrameId = requestAnimationFrame(render);
            }
        };

        const onMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            if (!hasInitialized) {
                hasInitialized = true;
                ringX = mouseX;
                ringY = mouseY;
                spotlightX = mouseX;
                spotlightY = mouseY;
            }

            if (!isVisibleRef.current) {
                isVisibleRef.current = true;
                setIsVisible(true);
            }

            // Update inner dot immediately for zero latency
            if (cursorDotRef.current) {
                cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
            }

            startLoop();
        };

        const onMouseLeave = () => {
            stopLoop();
            isVisibleRef.current = false;
            setIsVisible(false);
        };
        const onMouseEnter = () => {
            isVisibleRef.current = true;
            setIsVisible(true);
        };

        // Detect hover over interactive elements
        const handleElementOver = (e) => {
            const target = e.target;
            if (!(target instanceof Element)) return;
            const nextHovered = Boolean(
                target.closest('a') ||
                    target.closest('button') ||
                    target.closest('input') ||
                    target.closest('[role="button"]') ||
                    target.closest('.interactive-target')
            );
            if (nextHovered !== isHoveredRef.current) {
                isHoveredRef.current = nextHovered;
                setIsHovered(nextHovered);
            }
        };

        window.addEventListener('mousemove', onMouseMove, { passive: true });
        document.body.addEventListener('mouseleave', onMouseLeave);
        document.body.addEventListener('mouseenter', onMouseEnter);
        document.addEventListener('mouseover', handleElementOver, { passive: true });

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            document.body.removeEventListener('mouseleave', onMouseLeave);
            document.body.removeEventListener('mouseenter', onMouseEnter);
            document.removeEventListener('mouseover', handleElementOver);
            stopLoop();
        };
    }, [isPointerDevice, prefersReducedMotion]);

    if (!isPointerDevice || prefersReducedMotion) {
        return null;
    }

    return (
        <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
            {/* Ambient Dynamic Cursor Spotlight */}
            <div
                ref={spotlightRef}
                className="pointer-events-none absolute -top-[300px] -left-[300px] w-[600px] h-[600px] rounded-full blur-3xl transition-opacity duration-500 ease-out"
                style={{
                    opacity: isVisible ? 1 : 0,
                    background:
                        'radial-gradient(circle, rgba(99, 102, 241, 0.16) 0%, rgba(168, 85, 247, 0.09) 35%, rgba(6, 182, 212, 0.04) 60%, transparent 75%)',
                    willChange: 'transform',
                }}
            />

            {/* Outer Glowing Trailing Halo Ring */}
            <div
                ref={cursorRingRef}
                className="pointer-events-none absolute -top-5 -left-5 w-10 h-10 rounded-full border flex items-center justify-center"
                style={{
                    opacity: isVisible ? 1 : 0,
                    borderColor: isHovered
                        ? 'rgba(129, 140, 248, 0.95)'
                        : 'rgba(99, 102, 241, 0.45)',
                    backgroundColor: isHovered
                        ? 'rgba(99, 102, 241, 0.16)'
                        : 'rgba(99, 102, 241, 0.03)',
                    boxShadow: isHovered
                        ? '0 0 20px 4px rgba(99, 102, 241, 0.4)'
                        : '0 0 10px 1px rgba(99, 102, 241, 0.15)',
                    transition:
                        'border-color 150ms ease-out, background-color 150ms ease-out, box-shadow 150ms ease-out, opacity 150ms ease-out',
                    willChange: 'transform',
                }}
            />

            {/* Inner Precision Dot */}
            <div
                ref={cursorDotRef}
                className="pointer-events-none absolute -top-1 -left-1 w-2 h-2 rounded-full bg-indigo-500 dark:bg-white shadow-[0_0_8px_rgba(99,102,241,0.8)]"
                style={{
                    opacity: isVisible ? 1 : 0,
                    transition: 'opacity 150ms ease-out',
                    willChange: 'transform',
                }}
            />
        </div>
    );
}

export default CursorFollower;
