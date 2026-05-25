import React from "react";
import { WARDROBE_SWATCHES, lookupHex } from "../data/designOptions";

const WardrobeMockup = ({ config, className = "" }) => {
  const laminate = lookupHex(WARDROBE_SWATCHES.laminate, config.laminate, "#7B5F4A");
  const wood = lookupHex(WARDROBE_SWATCHES.wood, config.wood, "#C9A57A");
  const handle = lookupHex(WARDROBE_SWATCHES.handle, config.handle, "#B8996F");
  const wall = lookupHex(WARDROBE_SWATCHES.wall, config.wall, "#EAE2D2");
  const glass = lookupHex(WARDROBE_SWATCHES.glass, config.glass, "transparent");
  const isSliding = config.doorStyle === "sliding";
  const isRecessed = config.handle === "recessed";

  const darken = (hex, amt = 18) => shade(hex, -amt);
  const lighten = (hex, amt = 14) => shade(hex, amt);

  return (
    <svg
      viewBox="0 0 1200 720"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "block", width: "100%", height: "auto" }}
      data-testid="wardrobe-svg-mockup"
    >
      <defs>
        <linearGradient id="wWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lighten(wall, 6)} />
          <stop offset="100%" stopColor={darken(wall, 12)} />
        </linearGradient>
        <linearGradient id="wFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lighten(wood, 8)} />
          <stop offset="100%" stopColor={darken(wood, 22)} />
        </linearGradient>
        <linearGradient id="wLaminate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lighten(laminate, 12)} />
          <stop offset="100%" stopColor={darken(laminate, 18)} />
        </linearGradient>
        <linearGradient id="wDoorShine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        <filter id="wShadow"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>

      {/* Wall */}
      <rect x="0" y="0" width="1200" height="560" fill="url(#wWall)" />
      {/* Floor */}
      <rect x="0" y="560" width="1200" height="160" fill="url(#wFloor)" />
      {/* Floor planks */}
      {Array.from({ length: 8 }).map((_, i) => (
        <line
          key={`plank-${i * 160}`}
          x1={i * 160}
          y1="560"
          x2={i * 160 - 60}
          y2="720"
          stroke={shade(wood, -30)}
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      ))}

      {/* Wall art / artwork frame */}
      <g opacity="0.9">
        <rect x="90" y="120" width="180" height="220" fill={shade(wall, -25)} />
        <rect x="100" y="130" width="160" height="200" fill={shade(wood, -10)} />
        <rect x="118" y="148" width="124" height="164" fill={shade(laminate, 15)} opacity="0.9" />
      </g>

      {/* Bed (partial) */}
      <g>
        <rect x="60" y="500" width="280" height="70" fill={shade(wood, -10)} />
        <rect x="60" y="460" width="280" height="50" fill={lighten(wall, 14)} />
        <rect x="80" y="430" width="100" height="40" rx="6" fill={lighten(wall, 18)} />
        <rect x="200" y="430" width="100" height="40" rx="6" fill={lighten(wall, 18)} />
      </g>

      {/* Wardrobe — full height */}
      <g data-testid="wardrobe-cabinet">
        {/* Carcass shadow */}
        <rect x="396" y="74" width="708" height="494" fill="black" opacity="0.18" filter="url(#wShadow)" />

        {/* Carcass */}
        <rect x="400" y="80" width="700" height="488" fill={shade(laminate, -28)} />

        {/* Inner panel divider */}
        <rect x="404" y="84" width="692" height="480" fill="url(#wLaminate)" />

        {isSliding ? (
          // Sliding doors — 3 panels with shadow gap between, slightly overlapping
          <g data-testid="wardrobe-door-sliding">
            {/* Track */}
            <rect x="400" y="80" width="700" height="6" fill={shade(laminate, -45)} />
            <rect x="400" y="562" width="700" height="6" fill={shade(laminate, -45)} />
            {/* Door 1 */}
            <rect x="408" y="92" width="225" height="468" fill="url(#wLaminate)" />
            {/* Door 2 (offset slightly forward) */}
            <rect x="640" y="92" width="225" height="468" fill="url(#wLaminate)" />
            {/* Door 3 */}
            <rect x="872" y="92" width="225" height="468" fill="url(#wLaminate)" />
            {/* Glass panels (upper third) */}
            {glass !== "transparent" && (
              <g>
                <rect x="416" y="100" width="209" height="160" fill={glass} />
                <rect x="648" y="100" width="209" height="160" fill={glass} />
                <rect x="880" y="100" width="209" height="160" fill={glass} />
              </g>
            )}
            {/* Subtle shine */}
            <rect x="408" y="92" width="225" height="468" fill="url(#wDoorShine)" opacity="0.4" />
            <rect x="640" y="92" width="225" height="468" fill="url(#wDoorShine)" opacity="0.4" />
            <rect x="872" y="92" width="225" height="468" fill="url(#wDoorShine)" opacity="0.4" />

            {/* Recessed handles (vertical grooves) */}
            {!isRecessed ? (
              <g>
                <rect x="620" y="300" width="6" height="60" rx="2" fill={handle} />
                <rect x="852" y="300" width="6" height="60" rx="2" fill={handle} />
              </g>
            ) : (
              <g>
                <rect x="625" y="280" width="2" height="100" fill={shade(laminate, -55)} />
                <rect x="857" y="280" width="2" height="100" fill={shade(laminate, -55)} />
              </g>
            )}
          </g>
        ) : (
          // Hinged — 4 doors
          <g data-testid="wardrobe-door-hinged">
            {[420, 590, 760, 930].map((x, i) => (
              <g key={`door-${x}`}>
                <rect x={x} y="92" width="160" height="468" fill="url(#wLaminate)" />
                {glass !== "transparent" && (
                  <rect x={x + 14} y="108" width="132" height="170" fill={glass} />
                )}
                <rect x={x} y="92" width="160" height="468" fill="url(#wDoorShine)" opacity="0.35" />
                {/* Frame line */}
                <rect
                  x={x + 8}
                  y="100"
                  width="144"
                  height="452"
                  fill="none"
                  stroke={shade(laminate, -45)}
                  strokeWidth="1"
                />
                {!isRecessed && (
                  <rect
                    x={x + (i % 2 === 0 ? 138 : 12)}
                    y="320"
                    width="10"
                    height="44"
                    rx="3"
                    fill={handle}
                  />
                )}
              </g>
            ))}
          </g>
        )}

        {/* Top crown */}
        <rect x="396" y="74" width="708" height="10" fill={shade(laminate, -35)} />
        {/* Base plinth */}
        <rect x="400" y="564" width="700" height="8" fill={shade(laminate, -50)} />
      </g>

      {/* Floor reflection / shadow under wardrobe */}
      <ellipse cx="750" cy="582" rx="370" ry="10" fill="black" opacity="0.4" filter="url(#wShadow)" />

      {/* Floor lamp */}
      <g>
        <line x1="1140" y1="200" x2="1140" y2="560" stroke="#2a221c" strokeWidth="3" />
        <polygon points="1110,200 1170,200 1158,150 1122,150" fill={handle} />
        <ellipse cx="1140" cy="560" rx="22" ry="6" fill={shade(wood, -30)} />
      </g>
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

export default WardrobeMockup;
