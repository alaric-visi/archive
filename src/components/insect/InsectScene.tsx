import { useEffect, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  GizmoHelper,
  GizmoViewport,
  Grid,
  Line,
  TransformControls,
} from "@react-three/drei";
import * as THREE from "three";
import { insectStore, useInsect } from "../../lib/insect/insect-store";
import { PartMesh } from "./PartMesh";
import { partRefs } from "../../lib/insect/part-refs";
import type { Part } from "../../lib/insect/insect-types";

function PartTree({
  part,
  parts,
  selectedId,
}: {
  part: Part;
  parts: Record<string, Part>;
  selectedId: string | null;
}) {
  const children = Object.values(parts).filter((p) => p.parentId === part.id);
  return (
    <PartMesh part={part} selected={selectedId === part.id} onSelect={insectStore.select}>
      {children.map((child) => (
        <group key={child.id}>
          <Joint
            from={child.parentAnchor ?? [0, 0, 0]}
            href={childAnchorInParentSpace(child)}
            highlighted={selectedId === child.id || selectedId === part.id}
          />
          <PartTree part={child} parts={parts} selectedId={selectedId} />
        </group>
      ))}
    </PartMesh>
  );
}

function childAnchorInParentSpace(child: Part): [number, number, number] {
  const anchor = child.childAnchor ?? [0, 0, 0];
  const v = new THREE.Vector3(
    anchor[0] * child.scale[0],
    anchor[1] * child.scale[1],
    anchor[2] * child.scale[2],
  );
  const q = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(child.rotation[0], child.rotation[1], child.rotation[2], "XYZ"),
  );
  v.applyQuaternion(q);
  return [v.x + child.position[0], v.y + child.position[1], v.z + child.position[2]];
}

function Joint({
  from,
  to,
  highlighted,
}: {
  from: [number, number, number];
  to: [number, number, number];
  highlighted: boolean;
}) {
  const color = highlighted ? "#f0abfc" : "#64748b";
  const opacity = highlighted ? 0.95 : 0.55;
  return (
    <group>
      <Line points={[from, to]} color={color} lineWidth={1} transparent opacity={opacity} />
      <mesh position={from}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} />
      </mesh>
      <mesh position={to}>
        <sphereGeometry args={[0.05, 10, 10]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} />
      </mesh>
    </group>
  );
}

function BodyDragController() {
  const { camera, pointer, raycaster } = useThree();
  const { bodyDragId } = useInsect();
  const prev = useRef<THREE.Vector3 | null>(null);
  useEffect(() => {
    prev.current = null;
  }, [bodyDragId]);
  useFrame(() => {
    if (!bodyDragId) return;
    const obj = partRefs.get(bodyDragId);
    if (!obj) return;
    const worldPos = obj.getWorldPosition(new THREE.Vector3());
    raycaster.setFromCamera(pointer, camera);
    const n = camera.getWorldDirection(new THREE.Vector3()).negate();
    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(n, worldPos);
    const hit = new THREE.Vector3();
    if (!raycaster.ray.intersectPlane(plane, hit)) return;
    if (!prev.current) {
      prev.current = hit.clone();
      return;
    }
    const delta = hit.clone().sub(prev.current);
    prev.current = hit.clone();
    const part = insectStore.get().parts[bodyDragId];
    if (!part) return;
    const parent = part.parentId ? partRefs.get(part.parentId) : null;
    if (parent) {
      const basis = new THREE.Matrix3().setFromMatrix4(
        new THREE.Matrix4().copy(parent.matrixWorld).invert(),
      );
      delta.applyMatrix3(basis);
    }
    insectStore.updatePart(bodyDragId, {
      position: [
        part.position[0] + delta.x,
        part.position[1] + delta.y,
        part.position[2] + delta.z,
      ],
    });
  });
  return null;
}

function DragController() {
  const { camera, pointer, raycaster, scene, size } = useThree();
  const { dragSourceWorld, pendingSocket } = useInsect();
  useFrame(() => {
    if (!dragSourceWorld) return;
    raycaster.setFromCamera(pointer, camera);
    const normal = new THREE.Vector3();
    camera.getWorldDirection(normal);
    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(
      normal.clone().negate(),
      new THREE.Vector3(...dragSourceWorld),
    );
    const out = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(plane, out)) {
      insectStore.setDragPoint([out.x, out.y, out.z]);
    }

    // Find closest socket in screen space
    const px = ((pointer.x + 1) / 2) * size.width;
    const py = ((1 - pointer.y) / 2) * size.height;
    const v = new THREE.Vector3();
    type Best = {
      partId: string;
      label: string;
      point: [number, number, number];
      normal: [number, number, number];
      dist: number;
    };
    const ref: { best: Best | null } = { best: null };
    scene.traverse((obj) => {
      const sd = obj.userData?.socket as
        | {
            partId: string;
            label: string;
            point: [number, number, number];
            normal: [number, number, number];
          }
        | undefined;
      if (!sd) return;
      if (sd.partId === pendingSocket?.partId) return;
      obj.getWorldPosition(v);
      const p = v.clone().project(camera);
      const sx = ((p.x + 1) / 2) * size.width;
      const sy = ((1 - p.y) / 2) * size.height;
      const d = Math.hypot(sx - px, sy - py);
      if (!ref.best || d < ref.best.dist) {
        ref.best = {
          partId: sd.partId,
          label: sd.label,
          point: sd.point,
          normal: sd.normal,
          dist: d,
        };
      }
    });
    const SNAP_PX = 60;
    const cur = insectStore.get().hoverTarget;
    const winner = ref.best;
    if (winner && winner.dist < SNAP_PX) {
      if (!cur || cur.partId !== winner.partId || cur.label !== winner.label) {
        insectStore.setHoverTarget({
          partId: winner.partId,
          label: winner.label,
          point: winner.point,
          normal: winner.normal,
        });
      }
    } else if (cur) {
      insectStore.setHoverTarget(null);
    }
  });
  return null;
}

function DragLine() {
  const { dragSourceWorld, dragPoint, hoverTarget } = useInsect();
  if (!dragSourceWorld || !dragPoint) return null;
  const color = hoverTarget ? "#22c55e" : "#fbbf24";
  return (
    <Line
      points={[dragSourceWorld, dragPoint]}
      color={color}
      lineWidth={2}
      dashed
      dashSize={0.15}
      gapSize={0.08}
    />
  );
}

export function InsectScene() {
  const { parts, selectedId, dragSourceWorld, bodyDragId } = useInsect();
  const roots = Object.values(parts).filter((p) => p.parentId === null);

  useEffect(() => {
    const onUp = () => {
      const s = insectStore.get();
      if (s.dragSourceWorld) insectStore.endDrag();
      if (s.bodyDragId) insectStore.endBodyDrag();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") insectStore.clearSocket();
      else if (e.key === "w" || e.key === "W") insectStore.setTransformMode("translate");
      else if (e.key === "e" || e.key === "E") insectStore.setTransformMode("rotate");
      else if (e.key === "r" || e.key === "R") insectStore.setTransformMode("scale");
    };
    window.addEventListener("pointerup", onUp);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <GizmoToolbar />
      <Canvas
        camera={{ position: [4, 3, 6], fov: 50 }}
        onPointerMissed={() => {
          if (!insectStore.get().dragSourceWorld) insectStore.select(null);
        }}
        style={{ background: "oklch(0.16 0.02 250)" }}
      >
      <ambientLight intensity={0.6} />
      <Grid
        args={[20, 20]}
        cellColor="oklch(0.3 0.02 250)"
        sectionColor="oklch(0.45 0.04 250)"
        sectionThickness={1}
        fadeDistance={30}
        infiniteGrid
      />
      {roots.map((r) => (
        <PartTree key={r.id} part={r} parts={parts} selectedId={selectedId} />
      ))}
      <DragController />
      <BodyDragController />
      <DragLine />
      <GizmoForSelected />
      <OrbitControls makeDefault enableDamping enabled={!dragSourceWorld && !bodyDragId} />
      <GizmoHelper alignment="bottom-right" margin={[64, 64]}>
        <GizmoViewport labelColor="white" axisHeadScale={1} />
      </GizmoHelper>
      </Canvas>
    </>
  );
}

function GizmoForSelected() {
  const { selectedId, transformMode, dragSourceWorld } = useInsect();
  useSyncExternalStore(partRefs.subscribe, partRefs.version, partRefs.version);
  if (!selectedId || dragSourceWorld) return null;
  const obj = partRefs.get(selectedId);
  if (!obj) return null;
  return (
    <TransformControls
      object={obj}
      mode={transformMode}
      size={0.7}
      onMouseUp={() => {
        insectStore.updatePart(selectedId, {
          position: [obj.position.x, obj.position.y, obj.position.z],
          rotation: [obj.rotation.x, obj.rotation.y, obj.rotation.z],
          scale: [obj.scale.x, obj.scale.y, obj.scale.z],
        });
      }}
    />
  );
}

function GizmoToolbar() {
  const { transformMode, selectedId } = useInsect();
  if (!selectedId) return null;
  const btn = (mode: "translate" | "rotate" | "scale", label: string, hint: string) => (
    <button
      key={mode}
      onClick={() => insectStore.setTransformMode(mode)}
      className={
        "rounded-md border px-2.5 py-1 text-[11px] transition " +
        (transformMode === mode
          ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-100"
          : "border-white/10 bg-white/5 text-white/60 hover:text-white")
      }
      title={`${label} (${hint})`}
    >
      {label}
    </button>
  );
  return (
    <div className="pointer-events-auto absolute left-3 top-3 z-10 flex gap-1 rounded-lg border border-white/10 bg-[oklch(0.18_0.02_250)]/90 p-1 backdrop-blur">
      {btn("translate", "Move", "W")}
      {btn("rotate", "Rotate", "E")}
      {btn("scale", "Scale", "R")}
    </div>
  );
}