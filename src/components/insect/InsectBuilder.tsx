import { motion, Variants, AnimatePresence } from "framer-motion";
import { InsectScene } from "./InsectScene";
import { PartLibrary } from "./PartLibrary";
import { Inspector } from "./Inspector";
import { exportGLB, exportJSON, importJSONFile } from "../../lib/insect/insect-exporter";
import { insectStore } from "../../lib/insect/insect-store";
import { Upload, FileJson, Box, Undo2, Redo2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { InsectLoader } from "./InsectLoader";

function ToolbarBtn({
  children,
  icon,
  onClick,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-white/80 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
    >
      {icon}
      {children}
    </button>
  );
}

export default function InsectBuilder() {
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

    const fileRef = useRef<HTMLInputElement>(null);
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const meta = e.metaKey || e.ctrlKey;
            if (!meta) return;
            const target = e.target as HTMLElement | null;
            if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
            if (e.key.toLowerCase() === "z" && !e.shiftKey) {
                e.preventDefault();
                insectStore.undo();
            } else if ((e.key.toLowerCase() === "z" && e.shiftKey) || e.key.toLowerCase() === "y") {
                e.preventDefault();
                insectStore.redo();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    useEffect(() => {
        if (typeof (window as any).initGlitch === "function") {
            setTimeout(() => {
                (window as any).initGlitch();
            }, 100);
        }
    }, []);

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 4000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="absolute inset-0 z-[1000] flex items-center justify-center bg-black pointer-events-none"
                    >
                        <div className="w-full h-[calc(100svh-81px)] flex items-center justify-center">
                            <InsectLoader />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <div className="hidden xl:flex flex-1 w-full bg-background relative overflow-hidden selection:bg-foreground selection:text-background h-[calc(100svh-81px)]">
                <div className={`relative z-10 w-full h-full transition-opacity duration-500 ${isLoading ? 'opacity-0 pointer-events-none' : 'opacity-100 animate-hero-item'}`}>

                {/* Insect Builder Interface */}
                <div className="w-full bg-black/20 backdrop-blur-sm border-t border-white/5 overflow-hidden h-full flex flex-col text-foreground">
                    <header className="flex items-center justify-between border-b border-white/10 bg-[oklch(0.18_0.02_250)] px-5 py-3">
                        <div className="flex items-center gap-4">
                            <a
                                href="/notes/app-bundle-02"
                                className="group inline-flex items-center justify-center w-7 h-7 border border-white/40 hover:border-white text-white hover:bg-white hover:text-black transition-all duration-200"
                                title="Back to App Bundle 02"
                            >
                                <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                                </svg>
                            </a>
                            <div>
                                <h2 className="text-base font-semibold tracking-tight text-white leading-none mb-1">
                                    Wireframe Insect Builder
                                </h2>
                                <p className="text-[11px] text-white/50 leading-none">
                                    Click parts to add. Drag in the scene to orbit. Select a part to edit it.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] flex-wrap justify-end">
                            <ToolbarBtn onClick={() => insectStore.undo()} icon={<Undo2 className="h-3.5 w-3.5" />}>
                                Undo
                            </ToolbarBtn>
                            <ToolbarBtn onClick={() => insectStore.redo()} icon={<Redo2 className="h-3.5 w-3.5" />}>
                                Redo
                            </ToolbarBtn>
                            <input
                                ref={fileRef}
                                type="file"
                                accept="application/json,.json"
                                className="hidden"
                                onChange={async (e) => {
                                    const f = e.target.files?.[0];
                                    if (f) {
                                        try {
                                            await importJSONFile(f);
                                        } catch (err) {
                                            console.error(err);
                                            alert("Could not load file: " + (err as Error).message);
                                        }
                                    }
                                    e.target.value = "";
                                }}
                            />
                            <ToolbarBtn onClick={() => fileRef.current?.click()} icon={<Upload className="h-3.5 w-3.5" />}>
                                Load
                            </ToolbarBtn>
                            <ToolbarBtn onClick={() => exportJSON()} icon={<FileJson className="h-3.5 w-3.5" />}>
                                Save JSON
                            </ToolbarBtn>
                            <ToolbarBtn
                                onClick={() => exportGLB().catch((e) => alert("Export failed: " + e.message))}
                                icon={<Box className="h-3.5 w-3.5" />}
                            >
                                Export GLB
                            </ToolbarBtn>
                        </div>
                    </header>
                    <div className="flex flex-1 overflow-hidden">
                        <PartLibrary />
                        <main className="relative flex-1">
                            <InsectScene />
                        </main>
                        <Inspector />
                    </div>
                </div>
            </div>
            </div>

            {/* Mobile Breakpoint Message */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex xl:hidden flex-col items-center justify-center w-full h-[calc(100svh-81px)] bg-primary text-center px-6 gap-8 overflow-hidden relative z-50"
            >
                <div className="flex justify-between text-secondary-fixed font-label-mono text-[14px] uppercase tracking-widest w-full max-w-sm">
                    <span>Notice</span>
                    <span>Viewport Too Small</span>
                </div>
                
                <h2 className="font-display text-[clamp(2.5rem,10vw,4rem)] leading-[0.9] tracking-tighter uppercase text-on-primary font-extrabold m-0 glitch-text" data-splitting>
                    Access Denied
                </h2>
                
                <div className="flex flex-col gap-2 items-center justify-center">
                    <p className="font-body text-[clamp(0.875rem,1.3vw,1rem)] leading-[1.4] text-on-primary max-w-[40ch] m-0 glitch-text" data-splitting>
                        This application requires a larger viewport.
                    </p>
                    <p className="font-body text-[clamp(0.875rem,1.3vw,1rem)] leading-[1.4] text-on-primary max-w-[40ch] m-0 glitch-text" data-splitting>
                        Please try again on a computer.
                    </p>
                </div>
                
                <div>
                    <a 
                        href="/notes/app-bundle-02"
                        className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-on-primary border border-on-primary/40 hover:border-on-primary hover:bg-on-primary hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                    >
                        <span className="w-1 h-1 rounded-full bg-on-primary/60 group-hover:bg-primary transition-colors"></span>
                        RETURN TO APP BUNDLE 02
                    </a>
                </div>
            </motion.div>
        </>
    );
}
