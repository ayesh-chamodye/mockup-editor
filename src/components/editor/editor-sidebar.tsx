"use client";

import * as React from "react";
import { Upload, MonitorSmartphone, Settings2, Palette, Download, Sparkles, ChevronDown } from "lucide-react";
import type { Device } from "@/lib/types";
import { devices, categories, deviceColors } from "@/lib/devices";

type Tab = "upload" | "devices" | "controls" | "style" | "export";

interface EditorSidebarProps {
  state: any;
  setState: React.Dispatch<React.SetStateAction<any>>;
}

export function EditorSidebar({ state, setState }: EditorSidebarProps) {
  const [tab, setTab] = React.useState<Tab>("upload");

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: "upload", label: "Upload", icon: Upload },
    { id: "devices", label: "Devices", icon: MonitorSmartphone },
    { id: "controls", label: "Controls", icon: Settings2 },
    { id: "style", label: "Style", icon: Palette },
    { id: "export", label: "Export", icon: Download },
  ];

  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState<string>("all");

  const filtered = devices.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || d.category === category;
    return matchesSearch && matchesCategory;
  });

  const handleDrop = React.useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => setState((prev: any) => ({ ...prev, image: reader.result as string }));
        reader.readAsDataURL(file);
      }
    },
    [setState]
  );

  const handlePaste = React.useCallback(
    (e: ClipboardEvent) => {
      const item = e.clipboardData?.items[0];
      if (item && item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setState((prev: any) => ({ ...prev, image: reader.result as string }));
        reader.readAsDataURL(file);
      }
    },
    [setState]
  );

  React.useEffect(() => {
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [handlePaste]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setState((prev: any) => ({ ...prev, image: reader.result as string }));
    reader.readAsDataURL(file);
  };

  const selectDevice = (device: Device) => {
    setState((prev: any) => ({
      ...prev,
      device,
      borderRadius: device.radius,
      deviceColor: device.deviceColor,
    }));
    setTab("controls");
  };

  return (
    <aside className="flex h-full w-80 flex-col border-r border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="relative flex border-b border-border/60">
        <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent" />
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative flex-1 flex flex-col items-center gap-1.5 py-3.5 text-xs transition duration-200 hover:text-foreground ${
                active ? "text-foreground" : "text-foreground/60"
              }`}
            >
              {active && (
                <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-violet-700 via-fuchsia-700 to-rose-700" />
              )}
              <t.icon className={`h-4 w-4 ${active ? "text-foreground" : "text-foreground/55"}`} />
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {tab === "upload" && (
          <div className="flex flex-col gap-4">
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="relative group flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-border/60 bg-gradient-to-b from-white/40 to-white/10 p-7 text-center transition hover:border-foreground/30 dark:from-white/5 dark:to-white/[0.02]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-foreground text-background ring-1 ring-black/5 dark:ring-white/10">
                <Upload className="h-5 w-5" />
              </div>
              <p className="mt-3 text-sm font-medium text-foreground/90">Drag and drop or click to upload</p>
              <p className="mt-1 text-xs text-foreground/60">PNG, JPG, WEBP up to 20MB</p>
              <input type="file" accept="image/*" className="absolute inset-0 cursor-pointer opacity-0" onChange={handleFileSelect} />
              <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition group-hover:opacity-100" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(130,130,255,0.18), transparent 55%)' }} />
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-gradient-to-b from-white/40 to-white/10 px-4 py-3 text-xs text-foreground/70 dark:from-white/5 dark:to-white/[0.02]">
              <Sparkles className="h-4 w-4 shrink-0 text-foreground/60" />
              Tip: You can also paste an image from your clipboard with Ctrl/Cmd+V.
            </div>
            {state.image && (
              <div className="milky-card p-2.5">
                <img src={state.image} alt="Uploaded" className="h-36 w-full rounded-2xl object-cover ring-1 ring-black/5 dark:ring-white/10" />
              </div>
            )}
          </div>
        )}

        {tab === "devices" && (
          <div className="flex flex-col gap-4">
            <div className="relative">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-border/60 bg-white/50 px-3 pr-9 text-sm backdrop-blur transition hover:border-foreground/25 focus:outline-none focus:ring-2 focus:ring-foreground/10 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white/[0.03]"
              >
                <option value="all">All</option>
                {categories.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/60" />
            </div>
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search devices..."
                className="h-10 w-full rounded-xl border border-border/60 bg-white/50 px-3 text-sm backdrop-blur transition hover:border-foreground/25 focus:outline-none focus:ring-2 focus:ring-foreground/10 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white/[0.03]"
              />
            </div>
            <div className="mt-1 flex flex-col gap-2.5">
              {filtered.map((device) => (
                <button
                  key={device.id}
                  onClick={() => selectDevice(device)}
                  className={`milky-card flex items-center justify-between px-3.5 py-2.5 text-left text-sm transition hover:shadow-md ${
                    state.device?.id === device.id ? "ring-1 ring-foreground/15" : ""
                  }`}
                >
                  <span className="text-foreground/90">{device.name}</span>
                  <span className="text-xs text-foreground/60 capitalize">{device.category}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "controls" && (
          <div className="flex flex-col gap-5">
            <ControlRow
              label="Scale"
              min={50}
              max={200}
              value={state.scale * 100}
              onChange={(v) => setState((prev: any) => ({ ...prev, scale: v / 100 }))}
            />
            <ControlRow label="Move X" min={-200} max={200} value={state.translateX} onChange={(v) => setState((prev: any) => ({ ...prev, translateX: v }))} />
            <ControlRow label="Move Y" min={-200} max={200} value={state.translateY} onChange={(v) => setState((prev: any) => ({ ...prev, translateY: v }))} />
            <ControlRow label="Rotation" min={-5} max={5} step={0.1} value={state.rotation} onChange={(v) => setState((prev: any) => ({ ...prev, rotation: v }))} />
            <ControlRow
              label="Border Radius"
              min={0}
              max={60}
              value={state.borderRadius}
              onChange={(v) => setState((prev: any) => ({ ...prev, borderRadius: v }))}
            />
          </div>
        )}

        {tab === "style" && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <label className="text-xs font-semibold uppercase tracking-widest text-foreground/65">Device Color</label>
              <div className="flex flex-wrap gap-2.5">
                {deviceColors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setState((prev: any) => ({ ...prev, deviceColor: color.value }))}
                    className={`relative h-10 w-10 rounded-2xl transition duration-200 hover:scale-105 ${
                      state.deviceColor === color.value ? "ring-2 ring-foreground/85 shadow-lg shadow-black/15 dark:shadow-black/35" : "ring-1 ring-inset ring-black/5 dark:ring-white/10"
                    }`}
                    style={{ backgroundColor: color.color }}
                    title={color.label}
                  />
                ))}
              </div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            <div className="flex flex-col gap-4">
              <ControlRow label="Brightness" min={0} max={200} value={state.brightness} onChange={(v) => setState((prev: any) => ({ ...prev, brightness: v }))} />
              <ControlRow label="Contrast" min={0} max={200} value={state.contrast} onChange={(v) => setState((prev: any) => ({ ...prev, contrast: v }))} />
              <ControlRow label="Saturation" min={0} max={200} value={state.saturation} onChange={(v) => setState((prev: any) => ({ ...prev, saturation: v }))} />
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            <div className="flex flex-col gap-2.5">
              <label className="text-xs font-semibold uppercase tracking-widest text-foreground/65">Background</label>
              <select
                value={state.backgroundType}
                onChange={(e) => setState((prev: any) => ({ ...prev, backgroundType: e.target.value }))}
                className="h-10 w-full appearance-none rounded-xl border border-border/60 bg-white/50 px-3 pr-9 text-sm backdrop-blur transition hover:border-foreground/25 focus:outline-none focus:ring-2 focus:ring-foreground/10 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white/[0.03]"
              >
                <option value="solid">Solid</option>
                <option value="gradient">Gradient</option>
                <option value="transparent">Transparent</option>
              </select>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-gradient-to-b from-white/40 to-white/10 px-4 py-3 dark:from-white/5 dark:to-white/[0.02]">
              <span className="text-sm font-medium">Shadow</span>
              <input
                type="checkbox"
                checked={state.shadowEnabled}
                onChange={(e) => setState((prev: any) => ({ ...prev, shadowEnabled: e.target.checked }))}
                className="h-4 w-4 rounded-md border-foreground/25 text-foreground accent-foreground"
              />
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-gradient-to-b from-white/40 to-white/10 px-4 py-3 dark:from-white/5 dark:to-white/[0.02]">
              <span className="text-sm font-medium">Reflection</span>
              <input
                type="checkbox"
                checked={state.reflectionEnabled}
                onChange={(e) => setState((prev: any) => ({ ...prev, reflectionEnabled: e.target.checked }))}
                className="h-4 w-4 rounded-md border-foreground/25 text-foreground accent-foreground"
              />
            </div>
          </div>
        )}

        {tab === "export" && (
          <div className="flex flex-col gap-6">
            <div className="milky-card p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground/90 text-background">
                  <Download className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Export your work</p>
                  <p className="text-xs text-foreground/65">High-quality files with transparency where supported.</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              <label className="text-xs font-semibold uppercase tracking-widest text-foreground/65">Format</label>
              <select className="h-10 w-full appearance-none rounded-xl border border-border/60 bg-white/50 px-3 pr-9 text-sm backdrop-blur transition hover:border-foreground/25 focus:outline-none focus:ring-2 focus:ring-foreground/10 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white/[0.03]">
                <option value="png">PNG</option>
                <option value="jpg">JPG</option>
                <option value="webp">WEBP</option>
              </select>
            </div>
            <div className="flex flex-col gap-2.5">
              <label className="text-xs font-semibold uppercase tracking-widest text-foreground/65">Scale</label>
              <select className="h-10 w-full appearance-none rounded-xl border border-border/60 bg-white/50 px-3 pr-9 text-sm backdrop-blur transition hover:border-foreground/25 focus:outline-none focus:ring-2 focus:ring-foreground/10 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white/[0.03]">
                <option value="1">1x</option>
                <option value="2">2x</option>
                <option value="4">4x</option>
              </select>
            </div>
            <button className="h-12 rounded-2xl bg-foreground text-background text-sm font-semibold transition hover:opacity-90 active:scale-[0.99]">
              Download
            </button>
            <p className="text-xs text-foreground/60">
              Default export targets roughly 3000px on the longest edge. PNG supports transparency.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}

function ControlRow({ label, min, max, value, onChange, step = 1 }: { label: string; min: number; max: number; value: number; onChange: (v: number) => void; step?: number }) {
  return (
    <div className="milky-card p-4">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-foreground/80">{label}</label>
        <span className="text-xs font-medium text-foreground/70">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer rounded-full bg-foreground/10 accent-foreground"
      />
    </div>
  );
}
