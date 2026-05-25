import React, { useMemo } from "react";
import { KITCHEN_SWATCHES, lookupHex, lookupName } from "../data/designOptions";

// Real photographic base of a clean front-view modern white modular kitchen.
// Native ~1900×1267 — we render in a 1200×720 viewBox via fit=crop.
const BASE_URL =
  "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=1600&h=960&fit=crop&crop=entropy&auto=format&q=80";

/**
 * Photo-realistic kitchen configurator.
 * Overlays SVG polygons (cabinet / countertop / backsplash / wall) on top
 * of a real kitchen photograph using mix-blend-mode "multiply" — so the
 * photograph's lighting, shadows and texture pass through while the
 * chosen swatch colours the surface.
 */
const KitchenMockup = ({ config, className = "" }) => {
  const cabinet = lookupHex(KITCHEN_SWATCHES.cabinet, config.cabinet, "#F3F1EC");
  const countertop = lookupHex(KITCHEN_SWATCHES.countertop, config.countertop, "#EEEAE0");
  const backsplash = lookupHex(KITCHEN_SWATCHES.backsplash, config.backsplash, "#EFE7D6");
  const wall = lookupHex(KITCHEN_SWATCHES.wall, config.wall, "#EAE2D2");
  const handleHex = lookupHex(KITCHEN_SWATCHES.handle, config.handle, "#B8996F");
  const woodHex = lookupHex(KITCHEN_SWATCHES.wood, config.wood, "#C9A57A");
  const isGloss = config.finish === "gloss";

  // For very light cabinets keep multiply subtle; for dark cabinets use overlay
  const cabinetMix = useMemo(() => pickBlend(cabinet), [cabinet]);
  const backsplashMix = useMemo(() => pickBlend(backsplash), [backsplash]);
  const wallMix = useMemo(() => pickBlend(wall), [wall]);

  return (
    <div
      className={`relative w-full select-none ${className}`}
      data-testid="kitchen-svg-mockup"
      style={{ aspectRatio: "1200 / 720" }}
    >
      {/* Real photograph base */}
      <img
        src={BASE_URL}
        alt="Modular kitchen base photograph"
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
        loading="eager"
      />

      {/* Slight global mood tint (warmer for warm presets, cooler for grey/dark) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-colors duration-500"
        style={{
          backgroundColor: wall,
          opacity: 0.04,
          mixBlendMode: "multiply",
        }}
      />

      {/* SVG overlay with mix-blend-mode regions */}
      <svg
        viewBox="0 0 1200 720"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id="khlGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={shade(handleHex, 30)} />
            <stop offset="100%" stopColor={shade(handleHex, -10)} />
          </linearGradient>
          {/* Soft mask edges for the polygons so seams disappear */}
          <filter id="kSoftEdge"><feGaussianBlur stdDeviation="2" /></filter>
        </defs>

        {/* WALL — top strip above cabinets (small area visible) */}
        <g style={{ mixBlendMode: wallMix.mode, opacity: wallMix.opacity }}>
          <rect x="0" y="0" width="1200" height="170" fill={wall} filter="url(#kSoftEdge)" />
        </g>

        {/* BACKSPLASH — large subway tile area (center-right) */}
        <g
          style={{ mixBlendMode: backsplashMix.mode, opacity: backsplashMix.opacity }}
          data-testid="kitchen-backsplash"
        >
          {/* Region: between the upper cabinets/shelves and the countertop, behind shelves */}
          <polygon
            points="500,140 1200,140 1200,640 500,640"
            fill={backsplash}
            filter="url(#kSoftEdge)"
          />
          {/* Continue behind left cabinets backsplash region above counter */}
          <polygon
            points="0,560 500,560 500,640 0,640"
            fill={backsplash}
            filter="url(#kSoftEdge)"
          />
        </g>

        {/* UPPER CABINET — white shaker cabinets on the left */}
        <g style={{ mixBlendMode: cabinetMix.mode, opacity: cabinetMix.opacity }} data-testid="kitchen-upper-cabinets">
          <polygon
            points="180,180 500,180 500,560 180,560"
            fill={cabinet}
            filter="url(#kSoftEdge)"
          />
        </g>

        {/* LOWER CABINETS — front of base cabinets at bottom of image */}
        <g style={{ mixBlendMode: cabinetMix.mode, opacity: cabinetMix.opacity }} data-testid="kitchen-lower-cabinets">
          <polygon
            points="320,660 1200,660 1200,720 320,720"
            fill={cabinet}
            filter="url(#kSoftEdge)"
          />
        </g>

        {/* COUNTERTOP — the granite strip */}
        <g
          style={{ mixBlendMode: "multiply", opacity: 0.78 }}
          data-testid="kitchen-countertop"
        >
          <polygon points="320,610 1200,610 1200,660 320,660" fill={countertop} filter="url(#kSoftEdge)" />
        </g>

        {/* HANDLES — small brass bars over lower cabinets to reinforce hardware choice */}
        <g style={{ mixBlendMode: "normal" }}>
          {[420, 570, 720, 870, 1020].map((x) => (
            <rect
              key={`uh-${x}`}
              x={x - 18}
              y="678"
              width="36"
              height="4"
              rx="1"
              fill="url(#khlGrad)"
              opacity="0.85"
            />
          ))}
        </g>

        {/* WOOD ACCENT — tint the open wooden shelves with the wood swatch */}
        <g style={{ mixBlendMode: "multiply", opacity: 0.55 }}>
          {/* Three rough strips matching the open shelves */}
          <rect x="610" y="295" width="540" height="40" fill={woodHex} filter="url(#kSoftEdge)" />
          <rect x="610" y="420" width="540" height="32" fill={woodHex} filter="url(#kSoftEdge)" />
          <rect x="610" y="540" width="540" height="36" fill={woodHex} filter="url(#kSoftEdge)" />
        </g>

        {/* Gloss highlight overlay if selected */}
        {isGloss && (
          <g style={{ mixBlendMode: "screen", opacity: 0.18 }}>
            <polygon points="180,180 500,180 500,560 180,560" fill="white" />
            <polygon points="320,660 1200,660 1200,720 320,720" fill="white" />
          </g>
        )}

        {/* Subtle vignette to anchor */}
        <radialGradient id="kVig" cx="50%" cy="50%" r="70%">
          <stop offset="65%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.35)" />
        </radialGradient>
        <rect x="0" y="0" width="1200" height="720" fill="url(#kVig)" />
      </svg>

      {/* Subtle bottom shadow for floating-stage feel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 -bottom-6 h-12 blur-2xl"
        style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 70%)" }}
      />

      {/* Material chips on the photo — confirms what's applied */}
      <MaterialChips
        items={[
          { label: "Cabinet", value: lookupName(KITCHEN_SWATCHES.cabinet, config.cabinet), color: cabinet },
          { label: "Counter", value: lookupName(KITCHEN_SWATCHES.countertop, config.countertop), color: countertop },
          { label: "Backsplash", value: lookupName(KITCHEN_SWATCHES.backsplash, config.backsplash), color: backsplash },
          { label: "Wood", value: lookupName(KITCHEN_SWATCHES.wood, config.wood), color: woodHex },
        ]}
      />
    </div>
  );
};

const MaterialChips = ({ items }) => (
  <div
    className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5"
    data-testid="material-chips"
  >
    {items.map((it) => (
      <div
        key={it.label}
        className="flex items-center gap-2 bg-black/55 px-2 py-1 text-[9px] uppercase tracking-[0.18em] text-white/90 backdrop-blur"
      >
        <span
          aria-hidden
          className="inline-block h-3 w-3 ring-1 ring-white/30"
          style={{ backgroundColor: it.color }}
        />
        <span className="text-white/55">{it.label}</span>
        <span className="text-white">{it.value}</span>
      </div>
    ))}
  </div>
);

// Decide how to blend a color onto the photo — light colors multiply gently,
// dark colors use overlay to darken the white surfaces convincingly.
function pickBlend(hex) {
  const lum = relLuminance(hex);
  if (lum > 0.78) return { mode: "multiply", opacity: 0.55 };
  if (lum > 0.55) return { mode: "multiply", opacity: 0.7 };
  if (lum > 0.3) return { mode: "multiply", opacity: 0.85 };
  return { mode: "multiply", opacity: 0.92 };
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

export default KitchenMockup;
