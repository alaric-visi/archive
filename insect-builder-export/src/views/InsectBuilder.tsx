import { motion, Variants } from "framer-motion";
import { BackToProjects } from "@/components/BackToProjects";
import BlogArticleWireframe from '@/components/BlogArticleWireframe';
import { InsectScene } from "@/components/insect/InsectScene";
import { PartLibrary } from "@/components/insect/PartLibrary";
import { Inspector } from "@/components/insect/Inspector";
import { exportGLB, exportJSON, importJSONFile } from "@/lib/insect-exporter";
import { insectStore } from "@/lib/insect-store";
import { Upload, FileJson, Box, Undo2, Redo2 } from "lucide-react";
import { useEffect, useRef } from "react";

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

    return (
        <div className="flex-1 w-full bg-background relative overflow-hidden selection:bg-foreground selection:text-background min-h-screen">
            <BlogArticleWireframe />
                        {/* Main Page Content */}
            <div
                className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pt-24 md:pt-48 pb-20 md:pb-32 animate-hero-item">
                <BackToProjects projectId="3d-insect-builder" />

                <div className="mb-8 md:mb-12 flex flex-col items-start gap-8 md:gap-12">
                    <div>
                        <h1
                            className="text-hero font-display text-foreground leading-[0.9] tracking-tighter animate-hero-item">
                            3D Insect Builder
                        </h1>
                        <p
                            className="text-lg md:text-2xl font-light text-foreground/70 mt-6 md:mt-12 max-w-3xl leading-relaxed animate-hero-item">
                            Compose three.js wireframe insects from a library of body parts. Connect, orient, and reshape limbs in a live 3D workspace.
                        </p>
                    </div>
                </div>

                {/* Insect Builder Interface */}
                <div className="w-full bg-black/20 backdrop-blur-sm rounded-xl md:rounded-3xl border border-white/5 overflow-hidden h-[650px] md:h-[800px] flex flex-col text-foreground">
                    <header className="flex items-center justify-between border-b border-white/10 bg-[oklch(0.18_0.02_250)] px-5 py-3">
                        <div>
                            <h2 className="text-base font-semibold tracking-tight text-white">
                                Wireframe Insect Builder
                            </h2>
                            <p className="text-[11px] text-white/50">
                                Click parts to add. Drag in the scene to orbit. Select a part to edit it.
                            </p>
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
    );
}
