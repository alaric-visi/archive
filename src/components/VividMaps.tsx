import "./glass-panel.css";

import { lazy, Suspense, useState, useCallback } from 'react';
import MapHeader from './vivid-maps/MapHeader';
import LayerPanel from './vivid-maps/LayerPanel';
import CoordinateDisplay from './vivid-maps/CoordinateDisplay';
import ActiveLayersBadge from './vivid-maps/ActiveLayersBadge';
import LocationSearch from './vivid-maps/LocationSearch';
import { GlobeLoader } from './GlobeLoader';
import { DesktopPiece } from './DesktopPiece';

const MapView = lazy(() => import('./vivid-maps/MapView'));

const VividMaps = () => {
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    // The Layers button and its panel take each other's place, so the focus moves between them
    const [wasPanelClosed, setWasPanelClosed] = useState(false);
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

    return (
        <DesktopPiece
            href="/creative-instruments-and-explorers/openlayers"
            loader={<div className="globe-loader-container"><GlobeLoader /></div>}
        >
            {/* The panels over the map are dark glass in both themes */}
            <div className="dark relative min-h-0 w-full flex-1 text-ink">
                {/* Fullscreen Map */}
                <Suspense fallback={null}>
                    <MapView
                        activeOverlays={activeOverlays}
                        layerOpacity={layerOpacity}
                        onCoordinateChange={handleCoordinateChange}
                        flyToLocation={flyToLocation}
                    />
                </Suspense>

                {/* Location Search */}
                <LocationSearch onLocationSelect={handleLocationSelect} />

                {/* Header (Now just the Layers button) */}
                {!isPanelOpen && <MapHeader autoFocus={wasPanelClosed} onOpen={() => setIsPanelOpen(true)} />}

                {/* Layer Selection Panel */}
                <LayerPanel
                    isOpen={isPanelOpen}
                    onClose={() => {
                        setIsPanelOpen(false);
                        setWasPanelClosed(true);
                    }}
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
            </div>
        </DesktopPiece>
    );
};

export default VividMaps;
