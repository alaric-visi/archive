import { Layers } from 'lucide-react';

interface ActiveLayersBadgeProps {
    count: number;
}

const ActiveLayersBadge = ({ count }: ActiveLayersBadgeProps) => {
    if (count === 0) return null;

    return (
        <div className="absolute bottom-4 right-4 z-40 glass-panel rounded-full px-4 py-2 animate-fade-in-up flex items-center gap-2">
            <Layers className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
                {count} {count === 1 ? 'Layer' : 'Layers'} Active
            </span>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        </div>
    );
};

export default ActiveLayersBadge;
