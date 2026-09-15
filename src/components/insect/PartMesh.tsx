import { useEffect, useMemo, useRef, useState } from "react";
import type { ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import type { Part } from "../../lib/insect/insect-types";
import { getSockets, socketRadius } from "../../lib/insect/insect-sockets";
import { insectStore, useInsect } from "../../lib/insect/insect-store";
import { partRefs } from "../../lib/insect/part-refs";

function buildGeometry(part: Part): THREE.BufferGeometry {
  const { type, shape } = part;
  switch (type) {
    case "head":
    case "eye":
      return new THREE.SphereGeometry(shape.radiusBottom, shape.segments, shape.segments);
    case "wing": {
      // flat ellipse-ish blade
      const g = new THREE.SphereGeometry(1, shape.segments, shape.segments);
      g.scale(shape.length, 0.05, shape.radiusBottom);
      return g;
    }
    case "thorax":
    case "abdomen":
    case "segment":
    case "leg":
    case "antenna":
    case "mandible": {
      // Cylinder oriented along +X (so length goes along local X axis)
      const g = new THREE.CylinderGeometry(
        shape.radiusTop,
        shape.radiusBottom,
        shape.length,
        shape.segments,
        Math.max(1, Math.floor(shape.segments / 2)),
        true,
      );
      g.rotateZ(-Math.PI / 2);
      g.translate(shape.length / 2, 0, 0);
      return g;
    }
  }
}

interface Props {
  part: Part;
  selected: boolean;
  onSelect: (id: string) => void;
  children?: React.ReactNode;
}

export function PartMesh({ part, selected, onSelect, children }: Props) {
  const groupRef = useRef<THREE.Group>(null);
  const downRef = useRef<{ x: number; y: number; moved: boolean; pointerId: number } | null>(null);
  useEffect(() => {
    partRefs.set(part.id, groupRef.current);
    return () => partRefs.set(part.id, null);
  }, [part.id]);
  const geometry = useMemo(() => buildGeometry(part), [part]);
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry, 18), [geometry]);
  const { pendingSocket, dragSourceWorld, hoverTarget } = useInsect();
  const [hoveredSocket, setHoveredSocket] = useState<string | null>(null);
  const sockets = useMemo(() => getSockets(part), [part]);
  const sRadius = socketRadius(part.type);
  const isDragging = dragSourceWorld != null;
  const isDragSource = isDragging && pendingSocket?.partId === part.id;
  // While dragging, show sockets on every OTHER part as potential targets.
  const showSockets =
    selected ||
    pendingSocket?.partId === part.id ||
    (isDragging && !isDragSource);

  return (
    <group
      ref={groupRef}
      position={part.position}
      rotation={part.rotation as unknown as [number, number, number]}
      scale={part.scale}
    >
      <mesh
        geometry={geometry}
        onPointerDown={(e: ThreeEvent<PointerEvent>) => {
          if (e.button !== 0) return;
          e.stopPropagation();
          downRef.current = {
            x: e.clientX,
            y: e.clientY,
            moved: false,
            pointerId: e.pointerId,
          };
          (e.target as Element).setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e: ThreeEvent<PointerEvent>) => {
          const d = downRef.current;
          if (!d || d.moved) return;
          if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 4) {
            d.moved = true;
            if (!pendingSocket || pendingSocket.partId === part.id) {
              insectStore.startBodyDrag(part.id);
            }
          }
        }}
        onPointerUp={(e: ThreeEvent<PointerEvent>) => {
          const d = downRef.current;
          downRef.current = null;
          (e.target as Element).releasePointerCapture?.(e.pointerId);
          if (d?.moved) {
            if (insectStore.get().bodyDragId) insectStore.endBodyDrag();
            return;
          }
          e.stopPropagation();
          if (pendingSocket && pendingSocket.partId !== part.id) {
            insectStore.attachExistingToPending(part.id);
          } else {
            onSelect(part.id);
          }
        }}
      >
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial
          color={selected ? "#ffffff" : part.color}
          linewidth={1}
          transparent
          opacity={selected ? 1 : 0.85}
        />
      </lineSegments>
      {selected && (
        <mesh geometry={geometry}>
          <meshBasicMaterial color={part.color} transparent opacity={0.08} />
        </mesh>
      )}
      {showSockets &&
        sockets.map((socket) => {
          const isActive =
            pendingSocket?.partId === part.id && pendingSocket.label === socket.label;
          const isHovered = hoveredSocket === socket.id;
          const isHoverTarget =
            hoverTarget?.partId === part.id && hoverTarget.label === socket.label;
          const highlight = isActive || isHoverTarget || isHovered;
          const color = isActive
            ? "#fbbf24"
            : isHoverTarget
              ? "#22c55e"
              : isHovered
                ? "#a5f3fc"
                : "#22d3ee";
          return (
            <group
              key={socket.id}
              position={socket.point}
              userData={{
                socket: {
                  partId: part.id,
                  label: socket.label,
                  point: socket.point,
                  normal: socket.normal,
                },
              }}
            >
              {highlight && (
                <mesh>
                  <sphereGeometry args={[sRadius * 1.9, 16, 16]} />
                  <meshBasicMaterial color={color} transparent opacity={0.18} depthWrite={false} />
                </mesh>
              )}
              <mesh
                scale={highlight ? 1.5 : 1}
                onPointerDown={(e: ThreeEvent<PointerEvent>) => {
                  e.stopPropagation();
                  const world = new THREE.Vector3();
                  e.object.getWorldPosition(world);
                  insectStore.startDrag(
                    part.id,
                    socket.point,
                    socket.label,
                    socket.normal,
                    [world.x, world.y, world.z],
                  );
                }}
                onClick={(e: ThreeEvent<MouseEvent>) => {
                  e.stopPropagation();
                  if (insectStore.get().dragSourceWorld) return;
                  if (isActive) {
                    insectStore.clearSocket();
                  } else {
                    insectStore.beginSocket(part.id, socket.point, socket.label, socket.normal);
                  }
                }}
                onPointerOver={(e: ThreeEvent<PointerEvent>) => {
                  e.stopPropagation();
                  document.body.style.cursor = "pointer";
                  setHoveredSocket(socket.id);
                }}
                onPointerOut={() => {
                  document.body.style.cursor = "";
                  setHoveredSocket((h) => (h === socket.id ? null : h));
                }}
              >
                <sphereGeometry args={[sRadius, 16, 16]} />
                <meshBasicMaterial color={color} transparent opacity={highlight ? 1 : 0.85} />
              </mesh>
            </group>
          );
        })}
      {children}
    </group>
  );
}