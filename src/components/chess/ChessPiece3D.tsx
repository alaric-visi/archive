import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useSpring } from '@react-spring/three';
import * as THREE from 'three';
import { PieceSymbol, Color } from 'chess.js';

interface ChessPiece3DProps {
  type: PieceSymbol;
  color: Color;
  position: [number, number, number];
  isSelected: boolean;
  onClick: () => void;
}

// Create smooth lathe geometry from profile points with higher segments
const createLatheGeometry = (profile: [number, number][], segments = 48) => {
  const points = profile.map(([x, y]) => new THREE.Vector2(x, y));
  const geometry = new THREE.LatheGeometry(points, segments);
  geometry.computeVertexNormals();
  return geometry;
};

// Refined Staunton-style profiles
const KING_PROFILE: [number, number][] = [
  [0, 0], [0.38, 0], [0.38, 0.03], [0.36, 0.06], [0.32, 0.10],
  [0.24, 0.14], [0.20, 0.20], [0.17, 0.30], [0.15, 0.45],
  [0.17, 0.52], [0.22, 0.58], [0.20, 0.65], [0.17, 0.72],
  [0.14, 0.82], [0.16, 0.88], [0.20, 0.94], [0.18, 1.02],
  [0.14, 1.10], [0.10, 1.18], [0.07, 1.24], [0.05, 1.28],
  [0, 1.28],
];

const QUEEN_PROFILE: [number, number][] = [
  [0, 0], [0.36, 0], [0.36, 0.03], [0.34, 0.06], [0.30, 0.10],
  [0.22, 0.14], [0.18, 0.20], [0.16, 0.32], [0.14, 0.48],
  [0.16, 0.54], [0.20, 0.60], [0.18, 0.68], [0.15, 0.76],
  [0.12, 0.86], [0.15, 0.92], [0.18, 0.98], [0.14, 1.06],
  [0.10, 1.12], [0.06, 1.18], [0.03, 1.20], [0, 1.20],
];

const BISHOP_PROFILE: [number, number][] = [
  [0, 0], [0.34, 0], [0.34, 0.03], [0.32, 0.06], [0.28, 0.10],
  [0.21, 0.14], [0.17, 0.20], [0.15, 0.30], [0.13, 0.44],
  [0.15, 0.50], [0.18, 0.55], [0.16, 0.62], [0.13, 0.70],
  [0.10, 0.80], [0.13, 0.88], [0.10, 0.95], [0.06, 1.00],
  [0.03, 1.02], [0, 1.02],
];

const ROOK_PROFILE: [number, number][] = [
  [0, 0], [0.36, 0], [0.36, 0.03], [0.34, 0.06], [0.30, 0.10],
  [0.24, 0.14], [0.22, 0.20], [0.20, 0.50], [0.22, 0.54],
  [0.26, 0.58], [0.26, 0.68], [0.30, 0.72], [0.30, 0.82],
  [0.22, 0.82], [0.22, 0.86], [0.30, 0.86], [0.30, 0.90],
  [0, 0.90],
];

const KNIGHT_BASE_PROFILE: [number, number][] = [
  [0, 0], [0.34, 0], [0.34, 0.03], [0.32, 0.06], [0.28, 0.10],
  [0.20, 0.14], [0.16, 0.20], [0.12, 0.28], [0.08, 0.32],
  [0, 0.32],
];

const PAWN_PROFILE: [number, number][] = [
  [0, 0], [0.30, 0], [0.30, 0.02], [0.28, 0.05], [0.24, 0.08],
  [0.18, 0.12], [0.14, 0.18], [0.11, 0.26], [0.09, 0.34],
  [0.12, 0.38], [0.15, 0.42], [0.12, 0.47], [0.08, 0.52],
  [0.05, 0.55], [0, 0.55],
];

// Material colors
const WHITE_MATERIAL = {
  color: '#F5F0E8',
  metalness: 0.1,
  roughness: 0.25,
};

const BLACK_MATERIAL = {
  color: '#1A1A1A',
  metalness: 0.15,
  roughness: 0.2,
};

const SCALE = 0.85;

// Geometry cache
const geometryCache = new Map<string, THREE.LatheGeometry>();

const getGeometry = (profile: [number, number][], key: string) => {
  if (!geometryCache.has(key)) {
    geometryCache.set(key, createLatheGeometry(profile));
  }
  return geometryCache.get(key)!;
};

function King({ pieceColor, isSelected }: { pieceColor: Color; isSelected: boolean }) {
  const geo = getGeometry(KING_PROFILE, 'king');
  const mat = pieceColor === 'w' ? WHITE_MATERIAL : BLACK_MATERIAL;
  const emissive = isSelected ? (pieceColor === 'w' ? '#FFD700' : '#FFA500') : '#000000';

  return (
    <group scale={[SCALE, SCALE, SCALE]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
      <mesh position={[0, 1.36, 0]} castShadow>
        <boxGeometry args={[0.05, 0.18, 0.05]} />
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
      <mesh position={[0, 1.42, 0]} castShadow>
        <boxGeometry args={[0.14, 0.04, 0.05]} />
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
      <mesh position={[0, 0.96, 0]} castShadow>
        <torusGeometry args={[0.17, 0.025, 12, 32]} />
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
    </group>
  );
}

function Queen({ pieceColor, isSelected }: { pieceColor: Color; isSelected: boolean }) {
  const geo = getGeometry(QUEEN_PROFILE, 'queen');
  const mat = pieceColor === 'w' ? WHITE_MATERIAL : BLACK_MATERIAL;
  const emissive = isSelected ? (pieceColor === 'w' ? '#FFD700' : '#FFA500') : '#000000';

  return (
    <group scale={[SCALE, SCALE, SCALE]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
      <mesh position={[0, 1.24, 0]} castShadow>
        <sphereGeometry args={[0.06, 24, 24]} />
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <mesh key={i} position={[Math.cos(i * Math.PI / 4) * 0.10, 1.16, Math.sin(i * Math.PI / 4) * 0.10]} castShadow>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
        </mesh>
      ))}
      <mesh position={[0, 0.90, 0]} castShadow>
        <torusGeometry args={[0.16, 0.02, 12, 32]} />
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
    </group>
  );
}

function Bishop({ pieceColor, isSelected }: { pieceColor: Color; isSelected: boolean }) {
  const geo = getGeometry(BISHOP_PROFILE, 'bishop');
  const mat = pieceColor === 'w' ? WHITE_MATERIAL : BLACK_MATERIAL;
  const emissive = isSelected ? (pieceColor === 'w' ? '#FFD700' : '#FFA500') : '#000000';
  const slotColor = pieceColor === 'w' ? '#C0B8A0' : '#333333';

  return (
    <group scale={[SCALE, SCALE, SCALE]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
      <mesh position={[0, 1.06, 0]} castShadow>
        <sphereGeometry args={[0.045, 20, 20]} />
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
      <mesh position={[0.04, 0.92, 0]} rotation={[0, 0, 0.35]} castShadow>
        <boxGeometry args={[0.008, 0.10, 0.025]} />
        <meshStandardMaterial color={slotColor} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.52, 0]} castShadow>
        <torusGeometry args={[0.16, 0.018, 12, 32]} />
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
    </group>
  );
}

function Rook({ pieceColor, isSelected }: { pieceColor: Color; isSelected: boolean }) {
  const geo = getGeometry(ROOK_PROFILE, 'rook');
  const mat = pieceColor === 'w' ? WHITE_MATERIAL : BLACK_MATERIAL;
  const emissive = isSelected ? (pieceColor === 'w' ? '#FFD700' : '#FFA500') : '#000000';

  return (
    <group scale={[SCALE, SCALE, SCALE]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh 
          key={i} 
          position={[
            Math.cos(i * Math.PI / 2 + Math.PI / 4) * 0.20, 
            0.96, 
            Math.sin(i * Math.PI / 2 + Math.PI / 4) * 0.20
          ]} 
          castShadow
        >
          <boxGeometry args={[0.10, 0.12, 0.10]} />
          <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
        </mesh>
      ))}
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.04, 24]} />
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
    </group>
  );
}

function Knight({ pieceColor, isSelected }: { pieceColor: Color; isSelected: boolean }) {
  const baseGeo = getGeometry(KNIGHT_BASE_PROFILE, 'knight');
  const mat = pieceColor === 'w' ? WHITE_MATERIAL : BLACK_MATERIAL;
  const emissive = isSelected ? (pieceColor === 'w' ? '#FFD700' : '#FFA500') : '#000000';
  const matProps = { ...mat, emissive, emissiveIntensity: isSelected ? 0.5 : 0 };

  return (
    <group scale={[SCALE, SCALE, SCALE]}>
      <mesh geometry={baseGeo} castShadow receiveShadow>
        <meshStandardMaterial {...matProps} />
      </mesh>
      <mesh position={[0, 0.48, 0.04]} rotation={[0.2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.10, 0.32, 16]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      <mesh position={[0, 0.68, 0.06]} rotation={[0.35, 0, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.08, 0.22, 16]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      <mesh position={[0, 0.74, 0.18]} rotation={[0.8, 0, 0]} castShadow>
        <boxGeometry args={[0.06, 0.14, 0.08]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      <mesh position={[0, 0.78, 0.24]} castShadow>
        <sphereGeometry args={[0.03, 12, 12]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      <mesh position={[-0.03, 0.76, 0.02]} rotation={[-0.3, -0.2, -0.25]} castShadow>
        <coneGeometry args={[0.02, 0.08, 6]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      <mesh position={[0.03, 0.76, 0.02]} rotation={[-0.3, 0.2, 0.25]} castShadow>
        <coneGeometry args={[0.02, 0.08, 6]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      <mesh position={[0, 0.58, -0.02]} rotation={[-0.2, 0, 0]} castShadow>
        <boxGeometry args={[0.02, 0.20, 0.04]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      <mesh position={[-0.04, 0.72, 0.12]} castShadow>
        <sphereGeometry args={[0.015, 8, 8]} />
        <meshStandardMaterial color={pieceColor === 'w' ? '#222' : '#555'} roughness={0.3} />
      </mesh>
      <mesh position={[0.04, 0.72, 0.12]} castShadow>
        <sphereGeometry args={[0.015, 8, 8]} />
        <meshStandardMaterial color={pieceColor === 'w' ? '#222' : '#555'} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Pawn({ pieceColor, isSelected }: { pieceColor: Color; isSelected: boolean }) {
  const geo = getGeometry(PAWN_PROFILE, 'pawn');
  const mat = pieceColor === 'w' ? WHITE_MATERIAL : BLACK_MATERIAL;
  const emissive = isSelected ? (pieceColor === 'w' ? '#FFD700' : '#FFA500') : '#000000';

  return (
    <group scale={[SCALE, SCALE, SCALE]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
      <mesh position={[0, 0.60, 0]} castShadow>
        <sphereGeometry args={[0.085, 24, 24]} />
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
      <mesh position={[0, 0.40, 0]} castShadow>
        <torusGeometry args={[0.13, 0.015, 12, 32]} />
        <meshStandardMaterial {...mat} emissive={emissive} emissiveIntensity={isSelected ? 0.5 : 0} />
      </mesh>
    </group>
  );
}

const PIECE_MAP: Record<PieceSymbol, React.FC<{ pieceColor: Color; isSelected: boolean }>> = {
  k: King,
  q: Queen,
  r: Rook,
  b: Bishop,
  n: Knight,
  p: Pawn,
};

export function ChessPiece3D({ type, color, position, isSelected, onClick }: ChessPiece3DProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const Piece = PIECE_MAP[type];
  
  // Spring animation for smooth position transitions
  const { pos } = useSpring({
    pos: position,
    config: {
      mass: 1,
      tension: 280,
      friction: 60,
    },
  });

  // Update position from spring and add floating effect for selected pieces
  useFrame((state) => {
    if (groupRef.current) {
      const springPos = pos.get();
      groupRef.current.position.x = springPos[0];
      groupRef.current.position.z = springPos[2];
      
      if (isSelected) {
        groupRef.current.position.y = springPos[1] + Math.sin(state.clock.elapsedTime * 4) * 0.03 + 0.02;
      } else {
        groupRef.current.position.y = springPos[1];
      }
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <Piece pieceColor={color} isSelected={isSelected} />
      {isSelected && (
        <pointLight position={[0, 0.5, 0]} intensity={2} color="#FFD700" distance={2} decay={2} />
      )}
    </group>
  );
}
