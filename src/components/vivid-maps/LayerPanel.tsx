import {
    Cloud, CloudRain, Thermometer, Wind, Mountain, Satellite, X,
    Lightbulb, Users, Flame
} from 'lucide-react';

interface LayerPanelProps {
    isOpen: boolean;
    onClose: () => void;
    activeOverlays: string[];
    onToggleOverlay: (overlay: string) => void;
    onOpacityChange?: (overlay: string, opacity: number) => void;
}

const overlayCategories = [
    {
        title: 'Lithosphere Age',
        overlays: [
            {
                id: 'lithosphere_ocean_contours',
                name: 'Ocean Contours',
                icon: Mountain,
                description: 'Age contours of ocean lithosphere',
                color: 'from-blue-500 to-indigo-600',
                hasOpacityControl: true,
            },
            {
                id: 'lithosphere_ocean_rainbow',
                name: 'Ocean Rainbow',
                icon: Thermometer,
                description: 'Rainbow isochrons of ocean age',
                color: 'from-purple-500 to-pink-600',
                hasOpacityControl: true,
            },
            {
                id: 'lithosphere_continental',
                name: 'Continental Age',
                icon: Mountain,
                description: 'Age isochrons of continental lithosphere',
                color: 'from-amber-600 to-orange-700',
                hasOpacityControl: true,
            },
        ],
    },
    {
        title: 'SERC-Carleton Dynamic Earth',
        overlays: [
            {
                id: 'platebound',
                name: 'Plate Boundaries',
                icon: Mountain,
                description: 'Tectonic plate boundaries',
                color: 'from-red-500 to-orange-600',
            },
            {
                id: 'seismicity',
                name: 'Seismicity',
                icon: Flame,
                description: 'Earthquake activity',
                color: 'from-yellow-500 to-red-600',
            },
            {
                id: 'volcanoes',
                name: 'Volcanoes',
                icon: Flame,
                description: 'Volcanic arcs and hotspots',
                color: 'from-orange-600 to-red-700',
            },

        ],
    },
    {
        title: 'Oceanography',
        overlays: [
            {
                id: 'sst',
                name: 'Sea Surface Temp',
                icon: Thermometer,
                description: 'Global sea surface temperature',
                color: 'from-blue-500 to-cyan-700',
            },
        ],
    },
    {
        title: 'Demographics & Earth',
        overlays: [
            {
                id: 'nightlights',
                name: 'Night Lights',
                icon: Lightbulb,
                description: 'NASA Black Marble city lights',
                color: 'from-yellow-400 to-amber-500',
            },
            {
                id: 'population',
                name: 'Population Density',
                icon: Users,
                description: 'Global population distribution',
                color: 'from-rose-400 to-pink-600',
            },
            {
                id: 'landuse',
                name: 'Land Temperature',
                icon: Flame,
                description: 'MODIS surface temperature',
                color: 'from-orange-400 to-red-600',
            },
        ],
    },
    {
        title: 'Weather Data',
        overlays: [
            {
                id: 'weather',
                name: 'Cloud Cover',
                icon: Cloud,
                description: 'Global cloud formations',
                color: 'from-cyan-400 to-blue-500',
            },
            {
                id: 'precipitation',
                name: 'Precipitation',
                icon: CloudRain,
                description: 'Rain & snow intensity',
                color: 'from-blue-400 to-indigo-500',
            },
            {
                id: 'temperature',
                name: 'Air Temperature',
                icon: Thermometer,
                description: 'Atmospheric temperature',
                color: 'from-orange-400 to-red-500',
            },
            {
                id: 'wind',
                name: 'Wind Speed',
                icon: Wind,
                description: 'Wind patterns & speed',
                color: 'from-teal-400 to-emerald-500',
            },
        ],
    },
    {
        title: 'Air Quality Data',
        overlays: [
            {
                id: 'aqi',
                name: 'Air Quality Index',
                icon: Wind,
                description: 'Real-time air quality index',
                color: 'from-green-400 to-emerald-600',
            },
            {
                id: 'pm25',
                name: 'PM 2.5',
                icon: Cloud,
                description: 'Fine particulate matter',
                color: 'from-yellow-400 to-orange-600',
            },
            {
                id: 'ozone',
                name: 'Ozone',
                icon: Cloud,
                description: 'Ground-level ozone',
                color: 'from-blue-400 to-indigo-600',
            },
        ],
    },
    {
        title: 'Soil Properties (ISRIC)',
        overlays: [
            {
                id: 'soc',
                name: 'Soil Organic Carbon',
                icon: Mountain,
                description: 'Organic carbon content',
                color: 'from-stone-500 to-stone-700',
            },
            {
                id: 'clay',
                name: 'Clay Content',
                icon: Mountain,
                description: 'Percent clay in soil',
                color: 'from-orange-700 to-amber-900',
            },
            {
                id: 'nitrogen',
                name: 'Nitrogen',
                icon: Mountain,
                description: 'Total nitrogen density',
                color: 'from-emerald-700 to-green-900',
            },
            {
                id: 'ph',
                name: 'Soil pH',
                icon: Thermometer,
                description: 'Acidity level (Water)',
                color: 'from-cyan-600 to-blue-800',
            },
        ],
    },
    {
        title: 'Terrain & Imagery',
        overlays: [
            {
                id: 'terrain',
                name: 'Shaded Relief',
                icon: Mountain,
                description: 'Elevation shading',
                color: 'from-amber-400 to-orange-500',
            },
            {
                id: 'satellite',
                name: 'Satellite',
                icon: Satellite,
                description: 'Satellite imagery',
                color: 'from-emerald-400 to-teal-500',
            },
        ],
    },
];

const LayerPanel = ({ isOpen, onClose, activeOverlays, onToggleOverlay, onOpacityChange }: LayerPanelProps) => {
    if (!isOpen) return null;

    return (
        <div className="absolute top-4 right-4 z-40 w-80 glass-panel rounded-2xl overflow-hidden animate-menu-in">
            <div className="p-4 border-b border-line">
                <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-medium">Map Layers</h2>
                    <button
                        autoFocus
                        onClick={onClose}
                        aria-label="Close map layers"
                        className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                        <X className="w-5 h-5 text-muted" />
                    </button>
                </div>
                <p className="text-xs text-muted mt-1">
                    Toggle data overlays on the map
                </p>
            </div>

            <div className="p-3 space-y-4 max-h-[65vh] overflow-y-auto custom-scrollbar">
                {overlayCategories.map((category) => (
                    <div key={category.title}>
                        <h3 className="text-label font-semibold text-muted mb-2 px-1">
                            {category.title}
                        </h3>
                        <div className="space-y-2">
                            {category.overlays.map((overlay) => {
                                const isActive = activeOverlays.includes(overlay.id);
                                const Icon = overlay.icon;


                                return (
                                    <div key={overlay.id} className="relative">
                                        <button
                                            aria-pressed={isActive}
                                            onClick={() => onToggleOverlay(overlay.id)}
                                            className={`
                        w-full p-3 rounded-xl flex items-center gap-3
                        transition-all duration-300 ease-out
                        ${isActive
                                                    ? 'bg-ink'
                                                    : 'bg-muted/30 hover:bg-muted/50'
                                                }
                      `}
                                        >
                                            <div className={`
                        p-2 rounded-lg
                        ${isActive ? `bg-gradient-to-r ${overlay.color}` : 'bg-muted/50'}
                      `}>
                                                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-ink'}`} />
                                            </div>
                                            <div className="text-left flex-1">
                                                <p className={`text-sm font-medium ${isActive ? 'text-paper' : 'text-ink'}`}>
                                                    {overlay.name}
                                                </p>
                                                <p className={`text-xs ${isActive ? 'text-paper/75' : 'text-muted'}`}>
                                                    {overlay.description}
                                                </p>
                                            </div>
                                            <div className={`
                        w-3 h-3 rounded-full
                        transition-all duration-300
                        ${isActive
                                                    ? 'bg-paper'
                                                    : 'bg-muted'
                                                }
                      `} />
                                        </button>
                                        {isActive && (overlay as any).hasOpacityControl && (
                                            <div className="px-3 pb-2 pt-1 animate-fade-in">
                                                <input
                                                    type="range"
                                                    aria-label={`Strength of ${overlay.name}`}
                                                    min="0"
                                                    max="1"
                                                    step="0.05"
                                                    defaultValue="0.7"
                                                    onClick={(e) => e.stopPropagation()}
                                                    onChange={(e) => onOpacityChange?.(overlay.id, parseFloat(e.target.value))}
                                                    className="w-full h-1.5 bg-muted/50 rounded-full appearance-none cursor-pointer accent-ink"
                                                />
                                            </div>
                                        )}
                                    </div>
                                );

                            })}
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-3 border-t border-line space-y-1">
                <p className="text-xs text-muted text-center">
                    NASA GIBS • OpenWeatherMap • Esri
                </p>
            </div>
        </div >
    );
};

export default LayerPanel;
