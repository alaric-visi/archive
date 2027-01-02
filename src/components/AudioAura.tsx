import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { AudioVisualizer } from "./audio-aura/AudioVisualizer";
import { MUSIC_ALBUMS } from "../data/musicPlaylist";
import { GitHubAction, PieceAction, PieceShell } from "./PieceBar";

interface AudioAuraProps {
    initialAlbum?: string;
    initialTrack?: string;
}

/** The music player: an album or the whole list, over its visualiser. Dark in both themes. */
export default function AudioAura({ initialAlbum, initialTrack }: AudioAuraProps) {
    const [showUI, setShowUI] = useState(true);
    const toggleUI = () => setShowUI((shown) => !shown);
    const album = MUSIC_ALBUMS.find((a) => a.slug === initialAlbum);

    return (
        <PieceShell
            bar={{
                title: album?.name ?? "Music 26",
                subtitle: "Audio spectrum visualiser",
                back: { href: "/music-26", label: "Music 26" },
            }}
            actions={
                <>
                    <PieceAction icon={showUI ? EyeOff : Eye} label={showUI ? "Hide controls" : "Show controls"} onClick={toggleUI} />
                    <GitHubAction href="https://github.com/alaric-visi/music" />
                </>
            }
            className="dark select-none"
        >
            <div className="relative min-h-0 w-full flex-1 bg-black">
                <AudioVisualizer showUI={showUI} initialAlbum={initialAlbum} initialTrack={initialTrack} />
            </div>
        </PieceShell>
    );
}
