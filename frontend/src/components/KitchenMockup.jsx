import React from "react";
import { KITCHEN_SWATCHES, lookupHex } from "../data/designOptions";

/**
 * Modern isometric 3D-style kitchen mockup.
 * Uses axonometric projection (30° angles) to create depth.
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

  const cd = (h, p) => shade(h, -p);
  const cl = (h, p) => shade(h, p);

  return (
    <svg
      viewBox="0 0 1200 760"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "block", width: "100%", height: "auto" }}
      data-testid="kitchen-svg-mockup"
    >
      <defs>
        {/* Ambient room gradient */}
        <radialGradient id="kAmbient" cx="50%" cy="0%" r="100%">
          <stop offset="0%" stopColor={cl(wall, 14)} />
          <stop offset="60%" stopColor={wall} />
          <stop offset="100%" stopColor={cd(wall, 24)} />
        </radialGradient>

        {/* Wall front (lighter, lit from above-left) */}
        <linearGradient id="kWallFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cl(wall, 18)} />
          <stop offset="100%" stopColor={cd(wall, 10)} />
        </linearGradient>
        {/* Side wall (darker for depth) */}
        <linearGradient id="kSideWall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={cd(wall, 28)} />
          <stop offset="100%" stopColor={cd(wall, 14)} />
        </linearGradient>

        {/* Cabinet face */}
        <linearGradient id="kCabFace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cl(cabinet, 12)} />
          <stop offset="55%" stopColor={cabinet} />
          <stop offset="100%" stopColor={cd(cabinet, 16)} />
        </linearGradient>
        {/* Cabinet side (3D depth side) */}
        <linearGradient id="kCabSide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={cd(cabinet, 32)} />
          <stop offset="100%" stopColor={cd(cabinet, 18)} />
        </linearGradient>
        {/* Cabinet top */}
        <linearGradient id="kCabTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={cl(cabinet, 18)} />
          <stop offset="100%" stopColor={cabinet} />
        </linearGradient>

        {/* Countertop top surface */}
        <linearGradient id="kCtTop" x1="0" y1="0" x2="1" y2="0.5">
          <stop offset="0%" stopColor={cl(countertop, 14)} />
          <stop offset="100%" stopColor={cd(countertop, 8)} />
        </linearGradient>
        {/* Countertop front edge */}
        <linearGradient id="kCtEdge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cd(countertop, 12)} />
          <stop offset="100%" stopColor={cd(countertop, 28)} />
        </linearGradient>

        {/* Wood face */}
        <linearGradient id="kWoodFace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cl(wood, 14)} />
          <stop offset="100%" stopColor={cd(wood, 22)} />
        </linearGradient>
        {/* Wood side */}
        <linearGradient id="kWoodSide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={cd(wood, 36)} />
          <stop offset="100%" stopColor={cd(wood, 20)} />
        </linearGradient>

        {/* Backsplash */}
        <linearGradient id="kBs" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cl(backsplash, 10)} />
          <stop offset="100%" stopColor={cd(backsplash, 8)} />
        </linearGradient>

        {/* Floor */}
        <linearGradient id="kFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c1814" />
          <stop offset="100%" stopColor="#0a0807" />
        </linearGradient>
        {/* Floor reflection sheen */}
        <linearGradient id="kFloorSheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>

        {/* Gloss highlight */}
        {isGloss && (
          <linearGradient id="kGloss" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
            <stop offset="35%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        )}

        {/* Volumetric window light cone */}
        <linearGradient id="kLightCone" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="rgba(255,238,200,0.22)" />
          <stop offset="100%" stopColor="rgba(255,238,200,0)" />
        </linearGradient>

        {/* Pendant glow */}
        <radialGradient id="kPendantGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255,220,160,0.55)" />
          <stop offset="100%" stopColor="rgba(255,220,160,0)" />
        </radialGradient>

        {/* Shadows */}
        <filter id="kShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="10" />
          <feOffset dx="0" dy="10" />
          <feComponentTransfer><feFuncA type="linear" slope="0.55" /></feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="kBlurShadow">
          <feGaussianBlur stdDeviation="14" />
        </filter>

        {/* Brass material */}
        <linearGradient id="kBrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cl(handle, 22)} />
          <stop offset="50%" stopColor={handle} />
          <stop offset="100%" stopColor={cd(handle, 22)} />
        </linearGradient>

        {/* Marble veins pattern */}
        <pattern id="kMarble" x="0" y="0" width="320" height="40" patternUnits="userSpaceOnUse">
          <path d={`M 0 22 Q 80 14 160 24 T 320 20`} fill="none" stroke={cd(countertop, 28)} strokeOpacity="0.35" strokeWidth="0.8" />
          <path d={`M 0 32 Q 100 28 200 34 T 320 30`} fill="none" stroke={cd(countertop, 40)} strokeOpacity="0.22" strokeWidth="0.6" />
        </pattern>
      </defs>

      {/* ROOM SHELL — isometric perspective */}
      {/* Back wall */}
      <polygon points="120,40 1080,40 1080,470 120,470" fill="url(#kAmbient)" />
      {/* Left side wall (depth) */}
      <polygon points="0,0 120,40 120,600 0,720" fill="url(#kSideWall)" />
      {/* Right side wall (depth) */}
      <polygon points="1200,0 1080,40 1080,600 1200,720" fill="url(#kSideWall)" transform="scale(-1,1) translate(-1200,0)" />
      {/* Wall front overlay */}
      <rect x="120" y="40" width="960" height="430" fill="url(#kWallFront)" data-testid="kitchen-wall" opacity="0.55" />
      {/* Floor (perspective trapezoid) */}
      <polygon points="0,720 1200,720 1080,470 120,470" fill="url(#kFloor)" />
      <polygon points="0,720 1200,720 1080,470 120,470" fill="url(#kFloorSheen)" />
      {/* Floor planks (perspective lines toward back) */}
      {[140, 270, 400, 530, 660, 790, 920, 1050].map((x) => (
        <line key={`fp-${x}`} x1={x} y1="720" x2={120 + (x - 0) * (960 / 1200)} y2="470" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
      ))}

      {/* Volumetric window with light cone */}
      <g>
        <rect x="820" y="80" width="240" height="220" fill="#0e0d0b" />
        <rect x="836" y="96" width="208" height="188" fill="#d2c8b1" opacity="0.65" />
        <line x1="940" y1="96" x2="940" y2="284" stroke="#0e0d0b" strokeWidth="3" />
        <line x1="836" y1="190" x2="1044" y2="190" stroke="#0e0d0b" strokeWidth="3" />
        {/* light cone falling onto countertop */}
        <polygon points="836,284 1044,284 1080,520 720,520" fill="url(#kLightCone)" opacity="0.85" />
      </g>

      {/* Wall art (left) */}
      <g opacity="0.95">
        <rect x="180" y="120" width="180" height="220" fill={cd(wall, 35)} />
        <rect x="190" y="130" width="160" height="200" fill={cd(handle, 35)} />
        <rect x="208" y="148" width="124" height="164" fill={cl(handle, 20)} opacity="0.85" />
      </g>

      {/* UPPER CABINETS — with depth */}
      <g data-testid="kitchen-upper-cabinets" filter="url(#kShadow)">
        {/* Top surface */}
        <polygon points="170,165 990,165 1010,180 190,180" fill="url(#kCabTop)" />
        {/* Front face */}
        <rect x="170" y="180" width="820" height="170" fill="url(#kCabFace)" />
        {/* Right side face (depth) */}
        <polygon points="990,180 1010,180 1010,360 990,350" fill="url(#kCabSide)" />
        {/* Bottom shadow line under cabinet */}
        <rect x="170" y="350" width="820" height="3" fill={cd(cabinet, 60)} opacity="0.55" />
        {/* Door dividers */}
        {[170, 340, 510, 680, 850, 990].map((x, i) =>
          i > 0 && i < 5 ? (
            <line key={`div-${x}`} x1={x} y1="180" x2={x} y2="350" stroke={cd(cabinet, 38)} strokeWidth="1.5" />
          ) : null
        )}
        {/* Subtle inner door panel shadow */}
        {[170, 340, 510, 680, 850].map((x) => (
          <rect key={`ip-${x}`} x={x + 8} y="190" width="154" height="150" fill="none" stroke={cd(cabinet, 22)} strokeOpacity="0.35" strokeWidth="0.8" />
        ))}
        {/* Handles (recessed brass strip) */}
        {[255, 425, 595, 765, 935].map((x) => (
          <rect key={`uh-${x}`} x={x - 18} y="335" width="36" height="3.5" rx="1" fill="url(#kBrass)" />
        ))}
        {isGloss && <rect x="170" y="180" width="820" height="170" fill="url(#kGloss)" />}
      </g>

      {/* BACKSPLASH — 3D wall slab with tile lines */}
      <g>
        <rect x="170" y="350" width="820" height="80" fill="url(#kBs)" data-testid="kitchen-backsplash" />
        {/* horizontal tile mortar */}
        {[370, 390, 410].map((y) => (
          <line key={`bsh-${y}`} x1="170" y1={y} x2="990" y2={y} stroke={cd(backsplash, 28)} strokeOpacity="0.35" strokeWidth="1" />
        ))}
        {/* vertical tile mortar (staggered rows) */}
        {Array.from({ length: 11 }).map((_, i) => (
          <line
            key={`bsv-${i}`}
            x1={170 + i * 80}
            y1="350"
            x2={170 + i * 80}
            y2="370"
            stroke={cd(backsplash, 28)}
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 11 }).map((_, i) => (
          <line
            key={`bsv2-${i}`}
            x1={210 + i * 80}
            y1="370"
            x2={210 + i * 80}
            y2="390"
            stroke={cd(backsplash, 28)}
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 11 }).map((_, i) => (
          <line
            key={`bsv3-${i}`}
            x1={170 + i * 80}
            y1="390"
            x2={170 + i * 80}
            y2="410"
            stroke={cd(backsplash, 28)}
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        ))}
        {/* light spill from window */}
        <rect x="720" y="350" width="270" height="80" fill="url(#kLightCone)" opacity="0.45" />
      </g>

      {/* COUNTERTOP — 3D slab with thickness */}
      <g filter="url(#kShadow)">
        {/* Top */}
        <polygon points="150,430 1010,430 1030,448 170,448" fill="url(#kCtTop)" data-testid="kitchen-countertop" />
        {/* Marble vein overlay */}
        <polygon points="150,430 1010,430 1030,448 170,448" fill="url(#kMarble)" opacity="0.6" />
        {/* Front edge */}
        <rect x="170" y="448" width="860" height="14" fill="url(#kCtEdge)" />
        {/* Right return edge */}
        <polygon points="1010,430 1030,448 1030,462 1010,448" fill={cd(countertop, 22)} />
      </g>

      {/* LOWER CABINETS — wood island + painted base, with depth */}
      <g data-testid="kitchen-lower-cabinets" filter="url(#kShadow)">
        {/* Wood island front face */}
        <rect x="170" y="462" width="340" height="220" fill="url(#kWoodFace)" />
        {/* Right side of wood island (depth) */}
        <polygon points="510,462 530,448 530,668 510,682" fill="url(#kWoodSide)" />
        {/* Wood grain vertical lines */}
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`wg-${i}`}
            x1={185 + i * 40}
            y1="462"
            x2={185 + i * 40}
            y2="682"
            stroke={cd(wood, 28)}
            strokeOpacity="0.32"
            strokeWidth="0.8"
          />
        ))}
        {/* drawer splits */}
        <line x1="170" y1="530" x2="510" y2="530" stroke={cd(wood, 40)} strokeWidth="1.5" />
        <line x1="170" y1="600" x2="510" y2="600" stroke={cd(wood, 40)} strokeWidth="1.5" />
        {/* handles */}
        {[492, 562, 632].map((y) => (
          <rect key={`wh-${y}`} x="285" y={y} width="110" height="5" rx="2" fill="url(#kBrass)" />
        ))}

        {/* Painted base cabinets front face */}
        <rect x="510" y="462" width="500" height="220" fill="url(#kCabFace)" />
        {/* Right return depth */}
        <polygon points="1010,462 1030,448 1030,662 1010,682" fill="url(#kCabSide)" />
        {/* Dividers */}
        {[680, 845].map((x) => (
          <line key={`bd-${x}`} x1={x} y1="462" x2={x} y2="682" stroke={cd(cabinet, 38)} strokeWidth="1.5" />
        ))}
        {/* inner panels */}
        {[510, 680, 845].map((x) => (
          <rect key={`bip-${x}`} x={x + 10} y="478" width={(x === 845 ? 150 : 150)} height="190" fill="none" stroke={cd(cabinet, 22)} strokeOpacity="0.35" strokeWidth="0.8" />
        ))}
        {/* handles */}
        {[595, 762, 927].map((x) => (
          <rect key={`bh-${x}`} x={x - 24} y="560" width="48" height="5" rx="2" fill="url(#kBrass)" />
        ))}
        {isGloss && <rect x="510" y="462" width="500" height="220" fill="url(#kGloss)" />}
      </g>

      {/* SINK (insert in countertop) */}
      <g>
        <rect x="680" y="432" width="120" height="18" rx="2" fill={cd(countertop, 55)} opacity="0.7" />
        <rect x="688" y="436" width="104" height="10" rx="1" fill="#070707" opacity="0.85" />
        {/* faucet */}
        <path d="M 738 432 L 738 410 Q 738 402 746 402 L 762 402" fill="none" stroke="url(#kBrass)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="762" cy="402" r="5" fill="url(#kBrass)" />
      </g>

      {/* STOVE TOP */}
      <g>
        <rect x="850" y="432" width="150" height="18" rx="2" fill="#0a0a0a" opacity="0.92" />
        {[885, 925, 965].map((cx) => (
          <g key={`burner-${cx}`}>
            <circle cx={cx} cy="441" r="9" fill="#141414" stroke="url(#kBrass)" strokeWidth="0.8" />
            <circle cx={cx} cy="441" r="4" fill="#1f1f1f" />
          </g>
        ))}
      </g>

      {/* PENDANT LIGHTS with glow */}
      <g>
        {[
          [280, 150],
          [430, 170],
          [580, 150],
        ].map(([x, y]) => (
          <g key={`pen-${x}`}>
            <line x1={x} y1="0" x2={x} y2={y - 14} stroke="#241e18" strokeWidth="1.8" />
            <circle cx={x} cy={y + 30} r="60" fill="url(#kPendantGlow)" opacity="0.7" />
            <ellipse cx={x} cy={y} rx="20" ry="14" fill="url(#kBrass)" />
            <ellipse cx={x} cy={y - 4} rx="20" ry="6" fill={cl(handle, 30)} />
            <ellipse cx={x - 4} cy={y - 2} rx="6" ry="2.4" fill="rgba(255,255,255,0.55)" />
          </g>
        ))}
      </g>

      {/* COUNTER DECOR — plant + chopping board + jar */}
      <g>
        {/* Cutting board */}
        <rect x="200" y="412" width="80" height="14" rx="2" fill={cl(wood, 18)} />
        <rect x="200" y="412" width="80" height="3" fill={cl(wood, 30)} />
        {/* Jar */}
        <rect x="320" y="400" width="22" height="28" rx="2" fill={cl(cabinet, 10)} />
        <rect x="318" y="396" width="26" height="6" rx="2" fill="url(#kBrass)" />
        {/* Plant */}
        <rect x="370" y="406" width="28" height="22" fill={cd(cabinet, 30)} />
        <ellipse cx="384" cy="406" rx="22" ry="8" fill="#3a4a32" />
        <ellipse cx="378" cy="402" rx="10" ry="6" fill="#4c5e40" />
        <ellipse cx="394" cy="404" rx="10" ry="6" fill="#3e503a" />
      </g>

      {/* Ground contact shadow under cabinets */}
      <ellipse cx="600" cy="688" rx="500" ry="10" fill="black" opacity="0.55" filter="url(#kBlurShadow)" />

      {/* Subtle vignette */}
      <radialGradient id="kVignette" cx="50%" cy="50%" r="70%">
        <stop offset="60%" stopColor="rgba(0,0,0,0)" />
        <stop offset="100%" stopColor="rgba(0,0,0,0.45)" />
      </radialGradient>
      <rect x="0" y="0" width="1200" height="760" fill="url(#kVignette)" pointerEvents="none" />
    </svg>
  );
};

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
