"use client";

import * as React from "react";
import { useRef, useState, useEffect, useCallback } from "react";
import { Canvas, Image as FabricImage, Rect, Shadow } from "fabric";
import { Download, ZoomIn, ZoomOut, Maximize, Crosshair, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Device, EditorState } from "@/lib/types";

interface CanvasEditorProps {
  state: EditorState;
  setState: React.Dispatch<React.SetStateAction<EditorState>>;
}

function getDeviceColorFill(color: EditorState["deviceColor"]) {
  switch (color) {
    case "white":
      return "#f5f5f7";
    case "silver":
      return "#e5e5e5";
    case "blue":
      return "#1f3b5c";
    case "gold":
      return "#f2d6a2";
    case "black":
    default:
      return "#0f0f14";
  }
}

export function CanvasEditor({ state, setState }: CanvasEditorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const fabricRef = useRef<Canvas | null>(null);
  const [zoom, setZoom] = useState(1);
  const [initialized, setInitialized] = useState(false);
  const [loading, setLoading] = useState(false);

  const ensureCanvas = useCallback(() => {
    if (fabricRef.current) return fabricRef.current;
    if (!canvasElRef.current || !containerRef.current) return null;
    const cont = containerRef.current.getBoundingClientRect();
    const canvas = new Canvas(canvasElRef.current, {
      width: cont.width || 800,
      height: cont.height || 600,
      backgroundColor: state.backgroundType === "transparent" ? "" : state.backgroundColor,
      preserveObjectStacking: true,
      selection: false,
    });
    fabricRef.current = canvas;
    return canvas;
  }, [state.backgroundType, state.backgroundColor]);

  useEffect(() => {
    const canvas = ensureCanvas();
    if (!canvas) return;
    setInitialized(true);
    const handleResize = () => {
      const c = fabricRef.current;
      const cont = containerRef.current;
      if (!c || !cont) return;
      const w = cont.getBoundingClientRect().width || 800;
      const h = cont.getBoundingClientRect().height || 600;
      c.setDimensions({ width: w, height: h });
      c.renderAll();
    };
    const ro = new ResizeObserver(handleResize);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", handleResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", handleResize);
      fabricRef.current?.dispose();
      fabricRef.current = null;
    };
  }, [ensureCanvas]);

  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.backgroundColor = state.backgroundType === "transparent" ? "" : state.backgroundColor;
    canvas.renderAll();
  }, [state.backgroundType, state.backgroundColor]);

  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.setZoom(zoom);
    canvas.renderAll();
  }, [zoom]);

  const renderMockup = useCallback(async () => {
    const canvas = fabricRef.current;
    if (!canvas || !initialized) return;

    canvas.clear();
    canvas.backgroundColor = state.backgroundType === "transparent" ? "" : state.backgroundColor;

    if (!state.device) {
      canvas.renderAll();
      return;
    }

    const d = state.device;
    const cw = canvas.width || 800;
    const ch = canvas.height || 600;
    const baseLeft = cw / 2 - d.width / 2 + state.translateX;
    const baseTop = ch / 2 - d.height / 2 + state.translateY;
    const screen = d.screen || { x: d.bezel, y: d.bezel, width: d.screenWidth, height: d.screenHeight, radius: Math.max(0, d.radius - d.bezel) };

    setLoading(true);
    try {
      if (d.image) {
        const frameImg = await FabricImage.fromURL(d.image, { crossOrigin: "anonymous" });
        frameImg.set({
          left: baseLeft,
          top: baseTop,
          originX: "left",
          originY: "top",
          scaleX: state.scale,
          scaleY: state.scale,
          angle: state.rotation,
          hasControls: false,
        });
        canvas.add(frameImg);
      }

      if (state.image) {
        const img = await FabricImage.fromURL(state.image, { crossOrigin: "anonymous" });
        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = screen.width;
        tempCanvas.height = screen.height;
        const tempCtx = tempCanvas.getContext("2d");
        if (tempCtx) {
          tempCtx.beginPath();
          tempCtx.roundRect(0, 0, screen.width, screen.height, screen.radius || 0);
          tempCtx.clip();
          tempCtx.drawImage(img.getElement(), 0, 0, screen.width, screen.height);
        }
        const clippedImg = new FabricImage(tempCanvas, {
          left: baseLeft + screen.x,
          top: baseTop + screen.y,
          hasControls: false,
        });
        canvas.add(clippedImg);
      }
    } catch (e) {
      console.error("render failed", e);
    }

    canvas.renderAll();
    setLoading(false);
  }, [state, initialized]);

  useEffect(() => {
    if (initialized) renderMockup();
  }, [initialized, renderMockup]);

  const handleDownload = useCallback(async () => {
    const canvas = fabricRef.current;
    if (!canvas || !initialized) return;
    try {
      const url = canvas.toDataURL({ format: "png", quality: 1, multiplier: 1 });
      const link = document.createElement("a");
      link.download = `mockup-${Date.now()}.png`;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      console.error("download failed", e);
    }
  }, [initialized]);

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.1, 3));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.1, 0.3));
  const handleResetZoom = () => setZoom(1);

  return (
    <div className="flex h-full w-full flex-col bg-background">
      <div className="flex items-center justify-between border-b border-border/60 bg-background/75 px-4 py-2.5 backdrop-blur-xl">
        <div className="flex items-center gap-2 text-xs text-foreground/70">
          <Crosshair className="h-4 w-4" />
          {initialized ? "Canvas ready" : "Loading canvas..."}
          {loading && <Loader2 className="h-3.5 w-3.5 animate-spin text-foreground/60" />}
        </div>
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="icon" onClick={handleZoomOut} className="h-8 w-8" title="Zoom out">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="min-w-[3.5rem] text-center text-xs tabular-nums">{Math.round(zoom * 100)}%</span>
          <Button variant="ghost" size="icon" onClick={handleZoomIn} className="h-8 w-8" title="Zoom in">
            <ZoomIn className="h-4 w-4" />
          </Button>
          <span className="mx-1 h-5 w-px bg-border/60" />
          <Button variant="ghost" size="icon" onClick={handleResetZoom} className="h-8 w-8" title="Reset zoom">
            <Maximize className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Download PNG" className="h-8 w-8" onClick={handleDownload}>
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div ref={containerRef} className="relative flex-1 min-h-0">
        <div className="absolute inset-0 bg-dot-pattern opacity-[0.55] dark:opacity-[0.25]" />
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-transparent to-rose-600/10" />
        <div className="relative h-full w-full">
          <canvas ref={canvasElRef} />
        </div>
        {!state.device && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="milky-card px-6 py-4 text-sm text-foreground/70">Select a device to start.</div>
          </div>
        )}
        {state.device && !state.image && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="milky-card px-6 py-4 text-sm text-foreground/70">Upload a screenshot and pick a device frame.</div>
          </div>
        )}
      </div>
    </div>
  );
}
