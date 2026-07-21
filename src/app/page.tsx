"use client";

import { useState } from "react";
import { ArrowRight, ChevronRight, ImageIcon, Layers, MonitorSmartphone, Palette, ShieldCheck, Wand2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: ImageIcon,
    title: "Upload Anything",
    description:
      "Drop screenshots, paste from clipboard, or browse files. PNG, JPG, WEBP — all supported.",
  },
  {
    icon: MonitorSmartphone,
    title: "Realistic Devices",
    description:
      "Choose from iPhones, Pixels, iPads, MacBooks, iMacs, and modern browser frames.",
  },
  {
    icon: Layers,
    title: "Full Control",
    description:
      "Position, scale, rotate, adjust brightness, contrast, saturation, and border radius.",
  },
  {
    icon: ShieldCheck,
    title: "Private & Fast",
    description:
      "Everything runs locally in your browser. No uploads, no servers, no tracking.",
  },
  {
    icon: Zap,
    title: "High-Res Export",
    description:
      "Export PNG, JPG, or WEBP at 1x, 2x, 4x, or custom high-res sizes with transparency.",
  },
  {
    icon: Palette,
    title: "Beautiful Styles",
    description:
      "Custom device colors, backgrounds, shadows, presets, and glassmorphism polish.",
  },
];

const steps = [
  {
    number: "01",
    title: "Upload",
    description: "Drag and drop a screenshot or paste from your clipboard.",
  },
  {
    number: "02",
    title: "Choose Frame",
    description: "Pick a device from the built-in library of realistic frames.",
  },
  {
    number: "03",
    title: "Adjust",
    description: "Move, scale, rotate, and fine-tune the look inside the editor.",
  },
  {
    number: "04",
    title: "Export",
    description: "Download a high-quality PNG, JPG, or WEBP ready to share.",
  },
];

export default function Home() {
  const [email, setEmail] = useState("");

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground text-background">
              <Wand2 className="h-5 w-5" />
            </div>
            <span className="text-lg">Mockup Editor</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-foreground/70 md:flex">
            <a href="#features" className="transition hover:text-foreground">Features</a>
            <a href="#how-it-works" className="transition hover:text-foreground">How it works</a>
            <a href="#devices" className="transition hover:text-foreground">Devices</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild className="hidden sm:inline-flex">
              <a href="/editor">Open Editor</a>
            </Button>
            <Button asChild>
              <a href="/editor" className="gap-2">
                Start Creating <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="flex flex-col justify-center">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border/60 px-3 py-1 text-xs font-medium text-foreground/70">
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  Free, private, browser-based
                </span>
                <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                  Turn screenshots into{" "}
                  <span className="bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
                    stunning device mockups
                  </span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70">
                  Upload, frame, adjust, and export high-quality device mockups entirely
                  in the browser. No uploads, no servers, no signup.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button size="lg" asChild className="gap-2 text-base">
                    <a href="/editor">
                      Open Editor <ArrowRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" asChild className="text-base">
                    <a href="#features">Explore features</a>
                  </Button>
                </div>
                <p className="mt-4 text-xs text-foreground/50">
                  Works in Chrome, Safari, Edge, and Firefox. No extension required.
                </p>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative w-full max-w-lg">
                  <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 blur-2xl" />
                  <div className="relative rounded-3xl border border-border/60 bg-card p-4 shadow-2xl">
                    <div className="rounded-2xl border border-border/60 bg-background p-3">
                      <div className="flex items-center justify-between border-b border-border/60 px-3 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="h-3 w-3 rounded-full bg-red-500/80" />
                          <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                          <span className="h-3 w-3 rounded-full bg-green-500/80" />
                        </div>
                        <span className="text-xs text-foreground/50">Screenshot Preview</span>
                      </div>
                      <div className="mt-3 flex items-center justify-center rounded-xl border border-dashed border-border/60 p-8">
                        <div className="flex flex-col items-center gap-3 text-foreground/60">
                          <ImageIcon className="h-10 w-10" />
                          <p className="text-sm">Your screenshot here</p>
                          <p className="text-xs">iPhone 15 Pro</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="border-t border-border/60 bg-muted/40">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Everything you need for clean mockups
              </h2>
              <p className="mt-4 text-foreground/70">
                No complex design tools. No learning curve. Just upload, frame, and export.
              </p>
            </div>
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border/60 bg-card p-6 transition hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-foreground text-background">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-semibold tracking-tight">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-t border-border/60">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Four steps to a perfect mockup
              </h2>
              <p className="mt-4 text-foreground/70">
                From screenshot to shareable asset in under a minute.
              </p>
            </div>
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-border/60 bg-card p-6"
                >
                  <span className="text-xs font-medium text-foreground/50">
                    {step.number}
                  </span>
                  <h3 className="mt-3 font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    {step.description}
                  </p>
                  {step.number !== "04" && (
                    <div className="hidden lg:absolute lg:-right-3 lg:top-1/2 lg:-translate-y-1/2">
                      <ChevronRight className="h-5 w-5 text-foreground/30" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="devices" className="border-t border-border/60 bg-muted/40">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                A library that matches real devices
              </h2>
              <p className="mt-4 text-foreground/70">
                From the latest iPhones and Pixels to MacBooks, iPads, and browser
                windows — pick the frame that fits your product.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[
                "iPhone 16 Pro",
                "iPhone 15 Pro",
                "Pixel 9 Pro",
                "Samsung S25 Ultra",
                "iPad Pro 13",
                "iPad Air",
                "MacBook Pro",
                "MacBook Air",
                "Surface Laptop",
                "iMac",
                "Studio Display",
                "Chrome",
                "Safari",
                "Arc Browser",
              ].map((device) => (
                <div
                  key={device}
                  className="flex items-center justify-between rounded-2xl border border-border/60 bg-card px-4 py-3"
                >
                  <span className="text-sm text-foreground/80">{device}</span>
                  <span className="text-xs text-foreground/50">Ready</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/60">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                No uploads. No servers. Just you and your screenshot.
              </h2>
              <p className="mt-4 text-foreground/70">
                Every operation runs locally in your browser. Your images never leave
                your computer, and there is nothing to install.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button size="lg" asChild className="gap-2">
                  <a href="/editor">
                    Launch Editor <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background">
                <Wand2 className="h-4 w-4" />
              </div>
              <span className="font-medium">Mockup Editor</span>
            </div>
            <p className="text-sm text-foreground/60">
              Built in the browser. Ships as a web app. Stays on your machine.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
