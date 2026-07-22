import fs from "fs";
import path from "path";

const outDir = path.join(process.cwd(), "public", "devices");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

function darken(hex: string) {
  const c = hex.replace("#", "");
  const num = parseInt(c, 16);
  const amt = 18;
  const r = Math.max(((num >> 16) & 0xff) - amt, 0);
  const g = Math.max(((num >> 8) & 0xff) - amt, 0);
  const b = Math.max((num & 0xff) - amt, 0);
  return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
}

function phoneSVG({ width, height, screenWidth, screenHeight, bezel, radius, color, name }: any) {
  const frameColor = color;
  const innerY = bezel;
  const innerX = bezel;
  const corner = Math.max(0, radius - bezel * 0.3);
  const dynamicIsland = name?.toLowerCase().includes("16");

  let island = "";
  if (dynamicIsland) {
    island = `<rect x="${width/2 - 40}" y="${innerY + 18}" width="80" height="22" rx="11" fill="#000"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="g-${name}" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="${frameColor}" stop-opacity="1"/>
      <stop offset="0.5" stop-color="${darken(frameColor)}" stop-opacity="1"/>
      <stop offset="1" stop-color="${frameColor}" stop-opacity="1"/>
    </linearGradient>
    <filter id="s" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity="0.35"/>
    </filter>
  </defs>
  <rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" ry="${radius}" fill="url(#g-${name})" filter="url(#s)"/>
  <rect x="${innerX}" y="${innerY}" width="${screenWidth}" height="${screenHeight}" rx="${corner}" ry="${corner}" fill="#000"/>
  ${island}
  <rect x="${innerX + 8}" y="${innerY + screenHeight - 28}" width="44" height="6" rx="3" fill="rgba(255,255,255,0.15)"/>
</svg>`;
}

function tabletSVG({ width, height, screenWidth, screenHeight, bezel, radius, color }: any) {
  const frameColor = color;
  const innerY = bezel;
  const innerX = bezel;
  const corner = Math.max(0, radius - bezel * 0.2);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="gt" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="${frameColor}"/>
        <stop offset="1" stop-color="${darken(frameColor)}"/>
      </linearGradient>
      <filter id="st" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#000" flood-opacity="0.35"/>
      </filter>
    </defs>
    <rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" ry="${radius}" fill="url(#gt)" filter="url(#st)"/>
    <rect x="${innerX}" y="${innerY}" width="${screenWidth}" height="${screenHeight}" rx="${corner}" ry="${corner}" fill="#000"/>
    <circle cx="${width/2}" cy="${height - 22}" r="12" fill="rgba(0,0,0,0.35)"/>
  </svg>`;
}

function desktopSVG({ width, height, screenWidth, screenHeight, bezel, radius, color }: any) {
  const frameColor = color;
  const innerY = bezel;
  const innerX = bezel;
  const corner = Math.max(0, radius - bezel * 0.2);
  const neckW = 52;
  const neckH = 80;
  const baseW = 220;
  const baseH = 22;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height + neckH + baseH}" viewBox="0 0 ${width} ${height + neckH + baseH}">
    <defs>
      <linearGradient id="gd" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="${frameColor}"/>
        <stop offset="1" stop-color="${darken(frameColor)}"/>
      </linearGradient>
      <filter id="sd" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity="0.4"/>
      </filter>
    </defs>
    <rect x="${innerX}" y="${innerY}" width="${screenWidth}" height="${screenHeight}" rx="${corner}" ry="${corner}" fill="#000"/>
    <rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" ry="${radius}" fill="url(#gd)" filter="url(#sd)"/>
    <rect x="${width/2 - neckW/2}" y="${height - 8}" width="${neckW}" height="${neckH}" rx="8" fill="${frameColor}"/>
    <rect x="${width/2 - baseW/2}" y="${height + neckH - 6}" width="${baseW}" height="${baseH}" rx="10" fill="${frameColor}"/>
  </svg>`;
}

function browserSVG({ width, height, screenWidth, screenHeight, bezel, radius, color }: any) {
  const frameColor = color;
  const innerY = 34 + bezel;
  const innerX = bezel;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="gb" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="${frameColor}"/>
        <stop offset="1" stop-color="${darken(frameColor)}"/>
      </linearGradient>
      <filter id="sb" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#000" flood-opacity="0.35"/>
      </filter>
    </defs>
    <rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" ry="${radius}" fill="url(#gb)" filter="url(#sb)"/>
    <rect x="12" y="10" width="50" height="16" rx="8" fill="rgba(0,0,0,0.08)"/>
    <rect x="28" y="14" width="6" height="6" rx="3" fill="#ff5f57"/>
    <rect x="38" y="14" width="6" height="6" rx="3" fill="#febc2e"/>
    <rect x="48" y="14" width="6" height="6" rx="3" fill="#28c840"/>
    <rect x="${innerX}" y="${innerY}" width="${screenWidth}" height="${screenHeight}" rx="6" ry="6" fill="#000"/>
  </svg>`;
}

const devices = [
  { id: "iphone-16-pro", name: "iPhone 16 Pro", category: "phones", color: "#0f0f14", width: 320, height: 660, screenWidth: 280, screenHeight: 600, bezel: 20, radius: 48 },
  { id: "iphone-15-pro", name: "iPhone 15 Pro", category: "phones", color: "#0f0f14", width: 300, height: 620, screenWidth: 260, screenHeight: 560, bezel: 20, radius: 44 },
  { id: "iphone-14", name: "iPhone 14", category: "phones", color: "#f5f5f7", width: 290, height: 590, screenWidth: 250, screenHeight: 530, bezel: 20, radius: 36 },
  { id: "pixel-9-pro", name: "Pixel 9 Pro", category: "phones", color: "#e5e5e5", width: 310, height: 650, screenWidth: 270, screenHeight: 590, bezel: 20, radius: 40 },
  { id: "samsung-s25-ultra", name: "Samsung S25 Ultra", category: "phones", color: "#0f0f14", width: 320, height: 670, screenWidth: 280, screenHeight: 610, bezel: 18, radius: 38 },
  { id: "ipad-pro-13", name: "iPad Pro 13", category: "tablets", color: "#e5e5e5", width: 780, height: 1000, screenWidth: 720, screenHeight: 920, bezel: 30, radius: 28 },
  { id: "ipad-air", name: "iPad Air", category: "tablets", color: "#1f3b5c", width: 680, height: 920, screenWidth: 620, screenHeight: 840, bezel: 30, radius: 24 },
  { id: "macbook-pro", name: "MacBook Pro", category: "laptops", color: "#e5e5e5", width: 900, height: 600, screenWidth: 820, screenHeight: 520, bezel: 40, radius: 20 },
  { id: "macbook-air", name: "MacBook Air", category: "laptops", color: "#e5e5e5", width: 860, height: 560, screenWidth: 780, screenHeight: 480, bezel: 40, radius: 18 },
  { id: "surface-laptop", name: "Surface Laptop", category: "laptops", color: "#e5e5e5", width: 880, height: 580, screenWidth: 800, screenHeight: 500, bezel: 40, radius: 20 },
  { id: "imac", name: "iMac", category: "desktop", color: "#e5e5e5", width: 1000, height: 720, screenWidth: 960, screenHeight: 660, bezel: 20, radius: 24 },
  { id: "studio-display", name: "Studio Display", category: "desktop", color: "#e5e5e5", width: 980, height: 700, screenWidth: 940, screenHeight: 640, bezel: 20, radius: 20 },
  { id: "chrome", name: "Chrome", category: "browser", color: "#f5f5f7", width: 820, height: 760, screenWidth: 780, screenHeight: 660, bezel: 20, radius: 12 },
  { id: "safari", name: "Safari", category: "browser", color: "#f5f5f7", width: 820, height: 760, screenWidth: 780, screenHeight: 660, bezel: 20, radius: 12 },
  { id: "arc-browser", name: "Arc Browser", category: "browser", color: "#0f0f14", width: 820, height: 760, screenWidth: 780, screenHeight: 660, bezel: 20, radius: 16 },
];

for (const device of devices) {
  const args = { ...device, category: device.category };
  let svg = "";
  if (device.category === "browser") svg = browserSVG(args);
  else if (device.category === "desktop") svg = desktopSVG(args);
  else if (device.category === "tablets") svg = tabletSVG(args);
  else svg = phoneSVG(args);

  fs.writeFileSync(path.join(outDir, `${device.id}.svg`), svg, "utf-8");
  console.log(`wrote ${device.id}.svg`);
}
