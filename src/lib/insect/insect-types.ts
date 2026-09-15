export type PartType =
  | "head"
  | "thorax"
  | "abdomen"
  | "segment"
  | "antenna"
  | "leg"
  | "wing"
  | "mandible"
  | "eye";

export type Vec3 = [number, number, number];

export interface PartShape {
  length: number;
  radiusTop: number;
  radiusBottom: number;
  segments: number;
  taper: number; // 0..1 multiplier curvature (visual segments)
}

export interface Part {
  id: string;
  type: PartType;
  parentId: string | null;
  position: Vec3; // offset from parent (or world if root)
  rotation: Vec3; // euler XYZ radians
  scale: Vec3;
  shape: PartShape;
  color: string;
  // Local-space anchor points used when this part was attached to its parent.
  parentAnchor?: Vec3; // point on parent (parent local space) where child connects
  childAnchor?: Vec3; // point on child (child local space) that meets the parent anchor
}

export const defaultShape = (type: PartType): PartShape => {
  switch (type) {
    case "head":
      return { length: 0.9, radiusTop: 0.55, radiusBottom: 0.55, segments: 12, taper: 1 };
    case "thorax":
      return { length: 1.4, radiusTop: 0.6, radiusBottom: 0.7, segments: 12, taper: 1 };
    case "abdomen":
      return { length: 2.4, radiusTop: 0.3, radiusBottom: 0.85, segments: 16, taper: 1 };
    case "segment":
      return { length: 1, radiusTop: 0.4, radiusBottom: 0.5, segments: 10, taper: 1 };
    case "antenna":
      return { length: 1.6, radiusTop: 0.04, radiusBottom: 0.1, segments: 14, taper: 1 };
    case "leg":
      return { length: 1.4, radiusTop: 0.06, radiusBottom: 0.14, segments: 10, taper: 1 };
    case "wing":
      return { length: 2.2, radiusTop: 0.05, radiusBottom: 1.1, segments: 14, taper: 1 };
    case "mandible":
      return { length: 0.7, radiusTop: 0.05, radiusBottom: 0.18, segments: 8, taper: 1 };
    case "eye":
      return { length: 0.35, radiusTop: 0.3, radiusBottom: 0.3, segments: 10, taper: 1 };
  }
};

export const PART_LIBRARY: { type: PartType; label: string; description: string }[] = [
  { type: "head", label: "Head", description: "Spherical capsule" },
  { type: "thorax", label: "Thorax", description: "Mid body segment" },
  { type: "abdomen", label: "Abdomen", description: "Tapered rear" },
  { type: "segment", label: "Segment", description: "Generic body segment" },
  { type: "antenna", label: "Antenna", description: "Thin sensor" },
  { type: "leg", label: "Leg", description: "Tapered limb" },
  { type: "wing", label: "Wing", description: "Flat blade" },
  { type: "mandible", label: "Mandible", description: "Jaw / pincer" },
  { type: "eye", label: "Eye", description: "Compound eye sphere" },
];

export const newId = () => Math.random().toString(36).slice(2, 10);