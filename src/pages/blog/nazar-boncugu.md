---
layout: ../../layouts/BlogLayout.astro
title: "Nazar Boncuğu: The Turkish Evil Eye"
description: "An exploration of three distinct pure CSS representations of the traditional evil eye amulet."
order: 9
---

## Nazar Boncuğu: The Turkish Evil Eye

We recently experimented with building three distinct pure CSS representations of a Nazar Boncuğu (the traditional evil eye amulet). 

Below you will find live demonstrations of all three variations followed by an in-depth breakdown of the CSS techniques used to achieve these effects.

### Iteration 1: Interactive Control Panel

This first iteration features a sidebar control panel that allows you to toggle different elemental themes (Fire, Water, Celestial) and trigger animations like blinking and teardrop pulsing.

<div style="width: 100%; height: 500px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/blog-demos/nazar-boncugu-1.html" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

The core of this design relies on absolute positioning and border radii to create perfect concentric circles. The different modes swap CSS classes on a parent container which dynamically updates the colours and `box-shadow` values using specific keyframe animations. 

For instance the glow effect is achieved by animating `box-shadow` spread and blur radiuses. The pupil dynamically resizes using CSS transitions on the `inset` property which allows for smooth hardware-accelerated movement without forcing layout recalculations. The teardrop uses complex `border-radius` values (e.g. `50% 50% 60% 60% / 40% 40% 60% 60%`) to morph a standard rectangle into an organic droplet shape.

#### Iteration 1 Source Code

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes">
<title>Nazar Boncuğu 1: CSS</title>
<style>
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background: #000000;
    display: flex;
    flex-direction: row;
    min-height: 100vh;
    font-family: 'Inter', system-ui, 'Segoe UI', 'Georgia', serif;
    margin: 0;
    overflow-x: auto;
    scrollbar-width: thin;
    scrollbar-color: #f0f0f0 #1a1a1a;
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: #0a0a0a;
    border-radius: 10px;
  }

  ::-webkit-scrollbar-thumb {
    background: #e0e0e0;
    border-radius: 10px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #ffffff;
  }

  .sidebar {
    width: 280px;
    background: #000000;
    color: #ffffff;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    padding: 2rem 1.5rem;
    gap: 1.8rem;
    border-right: 1px solid #2a2a2a;
    font-family: 'Inter', system-ui, sans-serif;
    box-shadow: 4px 0 20px rgba(0, 0, 0, 0.6);
    z-index: 10;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: #f0f0f0 #1a1a1a;
  }

  .sidebar::-webkit-scrollbar-track {
    background: #0a0a0a;
  }
  .sidebar::-webkit-scrollbar-thumb {
    background: #e0e0e0;
    border-radius: 10px;
  }
  .sidebar::-webkit-scrollbar-thumb:hover {
    background: #ffffff;
  }

  .sidebar-header {
    border-bottom: 1px solid #2c2c2c;
    padding-bottom: 1rem;
  }

  .sidebar-header h3 {
    font-weight: 500;
    font-size: 1.35rem;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #f5f0e8;
    margin-bottom: 0.3rem;
    font-family: 'Georgia', serif;
  }

  .sidebar-header p {
    font-size: 0.7rem;
    color: #c0c0c0;
    letter-spacing: 1px;
  }

  .control-group {
    margin-bottom: 0.5rem;
  }

  .control-title {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: #b8a87c;
    margin-bottom: 0.7rem;
    border-left: 2px solid #f5c842;
    padding-left: 0.6rem;
  }

  .button-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 0.8rem;
  }

  .ctrl-btn {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid #2e2e2e;
    color: #f0f0f0;
    padding: 0.45rem 1rem;
    border-radius: 40px;
    font-size: 0.75rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    font-family: inherit;
    backdrop-filter: blur(2px);
  }

  .ctrl-btn:hover {
    background: rgba(245, 200, 66, 0.2);
    border-color: #f5c842;
    transform: translateY(-1px);
  }

  .ctrl-btn.active {
    background: #f5c842;
    color: #000000;
    border-color: #f5c842;
    font-weight: 600;
  }

  .separator {
    height: 1px;
    background: linear-gradient(90deg, #2a2a2a, #555, #2a2a2a);
    margin: 0.5rem 0;
  }

  .sidebar-footer {
    margin-top: auto;
    font-size: 0.65rem;
    text-align: left;
    padding-top: 1rem;
    border-top: 1px solid #1e1e1e;
    color: #7a7a7a;
  }

  .scene {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: radial-gradient(ellipse at center, #2a0e50 0%, #0d0520 70%);
    min-height: 100vh;
    position: relative;
    padding: 40px 30px;
    font-family: Georgia, serif;
  }

  .eye-wrap {
    position: relative;
    width: 220px;
    height: 220px;
  }

  .ring-outer {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: #1a3a8f;
    animation: glow-pulse 3s ease-in-out infinite;
  }

  .ring-white {
    position: absolute;
    inset: 22px;
    border-radius: 50%;
    background: #f5f0e8;
  }

  .ring-inner {
    position: absolute;
    inset: 50px;
    border-radius: 50%;
    background: #2a4fcf;
  }

  .pupil {
    position: absolute;
    border-radius: 50%;
    background: #0a0a18;
    transition: inset 0.2s cubic-bezier(0.2, 0.9, 0.4, 1.1);
    inset: 72px;
  }

  .pupil::after {
    content: '';
    position: absolute;
    top: 16%;
    left: 20%;
    width: 28%;
    height: 28%;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.55);
  }

  .eyelid {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: #0d0520;
    pointer-events: none;
    z-index: 10;
    transform: scaleY(0);
    transform-origin: 50% 50%;
  }

  @keyframes blinkCurtain {
    0% { transform: scaleY(0); }
    20% { transform: scaleY(1); }
    80% { transform: scaleY(1); }
    100% { transform: scaleY(0); }
  }

  .dots-ring {
    position: absolute;
    inset: -14px;
    border-radius: 50%;
    animation: spin-slow 20s linear infinite;
  }

  .dots-ring.reverse {
    animation-direction: reverse;
  }

  .dot {
    position: absolute;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #f5c842;
    transform-origin: 124px 124px;
  }

  .teardrop {
    position: absolute;
    bottom: -28px;
    left: 50%;
    transform: translateX(-50%);
    width: 18px;
    height: 28px;
    background: #1a3a8f;
    border-radius: 50% 50% 60% 60% / 40% 40% 60% 60%;
    box-shadow: 0 0 8px rgba(26, 58, 143, 0.5);
    transition: all 0.2s;
  }

  .teardrop.pulse {
    animation: dripGlow 1.2s ease-in-out infinite;
  }

  @keyframes dripGlow {
    0% { transform: translateX(-50%) scale(1); background: #1a3a8f; box-shadow: 0 0 8px rgba(26,58,143,0.5); }
    50% { transform: translateX(-50%) scale(1.15); background: #f5c842; box-shadow: 0 0 18px #f5c842; }
    100% { transform: translateX(-50%) scale(1); background: #1a3a8f; box-shadow: 0 0 8px rgba(26,58,143,0.5); }
  }

  .mode-fire .ring-outer {
    background: #c24e00;
    animation: glow-pulse-fire 1.4s ease-in-out infinite;
  }
  .mode-fire .ring-inner {
    background: #ff7b2c;
  }
  .mode-fire .pupil {
    background: #3a1400;
  }
  .mode-fire .teardrop {
    background: #ff5e00;
    box-shadow: 0 0 12px #ff7b2c;
  }
  @keyframes glow-pulse-fire {
    0%, 100% { box-shadow: 0 0 0 6px #a03e00, 0 0 30px 8px rgba(255, 94, 0, 0.7); }
    50% { box-shadow: 0 0 0 6px #ff5500, 0 0 60px 20px rgba(255, 123, 44, 0.9); }
  }

  .mode-water .ring-outer {
    background: #006c9e;
    animation: glow-pulse-water 2.2s ease-in-out infinite;
  }
  .mode-water .ring-inner {
    background: #2ab0e0;
  }
  .mode-water .pupil {
    background: #002b44;
  }
  .mode-water .teardrop {
    background: #00b4ff;
    box-shadow: 0 0 15px #00e0ff;
  }
  @keyframes glow-pulse-water {
    0%, 100% { box-shadow: 0 0 0 6px #005073, 0 0 30px 8px rgba(0, 180, 255, 0.6); }
    50% { box-shadow: 0 0 0 6px #0099cc, 0 0 50px 18px rgba(42, 176, 224, 0.9); }
  }

  .mode-celestial .ring-outer {
    background: #6b21a5;
    animation: glow-pulse-celestial 3s ease-in-out infinite;
  }
  .mode-celestial .ring-inner {
    background: #b473e8;
  }
  .mode-celestial .pupil {
    background: #21003b;
  }
  .mode-celestial .teardrop {
    background: #c084fc;
    box-shadow: 0 0 15px #e9b0ff;
  }
  .mode-celestial .dot {
    background: #ffdf7e;
  }
  @keyframes glow-pulse-celestial {
    0%, 100% { box-shadow: 0 0 0 6px #4c1d6e, 0 0 30px 8px rgba(180, 115, 232, 0.6); }
    50% { box-shadow: 0 0 0 6px #b87af0, 0 0 70px 24px rgba(200, 132, 252, 0.85); }
  }

  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  @media (max-width: 700px) {
    .sidebar { width: 260px; padding: 1.3rem; }
    .eye-wrap { width: 180px; height: 180px; }
    .dot { transform-origin: 104px 104px; }
    .dots-ring { inset: -12px; }
    .ring-white { inset: 18px; }
    .ring-inner { inset: 42px; }
    .pupil { inset: 60px; }
  }

  @media (max-width: 550px) {
    body { flex-direction: column; }
    .sidebar {
      width: 100%;
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.8rem;
      padding: 1rem;
      border-right: none;
      border-bottom: 1px solid #2a2a2a;
      overflow-x: auto;
    }
    .sidebar-header { border-bottom: none; padding-bottom: 0; }
    .control-group { min-width: 140px; }
    .sidebar-footer { display: none; }
    .scene { min-height: 70vh; }
  }
</style>
</head>
<body>

<aside class="sidebar">
  <div class="sidebar-header">
    <h3>✦ NAZAR ✦</h3>
  </div>

  <div class="control-group">
    <div class="control-title">🌀 PROTECTIVE MODES</div>
    <div class="button-row">
      <button id="modeFire" class="ctrl-btn">🔥 FIRE</button>
      <button id="modeWater" class="ctrl-btn">💧 WATER</button>
      <button id="modeCelestial" class="ctrl-btn">✨ CELESTIAL</button>
    </div>
  </div>

  <div class="separator"></div>

  <div class="control-group">
    <div class="control-title">⚡ EYE ENHANCERS</div>
    <div class="button-row">
      <button id="reverseSpinBtn" class="ctrl-btn">🔄 REVERSE SPIN</button>
      <button id="blinkSpeedBtn" class="ctrl-btn">😉 BLINK SPEED</button>
      <button id="pupilToggleBtn" class="ctrl-btn">👁️ PUPIL SIZE</button>
      <button id="teardropPulseBtn" class="ctrl-btn">💧 TEARDROP PULSE</button>
      <button id="manualBlinkBtn" class="ctrl-btn">✨ BLINK NOW</button>
    </div>
  </div>

  <div class="sidebar-footer"></div>
</aside>

<div class="scene">
  <div class="eye-wrap" id="eyeWrap">
    <div class="eyelid" id="eyelid"></div>
    <div class="dots-ring" id="dotsRing">
      <div class="dot" style="transform: rotate(0deg) translateY(-124px)"></div>
      <div class="dot" style="transform: rotate(30deg) translateY(-124px)"></div>
      <div class="dot" style="transform: rotate(60deg) translateY(-124px)"></div>
      <div class="dot" style="transform: rotate(90deg) translateY(-124px)"></div>
      <div class="dot" style="transform: rotate(120deg) translateY(-124px)"></div>
      <div class="dot" style="transform: rotate(150deg) translateY(-124px)"></div>
      <div class="dot" style="transform: rotate(180deg) translateY(-124px)"></div>
      <div class="dot" style="transform: rotate(210deg) translateY(-124px)"></div>
      <div class="dot" style="transform: rotate(240deg) translateY(-124px)"></div>
      <div class="dot" style="transform: rotate(270deg) translateY(-124px)"></div>
      <div class="dot" style="transform: rotate(300deg) translateY(-124px)"></div>
      <div class="dot" style="transform: rotate(330deg) translateY(-124px)"></div>
    </div>
    <div class="ring-outer"></div>
    <div class="ring-white"></div>
    <div class="ring-inner"></div>
    <div class="pupil" id="pupilEl"></div>
    <div class="teardrop" id="teardropEl"></div>
  </div>
</div>

<script>
  (function() {
    const eyeWrap = document.getElementById('eyeWrap');
    const eyelid = document.getElementById('eyelid');
    const dotsRing = document.getElementById('dotsRing');
    const pupilEl = document.getElementById('pupilEl');
    const teardropEl = document.getElementById('teardropEl');

    let currentMode = 'celestial';
    let reverseSpinActive = false;
    let blinkSpeedIndex = 1;
    let pupilSizeIndex = 1;
    let teardropPulseActive = false;
    let blinkInterval = null;

    function triggerBlink() {
      if (!eyelid) return;
      eyelid.style.animation = 'none';
      eyelid.offsetHeight;
      eyelid.style.animation = 'blinkCurtain 0.15s ease-in-out forwards';
      setTimeout(() => {
        if (eyelid) eyelid.style.animation = '';
      }, 200);
    }

    function updateBlinkInterval() {
      if (blinkInterval) clearInterval(blinkInterval);
      let delayMs = blinkSpeedIndex === 0 ? 5000 : (blinkSpeedIndex === 1 ? 3000 : 1200);
      blinkInterval = setInterval(triggerBlink, delayMs);
    }

    function updatePupilSize() {
      const insetValue = pupilSizeIndex === 0 ? '82px' : (pupilSizeIndex === 1 ? '72px' : '62px');
      pupilEl.style.inset = insetValue;
    }

    function setMode(mode) {
      eyeWrap.classList.remove('mode-fire', 'mode-water', 'mode-celestial');
      if (mode === 'fire') eyeWrap.classList.add('mode-fire');
      else if (mode === 'water') eyeWrap.classList.add('mode-water');
      else eyeWrap.classList.add('mode-celestial');
      currentMode = mode;
    }

    function setReverseSpin(active) {
      reverseSpinActive = active;
      if (active) dotsRing.classList.add('reverse');
      else dotsRing.classList.remove('reverse');
    }

    function setTeardropPulse(active) {
      teardropPulseActive = active;
      if (active) teardropEl.classList.add('pulse');
      else teardropEl.classList.remove('pulse');
    }

    function cycleBlinkSpeed() {
      blinkSpeedIndex = (blinkSpeedIndex + 1) % 3;
      updateBlinkInterval();
      const blinkBtn = document.getElementById('blinkSpeedBtn');
      if (blinkSpeedIndex !== 1) blinkBtn.classList.add('active');
      else blinkBtn.classList.remove('active');
    }

    function cyclePupilSize() {
      pupilSizeIndex = (pupilSizeIndex + 1) % 3;
      updatePupilSize();
      const pupilBtn = document.getElementById('pupilToggleBtn');
      if (pupilSizeIndex !== 1) pupilBtn.classList.add('active');
      else pupilBtn.classList.remove('active');
    }

    const modeFire = document.getElementById('modeFire');
    const modeWater = document.getElementById('modeWater');
    const modeCelestial = document.getElementById('modeCelestial');
    function setActiveMode(activeBtn) {
      [modeFire, modeWater, modeCelestial].forEach(btn => btn.classList.remove('active'));
      activeBtn.classList.add('active');
    }
    modeFire.addEventListener('click', (e) => {
      e.preventDefault();
      setMode('fire');
      setActiveMode(modeFire);
    });
    modeWater.addEventListener('click', (e) => {
      e.preventDefault();
      setMode('water');
      setActiveMode(modeWater);
    });
    modeCelestial.addEventListener('click', (e) => {
      e.preventDefault();
      setMode('celestial');
      setActiveMode(modeCelestial);
    });

    document.getElementById('reverseSpinBtn').addEventListener('click', (e) => {
      e.preventDefault();
      setReverseSpin(!reverseSpinActive);
      e.target.classList.toggle('active', reverseSpinActive);
    });
    document.getElementById('blinkSpeedBtn').addEventListener('click', (e) => {
      e.preventDefault();
      cycleBlinkSpeed();
    });
    document.getElementById('pupilToggleBtn').addEventListener('click', (e) => {
      e.preventDefault();
      cyclePupilSize();
    });
    document.getElementById('teardropPulseBtn').addEventListener('click', (e) => {
      e.preventDefault();
      setTeardropPulse(!teardropPulseActive);
      e.target.classList.toggle('active', teardropPulseActive);
    });
    document.getElementById('manualBlinkBtn').addEventListener('click', (e) => {
      e.preventDefault();
      triggerBlink();
    });

    setMode('celestial');
    setActiveMode(modeCelestial);
    updatePupilSize();
    setReverseSpin(false);
    setTeardropPulse(false);
    updateBlinkInterval();
  })();
</script>
</body>
</html>
```

### Iteration 2: Filigree and Orbits

The second iteration focuses on a more ornamental design featuring intricate filigree rings and orbiting outer beads.

<div style="width: 100%; height: 500px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/blog-demos/nazar-boncugu-2.html" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

Here we heavily utilise `repeating-conic-gradient` to generate the textured rings without needing any external images or SVGs. By animating the rotation of these pseudo-elements using `transform: rotate(...)` we give the eye a mystical mechanical feel.

The orbiting orbs are created programmatically via JavaScript which injects standard `div` elements into the DOM. By calculating the circumference using basic trigonometry (`Math.sin` and `Math.cos`) we position each orb along a circular path. We then spin the entire container ring infinitely. 

The blinking effect is handled purely in CSS using `clip-path`. By setting the clip path to an ellipse and animating the `scaleY` transform we achieve a natural eyelid closure.

#### Iteration 2 Source Code

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Nazar Boncuğu 2: CSS</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}

body{
  background:#08011a;
  display:flex;align-items:center;justify-content:center;
  min-height:100vh;
}

.stage{
  background:radial-gradient(ellipse at center, #160530 0%, #08011a 70%);
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  min-height:100vh;padding:50px 20px 60px;
  overflow:hidden;position:relative;width:100%;
}

.eye-system{position:relative;width:280px;height:280px;}

.burst-ring{
  position:absolute;inset:-36px;
  border-radius:50%;
  animation:spin-slow 30s linear infinite;
}
.burst-tri{
  position:absolute;
  width:0;height:0;
  border-left:9px solid transparent;
  border-right:9px solid transparent;
  border-bottom:22px solid #c8a830;
  transform-origin:9px 158px;
  opacity:0.85;
}

.ring-1{
  position:absolute;inset:0;border-radius:50%;
  background:#13307a;
  animation:pulse-ring1 2.8s ease-in-out infinite;
}

.ring-filigree{
  position:absolute;inset:14px;border-radius:50%;
  background:repeating-conic-gradient(#c8a830 0deg 6deg,#8a6e1a 6deg 12deg);
  animation:spin-rev 18s linear infinite;
}

.ring-2{
  position:absolute;inset:26px;border-radius:50%;
  background:#e8e0cc;
}

.ring-pattern{
  position:absolute;inset:54px;border-radius:50%;
  background:repeating-conic-gradient(#c2b8a0 0deg 4deg,#e8e0cc 4deg 8deg);
}

.ring-3{
  position:absolute;inset:68px;border-radius:50%;
  background:#1e45b8;
}

.ring-4{
  position:absolute;inset:96px;border-radius:50%;
  background:#d4cfc5;
}

.ring-5{
  position:absolute;inset:112px;border-radius:50%;
  background:#0f2d99;
}

.pupil{
  position:absolute;inset:132px;border-radius:50%;
  background:#030510;
}
.pupil::before{
  content:'';position:absolute;
  top:12%;left:15%;width:32%;height:32%;
  border-radius:50%;
  background:rgba(255,255,255,0.6);
}
.pupil::after{
  content:'';position:absolute;
  bottom:18%;right:16%;width:14%;height:14%;
  border-radius:50%;
  background:rgba(255,255,255,0.25);
}

.lid-top{
  position:absolute;inset:0;border-radius:50%;
  background:#08011a;
  clip-path:ellipse(50% 50% at 50% 0%);
  transform-origin:50% 0%;
  animation:blink-top 5s ease-in-out infinite;
  z-index:10;
}
.lid-top::after{
  content:'';
  position:absolute;
  bottom:0;left:10%;width:80%;height:18px;
  background:repeating-linear-gradient(90deg,#08011a 0px,#08011a 3px,transparent 3px,transparent 9px);
  border-radius:0 0 50% 50%;
}

.lid-bottom{
  position:absolute;inset:0;border-radius:50%;
  background:#08011a;
  clip-path:ellipse(50% 50% at 50% 100%);
  transform-origin:50% 100%;
  animation:blink-bottom 5s ease-in-out infinite;
  z-index:10;
}

.orbit-inner{
  position:absolute;inset:-8px;border-radius:50%;
  animation:spin-slow 12s linear infinite;
}
.orbit-outer{
  position:absolute;inset:-22px;border-radius:50%;
  animation:spin-rev 20s linear infinite;
}

.orb{
  position:absolute;border-radius:50%;
  transform-origin:var(--r) var(--r);
}

.rays{
  position:absolute;inset:0;border-radius:50%;
  animation:spin-slow 40s linear infinite;
  z-index:-1;
}
.ray{
  position:absolute;
  top:50%;left:50%;
  width:2px;height:140px;
  background:linear-gradient(to bottom, rgba(200,168,48,0.35), transparent);
  transform-origin:top center;
  margin-left:-1px;
  margin-top:0;
}

.teardrop{
  position:absolute;bottom:-40px;left:50%;transform:translateX(-50%);
  width:22px;height:36px;
  background:#13307a;
  border-radius:50% 50% 60% 60%/40% 40% 60% 60%;
}
.teardrop::after{
  content:'';
  position:absolute;
  top:6px;left:50%;transform:translateX(-50%);
  width:10px;height:10px;border-radius:50%;
  background:#c8a830;
}

.corner-eye{
  position:absolute;width:14px;height:22px;
  background:#13307a;
  border-radius:50% 50% 60% 60%/40% 40% 60% 60%;
}
.corner-eye::after{
  content:'';position:absolute;
  top:4px;left:50%;transform:translateX(-50%);
  width:6px;height:6px;border-radius:50%;
  background:#e8e0cc;
}
.ce-tl{top:-30px;left:-30px;transform:rotate(-45deg);}
.ce-tr{top:-30px;right:-30px;transform:rotate(45deg);}
.ce-bl{bottom:-30px;left:-30px;transform:rotate(-135deg);}
.ce-br{bottom:-30px;right:-30px;transform:rotate(135deg);}

.nazar-label{
  margin-top:68px;
  font-family:Georgia,serif;
  font-size:11px;letter-spacing:0.25em;
  color:rgba(200,168,48,0.5);
  text-transform:uppercase;
}
.nazar-sub{
  margin-top:6px;
  font-family:Georgia,serif;
  font-size:10px;letter-spacing:0.12em;
  color:rgba(180,160,220,0.35);
}

@keyframes blink-top{
  0%,6%{transform:scaleY(0)}
  10%,14%{transform:scaleY(1)}
  18%,100%{transform:scaleY(0)}
}
@keyframes blink-bottom{
  0%,6%{transform:scaleY(0)}
  10%,14%{transform:scaleY(1)}
  18%,100%{transform:scaleY(0)}
}
@keyframes spin-slow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes spin-rev{from{transform:rotate(0deg)}to{transform:rotate(-360deg)}}
@keyframes pulse-ring1{
  0%,100%{box-shadow:0 0 0 5px #0a1f5c,0 0 50px 10px rgba(19,48,122,0.7)}
  50%{box-shadow:0 0 0 5px #0a1f5c,0 0 80px 22px rgba(30,69,184,0.9)}
}
</style>
</head>
<body>
<div class="stage">
  <div class="eye-system">

    <div class="rays">
      <div class="ray" style="transform:rotate(0deg)"></div>
      <div class="ray" style="transform:rotate(20deg)"></div>
      <div class="ray" style="transform:rotate(40deg)"></div>
      <div class="ray" style="transform:rotate(60deg)"></div>
      <div class="ray" style="transform:rotate(80deg)"></div>
      <div class="ray" style="transform:rotate(100deg)"></div>
      <div class="ray" style="transform:rotate(120deg)"></div>
      <div class="ray" style="transform:rotate(140deg)"></div>
      <div class="ray" style="transform:rotate(160deg)"></div>
      <div class="ray" style="transform:rotate(180deg)"></div>
      <div class="ray" style="transform:rotate(200deg)"></div>
      <div class="ray" style="transform:rotate(220deg)"></div>
      <div class="ray" style="transform:rotate(240deg)"></div>
      <div class="ray" style="transform:rotate(260deg)"></div>
      <div class="ray" style="transform:rotate(280deg)"></div>
      <div class="ray" style="transform:rotate(300deg)"></div>
      <div class="ray" style="transform:rotate(320deg)"></div>
      <div class="ray" style="transform:rotate(340deg)"></div>
    </div>

    <div class="burst-ring">
      <div class="burst-tri" style="transform:rotate(0deg)"></div>
      <div class="burst-tri" style="transform:rotate(15deg)"></div>
      <div class="burst-tri" style="transform:rotate(30deg)"></div>
      <div class="burst-tri" style="transform:rotate(45deg)"></div>
      <div class="burst-tri" style="transform:rotate(60deg)"></div>
      <div class="burst-tri" style="transform:rotate(75deg)"></div>
      <div class="burst-tri" style="transform:rotate(90deg)"></div>
      <div class="burst-tri" style="transform:rotate(105deg)"></div>
      <div class="burst-tri" style="transform:rotate(120deg)"></div>
      <div class="burst-tri" style="transform:rotate(135deg)"></div>
      <div class="burst-tri" style="transform:rotate(150deg)"></div>
      <div class="burst-tri" style="transform:rotate(165deg)"></div>
      <div class="burst-tri" style="transform:rotate(180deg)"></div>
      <div class="burst-tri" style="transform:rotate(195deg)"></div>
      <div class="burst-tri" style="transform:rotate(210deg)"></div>
      <div class="burst-tri" style="transform:rotate(225deg)"></div>
      <div class="burst-tri" style="transform:rotate(240deg)"></div>
      <div class="burst-tri" style="transform:rotate(255deg)"></div>
      <div class="burst-tri" style="transform:rotate(270deg)"></div>
      <div class="burst-tri" style="transform:rotate(285deg)"></div>
      <div class="burst-tri" style="transform:rotate(300deg)"></div>
      <div class="burst-tri" style="transform:rotate(315deg)"></div>
      <div class="burst-tri" style="transform:rotate(330deg)"></div>
      <div class="burst-tri" style="transform:rotate(345deg)"></div>
    </div>

    <div class="orbit-outer" style="--r:151px">
      <div class="orb" style="width:9px;height:9px;background:#b8d4f5;transform:rotate(0deg) translateY(-151px)"></div>
      <div class="orb" style="width:6px;height:6px;background:#e8e0cc;transform:rotate(24deg) translateY(-151px)"></div>
      <div class="orb" style="width:9px;height:9px;background:#b8d4f5;transform:rotate(48deg) translateY(-151px)"></div>
      <div class="orb" style="width:6px;height:6px;background:#e8e0cc;transform:rotate(72deg) translateY(-151px)"></div>
      <div class="orb" style="width:9px;height:9px;background:#b8d4f5;transform:rotate(96deg) translateY(-151px)"></div>
      <div class="orb" style="width:6px;height:6px;background:#e8e0cc;transform:rotate(120deg) translateY(-151px)"></div>
      <div class="orb" style="width:9px;height:9px;background:#b8d4f5;transform:rotate(144deg) translateY(-151px)"></div>
      <div class="orb" style="width:6px;height:6px;background:#e8e0cc;transform:rotate(168deg) translateY(-151px)"></div>
      <div class="orb" style="width:9px;height:9px;background:#b8d4f5;transform:rotate(192deg) translateY(-151px)"></div>
      <div class="orb" style="width:6px;height:6px;background:#e8e0cc;transform:rotate(216deg) translateY(-151px)"></div>
      <div class="orb" style="width:9px;height:9px;background:#b8d4f5;transform:rotate(240deg) translateY(-151px)"></div>
      <div class="orb" style="width:6px;height:6px;background:#e8e0cc;transform:rotate(264deg) translateY(-151px)"></div>
      <div class="orb" style="width:9px;height:9px;background:#b8d4f5;transform:rotate(288deg) translateY(-151px)"></div>
      <div class="orb" style="width:6px;height:6px;background:#e8e0cc;transform:rotate(312deg) translateY(-151px)"></div>
      <div class="orb" style="width:9px;height:9px;background:#b8d4f5;transform:rotate(336deg) translateY(-151px)"></div>
    </div>

    <div class="ring-1"></div>
    <div class="ring-filigree"></div>
    <div class="ring-2"></div>
    <div class="ring-pattern"></div>
    <div class="ring-3"></div>
    <div class="ring-4"></div>
    <div class="ring-5"></div>
    <div class="pupil"></div>

    <div class="orbit-inner" style="--r:148px">
      <div class="orb" style="width:7px;height:7px;background:#c8a830;transform:rotate(0deg) translateY(-148px)"></div>
      <div class="orb" style="width:5px;height:5px;background:#e8c84a;transform:rotate(30deg) translateY(-148px)"></div>
      <div class="orb" style="width:7px;height:7px;background:#c8a830;transform:rotate(60deg) translateY(-148px)"></div>
      <div class="orb" style="width:5px;height:5px;background:#e8c84a;transform:rotate(90deg) translateY(-148px)"></div>
      <div class="orb" style="width:7px;height:7px;background:#c8a830;transform:rotate(120deg) translateY(-148px)"></div>
      <div class="orb" style="width:5px;height:5px;background:#e8c84a;transform:rotate(150deg) translateY(-148px)"></div>
      <div class="orb" style="width:7px;height:7px;background:#c8a830;transform:rotate(180deg) translateY(-148px)"></div>
      <div class="orb" style="width:5px;height:5px;background:#e8c84a;transform:rotate(210deg) translateY(-148px)"></div>
      <div class="orb" style="width:7px;height:7px;background:#c8a830;transform:rotate(240deg) translateY(-148px)"></div>
      <div class="orb" style="width:5px;height:5px;background:#e8c84a;transform:rotate(270deg) translateY(-148px)"></div>
      <div class="orb" style="width:7px;height:7px;background:#c8a830;transform:rotate(300deg) translateY(-148px)"></div>
      <div class="orb" style="width:5px;height:5px;background:#e8c84a;transform:rotate(330deg) translateY(-148px)"></div>
    </div>

    <div class="lid-top"></div>
    <div class="lid-bottom"></div>

    <div class="corner-eye ce-tl"></div>
    <div class="corner-eye ce-tr"></div>
    <div class="corner-eye ce-bl"></div>
    <div class="corner-eye ce-br"></div>

    <div class="teardrop"></div>
  </div>
</div>
</body>
</html>
```

### Iteration 3: 3D Mouse Tracking

The final iteration brings the amulet into the third dimension. It reacts to mouse movements by tilting and panning giving a parallax effect against a starry background.

<div style="width: 100%; height: 500px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/blog-demos/nazar-boncugu-3.html" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

To achieve this we set `transform-style: preserve-3d` on the parent container. A small Javascript snippet listens to mouse movements over the stage and calculates the relative offset applying `rotateX` and `rotateY` transforms to the entire assembly.

The background stars and floating particles add depth to the 3D scene. Each particle is generated with random CSS variables for its animation duration size and opacity ensuring no two particles follow the exact same path. The rings of the eye employ `background-blend-mode: multiply` to mix standard colours with gradients creating rich textural depth.

#### Iteration 3 Source Code

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Nazar Boncuğu 3</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}

body{
  background:#07010f;
  display:flex;align-items:center;justify-content:center;
  min-height:100vh;
}

.stage{
  background:radial-gradient(ellipse at 40% 35%,#1a0535 0%,#07010f 65%);
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  min-height:100vh;padding:50px 20px 60px;
  overflow:hidden;position:relative;width:100%;
  perspective:900px;
}

.stars{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.star{position:absolute;border-radius:50%;background:#fff;animation:twinkle var(--d,3s) ease-in-out infinite var(--dl,0s)}
@keyframes twinkle{0%,100%{opacity:var(--op,.3);transform:scale(1)}50%{opacity:.9;transform:scale(1.5)}}

.halo{
  position:absolute;
  width:340px;height:340px;
  border-radius:50%;
  background:radial-gradient(circle, rgba(40,80,220,0.30) 0%, rgba(15,30,100,0.12) 50%, transparent 72%);
  animation:halo-pulse 3.5s ease-in-out infinite;
  pointer-events:none;
}
@keyframes halo-pulse{0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.2);opacity:1}}

.eye-3d{
  transform-style:preserve-3d;
  animation:eye-float 7s ease-in-out infinite, eye-tilt 10s ease-in-out infinite;
  transition:transform 0.12s ease-out;
}
@keyframes eye-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes eye-tilt{
  0%,100%{transform:rotateX(6deg) rotateY(-4deg) translateY(0)}
  30%{transform:rotateX(-4deg) rotateY(6deg) translateY(-6px)}
  60%{transform:rotateX(8deg) rotateY(-6deg) translateY(-3px)}
}

.eye-system{position:relative;width:280px;height:280px;transform-style:preserve-3d}

.ring-1{
  position:absolute;inset:0;border-radius:50%;
  background:radial-gradient(ellipse at 35% 30%, #2550c8 0%, #0e267a 60%, #08155a 100%);
  box-shadow:
    inset -8px -10px 24px rgba(0,0,0,0.6),
    inset 6px 8px 18px rgba(100,140,255,0.25),
    0 0 40px 6px rgba(30,60,200,0.45),
    0 12px 30px rgba(0,0,0,0.7);
  animation:pulse-ring1 2.8s ease-in-out infinite;
}
@keyframes pulse-ring1{
  0%,100%{box-shadow:inset -8px -10px 24px rgba(0,0,0,0.6),inset 6px 8px 18px rgba(100,140,255,0.25),0 0 40px 6px rgba(30,60,200,0.45),0 12px 30px rgba(0,0,0,0.7)}
  50%{box-shadow:inset -8px -10px 24px rgba(0,0,0,0.5),inset 6px 8px 18px rgba(100,140,255,0.35),0 0 70px 18px rgba(50,90,255,0.6),0 16px 40px rgba(0,0,0,0.7)}
}

.ring-filigree{
  position:absolute;inset:13px;border-radius:50%;
  background:
    repeating-conic-gradient(#d4b030 0deg 5deg,#7a5c0e 5deg 10deg),
    radial-gradient(ellipse at 35% 28%, #fce080 0%, #a07818 60%, #5a3e04 100%);
  background-blend-mode:multiply;
  box-shadow:inset -4px -5px 12px rgba(0,0,0,0.55),inset 3px 4px 8px rgba(255,230,120,0.3),0 4px 12px rgba(0,0,0,0.4);
  animation:spin-rev 18s linear infinite;
}

.ring-2{
  position:absolute;inset:27px;border-radius:50%;
  background:radial-gradient(ellipse at 35% 30%, #f0e8d8 0%, #d8ceba 60%, #b8a890 100%);
  box-shadow:inset -4px -5px 12px rgba(0,0,0,0.45),inset 3px 3px 8px rgba(255,255,255,0.35);
}

.ring-pattern{
  position:absolute;inset:55px;border-radius:50%;
  background:
    repeating-conic-gradient(#c0b090 0deg 5deg,#e8dcc4 5deg 10deg),
    radial-gradient(ellipse at 35% 30%, #e0d4b8 0%, #b8a888 100%);
  background-blend-mode:multiply;
  box-shadow:inset -3px -4px 9px rgba(0,0,0,0.35),inset 2px 2px 6px rgba(255,255,255,0.2);
}

.ring-3{
  position:absolute;inset:69px;border-radius:50%;
  background:radial-gradient(ellipse at 35% 30%, #3060e0 0%, #1440b0 55%, #0a2880 100%);
  box-shadow:inset -4px -6px 14px rgba(0,0,0,0.55),inset 3px 4px 9px rgba(80,120,255,0.28);
}

.ring-4{
  position:absolute;inset:98px;border-radius:50%;
  background:radial-gradient(ellipse at 35% 30%, #ece6d4 0%, #c8c0a4 60%, #a09078 100%);
  box-shadow:inset -3px -4px 9px rgba(0,0,0,0.4),inset 2px 3px 6px rgba(255,255,255,0.25);
}

.ring-5{
  position:absolute;inset:114px;border-radius:50%;
  background:radial-gradient(ellipse at 35% 30%, #2055c8 0%, #0e3598 55%, #081e70 100%);
  box-shadow:inset -3px -5px 11px rgba(0,0,0,0.5),inset 2px 3px 7px rgba(60,100,230,0.25);
}

.pupil{
  position:absolute;inset:134px;border-radius:50%;
  background:radial-gradient(ellipse at 38% 32%, #1c1830 0%, #06040e 55%, #020108 100%);
  box-shadow:inset -2px -3px 7px rgba(0,0,0,0.8),inset 2px 2px 5px rgba(80,60,130,0.2),0 0 14px 3px rgba(10,6,30,0.6);
}
.pupil::before{
  content:'';position:absolute;
  top:11%;left:14%;width:30%;height:30%;
  border-radius:50%;
  background:radial-gradient(circle at 35% 35%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.4) 50%, transparent 70%);
}
.pupil::after{
  content:'';position:absolute;
  bottom:17%;right:14%;width:13%;height:13%;
  border-radius:50%;
  background:rgba(255,255,255,0.22);
}

.lid-top{
  position:absolute;inset:0;border-radius:50%;
  background:radial-gradient(ellipse at 50% 0%, #12023a 0%, #07010f 100%);
  clip-path:ellipse(50% 50% at 50% 0%);
  transform-origin:50% 0%;
  transform:scaleY(0);
  animation:blink-top 6s ease-in-out infinite;
  z-index:20;
}
.lid-top::after{
  content:'';
  position:absolute;
  bottom:0;left:8%;width:84%;height:16px;
  background:repeating-linear-gradient(90deg,#07010f 0px 3px,transparent 3px 8px);
  border-radius:0 0 50% 50%;
}
.lid-bottom{
  position:absolute;inset:0;border-radius:50%;
  background:radial-gradient(ellipse at 50% 100%, #12023a 0%, #07010f 100%);
  clip-path:ellipse(50% 50% at 50% 100%);
  transform-origin:50% 100%;
  transform:scaleY(0);
  animation:blink-bottom 6s ease-in-out infinite;
  z-index:20;
}
@keyframes blink-top{0%,7%{transform:scaleY(0)}10%,13%{transform:scaleY(1)}16%,100%{transform:scaleY(0)}}
@keyframes blink-bottom{0%,7%{transform:scaleY(0)}10%,13%{transform:scaleY(1)}16%,100%{transform:scaleY(0)}}

.rays{position:absolute;inset:0;border-radius:50%;animation:spin-slow 50s linear infinite;z-index:-1;pointer-events:none}
.ray{
  position:absolute;top:50%;left:50%;
  width:1.5px;height:160px;
  background:linear-gradient(to bottom, rgba(200,168,48,0.28), transparent 80%);
  transform-origin:top center;margin-left:-0.75px;
}

.burst-ring{position:absolute;inset:-40px;border-radius:50%;animation:spin-slow 35s linear infinite}
.burst-tri{
  position:absolute;width:0;height:0;
  border-left:8px solid transparent;border-right:8px solid transparent;
  border-bottom:20px solid;
  transform-origin:8px 180px;
}
.burst-tri:nth-child(odd){border-bottom-color:#c8a830;opacity:0.9}
.burst-tri:nth-child(even){border-bottom-color:#8a6010;opacity:0.55}

.orbit-outer{position:absolute;inset:-24px;border-radius:50%;animation:spin-rev 22s linear infinite;transform-style:preserve-3d}
.orbit-inner{position:absolute;inset:-10px;border-radius:50%;animation:spin-slow 13s linear infinite;transform-style:preserve-3d}
.orb{
  position:absolute;border-radius:50%;
  box-shadow:inset -2px -2px 4px rgba(0,0,0,0.5),inset 1px 1px 3px rgba(255,255,255,0.35);
}

.corner-eye{
  position:absolute;width:14px;height:24px;
  background:radial-gradient(ellipse at 40% 30%, #2550c8 0%, #0a1e7a 100%);
  border-radius:50% 50% 60% 60%/40% 40% 60% 60%;
  box-shadow:inset -1px -2px 4px rgba(0,0,0,0.5),0 2px 6px rgba(0,0,0,0.4);
}
.corner-eye::after{
  content:'';position:absolute;
  top:4px;left:50%;transform:translateX(-50%);
  width:6px;height:6px;border-radius:50%;
  background:radial-gradient(circle at 35% 35%, #f0e8d0 0%, #c8b890 100%);
}
.ce-tl{top:-32px;left:-32px;transform:rotate(-45deg)}
.ce-tr{top:-32px;right:-32px;transform:rotate(45deg)}
.ce-bl{bottom:-32px;left:-32px;transform:rotate(-135deg)}
.ce-br{bottom:-32px;right:-32px;transform:rotate(135deg)}

.teardrop{
  position:absolute;bottom:-46px;left:50%;transform:translateX(-50%);
  width:24px;height:40px;
  background:radial-gradient(ellipse at 38% 30%, #2550c8 0%, #0e267a 60%, #07154a 100%);
  border-radius:50% 50% 60% 60%/40% 40% 60% 60%;
  box-shadow:inset -2px -3px 7px rgba(0,0,0,0.55),0 4px 12px rgba(0,0,0,0.5);
}
.teardrop::after{
  content:'';position:absolute;
  top:7px;left:50%;transform:translateX(-50%);
  width:10px;height:10px;border-radius:50%;
  background:radial-gradient(circle at 35% 35%, #fce080 0%, #b07c10 100%);
}

.chain{
  display:flex;flex-direction:column;align-items:center;gap:3px;
  margin-bottom:8px;
}
.link{
  width:14px;height:9px;border-radius:50%;
  border:2.5px solid #a07818;
  background:linear-gradient(135deg, #d4b030 0%, #7a5a0e 100%);
  box-shadow:0 1px 3px rgba(0,0,0,0.5);
}

.particles{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.particle{
  position:absolute;border-radius:50%;
  width:var(--sz,3px);height:var(--sz,3px);
  animation:float-up var(--dur,8s) ease-in-out infinite var(--delay,0s);
  left:var(--left,50%);bottom:0;
}
@keyframes float-up{
  0%{transform:translateY(0) translateX(0) scale(1);opacity:var(--op,.5)}
  50%{transform:translateY(-180px) translateX(var(--dx,10px)) scale(0.8);opacity:.8}
  100%{transform:translateY(-360px) translateX(calc(var(--dx,10px)*2)) scale(0.4);opacity:0}
}

@keyframes spin-slow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes spin-rev{from{transform:rotate(0deg)}to{transform:rotate(-360deg)}}
</style>
</head>
<body>
<div class="stage" id="stage">
  <div class="stars" id="stars"></div>
  <div class="particles" id="particles"></div>
  <div class="halo"></div>

  <div class="chain">
    <div class="link"></div>
    <div class="link"></div>
    <div class="link"></div>
  </div>

  <div class="eye-3d" id="eye3d">
    <div class="eye-system">

      <div class="rays" id="rays"></div>
      <div class="burst-ring" id="burst"></div>
      <div class="orbit-outer" id="orbitOuter"></div>

      <div class="ring-1"></div>
      <div class="ring-filigree"></div>
      <div class="ring-2"></div>
      <div class="ring-pattern"></div>
      <div class="ring-3"></div>
      <div class="ring-4"></div>
      <div class="ring-5"></div>
      <div class="pupil"></div>

      <div class="orbit-inner" id="orbitInner"></div>

      <div class="lid-top"></div>
      <div class="lid-bottom"></div>

      <div class="corner-eye ce-tl"></div>
      <div class="corner-eye ce-tr"></div>
      <div class="corner-eye ce-bl"></div>
      <div class="corner-eye ce-br"></div>

      <div class="teardrop"></div>
    </div>
  </div>
</div>

<script>
(function(){
  const starsEl = document.getElementById('stars');
  for(let i=0;i<80;i++){
    const s=document.createElement('div');
    s.className='star';
    const sz=Math.random()*2+0.5;
    s.style.cssText=`width:${sz}px;height:${sz}px;left:${Math.random()*100}%;top:${Math.random()*100}%;--d:${2+Math.random()*4}s;--dl:${Math.random()*4}s;--op:${0.15+Math.random()*0.55}`;
    starsEl.appendChild(s);
  }

  const particlesEl = document.getElementById('particles');
  for(let i=0;i<18;i++){
    const p=document.createElement('div');
    p.className='particle';
    const sz=Math.random()*3+1.5;
    const isBlue=Math.random()>0.5;
    const col=isBlue?`rgba(80,140,255,${0.3+Math.random()*0.4})`:`rgba(200,168,48,${0.3+Math.random()*0.4})`;
    p.style.cssText=`width:${sz}px;height:${sz}px;background:${col};left:${30+Math.random()*40}%;--dur:${5+Math.random()*8}s;--delay:${Math.random()*6}s;--dx:${(Math.random()-0.5)*30}px;--op:${0.3+Math.random()*0.4}`;
    particlesEl.appendChild(p);
  }

  const raysEl = document.getElementById('rays');
  for(let i=0;i<24;i++){
    const r=document.createElement('div');
    r.className='ray';
    r.style.transform=`rotate(${i*15}deg)`;
    raysEl.appendChild(r);
  }

  const burstEl = document.getElementById('burst');
  for(let i=0;i<24;i++){
    const t=document.createElement('div');
    t.className='burst-tri';
    t.style.transform=`rotate(${i*15}deg)`;
    burstEl.appendChild(t);
  }

  const outerEl = document.getElementById('orbitOuter');
  const outerR=154;
  for(let i=0;i<15;i++){
    const b=document.createElement('div');
    b.className='orb';
    const big=i%2===0;
    const sz=big?10:6;
    const col=big?'radial-gradient(circle at 35% 30%, #c8d8f8 0%, #6090d0 100%)':'radial-gradient(circle at 35% 30%, #f0e8d0 0%, #a89060 100%)';
    const angle=i*(360/15);
    const rad=angle*Math.PI/180;
    const cx=140+outerR*Math.sin(rad)-sz/2;
    const cy=140-outerR*Math.cos(rad)-sz/2;
    b.style.cssText=`width:${sz}px;height:${sz}px;background:${col};left:${cx}px;top:${cy}px;`;
    outerEl.appendChild(b);
  }

  const innerEl = document.getElementById('orbitInner');
  const innerR=148;
  for(let i=0;i<12;i++){
    const b=document.createElement('div');
    b.className='orb';
    const big=i%2===0;
    const sz=big?8:5;
    const col=big?'radial-gradient(circle at 35% 30%, #fce080 0%, #a07010 100%)':'radial-gradient(circle at 35% 30%, #ffe8a0 0%, #c09020 100%)';
    const angle=i*(360/12);
    const rad=angle*Math.PI/180;
    const cx=140+innerR*Math.sin(rad)-sz/2;
    const cy=140-innerR*Math.cos(rad)-sz/2;
    b.style.cssText=`width:${sz}px;height:${sz}px;background:${col};left:${cx}px;top:${cy}px;`;
    innerEl.appendChild(b);
  }

  const eye3d = document.getElementById('eye3d');
  const stage = document.getElementById('stage');
  let animating = true;

  stage.addEventListener('mousemove', e=>{
    animating = false;
    eye3d.style.animation = 'none';
    const rect=stage.getBoundingClientRect();
    const cx=rect.left+rect.width/2;
    const cy=rect.top+rect.height/2;
    const dx=(e.clientX-cx)/rect.width;
    const dy=(e.clientY-cy)/rect.height;
    eye3d.style.transform=`rotateX(${-dy*22}deg) rotateY(${dx*26}deg)`;
  });
  stage.addEventListener('mouseleave', ()=>{
    eye3d.style.animation = 'eye-float 7s ease-in-out infinite, eye-tilt 10s ease-in-out infinite';
    eye3d.style.transform = '';
    animating = true;
  });
})();
</script>
</body>
</html>
```

### Detailed Analysis of the CSS Architecture

Creating these intricate designs using nothing but CSS requires layering multiple techniques. Let us dive deeper into the specific mechanisms that make these animations work.

#### Complex Gradients and Shadows

To create depth without relying on WebGL or 3D models we layer multiple `box-shadow` definitions.

```css
.ring-1 {
  background: radial-gradient(ellipse at 35% 30%, #2550c8 0%, #0e267a 60%, #08155a 100%);
  box-shadow:
    inset -8px -10px 24px rgba(0,0,0,0.6),
    inset 6px 8px 18px rgba(100,140,255,0.25),
    0 0 40px 6px rgba(30,60,200,0.45),
    0 12px 30px rgba(0,0,0,0.7);
}
```

By combining inset shadows to simulate bevelled edges and outer drop shadows for glowing auras we can achieve a highly realistic glass-like material. We also offset the `radial-gradient` origin to `35% 30%` which simulates a fixed light source hitting the curved surface. This directional light gives the otherwise flat HTML elements a convincing sense of volume.

#### Procedural Textures

Instead of loading texture images we use `repeating-conic-gradient` to create filigree patterns mathematically.

```css
.ring-filigree {
  background:
    repeating-conic-gradient(#d4b030 0deg 5deg, #7a5c0e 5deg 10deg),
    radial-gradient(ellipse at 35% 28%, #fce080 0%, #a07818 60%, #5a3e04 100%);
  background-blend-mode: multiply;
}
```

By using `background-blend-mode: multiply` we can combine the repeating rigid stripes of the conic gradient with the smooth lighting of the radial gradient resulting in a textured ring that still responds to the simulated environmental lighting. This keeps the file size incredibly small while maintaining infinite resolution.

#### Eyelid Blinking Animation

To create the organic blinking effect we use CSS `clip-path` and scale transforms.

```css
.lid-top {
  clip-path: ellipse(50% 50% at 50% 0%);
  transform-origin: 50% 0%;
  animation: blink-top 6s ease-in-out infinite;
}

@keyframes blink-top {
  0%, 7% { transform: scaleY(0) }
  10%, 13% { transform: scaleY(1) }
  16%, 100% { transform: scaleY(0) }
}
```

The `transform-origin` ensures the eyelid scales down from the top edge acting like a physical curtain dropping over the eye. The keyframe percentages are kept tight around the 10% mark to make the blink fast and natural while leaving the eye open for the majority of the cycle. By using an ellipse for the `clip-path` the eyelid curves naturally over the spherical eye instead of dropping down as a flat straight line.
