"use client";

import * as React from "react";
import { useRef, useState, useEffect, useCallback } from "react";
import { Canvas, Image as FabricImage, Shadow, Rect } from "fabric";
import { Trash2, ZoomIn, ZoomOut, Maximize, Crosshair, Loader2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Device, EditorState } from "@/lib/types";
import { deviceFrameSVG } from "@/lib/device-frames";

function svgToDataUrl(svg: string) {
  const blob = new Blob([svg], { type: "image/svg+xml" });
  return URL.createObjectURL(blob);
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

interface CanvasEditorProps {
  state: EditorState;
  setState: React.Dispatch<React.SetStateAction<EditorState>>;
}

export function CanvasEditor({ state, setState }: CanvasEditorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const fabricRef = useRef<Canvas | null>(null);
  const [zoom, setZoom] = useState(1);
  const [initialized, setInitialized] = useState(false);
  const [frameLoading, setFrameLoading] = useState(false);

  const ensureCanvas = useCallback(() => {
    if (fabricRef.current) return fabricRef.current;
    if (!canvasElRef.current || !containerRef.current) return null;
    const cont = containerRef.current.getBoundingClientRect();
    const w = cont.width || 800;
    const h = cont.height || 600;
    const canvas = new Canvas(canvasElRef.current, {
      width: w,
      height: h,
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

    const deviceColor = getDeviceColorFill(state.deviceColor);
    const d = state.device;
    const cw = canvas.width || 800;
    const ch = canvas.height || 600;

    const groupObjects: any[] = [];

    if (state.image) {
      setFrameLoading(true);

      try {
        const frameSvg = deviceFrameSVG({ ...d, category: state.device.category }, deviceColor);
        const frameUrl = svgToDataUrl(frameSvg);
        const frameImg = await FabricImage.fromURL(frameUrl, { crossOrigin: "anonymous" });

        frameImg.set({
          left: cw / 2 - d.width / 2 + state.translateX,
          top: ch / 2 - d.height / 2 + state.translateY,
          originX: "left",
          originY: "top",
          scaleX: state.scale,
          scaleY: state.scale,
          angle: state.rotation,
          shadow: state.shadowEnabled
            ? new Shadow({ color: "rgba(0,0,0,0.35)", blur: 45, offsetX: 0, offsetY: 25 })
            : undefined,
          hasControls: false,
        });
        canvas.add(frameImg);
      } catch (e) {
        const fallback = new Rect({
          rx: d.radius,
          ry: d.radius,
          width: d.width,
          height: d.height,
          left: cw / 2 - d.width / 2 + state.translateX,
          top: ch / 2 - d.height / 2 + state.translateY,
          originX: "left",
          originY: "top",
          fill: deviceColor,
          shadow: state.shadowEnabled ? new Shadow({ color: "rgba(0,0,0,0.35)", blur: 45, offsetX: 0, offsetY: 25 }) : undefined,
          selectable: false,
          evented: false,
        });
        canvas.add(fallback);
      }

      if (state.image) {
        try {
          const img = await FabricImage.fromURL(state.image, { crossOrigin: "anonymous" });
          img.set({
            left: cw / 2 - d.width / 2 + d.bezel + state.translateX,
            top: ch / 2 - d.height / 2 + d.bezel + state.translateY,
            originX: "left",
            originY: "top",
            scaleX: (d.screenWidth) / (img.width || d.screenWidth) * state.scale,
            scaleY: (d.screenHeight) / (img.height || d.screenHeight) * state.scale,
            hasControls: false,
          });
          canvas.add(img);
        } catch (e) {
          console.error("image load failed", e);
        }
      }

      setFrameLoading(false);
    } else {
      const frameSvg = deviceFrameSVG({ ...d, category: state.device.category }, deviceColor);
      const frameUrl = svgToDataUrl(frameSvg);
      FabricImage.fromURL(frameUrl, { crossOrigin: "anonymous" }).then((frameImg) => {
        frameImg.set({
          left: cw / 2 - d.width / 2 + state.translateX,
          top: ch / 2 - d.height / 2 + state.translateY,
          originX: "left",
          originY: "top",
          scaleX: state.scale,
          scaleY: state.scale,
          angle: state.rotation,
          shadow: state.shadowEnabled ? new Shadow({ color: "rgba(0,0,0,0.35)", blur: 45, offsetX: 0, offsetY: 25 }) : undefined,
          hasControls: false,
        });
        canvas.add(frameImg);
        canvas.renderAll();
      }).catch(() => {
        const fallback = new Rect({
          rx: d.radius, ry: d.radius, width: d.width, height: d.height,
          left: cw / 2 - d.width / 2 + state.translateX,
          top: ch / 2 - d.height / 2 + state.translateY,
          originX: "left", originY: "top",
          fill: deviceColor, selectable: false, evented: false,
        });
        canvas.add(fallback);
        canvas.renderAll();
      });
    }

    canvas.renderAll();
  }, [state, initialized]);

  useEffect(() => {
    if (initialized) renderMockup();
  }, [initialized, state.device, state.image, state.scale, state.translateX, state.translateY, state.rotation, state.deviceColor, state.shadowEnabled, state.backgroundColor, renderMockup]);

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
          {frameLoading && <Loader2 className="h-3.5 w-3.5 animate-spin text-foreground/60" />}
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
            <div className="milky-card px-6 py-4 text-sm text-foreground/70">Upload an image and choose a device to see your mockup.</div>
          </div>
        )}
        {state.device && !state.image && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="milky-card px-6 py-4 text-sm text-foreground/70">Upload an image to place it inside the frame.</div>
          </div>
        )}
      </div>
    </div>
  );
}