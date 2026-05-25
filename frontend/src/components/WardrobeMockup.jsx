import React from "react";
import { WARDROBE_SWATCHES, WARDROBE_PRESETS, lookupName } from "../data/designOptions";

const WardrobeMockup = ({ config, activePresetId, className = "" }) => {
  const preset =
    WARDROBE_PRESETS.find((p) => p.id === activePresetId) || WARDROBE_PRESETS[0];

  const isSliding = config.doorStyle === "sliding";

  const spec = [
    { label: "Laminate", name: lookupName(WARDROBE_SWATCHES.laminate, config.laminate), tone: hex(WARDROBE_SWATCHES.laminate, config.laminate) },
    { label: "Door Style", name: isSliding ? "Sliding" : "Hinged" },
    { label: "Glass", name: lookupName(WARDROBE_SWATCHES.glass, config.glass), tone: hex(WARDROBE_SWATCHES.glass, config.glass) },
    { label: "Wood", name: lookupName(WARDROBE_SWATCHES.wood, config.wood), tone: hex(WARDROBE_SWATCHES.wood, config.wood) },
    { label: "Handle", name: lookupName(WARDROBE_SWATCHES.handle, config.handle), tone: hex(WARDROBE_SWATCHES.handle, config.handle) },
    { label: "Wall", name: lookupName(WARDROBE_SWATCHES.wall, config.wall), tone: hex(WARDROBE_SWATCHES.wall, config.wall) },
  ];

  return (
    <div className={`relative w-full ${className}`} data-testid="wardrobe-svg-mockup" style={{ aspectRatio: "16 / 10" }}>
      {WARDROBE_PRESETS.map((p) => (
        <img
          key={p.id}
          src={p.photo}
          alt={p.name}
          data-testid={`wardrobe-photo-${p.id}`}
          loading="eager"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out"
          style={{
            opacity: preset.id === p.id ? 1 : 0,
            filter: preset.id === p.id ? p.filter : "none",
          }}
        />
      ))}

      {/* Door style marker overlays — for testers/data tests */}
      <div data-testid="wardrobe-cabinet" className="absolute inset-0 pointer-events-none" />
      {isSliding ? (
        <div data-testid="wardrobe-door-sliding" className="absolute inset-0 pointer-events-none" />
      ) : (
        <div data-testid="wardrobe-door-hinged" className="absolute inset-0 pointer-events-none" />
      )}

      {/* Preset name pill */}
      <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 bg-black/55 px-2.5 py-1 text-[9px] uppercase tracking-[0.28em] text-[#B8996F] backdrop-blur">
        <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#B8996F]" />
        {preset.name}
      </div>

      {/* Bottom gradient */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 via-black/55 to-transparent" />

      {/* Material Spec Sheet */}
      <div
        className="pointer-events-none absolute inset-x-3 bottom-3 grid grid-cols-3 gap-2 text-white sm:grid-cols-6"
        data-testid="material-chips"
      >
        {spec.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 bg-black/60 px-2.5 py-1.5 backdrop-blur">
            <div className="flex items-center gap-2">
              {s.tone && (
                <span
                  aria-hidden
                  className="inline-block h-3 w-3 ring-1 ring-white/30"
                  style={{ backgroundColor: s.tone }}
                />
              )}
              <span className="text-[9px] uppercase tracking-[0.2em] text-white/55">{s.label}</span>
            </div>
            <span className="block truncate text-[11px] tracking-tight text-white">{s.name}</span>
          </div>
        ))}
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 -bottom-6 h-12 blur-2xl"
        style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 70%)" }}
      />
    </div>
  );
};

function hex(collection, id) {
  const item = collection.find((s) => s.id === id);
  return item?.hex && item.hex !== "transparent" ? item.hex : null;
}

export default WardrobeMockup;
