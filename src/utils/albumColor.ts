import { getColor } from "colorthief";

export async function extractColor(imageUrl: string): Promise<string> {
  const img = new Image();
  img.crossOrigin = "Anonymous";
  img.src = imageUrl;

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Failed to load image"));
  });

  const color = await getColor(img);

  if (!color) {
    throw new Error("Failed to extract color from image");
  }

  return color.hex();
}

export function darkenColor(hex: string, factor = 0.25): string {
  const values = hex.replace("#", "").match(/.{2}/g);

  if (!values || values.length !== 3) {
    return "#0a0a0a";
  }

  const [r, g, b] = values.map((value) => parseInt(value, 16));

  return `rgb(${Math.round(r * factor)}, ${Math.round(g * factor)}, ${Math.round(b * factor)})`;
}
