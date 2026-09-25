import { Shuffle } from 'lucide-react';
import { generateRandomColour } from '../../lib/gradient-lab/utils';

interface ColourPickerProps {
    label: string;
    colour: string;
    onChange: (colour: string) => void;
    compact?: boolean;
}

export function ColourPicker({ label, colour, onChange, compact = false }: ColourPickerProps) {
    const handleRandom = () => {
        onChange(generateRandomColour());
    };

    if (compact) {
        return (
            <div className="flex flex-col gap-2">
                <span className="control-label">{label}</span>
                <div className="flex items-center gap-2">
                    <input
                        type="color"
                        value={colour}
                        onChange={(e) => onChange(e.target.value)}
                        className="w-10 h-10 rounded-lg cursor-pointer border-0 bg-transparent transition-transform duration-150 hover:scale-110 shrink-0"
                        style={{ backgroundColor: colour }}
                    />
                    <div className="flex items-center gap-1.5 min-w-0">
                        <input
                            type="text"
                            value={colour.toUpperCase()}
                            onChange={(e) => {
                                const value = e.target.value;
                                if (/^#[0-9A-Fa-f]{0,6}$/.test(value)) {
                                    onChange(value);
                                }
                            }}
                            className="w-[70px] px-2 py-1.5 text-xs font-mono bg-white/5 border border-white/10 rounded-md text-white focus:outline-none focus:border-white/30 transition-colors"
                        />
                        <button
                            onClick={handleRandom}
                            className="p-1.5 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-md transition-all duration-150 shrink-0"
                            title="Random colour"
                        >
                            <Shuffle size={12} />
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="control-section">
            <label className="control-label">{label}</label>
            <div className="flex items-center gap-2">
                <div className="relative group">
                    <input
                        type="color"
                        value={colour}
                        onChange={(e) => onChange(e.target.value)}
                        className="w-12 h-12 rounded-lg cursor-pointer border-0 bg-transparent transition-transform duration-150 hover:scale-110"
                        style={{ backgroundColor: colour }}
                    />
                    <div
                        className="absolute inset-0 rounded-lg pointer-events-none transition-shadow duration-150 group-hover:shadow-lg"
                        style={{ boxShadow: `0 0 16px ${colour}30` }}
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <input
                        type="text"
                        value={colour.toUpperCase()}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (/^#[0-9A-Fa-f]{0,6}$/.test(value)) {
                                onChange(value);
                            }
                        }}
                        className="w-20 px-2 py-1.5 text-xs font-mono bg-white/5 border border-white/10 rounded-md text-white focus:outline-none focus:border-white/30 transition-colors"
                    />
                    <button
                        onClick={handleRandom}
                        className="flex items-center justify-center gap-1 px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-white/50 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-md transition-all duration-150"
                    >
                        <Shuffle size={10} />
                        Random
                    </button>
                </div>
            </div>
        </div>
    );
}
