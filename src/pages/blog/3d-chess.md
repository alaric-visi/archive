---
layout: ../../../layouts/BlogLayout.astro
title: "Building a 3D Chess Engine in React"
---

## Building a 3D Chess Engine in React

Rendering complex 3D scenes in a web browser used to require writing verbose boilerplate WebGL code. Adding sophisticated game logic on top of that visual layer often resulted in unmaintainable spaghetti code. Fortunately the modern React ecosystem provides exceptional tools for solving both of these problems simultaneously.

I recently integrated a fully playable 3D chess game into this site. It runs completely run on the client side and features a robust AI opponent. You can play a match against the computer directly below.

<div style="width: 100%; height: 600px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/demo/chess" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

### The Architecture of the Game

Building a chess game requires splitting the project into two distinct silos: the visual rendering engine and the underlying game logic system. Mixing state management directly into 3D rendering loops is a recipe for performance issues. 

To bridge the gap between traditional web development and high-performance 3D graphics I constructed the game using the following core dependencies:

1. **`@react-three/fiber`**: A React renderer for Three.js that allows me to build 3D scenes declaratively using JSX.
2. **`@react-three/drei`**: A collection of incredibly useful helper hooks and components for React Three Fiber (such as orbital camera controls and environment lighting presets).
3. **`chess.js`**: A headless chess library that strictly handles board state calculation and legal move validation without rendering any UI.
4. **`stockfish`**: An incredibly powerful open-source chess engine wrapped in WebAssembly to power the AI opponent.

### Rendering the Scene

Using React Three Fiber means I can define my physical environment just like a standard component tree. The main game component wraps everything in a `<Canvas>` tag and uses hooks to manage the camera perspective and lighting. 

```tsx
<Canvas shadows gl={{ antialias: true, alpha: true }}>
  <PerspectiveCamera makeDefault position={[0, 10, 10]} fov={45} />
  <OrbitControls
    enableZoom={true}
    enableRotate={true}
    minDistance={8}
    maxDistance={25}
    target={[0, 0, 0]}
  />

  <ambientLight intensity={0.7} />
  <directionalLight
    position={[10, 15, 10]}
    intensity={1.2}
    castShadow
  />
  
  <ChessBoard3D game={game} />
</Canvas>
```

By pushing all the heavy 3D lifting to Fiber I can concentrate entirely on the logic of the game. Components like the pieces and the board squares are simply rendered as mapped objects based on the current internal state.

### Managing Game Logic

To keep the 3D rendering loop clean I extracted all the rules of chess into a dedicated custom hook (`useChessGame.ts`). This hook sits as the intermediary between the visual components and the strict `chess.js` validation engine. 

When a user clicks on a 3D physical piece the interaction cascades up to the hook. The hook consults `chess.js` to see if the move is mathematically legal. If it is legal the hook instantly updates an internal state variable detailing the new board positions. React then triggers a re-render and the `ChessBoard3D` component physically glides the pieces into their newly calculated positions.

### Battling the Computer

Adding a competent AI opponent represents a significant challenge. A browser running JavaScript simply cannot evaluate millions of possible moves deep into a game tree quickly enough to provide a fluid experience.

To solve this I implemented Stockfish. Because Stockfish relies on WebAssembly it can evaluate complex game theory algorithms and position scoring heuristics using near-native CPU performance directly inside the browser. 

The custom React hook manages the lifecycle of this engine. After every legal player move the hook bundles the current board state into a standard FEN (Forsyth-Edwards Notation) string and passes it into the Stockfish web worker.

```javascript

engine.postMessage(`position fen ${game.fen()}`);
engine.postMessage(`go depth ${engineDepth}`);
```

Stockfish calculates the optimal counter-move asynchronously in a background thread to prevent locking up the main UI. Once it decides on a move it posts the solution back to the hook which executes the move dynamically on the board.

Because of the sheer complexity and size of tying WebAssembly workers into 3D reactive game states I have omitted the full source code from this post. However combining these modular open-source libraries is an incredibly powerful way to bring interactive mechanics into modern React platforms.
