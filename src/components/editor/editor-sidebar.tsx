"use client";

import * as React from "react";
import { Upload, MonitorSmartphone, Settings2, Palette, Download } from "lucide-react";
import type { Device } from "@/lib/types";
import { devices, categories } from "@/lib/devices";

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
    <aside className="flex h-full w-80 flex-col border-r border-border/60 bg-background">
      <div className="flex border-b border-border/60">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs transition hover:text-foreground ${
              tab === t.id ? "text-foreground" : "text-foreground/60"
            }`}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {tab === "upload" && (
          <div className="flex flex-col gap-4">
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 p-6 text-center"
            >
              <Upload className="h-8 w-8 text-foreground/50" />
              <p className="mt-3 text-sm font-medium">Drag and drop or click to upload</p>
              <p className="mt-1 text-xs text-foreground/60">PNG, JPG, WEBP up to 20MB</p>
              <input type="file" accept="image/*" className="mt-3" onChange={handleFileSelect} />
            </div>
            <p className="text-xs text-foreground/60">
              Tip: You can also paste an image from your clipboard with Ctrl/Cmd+V.
            </p>
            {state.image && (
              <div className="rounded-xl border border-border/60 p-2">
                <img src={state.image} alt="Uploaded" className="h-32 w-full rounded-lg object-cover" />
              </div>
            )}
          </div>
        )}

        {tab === "devices" && (
          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-9 rounded-md border border-border/60 bg-background px-3 text-sm"
              >
                <option value="all">All</option>
                {categories.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search devices..."
              className="h-9 rounded-md border border-border/60 bg-background px-3 text-sm"
            />
            <div className="flex flex-col gap-2">
              {filtered.map((device) => (
                <button
                  key={device.id}
                  onClick={() => selectDevice(device)}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition hover:border-foreground/30 ${
                    state.device?.id === device.id ? "border-foreground/60 bg-muted/60" : "border-border/60"
                  }`}
                >
                  <span>{device.name}</span>
                  <span className="text-xs text-foreground/60 capitalize">{device.category}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "controls" && (
          <div className="flex flex-col gap-4">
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
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium">Device Color</label>
              <div className="flex flex-wrap gap-2">
                {["black", "white", "silver", "blue", "gold"].map((color) => (
                  <button
                    key={color}
                    onClick={() => setState((prev: any) => ({ ...prev, deviceColor: color }))}
                    className={`h-8 w-8 rounded-full border-2 transition ${
                      state.deviceColor === color ? "border-foreground" : "border-transparent"
                    }`}
                    style={{ backgroundColor: color === "gold" ? "#f2d6a2" : color === "blue" ? "#1f3b5c" : color === "silver" ? "#e5e5e5" : color === "white" ? "#f5f5f7" : "#000000" }}
                    title={color}
                  />
                ))}
              </div>
            </div>
            <ControlRow label="Brightness" min={0} max={200} value={state.brightness} onChange={(v) => setState((prev: any) => ({ ...prev, brightness: v }))} />
            <ControlRow label="Contrast" min={0} max={200} value={state.contrast} onChange={(v) => setState((prev: any) => ({ ...prev, contrast: v }))} />
            <ControlRow label="Saturation" min={0} max={200} value={state.saturation} onChange={(v) => setState((prev: any) => ({ ...prev, saturation: v }))} />
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium">Background</label>
              <select
                value={state.backgroundType}
                onChange={(e) => setState((prev: any) => ({ ...prev, backgroundType: e.target.value }))}
                className="h-9 rounded-md border border-border/60 bg-background px-3 text-sm"
              >
                <option value="solid">Solid</option>
                <option value="gradient">Gradient</option>
                <option value="transparent">Transparent</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium">Shadow</span>
              <input
                type="checkbox"
                checked={state.shadowEnabled}
                onChange={(e) => setState((prev: any) => ({ ...prev, shadowEnabled: e.target.checked }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium">Reflection</span>
              <input
                type="checkbox"
                checked={state.reflectionEnabled}
                onChange={(e) => setState((prev: any) => ({ ...prev, reflectionEnabled: e.target.checked }))}
              />
            </div>
          </div>
        )}

        {tab === "export" && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium">Format</label>
              <select className="h-9 rounded-md border border-border/60 bg-background px-3 text-sm">
                <option value="png">PNG</option>
                <option value="jpg">JPG</option>
                <option value="webp">WEBP</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium">Scale</label>
              <select className="h-9 rounded-md border border-border/60 bg-background px-3 text-sm">
                <option value="1">1x</option>
                <option value="2">2x</option>
                <option value="4">4x</option>
              </select>
            </div>
            <button className="h-10 rounded-xl bg-foreground text-background text-sm font-medium transition hover:opacity-90">
              Download
            </button>
            <p className="text-xs text-foreground/60">
              Export will be at least 3000px on the longest side and supports transparency for PNG.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}

function ControlRow({ label, min, max, value, onChange, step = 1 }: { label: string; min: number; max: number; value: number; onChange: (v: number) => void; step?: number }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium">{label}</label>
        <span className="text-xs text-foreground/70">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer accent-foreground"
      />
    </div>
  );
}
