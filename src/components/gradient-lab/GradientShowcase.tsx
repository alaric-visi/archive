import { useState, useEffect } from 'react';

import { motion, Variants, AnimatePresence } from 'framer-motion';
import { GradientLabLoader } from './GradientLabLoader';
import {
    Star,
    Heart,
    Zap,
    Sparkles,
    Sun,
    Moon,
    Cloud,
    Flame,
    Droplets,
    Wind,
    Music,
    Camera,
    ArrowLeft
} from 'lucide-react';
import { generateGradientCSS, GradientConfig, Direction, GradientStyle, ColourFormat } from '../../lib/gradient-lab/utils';

const STORAGE_KEY = 'gradient-lab-config';

export interface GradientShowcaseProps {
    config?: GradientConfig;
    onConfigChange?: (config: GradientConfig) => void;
    onBack?: () => void;
    disableLoader?: boolean;
}

const GradientShowcase = ({ config: externalConfig, onConfigChange, onBack, disableLoader }: GradientShowcaseProps) => {
    const [showLoader, setShowLoader] = useState(!disableLoader);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowLoader(false);
        }, 4000);

        if (typeof (window as any).initGlitch === "function") {
            setTimeout(() => {
                (window as any).initGlitch();
            }, 100 + (showLoader ? 4000 : 0));
        }
        
        return () => clearTimeout(timer);
    }, []);

    const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();

    // Load from localStorage first
    const getInitialConfig = (): GradientConfig => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                return JSON.parse(saved);
            }
        } catch (e) {
            console.error('Failed to load saved config:', e);
        }
        return {
            colour1: '#6366F1',
            colour2: '#06B6D4',
            style: 'linear',
            format: 'hex',
            direction: 'SE',
        };
    };

    const [localConfig, setLocalConfig] = useState<GradientConfig>(getInitialConfig);

    const config = externalConfig || localConfig;
    const setConfig = onConfigChange || setLocalConfig;

    // URL params take priority on mount
    useEffect(() => {
        if (externalConfig) return; // Don't parse URL if controlled

        const c1 = searchParams.get('c1');
        const c2 = searchParams.get('c2');
        const style = searchParams.get('style') as GradientStyle | null;
        const direction = searchParams.get('dir') as Direction | null;
        const format = searchParams.get('format') as ColourFormat | null;

        if (c1 || c2 || style || direction || format) {
            setLocalConfig((prev) => ({
                ...prev,
                ...(c1 && { colour1: `#${c1}` }),
                ...(c2 && { colour2: `#${c2}` }),
                ...(style && { style }),
                ...(direction && { direction }),
                ...(format && { format }),
            }));
        }
    }, [searchParams, externalConfig]);

    // Save to localStorage whenever config changes
    useEffect(() => {
        if (externalConfig) return;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(localConfig));
    }, [localConfig, externalConfig]);

    const handleColourChange = (colourKey: 'colour1' | 'colour2', value: string) => {
        if (onConfigChange && externalConfig) {
            onConfigChange({ ...externalConfig, [colourKey]: value });
        } else {
            setLocalConfig(prev => ({ ...prev, [colourKey]: value }));
        }
    };

    const gradient = generateGradientCSS(config);

    const icons = [
        Star, Heart, Zap, Sparkles, Sun, Moon,
        Cloud, Flame, Droplets, Wind, Music, Camera,
    ];

    const getBackLink = () => {
        const params = new URLSearchParams({
            c1: config.colour1.replace('#', ''),
            c2: config.colour2.replace('#', ''),
            style: config.style,
            dir: config.direction,
            format: config.format,
        });
        return `/notes/colour-theory/css-gradient-lab?${params.toString()}`;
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
        <>
            <AnimatePresence>
                {showLoader && (
                    <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="absolute inset-0 z-[1000] flex items-center justify-center bg-background pointer-events-none"
                    >
                        <div className="w-full h-full">
                            <GradientLabLoader />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <div className="w-full h-full pointer-events-auto relative z-10 flex flex-col min-h-0">
            <div className="flex flex-col w-full h-full relative bg-surface-container-lowest dark:bg-primary selection:bg-primary selection:text-white dark:selection:bg-on-primary dark:selection:text-primary overflow-y-auto scrollbar-custom min-h-0">
                <header className="flex-shrink-0 sticky top-0 z-50 flex items-center justify-between border-b border-black/10 dark:border-white/10 bg-surface-container-lowest dark:bg-primary px-5 py-3">
                    <div className="flex items-center gap-4">
                        <a
                            href={onBack ? "#" : "/notes/colour-theory"}
                            onClick={(e) => {
                                if (onBack) {
                                    e.preventDefault();
                                    onBack();
                                }
                            }}
                            className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary hover:bg-primary dark:hover:bg-on-primary hover:text-white dark:hover:text-primary transition-all duration-200"
                            title={onBack ? "Back to Designer" : "Back to Colour Theory"}
                        >
                            <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                            </svg>
                        </a>
                        <div>
                            <h1 className="text-base font-semibold tracking-tight text-primary dark:text-on-primary leading-none">
                                CSS Gradient Showcase
                            </h1>
                        </div>
                    </div>
                </header>

                <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 md:pb-32 animate-hero-item dark text-white">
                <div className="flex items-center gap-4 mb-8">

                </div>

                {/* Floating Colour Picker */}
                <div className="fixed top-24 right-4 md:right-6 z-50">
                    <div className="glass-panel rounded-xl p-3 flex items-center gap-3 bg-background/20 backdrop-blur-xl border border-white/10 shadow-xl">
                        <a
                            href={onBack ? "#" : getBackLink()}
                            onClick={(e) => {
                                if (onBack) {
                                    e.preventDefault();
                                    onBack();
                                }
                            }}
                            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-foreground/80 hover:text-foreground"
                            title="Back to Generator"
                        >
                            <ArrowLeft className="w-4 h-4" />
                        </a>
                        <div className="w-px h-4 bg-white/10" />
                        <div className="flex items-center gap-2">
                            <label className="text-[10px] uppercase tracking-wide text-muted-foreground font-medium">C1</label>
                            <input
                                type="color"
                                value={config.colour1}
                                onChange={(e) => handleColourChange('colour1', e.target.value)}
                                className="w-8 h-8 rounded-md cursor-pointer border border-border/50 bg-transparent"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="text-[10px] uppercase tracking-wide text-muted-foreground font-medium">C2</label>
                            <input
                                type="color"
                                value={config.colour2}
                                onChange={(e) => handleColourChange('colour2', e.target.value)}
                                className="w-8 h-8 rounded-md cursor-pointer border border-border/50 bg-transparent"
                            />
                        </div>
                    </div>
                </div>

                <div className="mb-12 flex flex-col items-start gap-8">
                    <div>
                        <h1
                            className="text-hero font-display text-foreground leading-[0.9] tracking-tighter animate-hero-item">
                            Gradient <span className="gradient-text" style={{ backgroundImage: gradient, backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>Showcase</span>
                        </h1>
                        <p
                            className="text-xl md:text-2xl font-light text-foreground/70 mt-12 max-w-3xl leading-relaxed animate-hero-item">
                            See your gradient in action across various design contexts.
                        </p>
                    </div>
                </div>

                <div className="space-y-16 animate-hero-item">
                    {/* Gradient Preview Banner */}
                    <div
                        className="w-full h-24 md:h-48 rounded-2xl shadow-2xl transition-all duration-500 border border-white/10"
                        style={{ background: gradient }}
                    />

                    {/* Typography Section */}
                    <section>
                        <h2 className="text-2xl font-semibold mb-6">Typography</h2>
                        <div className="glass-panel rounded-2xl p-8 space-y-8 bg-background/40 backdrop-blur-md border border-white/5">
                            <div>
                                <h3
                                    className="text-4xl md:text-6xl lg:text-8xl font-bold gradient-text mb-4 transition-all duration-500"
                                    style={{ backgroundImage: gradient, backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}
                                >
                                    Headline
                                </h3>
                                <p className="text-muted-foreground text-lg">
                                    Large display text with gradient creates striking visual impact.
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h4
                                        className="text-3xl font-semibold gradient-text mb-3 transition-all duration-500"
                                        style={{ backgroundImage: gradient, backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}
                                    >
                                        Section Title
                                    </h4>
                                    <p className="text-muted-foreground">
                                        Medium-sized headings work beautifully with gradients.
                                    </p>
                                </div>
                                <div>
                                    <h4
                                        className="text-3xl font-semibold gradient-text mb-3 transition-all duration-500"
                                        style={{ backgroundImage: gradient, backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}
                                    >
                                        Feature Heading
                                    </h4>
                                    <p className="text-muted-foreground">
                                        Perfect for highlighting key features or sections.
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {['Design', 'Development', 'Creative', 'Innovation', 'Technology'].map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-4 py-2 rounded-full text-sm font-medium text-white transition-all duration-500"
                                        style={{ background: gradient }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Icons Section */}
                    <section>
                        <h2 className="text-2xl font-semibold mb-6">Icons</h2>
                        <div className="glass-panel rounded-2xl p-8 bg-background/40 backdrop-blur-md border border-white/5">
                            <p className="text-muted-foreground mb-6">
                                Gradient backgrounds applied to icon containers create a cohesive, modern aesthetic.
                            </p>
                            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-4">
                                {icons.map((Icon, index) => (
                                    <div
                                        key={index}
                                        className="aspect-square rounded-xl flex items-center justify-center shadow-lg transition-transform hover:scale-110 duration-500"
                                        style={{ background: gradient }}
                                    >
                                        <Icon size={20} className="md:w-6 md:h-6 text-white" />
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 pt-8 border-t border-border/50">
                                <p className="text-muted-foreground mb-4">
                                    Icons with gradient text effect:
                                </p>
                                <div className="flex flex-wrap gap-6">
                                    {icons.slice(0, 6).map((Icon, index) => (
                                        <div key={index} className="relative">
                                            <svg width="36" height="36" viewBox="0 0 24 24" className="md:w-12 md:h-12">
                                                <defs>
                                                    <linearGradient id={`iconGrad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                                        <stop offset="0%" stopColor={config.colour1} />
                                                        <stop offset="100%" stopColor={config.colour2} />
                                                    </linearGradient>
                                                </defs>
                                                <Icon
                                                    size={24}
                                                    stroke={`url(#iconGrad-${index})`}
                                                    strokeWidth={1.5}
                                                    fill="none"
                                                />
                                            </svg>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Image Overlay Section */}
                    <section>
                        <h2 className="text-2xl font-semibold mb-6">Image Overlays</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="glass-panel rounded-2xl p-6 bg-background/40 backdrop-blur-md border border-white/5">
                                <h3 className="text-lg font-medium mb-4">Gradient Overlay</h3>
                                <div className="relative rounded-xl overflow-hidden aspect-video">
                                    <img
                                        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format"
                                        alt="Mountain landscape"
                                        className="w-full h-full object-cover"
                                    />
                                    <div
                                        className="absolute inset-0 opacity-70 transition-all duration-500"
                                        style={{ background: gradient }}
                                    />
                                </div>
                                <p className="text-sm text-muted-foreground mt-4">
                                    A gradient overlay adds mood and brand consistency.
                                </p>
                            </div>

                            <div className="glass-panel rounded-2xl p-6 bg-background/40 backdrop-blur-md border border-white/5">
                                <h3 className="text-lg font-medium mb-4">Gradient Mask</h3>
                                <div className="relative rounded-xl overflow-hidden aspect-video">
                                    <img
                                        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format"
                                        alt="Mountain landscape"
                                        className="w-full h-full object-cover"
                                    />
                                    <div
                                        className="absolute inset-0 transition-all duration-500"
                                        style={{
                                            background: `linear-gradient(to top, ${config.colour1}ee, transparent 50%)`,
                                        }}
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <h4 className="text-xl font-semibold text-white mb-2">
                                            Beautiful Landscape
                                        </h4>
                                        <p className="text-white/80 text-sm">
                                            Gradient masks are perfect for text overlays.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Greyscale Image with Gradient Typography */}
                    <section>
                        <h2 className="text-2xl font-semibold mb-6">Greyscale with Gradient Typography</h2>
                        <div className="glass-panel rounded-2xl overflow-hidden bg-background/40 backdrop-blur-md border border-white/5">
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&auto=format"
                                    alt="Nature landscape"
                                    className="w-full h-64 md:h-96 object-cover grayscale"
                                />
                                <div className="absolute inset-0 bg-background/40" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center px-8">
                                        <h3
                                            className="text-3xl md:text-5xl lg:text-7xl font-bold gradient-text mb-4 transition-all duration-500"
                                            style={{ backgroundImage: gradient, backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}
                                        >
                                            Discover Nature
                                        </h3>
                                        <p
                                            className="text-base md:text-xl lg:text-2xl gradient-text font-medium transition-all duration-500"
                                            style={{ backgroundImage: gradient, backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}
                                        >
                                            Where Adventure Meets Serenity
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>

        {/* Mobile Breakpoint Message */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex xl:hidden flex-col items-center justify-center w-full h-[calc(100svh-81px)] bg-primary text-center px-6 gap-8 overflow-hidden relative z-50"
            >
                <div className="flex justify-between text-secondary-fixed font-label-mono text-[14px] uppercase tracking-widest w-full max-w-sm">
                    <span>Notice</span>
                    <span>Viewport Too Small</span>
                </div>
                
                <h2 className="font-display text-[clamp(2.5rem,10vw,4rem)] leading-[0.9] tracking-tighter uppercase text-on-primary font-extrabold m-0 glitch-text" data-splitting="">
                    Access Denied
                </h2>
                
                <div className="flex flex-col gap-2 items-center justify-center">
                    <p className="font-body text-[clamp(0.875rem,1.3vw,1rem)] leading-[1.4] text-on-primary max-w-[40ch] m-0 glitch-text" data-splitting="">
                        This application requires a larger viewport.
                    </p>
                    <p className="font-body text-[clamp(0.875rem,1.3vw,1rem)] leading-[1.4] text-on-primary max-w-[40ch] m-0 glitch-text" data-splitting="">
                        Please try again on a computer.
                    </p>
                </div>
                
                <div>
                    <a 
                        href="/notes/colour-theory"
                        className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-on-primary border border-on-primary/40 hover:border-on-primary hover:bg-on-primary hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                    >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className="transition-transform duration-200 group-hover:-translate-x-1">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        Back to Colour Theory
                    </a>
                </div>
            </motion.div>
            </div>
        </>
    );
};

export default GradientShowcase;
