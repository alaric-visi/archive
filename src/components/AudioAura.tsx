import { useState } from "react";
import { AudioVisualizer } from "./audio-aura/AudioVisualizer";
import { MUSIC_ALBUMS } from "../data/musicPlaylist";

interface AudioAuraProps {
    initialAlbum?: string;
    initialTrack?: string;
}

export default function AudioAura({ initialAlbum, initialTrack }: AudioAuraProps) {
    const [showUI, setShowUI] = useState(true);
    const activeAlbum = MUSIC_ALBUMS.find((a) => a.slug === initialAlbum);
    const heading = activeAlbum ? activeAlbum.name : "Music 26";

    return (
        <div className="w-full h-[calc(100svh-81px)] bg-black relative flex flex-col overflow-hidden pointer-events-auto select-none">
            {/* Header Bar */}
            <header className="shrink-0 w-full z-30 flex items-center justify-between border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md px-5 py-2.5 text-white">
                <div className="flex items-center gap-3">
                    <a
                        href="/notes/music-26"
                        className="group inline-flex items-center justify-center w-7 h-7 border border-white/20 hover:border-white text-white hover:bg-white hover:text-black transition-all duration-200"
                        title="Back to Music 26"
                    >
                        <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                    </a>
                    <div>
                        <h1 className="text-sm font-semibold tracking-tight text-white leading-none">
                            {heading}
                        </h1>
                        <p className="text-[10px] text-white/50 leading-none mt-1 font-mono">
                            Project Ref // 16 • Audio Spectrum Analyser
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <a
                        href="https://github.com/alaric-visi/music"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 font-label-mono text-[10px] uppercase tracking-wider text-white border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-none"
                    >
                        GitHub
                    </a>
                    <button
                        onClick={() => setShowUI(!showUI)}
                        className="px-3 py-1 font-label-mono text-[10px] uppercase tracking-wider text-white border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-none"
                    >
                        {showUI ? 'Hide UI' : 'Show UI'}
                    </button>
                </div>
            </header>

            {/* Visualizer Area */}
            <div className="flex-1 w-full h-full relative overflow-hidden bg-black">
                <AudioVisualizer showUI={showUI} onToggleUI={() => setShowUI(!showUI)} initialAlbum={initialAlbum} initialTrack={initialTrack} />
            </div>
        </div>
    );
}
