import { useState } from "react";

import { motion, Variants } from "framer-motion";
import { AudioVisualizer } from "../components/audio-aura/AudioVisualizer";
import { BackToProjects } from "../components/BackToProjects";
import BlogArticleWireframe from "../components/BlogArticleWireframe";

export default function AudioAura() {
    const [showUI, setShowUI] = useState(true);
    const containerVariants: Variants = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.8,
                staggerChildren: 0.1,
                ease: [0.16, 1, 0.3, 1],
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 1, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
        },
    };

    return (
        <div className="flex-1 w-full bg-background relative overflow-hidden selection:bg-foreground selection:text-background min-h-screen">
            <BlogArticleWireframe />
                        {/* Main Page Content */}
            <div
                className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pt-24 md:pt-48 pb-20 md:pb-32 animate-hero-item">
                <div className={`transition-all duration-700 ${showUI ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8 pointer-events-none md:opacity-100 md:translate-y-0 md:pointer-events-auto'}`}>
                    <BackToProjects projectId="reactive-audio" />

                    <div className="mb-8 md:mb-12 flex flex-col items-start gap-8 md:gap-12">
                        <div>
                            <h1
                                className="text-hero font-display text-foreground leading-[0.9] tracking-tighter animate-hero-item">
                                Reactive Audio
                            </h1>
                            <p
                                className="text-lg md:text-2xl font-light text-foreground/70 mt-6 md:mt-12 max-w-3xl leading-relaxed animate-hero-item">
                                An audio spectrum analyser with 11 custom visualisations. You can try the tool out with a couple of my songs (written in Suno) or upload your own tracks. Powered by the Web Audio API.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Visualizer Interface Container */}
                <div
                    className={`relative w-full aspect-square md:aspect-video rounded-3xl overflow-hidden border border-foreground/10 bg-black shadow-2xl transition-all duration-700 ${!showUI ? 'md:rounded-3xl' : 'rounded-3xl'
                        } animate-hero-item`}>
                    <AudioVisualizer showUI={showUI} onToggleUI={() => setShowUI(!showUI)} />
                </div>


            </div>
        </div>
    );
}
