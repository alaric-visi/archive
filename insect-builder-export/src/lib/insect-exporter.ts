import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import type { Part } from "./insect-types";
import { insectStore } from "./insect-store";

function buildGeometry(part: Part): THREE.BufferGeometry {
  const { type, shape } = part;
  switch (type) {
    case "head":
    case "eye":
      return new THREE.SphereGeometry(shape.radiusBottom, shape.segments, shape.segments);
    case "wing": {
      const g = new THREE.SphereGeometry(1, shape.segments, shape.segments);
      g.scale(shape.length, 0.05, shape.radiusBottom);
      return g;
    }
    default: {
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

function buildScene(parts: Record<string, Part>): THREE.Group {
  const root = new THREE.Group();
  root.name = "Insect";
  const groups = new Map<string, THREE.Group>();

  // Create a group per part with geometry + wireframe edges
  for (const part of Object.values(parts)) {
    const g = new THREE.Group();
    g.name = `${part.type}_${part.id}`;
    g.position.set(...part.position);
    g.rotation.set(part.rotation[0], part.rotation[1], part.rotation[2]);
    g.scale.set(...part.scale);
    const geom = buildGeometry(part);
    const edges = new THREE.EdgesGeometry(geom, 18);
    const lines = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color: new THREE.Color(part.color) }),
    );
    lines.name = "wireframe";
    g.add(lines);
    groups.set(part.id, g);
  }

  // Parent them
  for (const part of Object.values(parts)) {
    const g = groups.get(part.id)!;
    if (part.parentId && groups.has(part.parentId)) {
      groups.get(part.parentId)!.add(g);
    } else {
      root.add(g);
    }
  }
  return root;
}

function download(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function exportGLB(filename = "insect.glb") {
  const { parts } = insectStore.get();
  const scene = buildScene(parts);
  const exporter = new GLTFExporter();
  return new Promise<void>((resolve, reject) => {
    exporter.parse(
      scene,
      (result) => {
        if (result instanceof ArrayBuffer) {
          download(filename, new Blob([result], { type: "model/gltf-binary" }));
        } else {
          download(
            filename.replace(/\.glb$/, ".gltf"),
            new Blob([JSON.stringify(result, null, 2)], { type: "model/gltf+json" }),
          );
        }
        resolve();
      },
      (err) => reject(err),
      { binary: true },
    );
  });
}

export function exportJSON(filename = "insect.json") {
  const { parts, order } = insectStore.get();
  const data = { version: 1, parts, order };
  download(filename, new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
}

export async function importJSONFile(file: File) {
  const text = await file.text();
  const data = JSON.parse(text);
  if (!data || typeof data !== "object" || !data.parts) throw new Error("Invalid insect file");
  insectStore.loadFromData({ parts: data.parts, order: data.order ?? Object.keys(data.parts) });
}