import React, { useRef, useState, useCallback } from "react";

/**
 * Subtle 3D parallax stage. Tilts children on mouse move,
 * adds a dark radial backdrop and a soft ground shadow.
 * Pure CSS perspective — works for any child (SVG, image, etc.)
 */
const ParallaxStage = ({ children, intensity = 6 }) => {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, x: 0, y: 0 });

  const handleMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({
        rx: -py * intensity,
        ry: px * intensity,
        x: px * 6,
        y: py * 6,
      });
    },
    [intensity]
  );

  const handleLeave = useCallback(() => setTilt({ rx: 0, ry: 0, x: 0, y: 0 }), []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative isolate overflow-hidden"
      style={{ perspective: "1600px" }}
      data-testid="parallax-stage"
    >
      {/* Radial backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, rgba(184,153,111,0.16) 0%, rgba(184,153,111,0.05) 30%, rgba(10,10,10,0) 70%), radial-gradient(80% 60% at 50% 100%, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 70%)",
        }}
      />
      {/* Subtle grid floor lines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
        style={{
          background:
            "linear-gradient(to top, rgba(184,153,111,0.12) 0%, rgba(184,153,111,0) 100%)",
        }}
      />

      {/* Tilting scene */}
      <div
        className="relative transition-transform duration-200 ease-out will-change-transform"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
          transformStyle: "preserve-3d",
        }}
      >
        {children}
      </div>

      {/* Soft ground reflection / shadow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-12 -bottom-6 h-12 blur-2xl"
        style={{
          background: "radial-gradient(ellipse at center, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 70%)",
        }}
      />
    </div>
  );
};

export default ParallaxStage;
