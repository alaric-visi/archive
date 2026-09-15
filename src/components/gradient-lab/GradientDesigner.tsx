import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Shuffle, Eye, ChevronLeft, ChevronRight, Palette, Sliders, Compass, Code } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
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
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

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
        const params = new URLSearchParams({
            c1: colour1.replace('#', ''),
            c2: colour2.replace('#', ''),
            style,
            dir: direction,
            format,
        });
        navigate(`/notes/colour-theory/showcase?${params.toString()}`);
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

    return (
        <div className="flex-1 w-full bg-background relative overflow-hidden selection:bg-foreground selection:text-background min-h-screen">
                        <div
                className="relative z-10 max-w-7xl mx-auto px-6 pt-24 md:pt-48 pb-20 md:pb-32 animate-hero-item">

                <div className="mb-12 flex flex-col items-start gap-8">
                    <div>
                        <h1
                            className="text-hero font-display text-foreground leading-[0.9] tracking-tighter animate-hero-item">
                            CSS Gradient Lab
                        </h1>
                        <p
                            className="text-xl md:text-2xl font-light text-foreground/70 mt-12 max-w-3xl leading-relaxed animate-hero-item">
                            Create easy CSS gradients across multiple styles and generate the code you need to deploy a gradient in your project. A showcase section of this application shows how the gradient could apply across type and images.
                        </p>
                    </div>
                </div>

                <div
                    className="w-full relative h-[600px] md:h-[700px] rounded-3xl shadow-2xl overflow-hidden border border-foreground/10 animate-hero-item"
                    style={{ background: gradientCSS }}>
                    {/* Desktop Controls - Clean panel */}
                    <div className="hidden md:block absolute top-8 left-8 z-10">
                        <div className="glass-panel rounded-2xl p-6 w-[340px] space-y-5 shadow-2xl bg-black/20 backdrop-blur-xl border border-white/10">
                            {/* Header */}
                            <div className="flex items-center justify-between pb-3 border-b border-white/10">
                                <h2 className="text-base font-bold uppercase tracking-wider text-white">Controls</h2>
                                <button
                                    onClick={handleRandomBoth}
                                    className="p-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg transition-all duration-150"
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
        </div>
    );
};

export default GradientDesigner;
