import { Navigation, Crosshair } from 'lucide-react';

interface CoordinateDisplayProps {
    lat: number;
    lng: number;
    zoom: number;
}

const CoordinateDisplay = ({ lat, lng, zoom }: CoordinateDisplayProps) => {
    return (
        <div className="absolute bottom-4 left-4 z-40 glass-panel rounded-xl px-4 py-3 animate-fade-in hidden md:block">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-ink" />
                    <div>
                        <p className="text-xs text-muted">Latitude</p>
                        <p className="text-sm font-mono text-ink">{lat.toFixed(4)}°</p>
                    </div>
                </div>

                <div className="w-px h-8 bg-line" />

                <div className="flex items-center gap-2">
                    <Crosshair className="w-4 h-4 text-muted" />
                    <div>
                        <p className="text-xs text-muted">Longitude</p>
                        <p className="text-sm font-mono text-ink">{lng.toFixed(4)}°</p>
                    </div>
                </div>

                <div className="w-px h-8 bg-line" />

                <div>
                    <p className="text-xs text-muted">Zoom</p>
                    <p className="text-sm font-mono text-ink">{zoom.toFixed(1)}x</p>
                </div>
            </div>
        </div>
    );
};

export default CoordinateDisplay;
