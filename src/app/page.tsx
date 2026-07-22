"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown, ChevronRight, ImageIcon, Layers, MonitorSmartphone, Palette, ShieldCheck, Wand2, Zap } from "lucide-react";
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
  { number: "01", title: "Upload", description: "Drag and drop a screenshot or paste from your clipboard." },
  { number: "02", title: "Choose Frame", description: "Pick a device from the built-in library of realistic frames." },
  { number: "03", title: "Adjust", description: "Move, scale, rotate, and fine-tune the look inside the editor." },
  { number: "04", title: "Export", description: "Download a high-quality PNG, JPG, or WEBP ready to share." },
];

const deviceList = [
  "iPhone 16 Pro", "iPhone 15 Pro", "Pixel 9 Pro", "Samsung S25 Ultra",
  "iPad Pro 13", "iPad Air", "MacBook Pro", "MacBook Air",
  "Surface Laptop", "iMac", "Studio Display", "Chrome", "Safari", "Arc Browser",
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/65 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground text-background ring-1 ring-black/5 dark:ring-white/10">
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
            <Button variant="ghost" className="hidden sm:inline-flex">
              <a href="/editor">Open Editor</a>
            </Button>
            <Button className="gap-2">
              <a href="/editor">
                Start Creating <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="hero-gradient absolute inset-0 -z-10" />
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
              <div className="hero-gradient flex flex-col justify-center rounded-3xl p-8 sm:p-10">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-medium text-foreground/90 backdrop-blur">
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse-soft" />
                  Free, private, browser-based
                </span>
                <h1 className="mt-7 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl text-balance">
                  Turn screenshots into{" "}
                  <span className="bg-gradient-to-r from-violet-700 via-fuchsia-700 to-rose-700 bg-clip-text text-transparent">
                    stunning device mockups
                  </span>
                </h1>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-foreground/75">
                  Upload, frame, adjust, and export high-quality device mockups entirely
                  in the browser. No uploads, no servers, no signup.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Button size="lg" className="gap-2 text-base">
                    <a href="/editor">
                      Open Editor <ArrowRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" className="text-base">
                    <a href="#features">Explore features</a>
                  </Button>
                </div>
                <p className="mt-5 text-xs text-foreground/55">
                  Works in Chrome, Safari, Edge, and Firefox. No extension required.
                </p>
              </div>

              <div className="flex items-center justify-center">
                <div className="relative w-full max-w-lg">
                  <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-violet-600/25 via-fuchsia-600/15 to-rose-600/20 blur-2xl" />
                  <div className="relative milky-card p-3 animate-float">
                    <div className="rounded-[1.8rem] border border-border/60 bg-background/80 p-3">
                      <div className="flex items-center justify-between border-b border-border/60 px-4 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="h-3 w-3 rounded-full bg-red-500/80 shadow-sm shadow-red-900/20" />
                          <span className="h-3 w-3 rounded-full bg-yellow-500/80 shadow-sm shadow-yellow-900/20" />
                          <span className="h-3 w-3 rounded-full bg-green-500/80 shadow-sm shadow-green-900/20" />
                        </div>
                        <span className="text-xs text-foreground/60">Screenshot Preview</span>
                      </div>
                      <div className="mt-4 flex items-center justify-center rounded-[1.4rem] border border-dashed border-border/60 p-10">
                        <div className="flex flex-col items-center gap-3 text-foreground/65">
                          <ImageIcon className="h-11 w-11 animate-pulse-soft" />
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
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
                Everything you need for clean mockups
              </h2>
              <p className="mt-5 text-foreground/75">
                No complex design tools. No learning curve. Just upload, frame, and export.
              </p>
            </div>
            <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, i) => (
                <div
                  key={feature.title}
                  className="milky-card group p-7 transition hover:-translate-y-1"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-foreground text-background ring-1 ring-black/5 dark:ring-white/10">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-semibold tracking-tight">{feature.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground/75">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-t border-border/60">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
                Four steps to a perfect mockup
              </h2>
              <p className="mt-5 text-foreground/75">
                From screenshot to shareable asset in under a minute.
              </p>
            </div>
            <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="milky-card relative p-7 transition hover:shadow-xl"
                >
                  <span className="text-xs font-semibold text-foreground/55">{step.number}</span>
                  <h3 className="mt-3 font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground/75">
                    {step.description}
                  </p>
                  {step.number !== "04" && (
                    <div className="hidden lg:absolute lg:-right-3 lg:top-1/2 lg:-translate-y-1/2">
                      <ChevronRight className="h-5 w-5 text-foreground/40" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="devices" className="border-t border-border/60 bg-muted/40">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
                A library that matches real devices
              </h2>
              <p className="mt-5 text-foreground/75">
                From the latest iPhones and Pixels to MacBooks, iPads, and browser
                windows — pick the frame that fits your product.
              </p>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {deviceList.map((device) => (
                <div
                  key={device}
                  className="milky-card flex items-center justify-between px-5 py-4 transition hover:shadow-lg"
                >
                  <span className="text-sm text-foreground/85">{device}</span>
                  <span className="text-xs text-foreground/55">Ready</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/60">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <div className="hero-gradient rounded-[2rem] p-10 sm:p-14">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
                  No uploads. No servers. Just you and your screenshot.
                </h2>
                <p className="mt-5 text-foreground/80">
                  Every operation runs locally in your browser. Your images never leave
                  your computer, and there is nothing to install.
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <Button size="lg" className="gap-2">
                    <a href="/editor">
                      Launch Editor <ArrowRight className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 bg-muted/40">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground text-background ring-1 ring-black/5 dark:ring-white/10">
                <Wand2 className="h-4 w-4" />
              </div>
              <span className="font-medium">Mockup Editor</span>
            </div>
            <p className="text-sm text-foreground/60">
              Built in the browser. Ships as a web app. Stays on your machine.
            </p>
          </div>
          <div className="mt-10 flex items-center justify-center gap-6 text-foreground/50">
            <a href="/editor" className="transition hover:text-foreground">Launch App</a>
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-foreground/20" />
            <a href="#features" className="transition hover:text-foreground">Features</a>
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-foreground/20" />
            <a href="#how-it-works" className="transition hover:text-foreground">How it works</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
