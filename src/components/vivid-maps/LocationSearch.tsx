import { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Loader2, X } from 'lucide-react';

interface SearchResult {
    place_id: number;
    display_name: string;
    lat: string;
    lon: string;
}

interface LocationSearchProps {
    onLocationSelect: (lat: number, lng: number, zoom: number) => void;
}

const LocationSearch = ({ onLocationSelect }: LocationSearchProps) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const searchLocation = async (searchQuery: string) => {
        if (searchQuery.length < 2) {
            setResults([]);
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=5`,
                {
                    headers: {
                        'Accept': 'application/json',
                    },
                }
            );
            const data = await response.json();
            setResults(data);
            setIsOpen(true);
        } catch (error) {
            console.error('Geocoding error:', error);
            setResults([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleInputChange = (value: string) => {
        setQuery(value);

        // Debounce the search
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }
        debounceRef.current = setTimeout(() => {
            searchLocation(value);
        }, 300);
    };

    const handleSelect = (result: SearchResult) => {
        const lat = parseFloat(result.lat);
        const lng = parseFloat(result.lon);
        onLocationSelect(lat, lng, 12);
        setQuery(result.display_name.split(',')[0]);
        setIsOpen(false);
        setResults([]);
    };

    const clearSearch = () => {
        setQuery('');
        setResults([]);
        setIsOpen(false);
    };

    return (
        <div ref={containerRef} className="absolute top-4 left-1/2 -translate-x-1/2 z-40 w-full max-w-md px-4 pointer-events-auto">
            <div className="relative">
                {/* Search Input */}
                <div className="glass-panel rounded-xl overflow-hidden shadow-lg">
                    <div className="flex items-center gap-3 px-4 py-3">
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 text-ink animate-spin" />
                        ) : (
                            <Search className="w-5 h-5 text-muted" />
                        )}
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => handleInputChange(e.target.value)}
                            aria-label="Search for a city or address"
                            placeholder="Search for a city or address..."
                            className="flex-1 bg-transparent border-none outline-none text-ink placeholder:text-muted text-sm"
                        />
                        {query && (
                            <button
                                onClick={clearSearch}
                                aria-label="Clear the search"
                                className="p-1 hover:bg-muted/50 rounded-md transition-colors"
                            >
                                <X className="w-4 h-4 text-muted" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Results Dropdown */}
                {isOpen && results.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-2 glass-panel rounded-xl overflow-hidden animate-fade-in shadow-xl">
                        <ul className="py-2">
                            {results.map((result) => (
                                <li key={result.place_id}>
                                    <button
                                        onClick={() => handleSelect(result)}
                                        className="w-full flex items-start gap-3 px-4 py-3 hover:bg-muted/50 transition-colors text-left"
                                    >
                                        <MapPin className="w-4 h-4 text-ink mt-0.5 flex-shrink-0" />
                                        <span className="text-sm text-ink line-clamp-2">
                                            {result.display_name}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* No Results */}
                {isOpen && query.length >= 2 && !isLoading && results.length === 0 && (
                    <div className="absolute top-full left-0 right-0 mt-2 glass-panel rounded-xl overflow-hidden">
                        <p className="px-4 py-3 text-sm text-muted text-center">
                            No locations found
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LocationSearch;
