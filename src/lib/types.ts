export type DeviceCategory = "phones" | "tablets" | "laptops" | "desktop" | "browser";

export type DeviceColor = "black" | "white" | "silver" | "blue" | "gold";

export type ExportFormat = "png" | "jpg" | "webp";

export type ExportScale = 1 | 2 | 4;

export type BackgroundType = "solid" | "gradient" | "transparent" | "image";

export interface Device {
  id: string;
  name: string;
  category: DeviceCategory;
  deviceColor: DeviceColor;
  width: number;
  height: number;
  screenWidth: number;
  screenHeight: number;
  bezel: number;
  radius: number;
  standWidth?: number;
  standHeight?: number;
  baseWidth?: number;
  baseHeight?: number;
  image?: string;
  screen?: { x: number; y: number; width: number; height: number; radius?: number };
}

export interface EditorState {
  image: string | null;
  device: Device | null;
  scale: number;
  translateX: number;
  translateY: number;
  rotation: number;
  borderRadius: number;
  brightness: number;
  contrast: number;
  saturation: number;
  deviceColor: DeviceColor;
  backgroundType: BackgroundType;
  backgroundColor: string;
  backgroundGradient: string;
  shadowEnabled: boolean;
  reflectionEnabled: boolean;
  perspectiveEnabled: boolean;
}
