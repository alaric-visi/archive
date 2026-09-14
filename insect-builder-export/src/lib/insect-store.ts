import { useSyncExternalStore } from "react";
import * as THREE from "three";
import { defaultShape, newId, type Part, type PartType, type Vec3 } from "./insect-types";

interface State {
  parts: Record<string, Part>;
  order: string[];
  selectedId: string | null;
  pendingSocket: { partId: string; point: Vec3; label: string; normal: Vec3 } | null;
  dragSourceWorld: Vec3 | null;
  dragPoint: Vec3 | null;
  hoverTarget: { partId: string; label: string; point: Vec3; normal: Vec3 } | null;
  transformMode: "translate" | "rotate" | "scale";
  bodyDragId: string | null;
}

let state: State = {
  parts: {},
  order: [],
  selectedId: null,
  pendingSocket: null,
  dragSourceWorld: null,
  dragPoint: null,
  hoverTarget: null,
  transformMode: "translate",
  bodyDragId: null,
};
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());
const setState = (next: Partial<State>) => {
  state = { ...state, ...next };
  emit();
};

type Snap = { parts: Record<string, Part>; order: string[] };
let past: Snap[] = [];
let future: Snap[] = [];
let lastPushAt = 0;
let suppressHistory = false;
const snap = (): Snap => ({ parts: state.parts, order: state.order });
const pushHistory = (force = false) => {
  if (suppressHistory) return;
  const now = Date.now();
  if (!force && past.length && now - lastPushAt < 400) return;
  past.push(snap());
  if (past.length > 100) past.shift();
  future = [];
  lastPushAt = now;
};
const restore = (s: Snap) => {
  setState({
    parts: s.parts,
    order: s.order,
    pendingSocket: null,
    dragSourceWorld: null,
    dragPoint: null,
    hoverTarget: null,
    bodyDragId: null,
    selectedId: state.selectedId && s.parts[state.selectedId] ? state.selectedId : null,
  });
};

export const insectStore = {
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  get() {
    return state;
  },
  undo() {
    if (!past.length) return;
    future.push(snap());
    const prev = past.pop()!;
    restore(prev);
    lastPushAt = 0;
  },
  redo() {
    if (!future.length) return;
    past.push(snap());
    const next = future.pop()!;
    restore(next);
    lastPushAt = 0;
  },
  commitHistory() {
    lastPushAt = 0;
  },
  canUndo() {
    return past.length > 0;
  },
  canRedo() {
    return future.length > 0;
  },
  addPart(type: PartType, parentId: string | null, positionOverride?: Vec3) {
    pushHistory(true);
    const id = newId();
    const colors: Record<PartType, string> = {
      head: "#7dd3fc",
      thorax: "#a78bfa",
      abdomen: "#f472b6",
      segment: "#facc15",
      antenna: "#34d399",
      leg: "#fb923c",
      wing: "#e0f2fe",
      mandible: "#f87171",
      eye: "#fde68a",
    };
    // sensible default offsets so new parts pop into view next to parent
    const offset: Vec3 = positionOverride
      ? positionOverride
      : parentId == null
        ? [0, 0, 0]
        : type === "leg"
          ? [0.4, -0.4, 0.5]
          : type === "antenna"
            ? [0.3, 0.4, 0.2]
            : type === "wing"
              ? [0, 0.6, 0]
              : type === "eye"
                ? [0.3, 0.2, 0.4]
                : [1.4, 0, 0];

    const part: Part = {
      id,
      type,
      parentId,
      position: offset,
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      shape: defaultShape(type),
      color: colors[type],
    };
    setState({
      parts: { ...state.parts, [id]: part },
      order: [...state.order, id],
      selectedId: id,
    });
    return id;
  },
  updatePart(id: string, patch: Partial<Part>) {
    const existing = state.parts[id];
    if (!existing) return;
    pushHistory();
    setState({ parts: { ...state.parts, [id]: { ...existing, ...patch } } });
  },
  updateShape(id: string, patch: Partial<Part["shape"]>) {
    const existing = state.parts[id];
    if (!existing) return;
    pushHistory();
    setState({
      parts: {
        ...state.parts,
        [id]: { ...existing, shape: { ...existing.shape, ...patch } },
      },
    });
  },
  removePart(id: string) {
    pushHistory(true);
    const next = { ...state.parts };
    const toRemove = new Set<string>();
    const collect = (pid: string) => {
      toRemove.add(pid);
      state.order
        .filter((cid) => state.parts[cid]?.parentId === pid)
        .forEach(collect);
    };
    collect(id);
    toRemove.forEach((tid) => delete next[tid]);
    setState({
      parts: next,
      order: state.order.filter((oid) => !toRemove.has(oid)),
      selectedId: state.selectedId && toRemove.has(state.selectedId) ? null : state.selectedId,
    });
  },
  setParent(id: string, parentId: string | null) {
    const existing = state.parts[id];
    if (!existing) return;
    if (id === parentId) return;
    pushHistory(true);
    setState({ parts: { ...state.parts, [id]: { ...existing, parentId } } });
  },
  select(id: string | null) {
    setState({ selectedId: id });
  },
  reset() {
    pushHistory(true);
    setState({
      parts: {},
      order: [],
      selectedId: null,
      pendingSocket: null,
      dragSourceWorld: null,
      dragPoint: null,
      hoverTarget: null,
    });
  },
  loadFromData(data: { parts: Record<string, Part>; order: string[] }) {
    pushHistory(true);
    setState({
      parts: data.parts,
      order: data.order,
      selectedId: null,
      pendingSocket: null,
      dragSourceWorld: null,
      dragPoint: null,
      hoverTarget: null,
      bodyDragId: null,
    });
  },
  beginSocket(partId: string, point: Vec3, label: string, normal: Vec3) {
    setState({ pendingSocket: { partId, point, label, normal }, selectedId: partId });
  },
  clearSocket() {
    setState({
      pendingSocket: null,
      dragSourceWorld: null,
      dragPoint: null,
      hoverTarget: null,
    });
  },
  startDrag(partId: string, point: Vec3, label: string, normal: Vec3, world: Vec3) {
    setState({
      pendingSocket: { partId, point, label, normal },
      selectedId: partId,
      dragSourceWorld: world,
      dragPoint: world,
      hoverTarget: null,
    });
  },
  setDragPoint(p: Vec3) {
    if (!state.dragSourceWorld) return;
    setState({ dragPoint: p });
  },
  setHoverTarget(t: State["hoverTarget"]) {
    setState({ hoverTarget: t });
  },
  endDrag() {
    const target = state.hoverTarget;
    const pending = state.pendingSocket;
    if (target && pending && target.partId !== pending.partId) {
      insectStore.attachSocketToSocket(target.partId, target.point, target.normal);
    }
    setState({
      dragSourceWorld: null,
      dragPoint: null,
      hoverTarget: null,
      pendingSocket: null,
    });
    lastPushAt = 0;
  },
  attachSocketToSocket(childId: string, childLocalPoint: Vec3, childLocalNormal: Vec3) {
    const pending = state.pendingSocket;
    if (!pending) return;
    if (childId === pending.partId) return;
    const descendants = new Set<string>();
    const collect = (pid: string) => {
      descendants.add(pid);
      Object.values(state.parts)
        .filter((p) => p.parentId === pid)
        .forEach((c) => collect(c.id));
    };
    collect(childId);
    if (descendants.has(pending.partId)) return;
    const child = state.parts[childId];
    if (!child) return;
    pushHistory(true);
    // Auto-orient: rotate child so its socket normal faces opposite the parent socket normal.
    const src = new THREE.Vector3(...pending.normal).normalize();
    const tgt = new THREE.Vector3(...childLocalNormal).normalize();
    const desired = src.clone().multiplyScalar(-1);
    const q = new THREE.Quaternion();
    if (tgt.clone().add(desired).lengthSq() < 1e-6) {
      // 180° flip — pick a stable perpendicular axis
      const axis = Math.abs(tgt.x) < 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      axis.cross(tgt).normalize();
      q.setFromAxisAngle(axis, Math.PI);
    } else {
      q.setFromUnitVectors(tgt, desired);
    }
    const e = new THREE.Euler().setFromQuaternion(q, "XYZ");
    const rotated = new THREE.Vector3(...childLocalPoint).applyQuaternion(q);
    const pos: Vec3 = [
      pending.point[0] - rotated.x,
      pending.point[1] - rotated.y,
      pending.point[2] - rotated.z,
    ];
    setState({
      parts: {
        ...state.parts,
        [childId]: {
          ...child,
          parentId: pending.partId,
          position: pos,
          rotation: [e.x, e.y, e.z],
          parentAnchor: pending.point,
          childAnchor: childLocalPoint,
        },
      },
      pendingSocket: null,
      selectedId: childId,
    });
  },
  setTransformMode(mode: State["transformMode"]) {
    setState({ transformMode: mode });
  },
  startBodyDrag(id: string) {
    setState({ bodyDragId: id, selectedId: id });
  },
  endBodyDrag() {
    setState({ bodyDragId: null });
    lastPushAt = 0;
  },
  attachExistingToPending(childId: string) {
    const pending = state.pendingSocket;
    if (!pending) return;
    if (childId === pending.partId) return;
    // prevent cycles: pending.partId must not be a descendant of childId
    const descendants = new Set<string>();
    const collect = (pid: string) => {
      descendants.add(pid);
      Object.values(state.parts)
        .filter((p) => p.parentId === pid)
        .forEach((c) => collect(c.id));
    };
    collect(childId);
    if (descendants.has(pending.partId)) return;
    const child = state.parts[childId];
    if (!child) return;
    pushHistory(true);
    setState({
      parts: {
        ...state.parts,
        [childId]: {
          ...child,
          parentId: pending.partId,
          position: pending.point,
          parentAnchor: pending.point,
          childAnchor: [0, 0, 0],
        },
      },
      pendingSocket: null,
      selectedId: childId,
    });
  },
  loadDemo() {
    pushHistory(true);
    setState({ parts: {}, order: [], selectedId: null, pendingSocket: null, dragSourceWorld: null, dragPoint: null, hoverTarget: null });
    suppressHistory = true;
    insectStore.addPart("thorax", null);
    const thoraxId = state.selectedId!;
    insectStore.addPart("head", thoraxId);
    const headId = state.selectedId!;
    insectStore.updatePart(headId, { position: [-1.1, 0.1, 0] });
    insectStore.addPart("abdomen", thoraxId);
    insectStore.updatePart(state.selectedId!, { position: [1.6, -0.1, 0] });
    // antennae
    insectStore.addPart("antenna", headId);
    insectStore.updatePart(state.selectedId!, { position: [-0.5, 0.5, 0.2], rotation: [0, 0, 1] });
    insectStore.addPart("antenna", headId);
    insectStore.updatePart(state.selectedId!, { position: [-0.5, 0.5, -0.2], rotation: [0, 0, 1] });
    // eyes
    insectStore.addPart("eye", headId);
    insectStore.updatePart(state.selectedId!, { position: [-0.4, 0.1, 0.45] });
    insectStore.addPart("eye", headId);
    insectStore.updatePart(state.selectedId!, { position: [-0.4, 0.1, -0.45] });
    // legs (3 pairs)
    for (let i = 0; i < 3; i++) {
      const x = -0.5 + i * 0.6;
      insectStore.addPart("leg", thoraxId);
      insectStore.updatePart(state.selectedId!, { position: [x, -0.4, 0.5], rotation: [0, 0, -1.2] });
      insectStore.addPart("leg", thoraxId);
      insectStore.updatePart(state.selectedId!, { position: [x, -0.4, -0.5], rotation: [0, 0, -1.2] });
    }
    insectStore.select(thoraxId);
    suppressHistory = false;
  },
};

export const useInsect = () =>
  useSyncExternalStore(
    insectStore.subscribe,
    () => insectStore.get(),
    () => insectStore.get(),
  );