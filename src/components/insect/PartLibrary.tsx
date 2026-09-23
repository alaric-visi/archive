import { PART_LIBRARY } from "../../lib/insect/insect-types";
import { insectStore, useInsect } from "../../lib/insect/insect-store";
import { Button } from "../ui/button";
import { Plus, Link2, X } from "lucide-react";

export function PartLibrary() {
  const { selectedId, parts, pendingSocket } = useInsect();
  const hasAny = Object.keys(parts).length > 0;
  const pendingParent = pendingSocket ? parts[pendingSocket.partId] : null;

  return (
    <aside className="flex h-full w-60 2xl:w-64 flex-col border-r border-white/10 bg-[oklch(0.18_0.02_250)] text-foreground">
      <div className="border-b border-white/10 p-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-white/70">
          Parts library
        </h2>
        {pendingSocket && pendingParent ? (
          <div className="mt-2 rounded-md border border-amber-300/40 bg-amber-300/10 p-2 text-[11px] text-amber-100">
            <div className="flex items-center gap-1.5 font-semibold">
              <Link2 className="h-3 w-3" /> Socket active
            </div>
            <div className="mt-0.5 text-amber-100/80">
              {pendingParent.type} · {pendingSocket.label}. Pick a part to attach, or click another
              part in the scene to reparent it here.
            </div>
            <button
              onClick={() => insectStore.clearSocket()}
              className="mt-1.5 inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-amber-200/70 hover:text-amber-100"
            >
              <X className="h-3 w-3" /> Cancel
            </button>
          </div>
        ) : (
        <p className="mt-1 text-xs text-white/50">
          {selectedId
            ? "Click a part to attach it as a child. Or click a cyan socket in the scene first to snap-attach."
            : hasAny
              ? "Select a part in the scene, then add a child here."
              : "Click a part to start your insect."}
        </p>
        )}
      </div>
      <div className="flex-1 space-y-1 overflow-y-auto scrollbar-custom p-3">
        {PART_LIBRARY.map((p) => (
          <button
            key={p.type}
            onClick={() => {
              if (pendingSocket) {
                insectStore.addPart(p.type, pendingSocket.partId, pendingSocket.point);
                insectStore.clearSocket();
              } else {
                insectStore.addPart(p.type, selectedId);
              }
            }}
            className="group flex w-full items-center justify-between rounded-md border border-white/5 bg-white/[0.02] px-3 py-2 text-left transition hover:border-white/20 hover:bg-white/10"
          >
            <div>
              <div className="text-sm font-medium text-white/90">{p.label}</div>
              <div className="text-[11px] text-white/50">{p.description}</div>
            </div>
            <Plus className="h-4 w-4 text-white/40 transition group-hover:text-white" />
          </button>
        ))}
      </div>
      <div className="space-y-2 border-t border-white/10 p-3">
        <Button
          variant="secondary"
          className="w-full"
          onClick={() => insectStore.loadDemo()}
        >
          Load demo insect
        </Button>
        <Button
          variant="ghost"
          className="w-full text-white/60 hover:text-white"
          onClick={() => insectStore.reset()}
        >
          Clear workspace
        </Button>
      </div>
    </aside>
  );
}