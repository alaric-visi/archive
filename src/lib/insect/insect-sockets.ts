import type { Part, PartType, Vec3 } from "./insect-types";

export interface Socket {
  id: string;
  label: string;
  point: Vec3; // in local space, BEFORE shape scaling
  normal: Vec3; // outward direction in local space (unit length)
}

// Sockets are expressed as multipliers of the part's shape so they follow resizing.
// Length axis = +X (matches PartMesh cylinder orientation).
export function getSockets(part: Part): Socket[] {
  const { type, shape } = part;
  const L = shape.length;
  const rB = shape.radiusBottom;
  const rT = shape.radiusTop;

  switch (type) {
    case "head":
    case "eye":
      return [
        { id: "front", label: "Front", point: [-rB, 0, 0], normal: [-1, 0, 0] },
        { id: "back", label: "Back", point: [rB, 0, 0], normal: [1, 0, 0] },
        { id: "top", label: "Top", point: [0, rB, 0], normal: [0, 1, 0] },
        { id: "bottom", label: "Bottom", point: [0, -rB, 0], normal: [0, -1, 0] },
        { id: "left", label: "Left", point: [0, 0, -rB], normal: [0, 0, -1] },
        { id: "right", label: "Right", point: [0, 0, rB], normal: [0, 0, 1] },
      ];
    case "wing":
      return [
        { id: "root", label: "Root", point: [-L, 0, 0], normal: [-1, 0, 0] },
        { id: "tip", label: "Tip", point: [L, 0, 0], normal: [1, 0, 0] },
      ];
    case "thorax":
    case "abdomen":
    case "segment":
    case "leg":
    case "antenna":
    case "mandible":
      return [
        { id: "base", label: "Base", point: [0, 0, 0], normal: [-1, 0, 0] },
        { id: "tip", label: "Tip", point: [L, 0, 0], normal: [1, 0, 0] },
        { id: "top-mid", label: "Top", point: [L / 2, (rB + rT) / 2, 0], normal: [0, 1, 0] },
        { id: "bottom-mid", label: "Bottom", point: [L / 2, -(rB + rT) / 2, 0], normal: [0, -1, 0] },
        { id: "left-mid", label: "Left", point: [L / 2, 0, -(rB + rT) / 2], normal: [0, 0, -1] },
        { id: "right-mid", label: "Right", point: [L / 2, 0, (rB + rT) / 2], normal: [0, 0, 1] },
      ];
  }
}

export const socketRadius = (type: PartType) =>
  type === "antenna" || type === "leg" || type === "mandible" ? 0.07 : 0.1;