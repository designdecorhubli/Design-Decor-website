import React from "react";
import { KITCHEN_SWATCHES, lookupHex } from "../data/designOptions";

/**
 * Premium illustrated SVG of a modular kitchen.
 * All recolorable surfaces are filled via props.config.
 */
const KitchenMockup = ({ config, className = "" }) => {
  const cabinet = lookupHex(KITCHEN_SWATCHES.cabinet, config.cabinet, "#F3F1EC");
  const countertop = lookupHex(KITCHEN_SWATCHES.countertop, config.countertop, "#EEEAE0");
  const backsplash = lookupHex(KITCHEN_SWATCHES.backsplash, config.backsplash, "#EFE7D6");
  const wall = lookupHex(KITCHEN_SWATCHES.wall, config.wall, "#EAE2D2");
  const handle = lookupHex(KITCHEN_SWATCHES.handle, config.handle, "#B8996F");
  const wood = lookupHex(KITCHEN_SWATCHES.wood, config.wood, "#C9A57A");
  const isGloss = config.finish === "gloss";

  // Compute shadowed / highlight variants
  const darken = (hex, amt = 18) => shade(hex, -amt);
  const lighten = (hex, amt = 14) => shade(hex, amt);

  return (
    <svg
      viewBox="0 0 1200 720"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "block", width: "100%", height: "auto" }}
      data-testid="kitchen-svg-mockup"
    >
      <defs>
        <linearGradient id="kFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a221c" />
          <stop offset="100%" stopColor="#15110d" />
        </linearGradient>
        <linearGradient id="kCabinetGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lighten(cabinet, 10)} />
          <stop offset="100%" stopColor={darken(cabinet, 14)} />
        </linearGradient>
        <linearGradient id="kCountertopGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lighten(countertop, 8)} />
          <stop offset="100%" stopColor={darken(countertop, 8)} />
        </linearGradient>
        <linearGradient id="kWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lighten(wall, 6)} />
          <stop offset="100%" stopColor={darken(wall, 10)} />
        </linearGradient>
        <linearGradient id="kWoodGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lighten(wood, 10)} />
          <stop offset="100%" stopColor={darken(wood, 14)} />
        </linearGradient>
        {isGloss && (
          <linearGradient id="kGloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="40%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        )}
        <filter id="kSoftShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* Wall */}
      <rect x="0" y="0" width="1200" height="520" fill="url(#kWallGrad)" data-testid="kitchen-wall" />

      {/* Floor */}
      <rect x="0" y="520" width="1200" height="200" fill="url(#kFloor)" />
      {/* Floor planks subtle lines */}
      {[60, 220, 380, 540, 700, 860, 1020].map((x) => (
        <line key={`fp-${x}`} x1={x} y1="520" x2={x - 40} y2="720" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      ))}

      {/* Window with morning light */}
      <g opacity="0.9">
        <rect x="820" y="80" width="280" height="240" fill="#1a1a1a" />
        <rect x="836" y="96" width="248" height="208" fill="#cfc6b3" opacity="0.55" />
        <line x1="960" y1="96" x2="960" y2="304" stroke="#1a1a1a" strokeWidth="3" />
        <line x1="836" y1="200" x2="1084" y2="200" stroke="#1a1a1a" strokeWidth="3" />
      </g>

      {/* Pendant lights */}
      <g>
        <line x1="280" y1="0" x2="280" y2="120" stroke="#2a2520" strokeWidth="2" />
        <line x1="420" y1="0" x2="420" y2="160" stroke="#2a2520" strokeWidth="2" />
        <ellipse cx="280" cy="135" rx="22" ry="14" fill={handle} />
        <ellipse cx="420" cy="175" rx="22" ry="14" fill={handle} />
        <ellipse cx="280" cy="135" rx="22" ry="14" fill="url(#kGloss)" opacity="0.4" />
      </g>

      {/* Upper cabinets */}
      <g data-testid="kitchen-upper-cabinets">
        <rect x="40" y="180" width="760" height="160" fill="url(#kCabinetGrad)" />
        {/* Cabinet door dividers */}
        {[40, 230, 420, 610, 800].map((x, i) =>
          i < 4 ? (
            <line key={`div-${x}`} x1={x + 190} y1="180" x2={x + 190} y2="340" stroke={darken(cabinet, 30)} strokeWidth="1.5" />
          ) : null
        )}
        {/* Handles */}
        {[140, 330, 520, 710].map((x) => (
          <rect key={`uh-${x}`} x={x - 18} y="325" width="36" height="4" rx="2" fill={handle} />
        ))}
        {isGloss && <rect x="40" y="180" width="760" height="160" fill="url(#kGloss)" />}
      </g>

      {/* Backsplash */}
      <rect x="40" y="340" width="760" height="80" fill={backsplash} data-testid="kitchen-backsplash" />
      {/* Subtle subway tile lines */}
      {[60, 60, 60].map((_, row) =>
        Array.from({ length: 10 }).map((__, i) => (
          <line
            key={`bs-${row}-${i}`}
            x1={40 + i * 76 + (row % 2 ? 38 : 0)}
            y1={340 + row * 27}
            x2={40 + i * 76 + (row % 2 ? 38 : 0)}
            y2={340 + (row + 1) * 27}
            stroke={shade(backsplash, -25)}
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        ))
      )}
      {Array.from({ length: 4 }).map((_, row) => (
        <line
          key={`bsh-${row}`}
          x1="40"
          y1={340 + row * 20}
          x2="800"
          y2={340 + row * 20}
          stroke={shade(backsplash, -25)}
          strokeOpacity="0.3"
          strokeWidth="1"
        />
      ))}

      {/* Countertop */}
      <rect x="40" y="420" width="1080" height="34" fill="url(#kCountertopGrad)" data-testid="kitchen-countertop" />
      {/* Marble veining */}
      <path
        d="M 80 432 Q 220 426 360 436 T 700 432 T 1080 438"
        fill="none"
        stroke={shade(countertop, -25)}
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <path
        d="M 120 445 Q 320 440 520 444 T 900 442"
        fill="none"
        stroke={shade(countertop, -35)}
        strokeOpacity="0.25"
        strokeWidth="0.8"
      />

      {/* Lower cabinets (wood drawers + painted base) */}
      <g data-testid="kitchen-lower-cabinets">
        {/* Wood island drawers */}
        <rect x="40" y="454" width="380" height="200" fill="url(#kWoodGrad)" />
        {/* Wood grain */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`wg-${i}`}
            x1={40 + i * 48}
            y1="454"
            x2={40 + i * 48 + 6}
            y2="654"
            stroke={shade(wood, -25)}
            strokeOpacity="0.3"
            strokeWidth="1"
          />
        ))}
        {/* Drawer splits */}
        <line x1="40" y1="520" x2="420" y2="520" stroke={shade(wood, -35)} strokeWidth="1.5" />
        <line x1="40" y1="586" x2="420" y2="586" stroke={shade(wood, -35)} strokeWidth="1.5" />
        {/* Handles */}
        {[480, 545, 611].map((y, i) => (
          <rect key={`wh-${i}`} x="180" y={y} width="100" height="5" rx="2" fill={handle} />
        ))}

        {/* Painted base cabinets */}
        <rect x="420" y="454" width="700" height="200" fill="url(#kCabinetGrad)" />
        {/* Dividers */}
        {[600, 780, 960].map((x, i) => (
          <line key={`bd-${i}`} x1={x} y1="454" x2={x} y2="654" stroke={darken(cabinet, 30)} strokeWidth="1.5" />
        ))}
        {/* Handles */}
        {[510, 690, 870, 1040].map((x, i) => (
          <rect key={`bh-${i}`} x={x - 25} y="540" width="50" height="5" rx="2" fill={handle} />
        ))}
        {isGloss && <rect x="420" y="454" width="700" height="200" fill="url(#kGloss)" />}
      </g>

      {/* Sink */}
      <g>
        <rect x="690" y="426" width="120" height="22" rx="3" fill={shade(countertop, -45)} opacity="0.6" />
        <rect x="700" y="430" width="100" height="14" rx="2" fill="#0c0c0c" opacity="0.7" />
        <rect x="746" y="408" width="8" height="22" fill={handle} />
        <circle cx="750" cy="408" r="5" fill={handle} />
      </g>

      {/* Stove top */}
      <g>
        <rect x="920" y="426" width="160" height="22" rx="2" fill="#0c0c0c" opacity="0.85" />
        {[955, 1000, 1045].map((cx) => (
          <circle key={`burner-${cx}`} cx={cx} cy="437" r="8" fill="#1a1a1a" stroke={handle} strokeWidth="0.8" />
        ))}
      </g>

      {/* Decor jar on counter */}
      <g opacity="0.85">
        <rect x="80" y="396" width="22" height="26" rx="2" fill={shade(wood, 10)} />
        <rect x="78" y="392" width="26" height="6" rx="2" fill={handle} />
        {/* small plant */}
        <ellipse cx="160" cy="402" rx="14" ry="6" fill="#3a4a32" />
        <rect x="148" y="402" width="24" height="20" fill={shade(cabinet, -25)} />
      </g>

      {/* Subtle floor shadow */}
      <ellipse cx="600" cy="660" rx="520" ry="14" fill="black" opacity="0.35" filter="url(#kSoftShadow)" />
    </svg>
  );
};

// Helper: lighten/darken hex by percent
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
