import ColorCard from "./ColorCard";
import { Loader2 } from "lucide-react";

interface Color {
  hex: string;
  rgb: [number, number, number];
  role: string;
}

interface PaletteGridProps {
  colors: Color[];
  isLoading: boolean;
}

const PaletteGrid = ({ colors, isLoading }: PaletteGridProps) => {
  if (isLoading) {
    return (
      <section id="generator" className="py-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-secondary dark:text-on-primary/70" />
            <p className="text-secondary dark:text-on-primary/70 font-body">Generating your palette...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="generator" className="py-12 pb-24">
      <div className="container mx-auto px-6">
        <div className="mb-8">
          <h2 className="font-display text-2xl text-primary dark:text-on-primary mb-2">Your Palette</h2>
          <p className="text-sm text-secondary dark:text-on-primary/70">Click any colour to copy its hex value</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-5">
          {colors.map((color, index) => (
            <ColorCard
              key={`${color.hex}-${index}`}
              hex={color.hex}
              rgb={color.rgb}
              role={color.role}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PaletteGrid;
