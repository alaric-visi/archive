import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface ColorCardProps {
  hex: string;
  rgb: [number, number, number];
  role: string;
  index: number;
}

const ColorCard = ({ hex, rgb, role, index }: ColorCardProps) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Calculate luminance to determine text color
  const luminance = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  const textColor = luminance > 0.5 ? 'text-black' : 'text-white';

  return (
    <div
      className="group rounded-lg overflow-hidden bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 
                 hover:border-primary/40 dark:hover:border-on-primary/40 transition-all duration-500 
                 hover:shadow-2xl hover:shadow-black/30 hover:-translate-y-1.5
                 cursor-pointer"
      style={{ animationDelay: `${index * 0.08 + 0.2}s` }}
      onClick={copyToClipboard}
    >
      {/* Color swatch */}
      <div
        className="h-32 md:h-40 relative flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.02]"
        style={{ backgroundColor: hex }}
      >
        {/* Hex value badge */}
        <div className={`
          flex items-center gap-2 px-4 py-2 rounded-full 
          bg-black/60 backdrop-blur-sm border border-white/10
          ${textColor} font-mono text-sm font-medium
          transition-all duration-300 group-hover:scale-105
        `}>
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 opacity-60 group-hover:opacity-100 transition-opacity" />
              <span>{hex}</span>
            </>
          )}
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>

      {/* Color info */}
      <div className="p-4 space-y-1">
        <h3 className="font-display text-lg font-medium text-primary dark:text-on-primary">
          {role}
        </h3>
        <p className="text-sm text-secondary dark:text-on-primary/70 font-mono">
          RGB({rgb[0]}, {rgb[1]}, {rgb[2]})
        </p>
      </div>
    </div>
  );
};

export default ColorCard;
