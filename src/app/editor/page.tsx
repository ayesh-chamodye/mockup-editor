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
    <div className="flex min-h-screen flex-col">
      <header className="flex h-14 items-center justify-between border-b border-border/60 px-4 bg-background">
        <a href="/" className="flex items-center gap-2 font-semibold">
          <span>Mockup Editor</span>
        </a>
        <span className="text-xs text-foreground/60">/editor</span>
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

