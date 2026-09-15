import { useState, useCallback } from "react";

interface Color {
  hex: string;
  rgb: [number, number, number];
  role: string;
}

const COLOR_ROLES = ["Primary", "Secondary", "Accent", "Background", "Text"];

const rgbToHex = (r: number, g: number, b: number): string => {
  return (
    "#" +
    ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()
  );
};

const hexToRgb = (hex: string): [number, number, number] => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return [128, 128, 128];
  return [
    parseInt(result[1], 16),
    parseInt(result[2], 16),
    parseInt(result[3], 16),
  ];
};

const hslToRgb = (h: number, s: number, l: number): [number, number, number] => {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
  };
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
};

const rgbToHsl = (r: number, g: number, b: number): [number, number, number] => {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
};

const initialPalette: [number, number, number][] = [
  [40, 40, 45],
  [80, 75, 82],
  [140, 135, 142],
  [190, 185, 195],
  [235, 232, 240],
];

function transformColors(palette: [number, number, number][]): Color[] {
  return palette.map((rgb, index) => ({
    hex: rgbToHex(rgb[0], rgb[1], rgb[2]),
    rgb: rgb as [number, number, number],
    role: COLOR_ROLES[index] || `Color ${index + 1}`,
  }));
}

export const usePalette = () => {
  const [colors, setColors] = useState<Color[]>(() => transformColors(initialPalette));
  const [isLoading, setIsLoading] = useState(false);
  const [primaryColor, setPrimaryColor] = useState("#4A90D9");

  const generatePaletteFromPrimary = useCallback(async () => {
    setIsLoading(true);

    const primaryRgb = hexToRgb(primaryColor);

    try {
      const response = await fetch("https://colormind.io/api/", {
        method: "POST",
        body: JSON.stringify({
          model: "default",
          input: [primaryRgb, "N", "N", "N", "N"],
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch colour palette");
      }

      const data = await response.json();
      setColors(transformColors(data.result));
    } catch (error) {
      console.log("API unavailable, generating harmonious palette from primary");
      // Generate a harmonious palette based on the primary colour
      const [h, s, l] = rgbToHsl(primaryRgb[0], primaryRgb[1], primaryRgb[2]);
      
      const palette: [number, number, number][] = [
        primaryRgb, // Primary stays as selected
        hslToRgb((h + 30) % 360, Math.max(s - 20, 20), Math.min(l + 10, 80)), // Secondary
        hslToRgb((h + 180) % 360, Math.min(s + 10, 90), l), // Accent (complementary)
        hslToRgb(h, 10, 15), // Background (dark, low saturation)
        hslToRgb(h, 5, 92), // Text (light, very low saturation)
      ];
      
      setColors(transformColors(palette));
    } finally {
      setIsLoading(false);
    }
  }, [primaryColor]);

  const generateRandomPalette = useCallback(async () => {
    setIsLoading(true);

    try {
      const response = await fetch("https://colormind.io/api/", {
        method: "POST",
        body: JSON.stringify({
          model: "default",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch colour palette");
      }

      const data = await response.json();
      setColors(transformColors(data.result));
    } catch (error) {
      console.log("API unavailable, generating random palette");
      // Generate random palette as fallback
      const randomPalette: [number, number, number][] = [];
      for (let i = 0; i < 5; i++) {
        randomPalette.push([
          Math.floor(Math.random() * 256),
          Math.floor(Math.random() * 256),
          Math.floor(Math.random() * 256),
        ]);
      }
      setColors(transformColors(randomPalette));
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    colors,
    isLoading,
    primaryColor,
    setPrimaryColor,
    generatePaletteFromPrimary,
    generateRandomPalette,
  };
};
