import { Navigation, Crosshair } from 'lucide-react';

interface CoordinateDisplayProps {
    lat: number;
    lng: number;
    zoom: number;
}

const CoordinateDisplay = ({ lat, lng, zoom }: CoordinateDisplayProps) => {
    return (
        <div className="absolute bottom-4 left-4 z-40 glass-panel rounded-xl px-4 py-3 animate-fade-in-up hidden md:block">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-primary" />
                    <div>
                        <p className="text-xs text-muted-foreground">Latitude</p>
                        <p className="text-sm font-mono text-foreground">{lat.toFixed(4)}°</p>
                    </div>
                </div>

                <div className="w-px h-8 bg-border" />

                <div className="flex items-center gap-2">
                    <Crosshair className="w-4 h-4 text-secondary" />
                    <div>
                        <p className="text-xs text-muted-foreground">Longitude</p>
                        <p className="text-sm font-mono text-foreground">{lng.toFixed(4)}°</p>
                    </div>
                </div>

                <div className="w-px h-8 bg-border" />

                <div>
                    <p className="text-xs text-muted-foreground">Zoom</p>
                    <p className="text-sm font-mono text-primary">{zoom.toFixed(1)}x</p>
                </div>
            </div>
        </div>
    );
};

export default CoordinateDisplay;
