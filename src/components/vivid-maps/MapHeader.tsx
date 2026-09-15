import { Layers } from 'lucide-react';

interface MapHeaderProps {
    onTogglePanel: () => void;
    isPanelOpen: boolean;
}

const MapHeader = ({ onTogglePanel, isPanelOpen }: MapHeaderProps) => {
    return (
        <div className="absolute top-4 right-4 z-40 pointer-events-none">
            <div className="pointer-events-auto">
                <button
                    onClick={onTogglePanel}
                    className={`
            flex items-center gap-2 px-4 py-2 rounded-lg
            transition-all duration-300 ease-out glass-panel
            ${isPanelOpen
                            ? 'bg-primary text-primary-foreground shadow-lg'
                            : 'hover:bg-white/5 text-foreground'
                        }
          `}
                >
                    <Layers className="w-5 h-5" />
                    <span className="text-sm font-medium hidden sm:inline">Layers</span>
                </button>
            </div>
        </div>
    );
};

export default MapHeader;
