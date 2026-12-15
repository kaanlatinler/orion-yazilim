// Orion takımyıldızının sadeleştirilmiş koordinatları (viewBox 0 0 400 500).
export type StarId =
  | "meissa"
  | "betelgeuse"
  | "bellatrix"
  | "alnitak"
  | "alnilam"
  | "mintaka"
  | "saiph"
  | "rigel";

export interface Star {
  id: StarId;
  name: string;
  x: number;
  y: number;
  r: number;
  color: string;
  note: string;
}

export const STARS: Star[] = [
  { id: "meissa", name: "Meissa", x: 196, y: 64, r: 3.2, color: "#dfe7ff", note: "Avcının başı" },
  { id: "betelgeuse", name: "Betelgeuse", x: 108, y: 118, r: 6.5, color: "#ff9a62", note: "Kırmızı süperdev, sol omuz" },
  { id: "bellatrix", name: "Bellatrix", x: 282, y: 140, r: 4.4, color: "#c9d8ff", note: "Savaşçı yıldız, sağ omuz" },
  { id: "alnitak", name: "Alnitak", x: 168, y: 276, r: 4.2, color: "#cfdcff", note: "Kemer · doğu" },
  { id: "alnilam", name: "Alnilam", x: 204, y: 262, r: 4.4, color: "#d6e2ff", note: "Kemer · merkez" },
  { id: "mintaka", name: "Mintaka", x: 240, y: 248, r: 4.0, color: "#cfdcff", note: "Kemer · batı" },
  { id: "saiph", name: "Saiph", x: 140, y: 428, r: 4.4, color: "#bcd0ff", note: "Sol diz" },
  { id: "rigel", name: "Rigel", x: 306, y: 404, r: 6.5, color: "#9cc0ff", note: "Mavi süperdev, sağ ayak" },
];

export const LINKS: [StarId, StarId][] = [
  ["meissa", "betelgeuse"],
  ["meissa", "bellatrix"],
  ["betelgeuse", "alnitak"],
  ["bellatrix", "mintaka"],
  ["alnitak", "alnilam"],
  ["alnilam", "mintaka"],
  ["alnitak", "saiph"],
  ["mintaka", "rigel"],
];

export const BELT: StarId[] = ["alnitak", "alnilam", "mintaka"];

export const starById = (id: StarId) => STARS.find((s) => s.id === id)!;
