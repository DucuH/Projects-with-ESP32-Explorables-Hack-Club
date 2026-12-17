export type ProjectCategory =
  | "Light"
  | "Sensing"
  | "Wi-Fi"
  | "Display"
  | "Sound"
  | "Motion"
  | "Tools";

export interface WiringConnection {
  pin: string;
  connection: string;
  note: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  tags: string[];
  minutes: number;
  difficulty?: "Starter" | "Intermediate";
  image: string;
  alt: string;
  intro: string;
  parts: string[];
  wiring: WiringConnection[];
  safety: string;
  setup: string[];
  code: string;
  next: string;
}
