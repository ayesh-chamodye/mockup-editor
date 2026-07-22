"use client";

import * as React from "react";
import { CanvasEditor } from "@/components/editor/canvas-editor";
import { EditorSidebar } from "@/components/editor/editor-sidebar";
import type { EditorState } from "@/lib/types";

const defaultState: EditorState = {
  image: null,
  device: null,
  scale: 1,
  translateX: 0,
  translateY: 0,
  rotation: 0,
  borderRadius: 0,
  brightness: 100,
  contrast: 100,
  saturation: 100,
  deviceColor: "black",
  backgroundType: "solid",
  backgroundColor: "#ffffff",
  backgroundGradient: "",
  shadowEnabled: true,
  reflectionEnabled: false,
  perspectiveEnabled: false,
};

export default function EditorPage() {
  const [state, setState] = React.useState<EditorState>(defaultState);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex h-14 items-center justify-between border-b border-border/60 bg-background/70 px-5 backdrop-blur-xl">
        <a href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background ring-1 ring-black/5 dark:ring-white/10">
            <span className="text-xs">ME</span>
          </div>
          Mockup Editor
        </a>
        <div className="hidden md:flex items-center gap-2 text-xs text-foreground/60">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Workspace ready
        </div>
        <span className="text-xs uppercase tracking-widest text-foreground/50">/editor</span>
      </header>
      <main className="flex flex-1 min-h-0">
        <EditorSidebar state={state} setState={setState} />
        <div className="flex-1 min-h-0">
          <CanvasEditor state={state} setState={setState} />
        </div>
      </main>
    </div>
  );
}
