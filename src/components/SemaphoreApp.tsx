import React, { useState, useEffect } from 'react';

export const SemaphoreApp = () => {
    const defaultText = "Semaphore is a hand held signalling system used in a visual telegraphy to communicate messages over distances with two flags";

    const [inputText, setInputText] = useState(defaultText);
    const [isAnimating, setIsAnimating] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');

    const semaphorePositions: Record<string, [number, number]> = {
        'a': [225, 180],
        'b': [225, 135],
        'c': [225, 90],
        'd': [225, 45],
        'e': [180, 45],
        'f': [180, 90],
        'g': [180, 135],
        'h': [135, 90],
        'i': [90, 135],
        'j': [0, 180],
        'k': [180, 225],
        'l': [135, 225],
        'm': [90, 45],
        'n': [45, 90],
        'o': [315, 135],
        'p': [315, 90],
        'q': [315, 45],
        'r': [135, 180],
        's': [90, 180],
        't': [90, 225],
        'u': [135, 315],
        'v': [225, 0],
        'w': [315, 225],
        'x': [315, 180],
        'y': [135, 45],
        'z': [90, 315],
        ' ': [0, 0]
    };

    useEffect(() => {
        if (isAnimating && currentIndex < displayText.length) {
            const timer = setTimeout(() => {
                setCurrentIndex(currentIndex + 1);
            }, 200);
            return () => clearTimeout(timer);
        } else if (currentIndex >= displayText.length && isAnimating) {
            setIsAnimating(false);
        }
    }, [currentIndex, isAnimating, displayText]);

    const handleTranslate = () => {
        const cleaned = inputText.toLowerCase().replace(/[^a-z ]/g, '');
        setDisplayText(cleaned);
        setCurrentIndex(0);
        setIsAnimating(true);
    };

    const handleClear = () => {
        setInputText('');
        setDisplayText('');
        setCurrentIndex(0);
        setIsAnimating(false);
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleTranslate();
        }
    };

    const renderFlag = (angle: number, side: 'left' | 'right') => {
        const cx = 50;
        const cy = 50;
        const length = 35;
        const rad = (angle * Math.PI) / 180;
        const x = cx + length * Math.cos(rad);
        const y = cy + length * Math.sin(rad);

        const flagLength = 12;
        const flagWidth = 8;
        const flagColor = side === 'left' ? '#2563eb' : '#dc2626';
        
        return (
            <g className="transition-transform duration-100 ease-in-out">
                <line
                    x1={cx}
                    y1={cy}
                    x2={x}
                    y2={y}
                    stroke="#888"
                    strokeWidth="2"
                />
                <rect
                    x={x}
                    y={y}
                    width={flagWidth}
                    height={flagLength}
                    fill={flagColor}
                    transform={`rotate(${angle + 90} ${x} ${y})`}
                />
            </g>
        );
    };

    const renderSemaphore = (char: string) => {
        const position = semaphorePositions[char] || [0, 0];

        return (
            <svg width="100%" height="100%" viewBox="0 0 100 100" className="drop-shadow-sm">
                <circle cx="50" cy="50" r="4" fill="#888" />
                {renderFlag(position[0], 'left')}
                {renderFlag(position[1], 'right')}
            </svg>
        );
    };

    return (
        <div className="w-full mt-0 animate-fade-in text-left">
            <header className="mb-6">
                <p className="text-muted text-base leading-relaxed max-w-3xl mb-6">
                    Translate text to the Semaphore flag signalling system.
                </p>
            </header>

            <div className="flex flex-col gap-6 w-full">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <textarea
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={handleKeyPress}
                            placeholder="Enter text to translate"
                            className="w-full p-4 border border-line rounded-lg bg-transparent text-ink min-h-[120px] resize-y focus:outline-none focus:border-ink transition-colors font-mono text-sm"
                        />
                    </div>
                    
                    <div className="flex md:flex-col gap-3 justify-start">
                        <button
                            onClick={handleTranslate}
                            disabled={!inputText.trim() || isAnimating}
                            className={`px-6 py-4 rounded-lg font-medium transition-all min-w-[140px] flex-1 md:flex-none ${!inputText.trim() || isAnimating ? 'bg-panel text-muted cursor-not-allowed opacity-50' : 'bg-ink text-paper hover:shadow-lg'}`}
                        >
                            {isAnimating ? 'Translating' : 'Translate'}
                        </button>

                        <button
                            onClick={handleClear}
                            className="px-6 py-4 rounded-lg font-medium transition-all border border-line text-ink hover:bg-ink/5 flex-1 md:flex-none"
                        >
                            Clear
                        </button>
                    </div>
                </div>

                <div className="w-full p-6 border border-line rounded-lg bg-panel mt-4">
                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-line">
                        <div className="flex items-center gap-2">
                            <span className={`w-2.5 h-2.5 rounded-full shadow-sm ${isAnimating ? 'bg-green-500 shadow-green-500/50' : 'bg-muted opacity-50'}`}></span>
                            <span className="text-sm font-medium text-ink">
                                {isAnimating
                                    ? `Sending ${currentIndex} of ${displayText.length}`
                                    : displayText
                                        ? 'Finished'
                                        : 'Ready'
                                }
                            </span>
                        </div>

                        {displayText && (
                            <div className="text-xs text-muted font-mono">
                                {displayText.length} character{displayText.length !== 1 ? 's' : ''}
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-[repeat(auto-fill,minmax(60px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-2 md:gap-3">
                        {displayText ? (
                            displayText.split('').map((char, idx) => (
                                <div
                                    key={idx}
                                    className={`aspect-square flex items-center justify-center border rounded-md transition-all duration-300 ${idx < currentIndex ? 'border-line bg-ink/5' : 'border-line bg-ink/5 opacity-40 grayscale-[0.8]'}`}
                                >
                                    {idx < currentIndex ? renderSemaphore(char) : (
                                        <div className="w-2 h-2 rounded-full bg-muted/30"></div>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full flex flex-col items-center justify-center py-16 text-muted">
                                <div className="mb-4 opacity-50">
                                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"></path>
                                    </svg>
                                </div>
                                <p className="text-sm italic tracking-wide">Enter text to see semaphore flags</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-line">
                    <div className="flex flex-wrap gap-6 text-label text-muted font-medium">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 border border-line rounded-sm"></div>
                            <span>Inactive signal</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-ink/20 border border-ink/40 rounded-sm"></div>
                            <span>Active signal</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-4 bg-[#2563eb] rounded-sm"></div>
                            <span>Left flag</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-4 bg-[#dc2626] rounded-sm"></div>
                            <span>Right flag</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
