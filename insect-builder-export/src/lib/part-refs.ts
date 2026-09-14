import type * as THREE from "three";

let _version = 0;
const _refs = new Map<string, THREE.Group | null>();
const _listeners = new Set<() => void>();

export const partRefs = {
  get(id: string): THREE.Group | null {
    return _refs.get(id) || null;
  },
  set(id: string, ref: THREE.Group | null) {
    if (_refs.get(id) === ref) return;
    if (ref === null) {
      _refs.delete(id);
    } else {
      _refs.set(id, ref);
    }
    _version++;
    _listeners.forEach((l) => l());
  },
  subscribe(listener: () => void) {
    _listeners.add(listener);
    return () => {
      _listeners.delete(listener);
    };
  },
  version() {
    return _version;
  },
};
