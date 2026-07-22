"use client";

import * as React from "react";
import { useRef, useState } from "react";
import { Canvas } from "fabric";
import { Trash2, ZoomIn, ZoomOut, Maximize } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Device, EditorState } from "@/lib/types";

interface CanvasEditorProps {
  state: EditorState;
  setState: React.Dispatch<React.SetStateAction<EditorState>>;
}

export function CanvasEditor({ state, setState }: CanvasEditorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fabricRef = useRef<Canvas | null>(null);
  const [zoom, setZoom] = useState(1);
  const [ready, setReady] = useState(false);

  React.useEffect(() => {
    if (!canvasRef.current || !containerRef.current || fabricRef.current) return;

    const { width, height } = containerRef.current.getBoundingClientRect();
    const canvas = new Canvas(canvasRef.current, {
      width: width || 800,
      height: height || 600,
      backgroundColor: state.backgroundType === "transparent" ? "" : state.backgroundColor,
      preserveObjectStacking: true,
    });

    fabricRef.current = canvas;
    setReady(true);

    const handleResize = () => {
      const { width: w, height: h } = containerRef.current!.getBoundingClientRect();
      canvas.setDimensions({ width: w, height: h });
      canvas.renderAll();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(containerRef.current);
    window.addEventListener("resize", handleResize);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      canvas.dispose();
      fabricRef.current = null;
    };
  }, []);

  React.useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || !ready) return;

    canvas.backgroundColor = state.backgroundType === "transparent" ? "" : state.backgroundColor;
    canvas.renderAll();
  }, [state.backgroundType, state.backgroundColor, ready]);

  React.useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || !ready) return;
    canvas.setZoom(zoom);
    canvas.renderAll();
  }, [zoom, ready]);

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.1, 3));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.1, 0.3));
  const handleResetZoom = () => setZoom(1);

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex items-center justify-between border-b border-border/60 px-3 py-2">
        <span className="text-xs text-foreground/70">
          {ready ? "Canvas ready" : "Loading canvas..."}
        </span>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={handleZoomOut} title="Zoom out">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="min-w-[4rem] text-center text-xs">{Math.round(zoom * 100)}%</span>
          <Button variant="ghost" size="icon" onClick={handleZoomIn} title="Zoom in">
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={handleResetZoom} title="Reset zoom">
            <Maximize className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Delete selected">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div ref={containerRef} className="flex-1 min-h-0 bg-muted/40">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}

