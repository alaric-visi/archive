import { Toaster, toast } from "sonner";
import HeroSection from "./palette-perfector/HeroSection";
import PaletteGrid from "./palette-perfector/PaletteGrid";
import { usePalette } from "../hooks/usePalette";
import { motion, Variants } from "framer-motion";

const PalettePerfector = () => {
    const { colors, isLoading, primaryColor, setPrimaryColor, generatePaletteFromPrimary, generateRandomPalette } = usePalette();

    const handleGenerate = async () => {
        await generatePaletteFromPrimary();
        toast.success("New palette generated!", {
            description: "Click any colour to copy its hex value",
        });
    };

    const handleRandomGenerate = async () => {
        await generateRandomPalette();
        toast.success("Random palette generated!", {
            description: "Click any colour to copy its hex value",
        });
    };

    const containerVariants: Variants = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.8,
                staggerChildren: 0.1,
                ease: [0.16, 1, 0.3, 1],
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 1, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
        },
    };

    return (
        <div className="flex-1 w-full bg-background relative overflow-hidden selection:bg-foreground selection:text-background min-h-[700px]">
            {/* Subtle background pattern to match portfolio aesthetic */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_hsl(var(--muted)/0.15),_transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_hsl(var(--muted)/0.1),_transparent_50%)]" />
            </div>
            <div
                className="relative z-10 max-w-7xl mx-auto px-6 pb-32 animate-hero-item">

                <div className="mb-12 flex flex-col items-start gap-8">
                    <div>
                        <h1
                            className="text-hero font-display text-foreground leading-[0.9] tracking-tighter animate-hero-item">
                            Colour Palette
                        </h1>
                        <p
                            className="text-xl md:text-2xl font-light text-foreground/70 mt-12 max-w-3xl leading-relaxed animate-hero-item">
                            A simple algorithm based on colour theory to create colour palettes that can be either random or from a seed colour. Once created you can simply copy the hex codes to use in your own designs.
                        </p>
                    </div>
                </div>

                <div
                    className="animate-hero-item"
                >
                    <HeroSection
                        onGenerate={handleGenerate}
                        onRandomGenerate={handleRandomGenerate}
                        primaryColor={primaryColor}
                        onPrimaryColorChange={setPrimaryColor}
                        isLoading={isLoading}
                    />
                    <PaletteGrid colors={colors} isLoading={isLoading && colors.length === 0} />
                </div>
            </div>
            <Toaster
                position="bottom-right"
                toastOptions={{
                    style: {
                        background: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        color: 'hsl(var(--card-foreground))',
                    },
                }}
            />
        </div>
    );
};

export default PalettePerfector;
