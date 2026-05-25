import React from "react";
import { KITCHEN_SWATCHES, KITCHEN_PRESETS, lookupName } from "../data/designOptions";

/**
 * Photographic kitchen viewer: each preset has its own real photograph.
 * activePresetId selects the photo. A clear "Material Spec" panel lists
 * the user's exact swatch choices so individual fine-tuning is fully visible
 * even though we don't try to repaint arbitrary regions of a real photo.
 */
const KitchenMockup = ({ config, activePresetId, className = "" }) => {
  // Choose the photo to display: the explicitly active preset, otherwise the
  // first preset (Modern White Luxury) as a calm default.
  const preset =
    KITCHEN_PRESETS.find((p) => p.id === activePresetId) || KITCHEN_PRESETS[0];

  const spec = [
    { label: "Cabinet", name: lookupName(KITCHEN_SWATCHES.cabinet, config.cabinet), tone: hex(KITCHEN_SWATCHES.cabinet, config.cabinet) },
    { label: "Countertop", name: lookupName(KITCHEN_SWATCHES.countertop, config.countertop), tone: hex(KITCHEN_SWATCHES.countertop, config.countertop) },
    { label: "Backsplash", name: lookupName(KITCHEN_SWATCHES.backsplash, config.backsplash), tone: hex(KITCHEN_SWATCHES.backsplash, config.backsplash) },
    { label: "Wall Paint", name: lookupName(KITCHEN_SWATCHES.wall, config.wall), tone: hex(KITCHEN_SWATCHES.wall, config.wall) },
    { label: "Handle", name: lookupName(KITCHEN_SWATCHES.handle, config.handle), tone: hex(KITCHEN_SWATCHES.handle, config.handle) },
    { label: "Wood", name: lookupName(KITCHEN_SWATCHES.wood, config.wood), tone: hex(KITCHEN_SWATCHES.wood, config.wood) },
    { label: "Finish", name: config.finish === "gloss" ? "Gloss" : "Matte" },
  ];

  return (
    <div className={`relative w-full ${className}`} data-testid="kitchen-svg-mockup" style={{ aspectRatio: "16 / 10" }}>
      {/* Cross-fade photographs */}
      {KITCHEN_PRESETS.map((p) => (
        <img
          key={p.id}
          src={p.photo}
          alt={p.name}
          data-testid={`kitchen-photo-${p.id}`}
          loading="eager"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out"
          style={{
            opacity: preset.id === p.id ? 1 : 0,
            filter: preset.id === p.id ? p.filter : "none",
          }}
        />
      ))}

      {/* Preset name pill */}
      <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 bg-black/55 px-2.5 py-1 text-[9px] uppercase tracking-[0.28em] text-[#B8996F] backdrop-blur">
        <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#B8996F]" />
        {preset.name}
      </div>

      {/* Bottom dark gradient for spec readability */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 via-black/55 to-transparent" />

      {/* Material Spec Sheet — explicit, prominent */}
      <div
        className="pointer-events-none absolute inset-x-3 bottom-3 grid grid-cols-4 gap-2 text-white sm:grid-cols-7"
        data-testid="material-chips"
      >
        {spec.map((s) => (
          <div
            key={s.label}
            className="flex flex-col gap-1 bg-black/60 px-2.5 py-1.5 backdrop-blur"
          >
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

      {/* Floating soft shadow */}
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

export default KitchenMockup;
