import "./glass-panel.css";

import { useState, useCallback } from 'react';
import { motion, Variants } from 'framer-motion';
import MapView from './vivid-maps/MapView';
import MapHeader from './vivid-maps/MapHeader';
import LayerPanel from './vivid-maps/LayerPanel';
import CoordinateDisplay from './vivid-maps/CoordinateDisplay';
import ActiveLayersBadge from './vivid-maps/ActiveLayersBadge';
import LocationSearch from './vivid-maps/LocationSearch';
import BlogArticleWireframe from './BlogArticleWireframe';
import { BackToProjects } from './BackToProjects';

const VividMaps = () => {
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [activeOverlays, setActiveOverlays] = useState<string[]>([]);
    const [coordinates, setCoordinates] = useState({ lat: 51.5073, lng: -0.1276, zoom: 5 });

    const [flyToLocation, setFlyToLocation] = useState<{ lat: number; lng: number; zoom: number } | null>(null);
    const [layerOpacity, setLayerOpacity] = useState<Record<string, number>>({});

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
        <div className="flex-1 w-full bg-background relative overflow-hidden min-h-screen selection:bg-foreground selection:text-background">
                        <BlogArticleWireframe />
            {/* Subtle background pattern */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_hsl(var(--muted)/0.15),_transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_hsl(var(--muted)/0.1),_transparent_50%)]" />
            </div>
            <div
                className="relative z-10 max-w-7xl mx-auto px-6 pt-48 pb-32 animate-hero-item">
                <BackToProjects className="mb-8" projectId="openlayers" />

                <div className="mb-12 flex flex-col items-start gap-8">
                    <div>
                        <h1
                            className="text-hero font-display text-foreground leading-[0.9] tracking-tighter animate-hero-item">
                            OpenLayers
                        </h1>
                        <p
                            className="text-xl md:text-2xl font-light text-foreground/70 mt-12 max-w-3xl leading-relaxed animate-hero-item">
                            Explore interactive global datasets including demographics, weather, geology, and oceanography on a 3D-enhanced map. Built on the OpenLayers API with datasets added through API or KMZ.
                        </p>
                    </div>
                </div>

                {/* Map Container */}
                <div
                    className="relative w-full h-[80vh] min-h-[600px] rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-2xl animate-hero-item">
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
    );
};

export default VividMaps;
