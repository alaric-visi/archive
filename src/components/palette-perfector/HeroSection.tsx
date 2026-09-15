import { Button } from "../ui/button";
import { RefreshCw, Shuffle, ChevronDown } from "lucide-react";

interface HeroSectionProps {
  onGenerate: () => void;
  onRandomGenerate: () => void;
  primaryColor: string;
  onPrimaryColorChange: (color: string) => void;
  isLoading: boolean;
}

const scrollToGenerator = () => {
  document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' });
};

const HeroSection = ({ onGenerate, onRandomGenerate, primaryColor, onPrimaryColorChange, isLoading }: HeroSectionProps) => {
  return (
    <section className="relative z-10 pt-12 pb-12">
      <div className="max-w-3xl">
        {/* Colour picker and Generate buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 bg-surface-container-low/50 dark:bg-black/50 backdrop-blur-sm border border-primary/20 dark:border-on-primary/20 rounded-lg px-4 py-2">
            <label htmlFor="primaryColour" className="text-sm text-secondary dark:text-on-primary/70 whitespace-nowrap">
              Primary Colour
            </label>
            <input
              type="color"
              id="primaryColour"
              value={primaryColor}
              onChange={(e) => onPrimaryColorChange(e.target.value)}
              className="w-10 h-10 rounded cursor-pointer border-0 bg-transparent"
              style={{ padding: 0 }}
            />
            <span className="text-sm font-mono text-primary dark:text-on-primary">{primaryColor.toUpperCase()}</span>
          </div>
          <Button
            variant="default"
            size="lg"
            onClick={onGenerate}
            disabled={isLoading}
            className="min-w-[160px]"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            {isLoading ? 'Generating...' : 'Generate Palette'}
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={onRandomGenerate}
            disabled={isLoading}
            className="min-w-[140px]"
          >
            <Shuffle className="h-4 w-4" />
            Random Palette
          </Button>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToGenerator}
          className="mt-12 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors animate-fade-up"
          style={{ animationDelay: '0.6s' }}
        >
          <span className="text-sm">View Palette</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
