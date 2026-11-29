import fs from "node:fs";
import path from "node:path";

export type HeroImage = {
  id: string;
  src: string;
  alt: string;
  accent?: boolean;
};

export function getHeroImages(): HeroImage[] {
  const heroDir = path.join(process.cwd(), "public", "hero");
  if (!fs.existsSync(heroDir)) {
    return [
      { id: "1", src: "/hero/1.png", alt: "Portrait 1", accent: true },
      { id: "2", src: "/hero/2.png", alt: "Portrait 2", accent: false },
      { id: "3", src: "/hero/3.png", alt: "Portrait 3", accent: false },
    ];
  }

  const files = fs.readdirSync(heroDir);
  const imageFiles = files
    .filter((f) => /\.(png|jpe?g|webp|svg)$/i.test(f))
    .sort((a, b) => {
      const numA = parseInt(a, 10);
      const numB = parseInt(b, 10);
      if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
      return a.localeCompare(b, undefined, { numeric: true });
    });

  if (imageFiles.length === 0) {
    return [];
  }

  return imageFiles.map((file, index) => {
    const id = path.parse(file).name;
    return {
      id,
      src: `/hero/${file}`,
      alt: `Portrait ${id}`,
      accent: index === 0,
    };
  });
}
