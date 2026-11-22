import "./glass-panel.css";

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MapView from './vivid-maps/MapView';
import MapHeader from './vivid-maps/MapHeader';
import LayerPanel from './vivid-maps/LayerPanel';
import CoordinateDisplay from './vivid-maps/CoordinateDisplay';
import ActiveLayersBadge from './vivid-maps/ActiveLayersBadge';
import LocationSearch from './vivid-maps/LocationSearch';
import { GlobeLoader } from './GlobeLoader';

const VividMaps = () => {
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [activeOverlays, setActiveOverlays] = useState<string[]>([]);
    const [coordinates, setCoordinates] = useState({ lat: 51.5073, lng: -0.1276, zoom: 5 });

    const [flyToLocation, setFlyToLocation] = useState<{ lat: number; lng: number; zoom: number } | null>(null);
    const [layerOpacity, setLayerOpacity] = useState<Record<string, number>>({});
    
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

    const handleToggleOverlay = useCallback((overlay: string) => {
        setActiveOverlays(prev =>
            prev.includes(overlay)
                ? prev.filter(o => o !== overlay)
                : [...prev, overlay]
        );
    }, []);

    const handleOpacityChange = useCallback((overlay: string, opacity: number) => {
        setLayerOpacity(prev => ({
            ...prev,
            [overlay]: opacity
        }));
    }, []);

    const handleCoordinateChange = useCallback((coords: { lat: number; lng: number; zoom: number }) => {
        setCoordinates(coords);
    }, []);

    const handleLocationSelect = useCallback((lat: number, lng: number, zoom: number) => {
        setFlyToLocation({ lat, lng, zoom });
    }, []);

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
                        className="absolute inset-0 z-[1000] flex items-center justify-center pointer-events-none"
                    >
                        <div className="globe-loader-container w-full h-[calc(100svh-81px)] flex items-center justify-center relative">
                            <GlobeLoader />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <div className="hidden md:flex flex-none w-full pointer-events-auto bg-background relative overflow-hidden selection:bg-foreground selection:text-background h-[calc(100svh-81px)] min-h-[600px]">
                <div className="w-full bg-black/20 backdrop-blur-sm border-t border-black/5 dark:border-white/5 overflow-hidden h-full flex flex-col text-foreground">
                    <header className="flex items-center justify-between border-b border-black/10 dark:border-white/10 bg-surface-container-low dark:bg-[oklch(0.18_0.02_250)] px-5 py-3">
                        <div className="flex items-center gap-4">
                            <a
                                href="/creative-instruments-and-explorers" data-astro-reload
                                className="group inline-flex items-center justify-center w-7 h-7 border border-black/20 dark:border-white/40 hover:border-black dark:hover:border-white text-primary dark:text-white hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all duration-200"
                                title="Back to Apps"
                            >
                                <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                                </svg>
                            </a>
                            <div>
                                <h2 className="text-base font-semibold tracking-tight text-primary dark:text-white leading-none mb-1">
                                    OpenLayers
                                </h2>
                                <p className="text-[11px] text-primary/60 dark:text-white/50 leading-none">
                                    Interactive global datasets and 3D-enhanced map.
                                </p>
                            </div>
                        </div>
                    </header>
                    <div className="flex-1 w-full relative">
                        {/* Fullscreen Map */}
                        <MapView
                            activeOverlays={activeOverlays}
                            layerOpacity={layerOpacity}
                            onCoordinateChange={handleCoordinateChange}
                            flyToLocation={flyToLocation}
                        />

                        {/* Location Search */}
                        <LocationSearch onLocationSelect={handleLocationSelect} />

                        {/* Header (Now just the Layers button) */}
                        <MapHeader
                            onTogglePanel={() => setIsPanelOpen(prev => !prev)}
                            isPanelOpen={isPanelOpen}
                        />

                        {/* Layer Selection Panel */}
                        <LayerPanel
                            isOpen={isPanelOpen}
                            onClose={() => setIsPanelOpen(false)}
                            activeOverlays={activeOverlays}
                            onToggleOverlay={handleToggleOverlay}
                            onOpacityChange={handleOpacityChange}
                        />

                        {/* Coordinate Display */}
                        <CoordinateDisplay
                            lat={coordinates.lat}
                            lng={coordinates.lng}
                            zoom={coordinates.zoom}
                        />

                        {/* Active Layers Badge */}
                        <ActiveLayersBadge count={activeOverlays.length} />

                        {/* Decorative gradient overlay */}
                        <div className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
                    </div>
                </div>
            </div>

            {/* Mobile Breakpoint Message */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex md:hidden flex-col items-center justify-center w-full h-[calc(100svh-81px)] bg-primary text-center px-6 gap-8 overflow-hidden relative z-50 pointer-events-auto"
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
                        href="/creative-instruments-and-explorers" data-astro-reload
                        className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-on-primary border border-on-primary/40 hover:border-on-primary hover:bg-on-primary hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                    >
                        <span className="w-1 h-1 rounded-full bg-on-primary/60 group-hover:bg-primary transition-colors"></span>
                        RETURN TO APPS
                    </a>
                </div>
            </motion.div>
        </>
    );
};

export default VividMaps;
