import { Layers } from 'lucide-react';

/** Opens the list of map layers. */
const MapHeader = ({ onOpen, autoFocus }: { onOpen: () => void; autoFocus: boolean }) => (
    <button
        type="button"
        onClick={onOpen}
        autoFocus={autoFocus}
        className="glass-panel absolute right-4 top-4 z-40 flex min-h-11 items-center gap-2 rounded-full px-4 text-label text-ink transition-colors hover:bg-white/5"
    >
        <Layers className="h-5 w-5" />
        Layers
    </button>
);

export default MapHeader;
