---
layout: ../../../layouts/BlogLayout.astro
title: "Creating Carrom in the Browser"
---

## Creating Carrom in the Browser

Building physics-based games in the browser provides entirely unique interaction challenges. Following my work on the 3D chess game I decided to tackle a beloved South Asian tabletop game: Carrom. 

Carrom requires a vastly different engineering approach to a turn-based board game like chess. The core dynamic is entirely reliant on kinetic energy transfer, friction mapping and precise multi-body collision detection. Users take turns placing a heavier striker disc along their baseline before aiming and flicking it into the clustered coins in the centre of the board.

<div style="width: 100%; height: 600px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/demo/carrom" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

### Engineering the Physics Engine

To achieve the 3D rendering I relied heavily on `@react-three/fiber` which serves as the visual backbone mapping React state directly into the WebGL context. The collision physics however required strict deterministic tuning.

Instead of writing a complex physics engine from scratch I integrated collision systems to handle the rigid body dynamics. The friction parameters were crucial here. Carrom boards are famously dusted with fine powder to minimise surface friction and allow the discs to glide effortlessly. I spent a considerable amount of time tweaking the damping parameters of the coins and the global material friction properties until the tabletop physics matched my memory of playing the real game.

### Managing Game State

The game state loop is significantly more complex than the Morse Code translator. The React application must track the current player turn the exact positions and velocities of every coin on the board the accumulated scores and the crucial rule regarding the "Queen" coin which must be pocketed and then immediately "covered" by pocketing another piece.

```typescript
const createInitialGameState = (): GameState => ({
    currentPlayer: 1,
    player1Score: 0,
    player2Score: 0,
    player1Color: null,
    coins: initialCoins(),
    striker: {
        position: [0, 0.12, 1.8],
        canShoot: true
    },
    gamePhase: 'placement',
    winner: null,
    queenCovered: false,
    queenPocketedBy: null,
    pendingQueenCover: false,
    lastMessage: null
});
```

Because continuous polling for physics updates is incredibly taxing on the render thread I separated the React state from the rigid body transforms. The physics engine computes the velocities and rotational matrices synchronously at sixty frames per second while React only triggers re-renders during significant macro events like a player finishing their turn or a coin entering an active pocket volume.

### 3D Modelling and Render Logic

The board texture the coins and the striker are modelled directly within the ThreeJS library using mathematical cylindrical geometries. By projecting standard materials across the primitive shapes the payload remains incredibly lightweight compared to importing complex `.gltf` assets.

```typescript
<mesh receiveShadow position={[0, -0.1, 0]}>
    <boxGeometry args={[4.4, 0.2, 4.4]} />
    <meshStandardMaterial color={boardColor} />
</mesh>
```

This ensures the game remains entirely functional on low-power mobile devices providing smooth tabletop interactions entirely inside the native browser shell.
