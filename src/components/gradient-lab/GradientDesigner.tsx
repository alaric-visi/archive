import { useState, useEffect } from 'react';

import { Shuffle, Eye, ChevronLeft, ChevronRight, Palette, Sliders, Compass, Code } from 'lucide-react';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { GradientLabLoader } from './GradientLabLoader';
import GradientShowcase from './GradientShowcase';
import { ColourPicker } from './ColourPicker';
import { DirectionPicker } from './DirectionPicker';
import { StyleSelector } from './StyleSelector';
import { FormatSelector } from './FormatSelector';
import { CodeOutput } from './CodeOutput';
import {
    GradientStyle,
    ColourFormat,
    Direction,
    generateGradientCSS,
    generateFullCSS,
    generateRandomColour,
} from '../../lib/gradient-lab/utils';

type MobileSection = 'colours' | 'style' | 'direction' | 'code';

const mobileSections: { key: MobileSection; label: string; icon: typeof Palette }[] = [
    { key: 'colours', label: 'Colours', icon: Palette },
    { key: 'style', label: 'Style', icon: Sliders },
    { key: 'direction', label: 'Direction', icon: Compass },
    { key: 'code', label: 'Code', icon: Code },
];

const STORAGE_KEY = 'gradient-lab-config';

const GradientDesigner = () => {
    const [showLoader, setShowLoader] = useState(true);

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

    // Load initial state from localStorage or defaults
    const getInitialState = () => {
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

    const initial = getInitialState();
    const [colour1, setColour1] = useState(initial.colour1);
    const [colour2, setColour2] = useState(initial.colour2);
    const [style, setStyle] = useState<GradientStyle>(initial.style);
    const [format, setFormat] = useState<ColourFormat>(initial.format);
    const [direction, setDirection] = useState<Direction>(initial.direction);
    const [mobileSection, setMobileSection] = useState<MobileSection>('colours');
    const [showShowcase, setShowShowcase] = useState(false);

    // Load from URL params on mount (URL params take priority)
    useEffect(() => {
        const c1 = searchParams.get('c1');
        const c2 = searchParams.get('c2');
        const s = searchParams.get('style') as GradientStyle | null;
        const d = searchParams.get('dir') as Direction | null;
        const f = searchParams.get('format') as ColourFormat | null;

        if (c1) setColour1(`#${c1}`);
        if (c2) setColour2(`#${c2}`);
        if (s) setStyle(s);
        if (d) setDirection(d);
        if (f) setFormat(f);
    }, []);

    // Save to localStorage whenever config changes
    useEffect(() => {
        const config = { colour1, colour2, style, format, direction };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    }, [colour1, colour2, style, format, direction]);

    const config = { colour1, colour2, style, format, direction };
    const gradientCSS = generateGradientCSS(config);
    const fullCSS = generateFullCSS(config);

    const handleRandomBoth = () => {
        setColour1(generateRandomColour());
        setColour2(generateRandomColour());
    };

    const handleViewShowcase = () => {
        setShowShowcase(true);
    };

    const currentSectionIndex = mobileSections.findIndex(s => s.key === mobileSection);

    const goToPrevSection = () => {
        const prevIndex = currentSectionIndex === 0 ? mobileSections.length - 1 : currentSectionIndex - 1;
        setMobileSection(mobileSections[prevIndex].key);
    };

    const goToNextSection = () => {
        const nextIndex = (currentSectionIndex + 1) % mobileSections.length;
        setMobileSection(mobileSections[nextIndex].key);
    };

    const CurrentIcon = mobileSections[currentSectionIndex].icon;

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

    if (showShowcase) {
        return (
            <GradientShowcase 
                disableLoader 
                config={config} 
                onConfigChange={(newConfig) => {
                    setColour1(newConfig.colour1);
                    setColour2(newConfig.colour2);
                    setStyle(newConfig.style);
                    setDirection(newConfig.direction);
                    setFormat(newConfig.format);
                }} 
                onBack={() => setShowShowcase(false)} 
            />
        );
    }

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
            <div className="w-full min-h-[calc(100svh-81px)] pointer-events-auto relative z-10 flex flex-col">
            <div className="hidden xl:flex flex-col w-full h-full relative bg-surface-container-lowest dark:bg-primary selection:bg-primary selection:text-white dark:selection:bg-on-primary dark:selection:text-primary min-h-screen">
                <header className="flex items-center justify-between border-b border-black/10 dark:border-white/10 bg-surface-container-lowest dark:bg-primary px-5 py-3">
                    <div className="flex items-center gap-4">
                        <a
                            href="/notes/colour-theory"
                            className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary hover:bg-primary dark:hover:bg-on-primary hover:text-white dark:hover:text-primary transition-all duration-200"
                            title="Back to Colour Theory"
                        >
                            <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                            </svg>
                        </a>
                        <div>
                            <h1 className="text-base font-semibold tracking-tight text-primary dark:text-on-primary leading-none">
                                CSS Gradient Lab
                            </h1>
                        </div>
                    </div>
                </header>
                <div
                    className="w-full flex-1 relative overflow-hidden dark text-white"
                    style={{ background: gradientCSS }}>
                    {/* Desktop Controls - Clean panel */}
                    <div className="hidden md:flex flex-col absolute top-8 bottom-8 left-8 z-10 min-h-0">
                        <div className="glass-panel rounded-2xl p-5 w-[340px] max-h-full overflow-y-auto scrollbar-custom space-y-4 shadow-2xl bg-black/20 backdrop-blur-xl border border-white/10 shrink-0">
                            {/* Header */}
                            <div className="flex items-center justify-between pb-3 border-b border-white/10">
                                <h2 className="text-base font-bold uppercase tracking-wider text-white">Controls</h2>
                                <button
                                    onClick={handleRandomBoth}
                                    className="p-2 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-lg transition-all duration-200"
                                    title="Randomise both colours"
                                >
                                    <Shuffle size={14} />
                                </button>
                            </div>

                            {/* Colour Pickers */}
                            <div className="space-y-4">
                                <label className="text-xs font-medium text-white/70 uppercase tracking-wide">Colours</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <ColourPicker label="Colour 1" colour={colour1} onChange={setColour1} compact />
                                    <ColourPicker label="Colour 2" colour={colour2} onChange={setColour2} compact />
                                </div>
                            </div>

                            {/* Style */}
                            <StyleSelector style={style} onChange={setStyle} />

                            {/* Format */}
                            <FormatSelector format={format} onChange={setFormat} />

                            {/* Direction & Showcase */}
                            <div className="flex items-end justify-between gap-4">
                                <DirectionPicker direction={direction} onChange={setDirection} />
                                <button
                                    onClick={handleViewShowcase}
                                    className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide bg-white text-black rounded-lg hover:bg-white/90 transition-colors shadow-lg"
                                >
                                    <Eye size={14} />
                                    Showcase
                                </button>
                            </div>

                            {/* Code Output */}
                            <div className="pt-4 border-t border-white/10">
                                <CodeOutput css={fullCSS} />
                            </div>
                        </div>
                    </div>

                    {/* Mobile Controls - Carousel style at top */}
                    <div className="md:hidden absolute inset-x-0 bottom-0 z-10 p-4">
                        <div className="glass-panel rounded-xl p-4 bg-black/40 backdrop-blur-xl border border-white/10 shadow-xl">
                            {/* Navigation header */}
                            <div className="flex items-center justify-between mb-3">
                                <button
                                    onClick={goToPrevSection}
                                    className="p-2 rounded-full hover:bg-white/10 text-white transition-colors"
                                >
                                    <ChevronLeft size={16} />
                                </button>

                                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                                    <CurrentIcon size={14} className="text-white" />
                                    <span>{mobileSections[currentSectionIndex].label}</span>
                                </div>

                                <button
                                    onClick={goToNextSection}
                                    className="p-2 rounded-full hover:bg-white/10 text-white transition-colors"
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </div>

                            {/* Section dots */}
                            <div className="flex justify-center gap-1.5 mb-3">
                                {mobileSections.map((section, i) => (
                                    <button
                                        key={section.key}
                                        onClick={() => setMobileSection(section.key)}
                                        className={`w-2 h-2 rounded-full transition-all ${i === currentSectionIndex
                                            ? 'bg-white w-4'
                                            : 'bg-white/30 hover:bg-white/50'
                                            }`}
                                    />
                                ))}
                            </div>

                            {/* Section content */}
                            <div className="min-h-[120px]">
                                {mobileSection === 'colours' && (
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-medium text-white/70 uppercase tracking-wide">Colours</span>
                                            <button
                                                onClick={handleRandomBoth}
                                                className="flex items-center gap-1 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white/70 hover:text-white bg-white/10 hover:bg-white/20 border border-white/10 rounded-md transition-all"
                                            >
                                                <Shuffle size={10} />
                                                Random Both
                                            </button>
                                        </div>
                                        <div className="grid grid-cols-2 gap-3">
                                            <ColourPicker label="Colour 1" colour={colour1} onChange={setColour1} compact />
                                            <ColourPicker label="Colour 2" colour={colour2} onChange={setColour2} compact />
                                        </div>
                                    </div>
                                )}

                                {mobileSection === 'style' && (
                                    <div className="space-y-3">
                                        <StyleSelector style={style} onChange={setStyle} />
                                        <FormatSelector format={format} onChange={setFormat} />
                                    </div>
                                )}

                                {mobileSection === 'direction' && (
                                    <div className="flex flex-col items-center gap-3">
                                        <DirectionPicker direction={direction} onChange={setDirection} />
                                        <button
                                            onClick={handleViewShowcase}
                                            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wide bg-white text-black rounded-lg hover:bg-white/90 transition-colors shadow-lg"
                                        >
                                            <Eye size={14} />
                                            View Showcase
                                        </button>
                                    </div>
                                )}

                                {mobileSection === 'code' && (
                                    <CodeOutput css={fullCSS} />
                                )}
                            </div>
                        </div>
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

export default GradientDesigner;
