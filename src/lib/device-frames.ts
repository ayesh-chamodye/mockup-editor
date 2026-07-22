export function deviceFrameSVG(device: { id: string; name: string; category: string; width: number; height: number; screenWidth: number; screenHeight: number; bezel: number; radius: number }, color: string): string {
  const w = Math.max(device.width, 10);
  const h = Math.max(device.height, 10);
  const r = Math.max(device.radius, 0);
  const sw = Math.min(device.screenWidth, w - device.bezel * 2);
  const sh = Math.min(device.screenHeight, h - device.bezel * 2);

  if (device.category === "browser") return browserSVG({ width: w, height: h, screenWidth: sw, screenHeight: sh, bezel: device.bezel, radius: r, color });
  if (device.category === "desktop") return desktopSVG({ width: w, height: h, screenWidth: sw, screenHeight: sh, bezel: device.bezel, radius: r, color });
  if (device.category === "tablets") return tabletSVG({ width: w, height: h, screenWidth: sw, screenHeight: sh, bezel: device.bezel, radius: r, color });
  return phoneSVG({ width: w, height: h, screenWidth: sw, screenHeight: sh, bezel: device.bezel, radius: r, color, name: device.name });
}

function phoneSVG({ width, height, screenWidth, screenHeight, bezel, radius, color, name }: any) {
  const frameColor = color;
  const innerY = bezel;
  const innerX = bezel;
  const corner = Math.max(0, radius - bezel * 0.3);
  const dynamicIsland = name?.toLowerCase().includes("16") ? true : false;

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
  const trafficLightSize = 10;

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

function darken(hex: string) {
  const c = hex.replace("#", "");
  const num = parseInt(c, 16);
  const amt = 18;
  const r = Math.max(((num >> 16) & 0xff) - amt, 0);
  const g = Math.max(((num >> 8) & 0xff) - amt, 0);
  const b = Math.max((num & 0xff) - amt, 0);
  return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
}
