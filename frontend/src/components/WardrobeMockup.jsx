import React, { useMemo } from "react";
import { WARDROBE_SWATCHES, lookupHex, lookupName } from "../data/designOptions";

// Real photographic base of a modern open wardrobe with white drawers + mirrors.
const BASE_URL =
  "https://images.pexels.com/photos/7535012/pexels-photo-7535012.jpeg?w=1600&h=960&fit=crop&auto=compress&cs=tinysrgb";

const WardrobeMockup = ({ config, className = "" }) => {
  const laminate = lookupHex(WARDROBE_SWATCHES.laminate, config.laminate, "#7B5F4A");
  const wood = lookupHex(WARDROBE_SWATCHES.wood, config.wood, "#C9A57A");
  const handle = lookupHex(WARDROBE_SWATCHES.handle, config.handle, "#B8996F");
  const wall = lookupHex(WARDROBE_SWATCHES.wall, config.wall, "#EAE2D2");
  const glass = lookupHex(WARDROBE_SWATCHES.glass, config.glass, "transparent");
  const isSliding = config.doorStyle === "sliding";
  const isRecessed = config.handle === "recessed";

  const lamMix = useMemo(() => pickBlend(laminate), [laminate]);
  const wallMix = useMemo(() => pickBlend(wall), [wall]);

  return (
    <div
      className={`relative w-full select-none ${className}`}
      data-testid="wardrobe-svg-mockup"
      style={{ aspectRatio: "1200 / 720" }}
    >
      <img
        src={BASE_URL}
        alt="Bedroom wardrobe base photograph"
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
        loading="eager"
      />

      <svg
        viewBox="0 0 1200 720"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id="wHandleGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={shade(handle, 30)} />
            <stop offset="100%" stopColor={shade(handle, -10)} />
          </linearGradient>
          <filter id="wSoftEdge"><feGaussianBlur stdDeviation="2.5" /></filter>
        </defs>

        {/* WALL — back wall behind wardrobe (left grey area + far right). */}
        <g style={{ mixBlendMode: wallMix.mode, opacity: wallMix.opacity * 0.7 }}>
          <polygon points="0,0 1200,0 1200,560 0,560" fill={wall} filter="url(#wSoftEdge)" />
        </g>

        {/* WOOD FLOOR — large floor area at the bottom right side of photo */}
        <g style={{ mixBlendMode: "multiply", opacity: 0.55 }}>
          <polygon points="0,560 1200,560 1200,720 0,720" fill={wood} filter="url(#wSoftEdge)" />
        </g>

        {/* LAMINATE — drawer fronts in the middle and side drawer cabinet */}
        <g
          style={{ mixBlendMode: lamMix.mode, opacity: lamMix.opacity }}
          data-testid={isSliding ? "wardrobe-door-sliding" : "wardrobe-door-hinged"}
        >
          {/* Central drawer column */}
          <polygon points="500,470 720,470 720,640 500,640" fill={laminate} filter="url(#wSoftEdge)" />
          {/* Right side narrow drawer */}
          <polygon points="900,490 1040,490 1040,640 900,640" fill={laminate} filter="url(#wSoftEdge)" />
          {/* Left side drawer with glass front */}
          <polygon points="190,490 470,490 470,640 190,640" fill={laminate} filter="url(#wSoftEdge)" />
        </g>

        {/* Wardrobe "cabinet" group identifier */}
        <g data-testid="wardrobe-cabinet" />

        {/* GLASS — mirror panel region (between drawer columns) */}
        {glass !== "transparent" && (
          <g style={{ mixBlendMode: "multiply", opacity: 0.6 }}>
            <polygon points="720,180 900,180 900,640 720,640" fill={glass} filter="url(#wSoftEdge)" />
          </g>
        )}

        {/* DOOR STYLE indication — vertical divider lines distinguish sliding vs hinged */}
        <g style={{ mixBlendMode: "normal", opacity: 0.55 }}>
          {isSliding ? (
            // sliding = two long vertical seams suggesting overlap
            <>
              <line x1="720" y1="180" x2="720" y2="640" stroke={shade(laminate, -50)} strokeWidth="3" />
              <line x1="900" y1="180" x2="900" y2="640" stroke={shade(laminate, -50)} strokeWidth="3" />
            </>
          ) : (
            // hinged = inset frame outline on each drawer block
            <>
              <rect x="510" y="478" width="200" height="154" fill="none" stroke={shade(laminate, -55)} strokeWidth="1.5" />
              <rect x="200" y="498" width="260" height="134" fill="none" stroke={shade(laminate, -55)} strokeWidth="1.5" />
              <rect x="908" y="498" width="124" height="134" fill="none" stroke={shade(laminate, -55)} strokeWidth="1.5" />
            </>
          )}
        </g>

        {/* HANDLES — brass strips over the laminate drawers */}
        {!isRecessed && (
          <g>
            {[540, 600, 660, 220, 290, 360, 920, 980].map((x, i) => {
              const y = i < 3 ? 510 : i < 6 ? 530 : 540;
              const w = i < 3 ? 90 : i < 6 ? 80 : 60;
              return (
                <rect
                  key={`h-${x}-${i}`}
                  x={x}
                  y={y}
                  width={w}
                  height="4"
                  rx="1"
                  fill="url(#wHandleGrad)"
                  opacity="0.9"
                />
              );
            })}
          </g>
        )}

        {/* Vignette */}
        <radialGradient id="wVig" cx="50%" cy="50%" r="75%">
          <stop offset="65%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.35)" />
        </radialGradient>
        <rect x="0" y="0" width="1200" height="720" fill="url(#wVig)" />
      </svg>

      {/* Floating drop shadow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 -bottom-6 h-12 blur-2xl"
        style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 70%)" }}
      />

      <MaterialChips
        items={[
          { label: "Laminate", value: lookupName(WARDROBE_SWATCHES.laminate, config.laminate), color: laminate },
          { label: "Door", value: isSliding ? "Sliding" : "Hinged" },
          { label: "Glass", value: lookupName(WARDROBE_SWATCHES.glass, config.glass), color: glass === "transparent" ? "#222" : glass },
          { label: "Wood", value: lookupName(WARDROBE_SWATCHES.wood, config.wood), color: wood },
        ]}
      />
    </div>
  );
};

const MaterialChips = ({ items }) => (
  <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
    {items.map((it) => (
      <div
        key={it.label}
        className="flex items-center gap-2 bg-black/55 px-2 py-1 text-[9px] uppercase tracking-[0.18em] text-white/90 backdrop-blur"
      >
        {it.color && (
          <span
            aria-hidden
            className="inline-block h-3 w-3 ring-1 ring-white/30"
            style={{ backgroundColor: it.color }}
          />
        )}
        <span className="text-white/55">{it.label}</span>
        <span className="text-white">{it.value}</span>
      </div>
    ))}
  </div>
);

function pickBlend(hex) {
  const lum = relLuminance(hex);
  if (lum > 0.78) return { mode: "multiply", opacity: 0.55 };
  if (lum > 0.55) return { mode: "multiply", opacity: 0.75 };
  if (lum > 0.3) return { mode: "multiply", opacity: 0.88 };
  return { mode: "multiply", opacity: 0.94 };
}

function relLuminance(hex) {
  if (!hex || !hex.startsWith("#")) return 0.5;
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function shade(hex, percent) {
  if (!hex || !hex.startsWith("#")) return hex;
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const num = parseInt(h, 16);
  let r = (num >> 16) + percent;
  let g = ((num >> 8) & 0x00ff) + percent;
  let b = (num & 0x0000ff) + percent;
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

export default WardrobeMockup;
