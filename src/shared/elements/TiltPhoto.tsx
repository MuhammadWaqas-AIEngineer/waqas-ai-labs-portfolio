import { useEffect, useRef } from "react";

type Props = {
    src: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
    badge?: string;
    ratio?: string;
};

export default function TiltPhoto({ src, alt, width, height, className = "", badge, ratio }: Props) {
    const rootRef = useRef<HTMLDivElement | null>(null);
    const cardRef = useRef<HTMLDivElement | null>(null);
    const imgRef = useRef<HTMLImageElement | null>(null);
    const glowRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const root = rootRef.current;
        const card = cardRef.current;
        const img = imgRef.current;
        const glow = glowRef.current;
        if (!root || !card || !img || !glow) return;

        let ctx: { revert: () => void } | undefined;
        let detach: (() => void) | undefined;
        let cancelled = false;

        import("gsap").then(({ default: gsap }) => {
            if (cancelled) return;
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

            ctx = gsap.context(() => {
                gsap.set(card, { transformPerspective: 1000, transformOrigin: "50% 50%" });
                if (reduce) return;

                gsap.to(root, { y: -12, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
                gsap.to(glow, { opacity: 0.95, scale: 1.06, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1 });

                if (!finePointer) {
                    gsap.fromTo(
                        card,
                        { rotationY: -6, rotationX: 2 },
                        { rotationY: 6, rotationX: -2, duration: 4, ease: "sine.inOut", yoyo: true, repeat: -1 },
                    );
                    return;
                }

                const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3.out" });
                const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3.out" });
                const ix = gsap.quickTo(img, "x", { duration: 0.8, ease: "power3.out" });
                const iy = gsap.quickTo(img, "y", { duration: 0.8, ease: "power3.out" });

                const onMove = (e: PointerEvent) => {
                    const r = root.getBoundingClientRect();
                    const px = (e.clientX - r.left) / r.width - 0.5;
                    const py = (e.clientY - r.top) / r.height - 0.5;
                    ry(px * 18);
                    rx(-py * 18);
                    ix(px * -10);
                    iy(py * -10);
                    card.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
                    card.style.setProperty("--my", `${(py + 0.5) * 100}%`);
                };
                const onLeave = () => {
                    rx(0);
                    ry(0);
                    ix(0);
                    iy(0);
                    card.style.setProperty("--mx", "50%");
                    card.style.setProperty("--my", "30%");
                };
                root.addEventListener("pointermove", onMove);
                root.addEventListener("pointerleave", onLeave);
                detach = () => {
                    root.removeEventListener("pointermove", onMove);
                    root.removeEventListener("pointerleave", onLeave);
                };
            }, root);
        });

        return () => {
            cancelled = true;
            detach?.();
            ctx?.revert();
        };
    }, []);

    return (
        <div ref={rootRef} className={`tilt-photo ${className}`.trim()} style={{ aspectRatio: ratio ?? `${width} / ${height}` }}>
            <div ref={glowRef} className="tilt-photo__glow" aria-hidden="true" />
            <div ref={cardRef} className="tilt-photo__card">
                <div className="tilt-photo__frame">
                    <img
                        ref={imgRef}
                        className="tilt-photo__img"
                        src={src}
                        alt={alt}
                        width={width}
                        height={height}
                        decoding="async"
                        fetchPriority="high"
                        draggable={false}
                    />
                    <div className="tilt-photo__glare" aria-hidden="true" />
                </div>
                {badge ? (
                    <span className="tilt-photo__badge">
                        <i aria-hidden="true" />
                        {badge}
                    </span>
                ) : null}
            </div>
        </div>
    );
}
