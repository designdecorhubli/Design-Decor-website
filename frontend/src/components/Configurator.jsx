import React, { useEffect, useMemo, useState } from "react";
import KitchenMockup from "./KitchenMockup";
import WardrobeMockup from "./WardrobeMockup";
import LeadCaptureModal from "./LeadCaptureModal";
import {
  KITCHEN_SWATCHES,
  KITCHEN_PRESETS,
  WARDROBE_SWATCHES,
  WARDROBE_PRESETS,
  lookupName,
} from "../data/designOptions";
import { Bookmark, Send, RefreshCw, GitCompareArrows, ChefHat, Shirt } from "lucide-react";

const INITIAL_KITCHEN = KITCHEN_PRESETS[0].config;
const INITIAL_WARDROBE = WARDROBE_PRESETS[0].config;

// ---------- Swatch / Chip primitives ----------
const Swatch = ({ option, active, onClick, testid }) => {
  const isColor = option.hex && option.hex !== "transparent";
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testid}
      title={option.name}
      className={`group relative flex h-9 w-9 items-center justify-center transition-all duration-300 ease-out ${
        active ? "ring-2 ring-offset-2 ring-offset-[#0A0A0A] ring-[#B8996F]" : "ring-1 ring-white/15 hover:ring-white/40"
      }`}
      style={{ borderRadius: 0 }}
    >
      {isColor ? (
        <span
          aria-hidden
          className="block h-full w-full"
          style={{ backgroundColor: option.hex }}
        />
      ) : (
        <span
          aria-hidden
          className="block h-full w-full bg-[repeating-linear-gradient(45deg,#3a3a3a_0_4px,#222_4px_8px)]"
        />
      )}
    </button>
  );
};

const OptionRow = ({ label, options, value, onChange, idPrefix }) => (
  <div className="border-b border-white/10 py-4">
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <span className="text-[10px] uppercase tracking-[0.22em] text-white/55">{label}</span>
      <span className="font-[Outfit] text-[11px] text-white/80" data-testid={`${idPrefix}-current-name`}>
        {lookupName(options, value)}
      </span>
    </div>
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <Swatch
          key={opt.id}
          option={opt}
          active={value === opt.id}
          onClick={() => onChange(opt.id)}
          testid={`${idPrefix}-swatch-${opt.id}`}
        />
      ))}
    </div>
  </div>
);

const ChoicePills = ({ label, options, value, onChange, idPrefix }) => (
  <div className="border-b border-white/10 py-4">
    <span className="mb-3 block text-[10px] uppercase tracking-[0.22em] text-white/55">{label}</span>
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          data-testid={`${idPrefix}-pill-${opt.id}`}
          className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
            value === opt.id
              ? "bg-[#B8996F] text-[#0A0A0A]"
              : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
          }`}
        >
          {opt.name}
        </button>
      ))}
    </div>
  </div>
);

const PresetGrid = ({ presets, activeId, onPick, idPrefix }) => (
  <div className="grid grid-cols-2 gap-2">
    {presets.map((p) => (
      <button
        key={p.id}
        type="button"
        onClick={() => onPick(p)}
        data-testid={`${idPrefix}-preset-${p.id}`}
        className={`group relative overflow-hidden border px-3 py-3 text-left transition-all duration-300 ${
          activeId === p.id
            ? "border-[#B8996F] bg-[#B8996F]/10"
            : "border-white/10 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.04]"
        }`}
      >
        <span className="block text-[10px] uppercase tracking-[0.22em] text-white/45">Preset</span>
        <span className="mt-1 block font-[Cormorant_Garamond] text-lg leading-tight text-white">
          {p.name}
        </span>
      </button>
    ))}
  </div>
);

// ---------- Before / After overlay ----------
const BeforeAfter = ({ beforeChild, afterChild, position, onMove }) => (
  <div className="relative w-full select-none overflow-hidden" data-testid="before-after-container">
    <div className="absolute inset-0">{beforeChild}</div>
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ clipPath: `inset(0 0 0 ${position}%)` }}
    >
      {afterChild}
    </div>
    <div className="relative invisible">{afterChild}</div>
    <div
      className="absolute top-0 bottom-0 w-px bg-[#B8996F] shadow-[0_0_18px_#B8996F]"
      style={{ left: `${position}%` }}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-[#B8996F] text-[#0A0A0A]">
        <GitCompareArrows size={18} strokeWidth={1.6} />
      </div>
    </div>
    <input
      type="range"
      min={0}
      max={100}
      value={position}
      onChange={(e) => onMove(Number(e.target.value))}
      data-testid="before-after-slider"
      className="absolute inset-x-0 bottom-0 z-10 w-full cursor-ew-resize opacity-0"
      style={{ height: "100%" }}
      aria-label="Before / After slider"
    />
    <div className="pointer-events-none absolute left-3 top-3 bg-black/60 px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-white/85">
      Before
    </div>
    <div className="pointer-events-none absolute right-3 top-3 bg-[#B8996F] px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-[#0A0A0A]">
      After
    </div>
  </div>
);

// ---------- Tab header ----------
const TabSwitch = ({ active, onChange }) => (
  <div className="inline-flex border border-white/10" data-testid="configurator-tabs">
    {[
      { id: "kitchen", label: "Modular Kitchen", Icon: ChefHat },
      { id: "wardrobe", label: "Bedroom Wardrobe", Icon: Shirt },
    ].map(({ id, label, Icon }) => (
      <button
        key={id}
        type="button"
        onClick={() => onChange(id)}
        data-testid={`tab-${id}`}
        className={`group flex items-center gap-2 px-5 py-3 text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
          active === id
            ? "bg-[#F7F5F0] text-[#0A0A0A]"
            : "text-white/65 hover:text-white"
        }`}
      >
        <Icon size={14} strokeWidth={1.6} />
        {label}
      </button>
    ))}
  </div>
);

// ---------- Main Configurator ----------
const Configurator = () => {
  const [activeTab, setActiveTab] = useState("kitchen");
  const [kitchen, setKitchen] = useState(INITIAL_KITCHEN);
  const [wardrobe, setWardrobe] = useState(INITIAL_WARDROBE);
  const [savedDesigns, setSavedDesigns] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [comparePos, setComparePos] = useState(50);
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadContext, setLeadContext] = useState(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [postSavedToast, setPostSavedToast] = useState(null);

  // After meaningful interaction (5+ changes) trigger lead capture popup once
  const [changeCount, setChangeCount] = useState(0);
  useEffect(() => {
    if (changeCount === 6 && !leadOpen) {
      setLeadContext({ trigger: "interaction" });
      setLeadOpen(true);
    }
  }, [changeCount, leadOpen]);

  // Load saved designs from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("dd_saved_designs");
      if (raw) setSavedDesigns(JSON.parse(raw));
    } catch (_) {
      /* noop */
    }
  }, []);

  const persistSaved = (list) => {
    setSavedDesigns(list);
    try {
      localStorage.setItem("dd_saved_designs", JSON.stringify(list));
    } catch (_) {
      /* noop */
    }
  };

  const isKitchen = activeTab === "kitchen";

  const baselineConfig = useMemo(
    () => (isKitchen ? KITCHEN_PRESETS[0].config : WARDROBE_PRESETS[0].config),
    [isKitchen]
  );
  const currentConfig = isKitchen ? kitchen : wardrobe;

  const setKitchenField = (key, value) => {
    setKitchen((c) => ({ ...c, [key]: value }));
    setHasInteracted(true);
    setChangeCount((n) => n + 1);
  };
  const setWardrobeField = (key, value) => {
    setWardrobe((c) => ({ ...c, [key]: value }));
    setHasInteracted(true);
    setChangeCount((n) => n + 1);
  };

  const applyPreset = (preset) => {
    if (isKitchen) setKitchen(preset.config);
    else setWardrobe(preset.config);
    setHasInteracted(true);
    setChangeCount((n) => n + 1);
  };

  const activePresetId = useMemo(() => {
    const list = isKitchen ? KITCHEN_PRESETS : WARDROBE_PRESETS;
    return list.find((p) => JSON.stringify(p.config) === JSON.stringify(currentConfig))?.id || null;
  }, [isKitchen, currentConfig]);

  const saveDesign = async () => {
    const design = {
      id: `${activeTab}-${Date.now()}`,
      design_type: activeTab,
      config: currentConfig,
      label:
        (isKitchen ? KITCHEN_PRESETS : WARDROBE_PRESETS).find((p) => p.id === activePresetId)?.name ||
        "Custom Design",
      created_at: new Date().toISOString(),
    };
    persistSaved([design, ...savedDesigns].slice(0, 8));
    setPostSavedToast("Design saved to your collection.");
    setTimeout(() => setPostSavedToast(null), 2500);

    // Fire and forget API save
    try {
      const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
      await fetch(`${API}/designs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          design_type: activeTab,
          config: currentConfig,
          label: design.label,
        }),
      });
    } catch (_) {
      /* noop */
    }
  };

  const submitDesign = () => {
    setLeadContext({
      trigger: "submit",
      design: { design_type: activeTab, config: currentConfig },
    });
    setLeadOpen(true);
  };

  const resetCurrent = () => {
    if (isKitchen) setKitchen(INITIAL_KITCHEN);
    else setWardrobe(INITIAL_WARDROBE);
  };

  return (
    <section
      id="visualize"
      className="relative bg-[#0A0A0A] text-[#F7F5F0]"
      data-testid="interactive-design-space"
    >
      {/* Brass grain texture overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-32">
        {/* Section header */}
        <div className="grid items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-8">
            <span className="text-[10px] uppercase tracking-[0.32em] text-[#B8996F]">
              02 / Visualization Studio
            </span>
            <h2
              className="mt-4 font-[Cormorant_Garamond] text-4xl font-light leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl"
              data-testid="visualize-title"
            >
              Visualize Your<br />
              <span className="italic text-[#B8996F]">Dream Space</span> Instantly.
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="font-[Outfit] text-base leading-relaxed text-white/65" data-testid="visualize-subtitle">
              Experiment with colors, finishes and styles in real time to
              discover the look that matches your home.
            </p>
          </div>
        </div>

        {/* Tab Switch */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <TabSwitch active={activeTab} onChange={setActiveTab} />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCompare((v) => !v)}
              data-testid="toggle-compare-btn"
              className={`flex items-center gap-2 border px-4 py-2 text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                showCompare
                  ? "border-[#B8996F] bg-[#B8996F] text-[#0A0A0A]"
                  : "border-white/15 text-white/75 hover:border-white/40 hover:text-white"
              }`}
            >
              <GitCompareArrows size={14} strokeWidth={1.6} /> Compare Before / After
            </button>
            <button
              type="button"
              onClick={resetCurrent}
              data-testid="reset-design-btn"
              className="flex items-center gap-2 border border-white/15 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/75 transition-colors duration-300 hover:border-white/40 hover:text-white"
            >
              <RefreshCw size={14} strokeWidth={1.6} /> Reset
            </button>
          </div>
        </div>

        {/* Main canvas + controls */}
        <div className="mt-8 grid gap-8 md:grid-cols-12">
          {/* Canvas */}
          <div className="md:col-span-8">
            <div className="relative border border-white/10 bg-[#1A1512] p-2">
              <div className="relative">
                {showCompare ? (
                  <BeforeAfter
                    position={comparePos}
                    onMove={setComparePos}
                    beforeChild={
                      isKitchen ? (
                        <KitchenMockup config={baselineConfig} />
                      ) : (
                        <WardrobeMockup config={baselineConfig} />
                      )
                    }
                    afterChild={
                      isKitchen ? (
                        <KitchenMockup config={kitchen} />
                      ) : (
                        <WardrobeMockup config={wardrobe} />
                      )
                    }
                  />
                ) : isKitchen ? (
                  <KitchenMockup config={kitchen} />
                ) : (
                  <WardrobeMockup config={wardrobe} />
                )}
              </div>

              {/* Action row */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-4">
                <div className="font-[Outfit] text-xs text-white/55">
                  {hasInteracted ? "Live preview · changes update instantly" : "Tap a preset or swatch to start designing"}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={saveDesign}
                    data-testid="save-design-btn"
                    className="flex items-center gap-2 border border-white/20 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/85 transition-colors duration-300 hover:border-white hover:text-white"
                  >
                    <Bookmark size={14} strokeWidth={1.6} /> Save Design
                  </button>
                  <button
                    type="button"
                    onClick={submitDesign}
                    data-testid={isKitchen ? "design-my-kitchen-btn" : "design-my-wardrobe-btn"}
                    className="group flex items-center gap-2 bg-[#B8996F] px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#0A0A0A] transition-colors duration-300 hover:bg-[#F7F5F0]"
                  >
                    <Send size={14} strokeWidth={1.8} />
                    {isKitchen ? "Design My Kitchen" : "Design My Wardrobe"}
                  </button>
                </div>
              </div>
            </div>

            {/* Saved chips */}
            {savedDesigns.length > 0 && (
              <div className="mt-6">
                <div className="mb-2 text-[10px] uppercase tracking-[0.22em] text-white/45">
                  Your Saved Designs
                </div>
                <div className="flex flex-wrap gap-2" data-testid="saved-designs">
                  {savedDesigns.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        if (d.design_type === "kitchen") {
                          setActiveTab("kitchen");
                          setKitchen(d.config);
                        } else {
                          setActiveTab("wardrobe");
                          setWardrobe(d.config);
                        }
                      }}
                      data-testid={`saved-design-${d.id}`}
                      className="flex items-center gap-2 border border-white/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-white/75 hover:border-white/40 hover:text-white"
                    >
                      <span className="inline-block h-2 w-2 bg-[#B8996F]" />
                      {d.design_type} · {d.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {postSavedToast && (
              <div className="mt-4 border border-[#B8996F]/40 bg-[#B8996F]/10 px-4 py-3 text-xs text-[#F7F5F0]">
                {postSavedToast}
              </div>
            )}
          </div>

          {/* Controls panel */}
          <div className="md:col-span-4">
            <div className="border border-white/10 bg-[#1A1512] p-5">
              <div className="mb-4">
                <div className="text-[10px] uppercase tracking-[0.22em] text-white/45">
                  Preset Styles
                </div>
                <div className="mt-3">
                  <PresetGrid
                    presets={isKitchen ? KITCHEN_PRESETS : WARDROBE_PRESETS}
                    activeId={activePresetId}
                    onPick={applyPreset}
                    idPrefix={isKitchen ? "kitchen" : "wardrobe"}
                  />
                </div>
              </div>

              {isKitchen ? (
                <>
                  <OptionRow
                    label="Cabinet Color"
                    options={KITCHEN_SWATCHES.cabinet}
                    value={kitchen.cabinet}
                    onChange={(v) => setKitchenField("cabinet", v)}
                    idPrefix="kitchen-cabinet"
                  />
                  <OptionRow
                    label="Countertop Finish"
                    options={KITCHEN_SWATCHES.countertop}
                    value={kitchen.countertop}
                    onChange={(v) => setKitchenField("countertop", v)}
                    idPrefix="kitchen-countertop"
                  />
                  <OptionRow
                    label="Backsplash"
                    options={KITCHEN_SWATCHES.backsplash}
                    value={kitchen.backsplash}
                    onChange={(v) => setKitchenField("backsplash", v)}
                    idPrefix="kitchen-backsplash"
                  />
                  <OptionRow
                    label="Wall Paint"
                    options={KITCHEN_SWATCHES.wall}
                    value={kitchen.wall}
                    onChange={(v) => setKitchenField("wall", v)}
                    idPrefix="kitchen-wall"
                  />
                  <OptionRow
                    label="Handle Finish"
                    options={KITCHEN_SWATCHES.handle}
                    value={kitchen.handle}
                    onChange={(v) => setKitchenField("handle", v)}
                    idPrefix="kitchen-handle"
                  />
                  <OptionRow
                    label="Wood Texture"
                    options={KITCHEN_SWATCHES.wood}
                    value={kitchen.wood}
                    onChange={(v) => setKitchenField("wood", v)}
                    idPrefix="kitchen-wood"
                  />
                  <ChoicePills
                    label="Finish"
                    options={KITCHEN_SWATCHES.finish}
                    value={kitchen.finish}
                    onChange={(v) => setKitchenField("finish", v)}
                    idPrefix="kitchen-finish"
                  />
                </>
              ) : (
                <>
                  <OptionRow
                    label="Laminate"
                    options={WARDROBE_SWATCHES.laminate}
                    value={wardrobe.laminate}
                    onChange={(v) => setWardrobeField("laminate", v)}
                    idPrefix="wardrobe-laminate"
                  />
                  <ChoicePills
                    label="Door Style"
                    options={WARDROBE_SWATCHES.doorStyle}
                    value={wardrobe.doorStyle}
                    onChange={(v) => setWardrobeField("doorStyle", v)}
                    idPrefix="wardrobe-doorstyle"
                  />
                  <OptionRow
                    label="Glass Finish"
                    options={WARDROBE_SWATCHES.glass}
                    value={wardrobe.glass}
                    onChange={(v) => setWardrobeField("glass", v)}
                    idPrefix="wardrobe-glass"
                  />
                  <OptionRow
                    label="Wood Texture"
                    options={WARDROBE_SWATCHES.wood}
                    value={wardrobe.wood}
                    onChange={(v) => setWardrobeField("wood", v)}
                    idPrefix="wardrobe-wood"
                  />
                  <OptionRow
                    label="Handle Finish"
                    options={WARDROBE_SWATCHES.handle}
                    value={wardrobe.handle}
                    onChange={(v) => setWardrobeField("handle", v)}
                    idPrefix="wardrobe-handle"
                  />
                  <OptionRow
                    label="Wall Color"
                    options={WARDROBE_SWATCHES.wall}
                    value={wardrobe.wall}
                    onChange={(v) => setWardrobeField("wall", v)}
                    idPrefix="wardrobe-wall"
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <LeadCaptureModal
        open={leadOpen}
        onClose={() => setLeadOpen(false)}
        context={leadContext}
      />
    </section>
  );
};

export default Configurator;
