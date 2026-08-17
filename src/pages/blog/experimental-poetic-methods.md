---
layout: ../../layouts/BlogLayout.astro
title: "Experimental Poetic Methods"
description: "A digital replication of the Burroughs cut-up technique, utilising code to rearrange text and uncover meaning."
order: 7
---

# Experimental Poetic Methods


In the 1950s and 1960s writers like William S. Burroughs and Brion Gysin popularised the cut-up technique. This is an experimental poetic method where a written text is cut up and rearranged to create a new text. It is a form of chance operation that aims to subvert logical structures of language and uncover hidden meanings. Tristan Tzara had also used similar techniques during the Dadaist movement.

Today we can easily replicate these chance operations using code. I have built two distinct experiments that approach text generation and manipulation through different algorithms.

### The Cut-Up Machine

The first tool is a direct digital translation of the Burroughs cut-up technique. It allows you to paste in any text and randomly shuffle it by words, phrases or lines. It also includes a fold-in technique which merges lines of text together.

<div style="width: 100%; height: 750px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/blog-demos/the-cut-up-machine.html" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

In this implementation I focused on a tactile user experience. The interface provides visual feedback when the scissors cut the text. The logic relies on simple array shuffling algorithms combined with basic string splitting methods.

### The Cut-Up Machine Code

Below is the complete HTML, CSS and JavaScript used to run the Cut-Up Machine in the browser. It operates entirely without external libraries, relying on simple JavaScript to split strings and shuffle arrays.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Cut Up Machine</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Special+Elite&family=DM+Mono:ital,wght@0,300;0,400;1,300&display=swap" rel="stylesheet">
    <style>
        :root {
            --color-text-primary: #e8e6e3;
            --color-text-secondary: #b0ada8;
            --color-text-tertiary: #7a7672;
            --color-background-primary: #121212;
            --color-background-secondary: #1e1e1e;
            --color-border-primary: #e8e6e3;
            --color-border-secondary: #3a3a3a;
            --color-border-tertiary: #2a2a2a;
            --color-border-danger: #e05555;
            --border-radius-md: 8px;
        }

        *,
        *::before,
        *::after {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            padding: 2rem;
            background: var(--color-background-primary);
            display: flex;
            justify-content: center;
            align-items: flex-start;
            min-height: 100vh;
        }

        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        .cut-wrap {
            font-family: 'DM Mono', monospace;
            max-width: 680px;
            width: 100%;
            padding: 2rem 0;
        }

        .cut-title {
            font-family: 'Special Elite', cursive;
            font-size: 28px;
            letter-spacing: 0.04em;
            color: var(--color-text-primary);
            margin: 0 0 0.25rem;
        }

        .cut-sub {
            font-size: 12px;
            color: var(--color-text-tertiary);
            letter-spacing: 0.1em;
            text-transform: uppercase;
            margin: 0 0 2rem;
        }

        .cut-label {
            font-size: 11px;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--color-text-tertiary);
            margin-bottom: 6px;
        }

        textarea {
            width: 100%;
            box-sizing: border-box;
            min-height: 140px;
            font-family: 'DM Mono', monospace;
            font-size: 14px;
            line-height: 1.6;
            padding: 12px 14px;
            border: 0.5px solid var(--color-border-secondary);
            border-radius: var(--border-radius-md);
            background: var(--color-background-secondary);
            color: var(--color-text-primary);
            resize: vertical;
            outline: none;
            transition: border-color 0.15s;
        }

        textarea:focus {
            border-color: var(--color-border-primary);
        }

        textarea::placeholder {
            color: var(--color-text-tertiary);
        }

        .controls {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            align-items: center;
            margin: 1rem 0;
        }

        .mode-group {
            display: flex;
            gap: 6px;
            flex-wrap: wrap;
        }

        .mode-btn {
            font-family: 'DM Mono', monospace;
            font-size: 11px;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            padding: 5px 12px;
            border: 0.5px solid var(--color-border-secondary);
            border-radius: 99px;
            background: transparent;
            color: var(--color-text-secondary);
            cursor: pointer;
            transition: all 0.15s;
        }

        .mode-btn:hover {
            background: var(--color-background-secondary);
            color: var(--color-text-primary);
        }

        .mode-btn.active {
            background: var(--color-text-primary);
            color: var(--color-background-primary);
            border-color: var(--color-text-primary);
        }

        .cut-btn {
            font-family: 'Special Elite', cursive;
            font-size: 15px;
            letter-spacing: 0.06em;
            padding: 8px 28px;
            background: var(--color-text-primary);
            color: var(--color-background-primary);
            border: none;
            border-radius: var(--border-radius-md);
            cursor: pointer;
            transition: opacity 0.15s, transform 0.1s;
            margin-left: auto;
        }

        .cut-btn:hover {
            opacity: 0.85;
        }

        .cut-btn:active {
            transform: scale(0.97);
        }

        .output-area {
            position: relative;
            margin-top: 1.5rem;
            min-height: 60px;
        }

        .output-box {
            font-family: 'Special Elite', cursive;
            font-size: 15px;
            line-height: 1.85;
            letter-spacing: 0.02em;
            padding: 18px 20px;
            border: 0.5px solid var(--color-border-tertiary);
            border-radius: var(--border-radius-md);
            background: var(--color-background-secondary);
            color: var(--color-text-primary);
            white-space: pre-wrap;
            word-break: break-word;
            min-height: 80px;
            transition: opacity 0.25s;
        }

        .output-box.empty {
            color: var(--color-text-tertiary);
            font-family: 'DM Mono', monospace;
            font-size: 13px;
            font-style: italic;
        }

        .output-actions {
            display: flex;
            gap: 8px;
            margin-top: 10px;
            justify-content: flex-end;
        }

        .action-btn {
            font-family: 'DM Mono', monospace;
            font-size: 11px;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            padding: 5px 14px;
            border: 0.5px solid var(--color-border-secondary);
            border-radius: 99px;
            background: transparent;
            color: var(--color-text-secondary);
            cursor: pointer;
            transition: all 0.15s;
            display: flex;
            align-items: center;
            gap: 5px;
        }

        .action-btn:hover {
            background: var(--color-background-secondary);
            color: var(--color-text-primary);
        }

        .intensity-row {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 11px;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--color-text-tertiary);
        }

        .intensity-row input[type=range] {
            width: 90px;
            accent-color: var(--color-text-primary);
        }

        .intensity-val {
            font-weight: 500;
            color: var(--color-text-secondary);
            min-width: 24px;
        }

        .scissor-anim {
            display: inline-block;
            transition: transform 0.3s;
        }

        .cutting .scissor-anim {
            animation: snip 0.35s ease;
        }

        @keyframes snip {
            0% {
                transform: rotate(0deg) scale(1);
            }
            40% {
                transform: rotate(-20deg) scale(1.15);
            }
            70% {
                transform: rotate(10deg) scale(0.9);
            }
            100% {
                transform: rotate(0deg) scale(1);
            }
        }

        .tag-cloud {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-top: 12px;
        }

        .word-tag {
            font-family: 'DM Mono', monospace;
            font-size: 12px;
            padding: 3px 10px;
            border: 0.5px solid var(--color-border-tertiary);
            border-radius: 99px;
            background: var(--color-background-primary);
            color: var(--color-text-secondary);
            cursor: pointer;
            transition: all 0.15s;
            user-select: none;
        }

        .word-tag:hover {
            background: var(--color-background-secondary);
            color: var(--color-text-primary);
            border-color: var(--color-border-secondary);
        }

        .word-tag.selected {
            background: var(--color-text-primary);
            color: var(--color-background-primary);
            border-color: var(--color-text-primary);
        }

        .divider {
            border: none;
            border-top: 0.5px solid var(--color-border-tertiary);
            margin: 1.5rem 0;
        }

        .history-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
        }

        .history-label {
            font-size: 11px;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: var(--color-text-tertiary);
        }

        .history-clear {
            font-size: 11px;
            color: var(--color-text-tertiary);
            cursor: pointer;
            background: none;
            border: none;
            font-family: 'DM Mono', monospace;
            letter-spacing: 0.06em;
            padding: 0;
        }

        .history-clear:hover {
            color: var(--color-text-secondary);
        }

        .history-item {
            font-family: 'Special Elite', cursive;
            font-size: 13px;
            color: var(--color-text-secondary);
            line-height: 1.6;
            padding: 8px 12px;
            border-left: 2px solid var(--color-border-tertiary);
            margin-bottom: 8px;
            cursor: pointer;
            transition: border-color 0.15s, color 0.15s;
        }

        .history-item:hover {
            border-color: var(--color-border-primary);
            color: var(--color-text-primary);
        }

        /* Custom white-on-black scrollbar styling */
        html {
            scrollbar-color: #b0ada8 #1a1a1a;
            scrollbar-width: thin;
        }

        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }

        ::-webkit-scrollbar-track {
            background: #1a1a1a;
            border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb {
            background: #b0ada8;
            border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
            background: #e8e6e3;
        }

        ::-webkit-scrollbar-corner {
            background: #1a1a1a;
        }
    </style>
</head>
<body>
    <div class="cut-wrap">
        <h2 class="sr-only">Cut-Up Machine — randomise and rearrange text in the style of Burroughs and Tzara</h2>
        <p class="cut-title"><span class="scissor-anim" id="scissorIcon">✂</span> The Cut-Up Machine</p>
        <p class="cut-sub">Burroughs · Gysin · Tzara — chance operations on language</p>

        <div class="cut-label">Your text</div>
        <textarea id="inputText" placeholder="Paste or type any text here — a poem, a paragraph, a letter, a dream…"></textarea>

        <div class="controls">
            <div>
                <div class="cut-label" style="margin-bottom:4px;">Mode</div>
                <div class="mode-group">
                    <button class="mode-btn active" data-mode="words">Words</button>
                    <button class="mode-btn" data-mode="phrases">Phrases</button>
                    <button class="mode-btn" data-mode="lines">Lines</button>
                    <button class="mode-btn" data-mode="fold">Fold-in</button>
                </div>
            </div>
            <div class="intensity-row" style="margin-top:18px;">
                <span>Chaos</span>
                <input type="range" id="intensity" min="0" max="100" value="70" step="1">
                <span class="intensity-val" id="intensityVal">70</span>
            </div>
            <button class="cut-btn" id="cutBtn" onclick="doCutUp()">Cut Up ✂</button>
        </div>

        <div class="output-area">
            <div class="cut-label">Result</div>
            <div class="output-box empty" id="outputBox">Your cut-up will appear here…</div>
            <div class="output-actions" id="outputActions" style="display:none;">
                <button class="action-btn" onclick="copyOutput()"><i class="ti ti-copy" aria-hidden="true"></i> Copy</button>
                <button class="action-btn" onclick="doCutUp()"><i class="ti ti-refresh" aria-hidden="true"></i> Re-cut</button>
                <button class="action-btn" onclick="useAsInput()"><i class="ti ti-arrow-down" aria-hidden="true"></i> Use as input</button>
            </div>
        </div>

        <div id="wordPickSection" style="display:none;">
            <hr class="divider">
            <div class="cut-label">Pick your fragments <span style="font-weight:400;text-transform:none;letter-spacing:0;font-size:12px;color:var(--color-text-tertiary);">(click to select, then re-cut)</span></div>
            <div class="tag-cloud" id="tagCloud"></div>
            <div style="margin-top:10px;display:flex;gap:8px;">
                <button class="action-btn" onclick="selectAll()">Select all</button>
                <button class="action-btn" onclick="selectNone()">Clear</button>
                <button class="action-btn" onclick="cutFromSelected()">Cut selected ✂</button>
            </div>
        </div>

        <div id="historySection" style="display:none;">
            <hr class="divider">
            <div class="history-row">
                <span class="history-label">History</span>
                <button class="history-clear" onclick="clearHistory()">Clear</button>
            </div>
            <div id="historyList"></div>
        </div>
    </div>

    <script>
        let mode = 'words';
        let history = [];
        let fragments = [];

        document.querySelectorAll('.mode-btn').forEach(b => {
            b.addEventListener('click', () => {
                document.querySelectorAll('.mode-btn').forEach(x => x.classList.remove('active'));
                b.classList.add('active');
                mode = b.dataset.mode;
                if (mode === 'fold') {
                    document.getElementById('wordPickSection').style.display = 'none';
                }
            });
        });

        document.getElementById('intensity').addEventListener('input', function() {
            document.getElementById('intensityVal').textContent = this.value;
        });

        function shuffle(arr, pct) {
            let a = arr.slice();
            let swaps = Math.floor((pct / 100) * a.length * 2);
            for (let i = 0; i < swaps; i++) {
                let x = Math.floor(Math.random() * a.length);
                let y = Math.floor(Math.random() * a.length);
                [a[x], a[y]] = [a[y], a[x]];
            }
            return a;
        }

        function getFragments(text, m) {
            if (m === 'words') {
                return text.split(/\s+/).filter(w => w.length > 0);
            } else if (m === 'phrases') {
                return text.split(/[,;.!?—]+/).map(s => s.trim()).filter(s => s.length > 0);
            } else if (m === 'lines') {
                return text.split(/\n+/).map(s => s.trim()).filter(s => s.length > 0);
            } else if (m === 'fold') {
                return null;
            }
        }

        function foldIn(text) {
            let lines = text.split(/\n/).filter(l => l.trim().length > 0);
            if (lines.length < 2) {
                let words = text.split(/\s+/).filter(w => w.length > 0);
                let half = Math.ceil(words.length / 2);
                let a = words.slice(0, half);
                let b = words.slice(half);
                let result = [];
                for (let i = 0; i < Math.max(a.length, b.length); i++) {
                    if (a[i]) result.push(a[i]);
                    if (b[i]) result.push(b[i]);
                }
                return result.join(' ');
            }
            let half = Math.ceil(lines.length / 2);
            let a = lines.slice(0, half);
            let b = lines.slice(half);
            let result = [];
            for (let i = 0; i < Math.max(a.length, b.length); i++) {
                let pa = a[i] ? a[i].trim().split(/\s+/) : [];
                let pb = b[i] ? b[i].trim().split(/\s+/) : [];
                let merged = [];
                for (let j = 0; j < Math.max(pa.length, pb.length); j++) {
                    if (pa[j]) merged.push(pa[j]);
                    if (pb[j]) merged.push(pb[j]);
                }
                result.push(merged.join(' '));
            }
            return result.join('\n');
        }

        function doCutUp() {
            const text = document.getElementById('inputText').value.trim();
            if (!text) {
                flashEmpty();
                return;
            }
            const pct = parseInt(document.getElementById('intensity').value);

            let result = '';
            if (mode === 'fold') {
                result = foldIn(text);
            } else {
                fragments = getFragments(text, mode);
                if (!fragments || fragments.length === 0) {
                    flashEmpty();
                    return;
                }
                let shuffled = shuffle(fragments, pct);
                if (mode === 'words') {
                    let lines = [];
                    let lineLen = 4 + Math.floor(Math.random() * 5);
                    for (let i = 0; i < shuffled.length; i += lineLen) {
                        lines.push(shuffled.slice(i, i + lineLen).join(' '));
                        lineLen = 4 + Math.floor(Math.random() * 5);
                    }
                    result = lines.join('\n');
                } else {
                    result = shuffled.join(mode === 'phrases' ? ', ' : '\n');
                }
                buildTagCloud(fragments);
            }

            animateScissors();
            showResult(result);
            addToHistory(result);
        }

        function animateScissors() {
            const btn = document.getElementById('cutBtn');
            btn.classList.add('cutting');
            document.getElementById('scissorIcon').parentElement.classList.add('cutting');
            setTimeout(() => {
                btn.classList.remove('cutting');
                document.getElementById('scissorIcon').parentElement && document.getElementById(
                    'scissorIcon').parentElement.classList.remove('cutting');
            }, 400);
        }

        function showResult(text) {
            const box = document.getElementById('outputBox');
            box.style.opacity = '0';
            setTimeout(() => {
                box.textContent = text;
                box.classList.remove('empty');
                box.style.opacity = '1';
                document.getElementById('outputActions').style.display = 'flex';
            }, 180);
        }

        function flashEmpty() {
            const ta = document.getElementById('inputText');
            ta.style.borderColor = 'var(--color-border-danger)';
            setTimeout(() => ta.style.borderColor = '', 600);
        }

        function buildTagCloud(frags) {
            if (mode === 'fold') return;
            const cloud = document.getElementById('tagCloud');
            const section = document.getElementById('wordPickSection');
            cloud.innerHTML = '';
            let unique = [...new Set(frags)].slice(0, 60);
            unique.forEach(w => {
                const tag = document.createElement('span');
                tag.className = 'word-tag selected';
                tag.textContent = w;
                tag.addEventListener('click', () => tag.classList.toggle('selected'));
                cloud.appendChild(tag);
            });
            section.style.display = '';
        }

        function selectAll() {
            document.querySelectorAll('.word-tag').forEach(t => t.classList.add('selected'));
        }

        function selectNone() {
            document.querySelectorAll('.word-tag').forEach(t => t.classList.remove('selected'));
        }

        function cutFromSelected() {
            const selected = [...document.querySelectorAll('.word-tag.selected')].map(t => t.textContent);
            if (selected.length === 0) return;
            const pct = parseInt(document.getElementById('intensity').value);
            let shuffled = shuffle(selected, pct);
            let lines = [];
            let lineLen = 4 + Math.floor(Math.random() * 5);
            for (let i = 0; i < shuffled.length; i += lineLen) {
                lines.push(shuffled.slice(i, i + lineLen).join(' '));
                lineLen = 4 + Math.floor(Math.random() * 5);
            }
            const result = lines.join('\n');
            animateScissors();
            showResult(result);
            addToHistory(result);
        }

        function copyOutput() {
            const text = document.getElementById('outputBox').textContent;
            if (navigator.clipboard) navigator.clipboard.writeText(text);
        }

        function useAsInput() {
            const text = document.getElementById('outputBox').textContent;
            document.getElementById('inputText').value = text;
            fragments = getFragments(text, mode);
            if (fragments) buildTagCloud(fragments);
        }

        function addToHistory(text) {
            history.unshift(text.slice(0, 120) + (text.length > 120 ? '…' : ''));
            if (history.length > 5) history.pop();
            renderHistory();
        }

        function renderHistory() {
            const section = document.getElementById('historySection');
            const list = document.getElementById('historyList');
            if (history.length === 0) {
                section.style.display = 'none';
                return;
            }
            section.style.display = '';
            list.innerHTML = '';
            history.forEach((h, i) => {
                const div = document.createElement('div');
                div.className = 'history-item';
                div.textContent = h;
                div.title = 'Click to restore';
                div.addEventListener('click', () => {
                    document.getElementById('outputBox').textContent = history[i];
                    document.getElementById('outputBox').classList.remove('empty');
                    document.getElementById('outputActions').style.display = 'flex';
                });
                list.appendChild(div);
            });
        }

        function clearHistory() {
            history = [];
            renderHistory();
        }
    </script>
</body>
</html>
```

### Text Mixer

The second tool takes a more algorithmic approach to text generation by using character n-grams and Markov chains. While the Cut-Up Machine simply rearranges existing text fragments the Text Mixer analyses the probability of characters or words following one another to generate entirely new sentences.

<div style="width: 100%; height: 750px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/blog-demos/text-mixer.html" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

This tool also includes a cento mode. A cento is a poetic form composed entirely of lines from other poems. The algorithm shuffles full lines to create unexpected juxtapositions.

### Similarities and Technical Approach

Both tools share a similar aesthetic and technical foundation. They are built as single HTML files without external dependencies. They use the same colour palette, typography and layout structure to ensure visual consistency.

Under the hood both rely heavily on JavaScript array manipulation. The core difference lies in how they process the input. The Cut-Up Machine treats text as discrete blocks to be shuffled while the Text Mixer treats text as a dataset to train a simple generative model. Both serve as an excellent reminder that code can be used for creative and poetic exploration just as much as practical utility.

### Text Mixer Code

Below is the complete code for the Text Mixer. It features more advanced logic for generating n-grams and constructing Markov chains from the provided text.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Text Mixer — character n‑gram · Markov chain · cento</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Special+Elite&family=DM+Mono:ital,wght@0,300;0,400;1,300&display=swap" rel="stylesheet">
    <style>
        :root {
            --color-text-primary: #e8e6e3;
            --color-text-secondary: #b0ada8;
            --color-text-tertiary: #7a7672;
            --color-background-primary: #121212;
            --color-background-secondary: #1e1e1e;
            --color-border-primary: #e8e6e3;
            --color-border-secondary: #3a3a3a;
            --color-border-tertiary: #2a2a2a;
            --color-border-danger: #e05555;
            --border-radius-md: 8px;
        }

        *,
        *::before,
        *::after {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            padding: 2rem;
            background: var(--color-background-primary);
            display: flex;
            justify-content: center;
            align-items: flex-start;
            min-height: 100vh;
        }

        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        .mixer-wrap {
            font-family: 'DM Mono', monospace;
            max-width: 720px;
            width: 100%;
            padding: 2rem 0;
        }

        .mixer-title {
            font-family: 'Special Elite', cursive;
            font-size: 28px;
            letter-spacing: 0.04em;
            color: var(--color-text-primary);
            margin: 0 0 0.25rem;
        }

        .mixer-sub {
            font-size: 12px;
            color: var(--color-text-tertiary);
            letter-spacing: 0.1em;
            text-transform: uppercase;
            margin: 0 0 2rem;
        }

        .mixer-label {
            font-size: 11px;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--color-text-tertiary);
            margin-bottom: 6px;
        }

        textarea {
            width: 100%;
            box-sizing: border-box;
            min-height: 140px;
            font-family: 'DM Mono', monospace;
            font-size: 14px;
            line-height: 1.6;
            padding: 12px 14px;
            border: 0.5px solid var(--color-border-secondary);
            border-radius: var(--border-radius-md);
            background: var(--color-background-secondary);
            color: var(--color-text-primary);
            resize: vertical;
            outline: none;
            transition: border-color 0.15s;
        }

        textarea:focus {
            border-color: var(--color-border-primary);
        }

        textarea::placeholder {
            color: var(--color-text-tertiary);
        }

        .controls {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            align-items: center;
            margin: 1rem 0;
        }

        .mode-group {
            display: flex;
            gap: 6px;
            flex-wrap: wrap;
        }

        .mode-btn {
            font-family: 'DM Mono', monospace;
            font-size: 11px;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            padding: 5px 12px;
            border: 0.5px solid var(--color-border-secondary);
            border-radius: 99px;
            background: transparent;
            color: var(--color-text-secondary);
            cursor: pointer;
            transition: all 0.15s;
        }

        .mode-btn:hover {
            background: var(--color-background-secondary);
            color: var(--color-text-primary);
        }

        .mode-btn.active {
            background: var(--color-text-primary);
            color: var(--color-background-primary);
            border-color: var(--color-text-primary);
        }

        .mix-btn {
            font-family: 'Special Elite', cursive;
            font-size: 15px;
            letter-spacing: 0.06em;
            padding: 8px 28px;
            background: var(--color-text-primary);
            color: var(--color-background-primary);
            border: none;
            border-radius: var(--border-radius-md);
            cursor: pointer;
            transition: opacity 0.15s, transform 0.1s;
            margin-left: auto;
        }

        .mix-btn:hover {
            opacity: 0.85;
        }

        .mix-btn:active {
            transform: scale(0.97);
        }

        .param-row {
            display: flex;
            flex-wrap: wrap;
            gap: 16px;
            align-items: center;
            margin-top: 8px;
        }

        .param-group {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 11px;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--color-text-tertiary);
        }

        .param-group input[type=range] {
            width: 70px;
            accent-color: var(--color-text-primary);
        }

        .param-group input[type=number] {
            width: 50px;
            background: var(--color-background-secondary);
            border: 0.5px solid var(--color-border-secondary);
            border-radius: 4px;
            color: var(--color-text-primary);
            font-family: 'DM Mono', monospace;
            font-size: 12px;
            padding: 2px 6px;
            text-align: center;
            outline: none;
        }

        .param-group input[type=number]:focus {
            border-color: var(--color-border-primary);
        }

        .param-val {
            font-weight: 500;
            color: var(--color-text-secondary);
            min-width: 24px;
        }

        .output-area {
            position: relative;
            margin-top: 1.5rem;
            min-height: 60px;
        }

        .output-box {
            font-family: 'Special Elite', cursive;
            font-size: 15px;
            line-height: 1.85;
            letter-spacing: 0.02em;
            padding: 18px 20px;
            border: 0.5px solid var(--color-border-tertiary);
            border-radius: var(--border-radius-md);
            background: var(--color-background-secondary);
            color: var(--color-text-primary);
            white-space: pre-wrap;
            word-break: break-word;
            min-height: 80px;
            transition: opacity 0.25s;
        }

        .output-box.empty {
            color: var(--color-text-tertiary);
            font-family: 'DM Mono', monospace;
            font-size: 13px;
            font-style: italic;
        }

        .output-actions {
            display: flex;
            gap: 8px;
            margin-top: 10px;
            justify-content: flex-end;
        }

        .action-btn {
            font-family: 'DM Mono', monospace;
            font-size: 11px;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            padding: 5px 14px;
            border: 0.5px solid var(--color-border-secondary);
            border-radius: 99px;
            background: transparent;
            color: var(--color-text-secondary);
            cursor: pointer;
            transition: all 0.15s;
            display: flex;
            align-items: center;
            gap: 5px;
        }

        .action-btn:hover {
            background: var(--color-background-secondary);
            color: var(--color-text-primary);
        }

        .divider {
            border: none;
            border-top: 0.5px solid var(--color-border-tertiary);
            margin: 1.5rem 0;
        }

        .history-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
        }

        .history-label {
            font-size: 11px;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: var(--color-text-tertiary);
        }

        .history-clear {
            font-size: 11px;
            color: var(--color-text-tertiary);
            cursor: pointer;
            background: none;
            border: none;
            font-family: 'DM Mono', monospace;
            letter-spacing: 0.06em;
            padding: 0;
        }

        .history-clear:hover {
            color: var(--color-text-secondary);
        }

        .history-item {
            font-family: 'Special Elite', cursive;
            font-size: 13px;
            color: var(--color-text-secondary);
            line-height: 1.6;
            padding: 8px 12px;
            border-left: 2px solid var(--color-border-tertiary);
            margin-bottom: 8px;
            cursor: pointer;
            transition: border-color 0.15s, color 0.15s;
        }

        .history-item:hover {
            border-color: var(--color-border-primary);
            color: var(--color-text-primary);
        }

        .advanced-section {
            display: none;
            margin-top: 12px;
        }

        .advanced-section.visible {
            display: block;
        }

        html {
            scrollbar-color: #b0ada8 #1a1a1a;
            scrollbar-width: thin;
        }

        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }

        ::-webkit-scrollbar-track {
            background: #1a1a1a;
            border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb {
            background: #b0ada8;
            border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
            background: #e8e6e3;
        }

        ::-webkit-scrollbar-corner {
            background: #1a1a1a;
        }

        .toggle-options {
            font-family: 'DM Mono', monospace;
            font-size: 11px;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--color-text-tertiary);
            background: none;
            border: none;
            cursor: pointer;
            padding: 0;
            text-decoration: underline;
            text-underline-offset: 4px;
            margin-left: 8px;
        }

        .toggle-options:hover {
            color: var(--color-text-secondary);
        }
    </style>
</head>
<body>
    <div class="mixer-wrap">
        <h2 class="sr-only">Text Mixer — character n‑gram, Markov chain, cento, and more</h2>
        <p class="mixer-title"><span id="mixerIcon">⚗</span> Text Mixer</p>
        <p class="mixer-sub">Character n‑gram · Markov chain · Cento · line & word shuffle</p>

        <div class="mixer-label">Your text</div>
        <textarea id="inputText" placeholder="Paste or type any text here — a paragraph, a poem, a letter, anything…"></textarea>

        <div class="controls">
            <div>
                <div class="mixer-label" style="margin-bottom:4px;">Algorithm</div>
                <div class="mode-group">
                    <button class="mode-btn active" data-mode="char-ngram">Char N‑gram</button>
                    <button class="mode-btn" data-mode="markov">Markov chain</button>
                    <button class="mode-btn" data-mode="cento">Cento</button>
                    <button class="mode-btn" data-mode="word-shuffle">Word shuffle</button>
                    <button class="mode-btn" data-mode="line-shuffle">Line shuffle</button>
                </div>
            </div>
            <button class="toggle-options" id="toggleOptions" onclick="toggleAdvanced()">Options ▾</button>
            <button class="mix-btn" id="mixBtn" onclick="doMix()">Mix it up ⚗</button>
        </div>

        <div class="advanced-section" id="advancedSection">
            <div class="param-row">
                <div class="param-group" id="ngramGroup">
                    <span>N‑gram size</span>
                    <input type="range" id="ngramSize" min="2" max="12" value="4" step="1">
                    <span class="param-val" id="ngramSizeVal">4</span>
                </div>
                <div class="param-group" id="outputLenGroup">
                    <span>Output length</span>
                    <input type="range" id="outputLen" min="50" max="2000" value="400" step="10">
                    <span class="param-val" id="outputLenVal">400</span>
                </div>
                <div class="param-group" id="randomnessGroup">
                    <span>Randomness</span>
                    <input type="range" id="randomness" min="0" max="100" value="60" step="1">
                    <span class="param-val" id="randomnessVal">60</span>
                </div>
            </div>
        </div>

        <div class="output-area">
            <div class="mixer-label">Result</div>
            <div class="output-box empty" id="outputBox">Your mixed text will appear here…</div>
            <div class="output-actions" id="outputActions" style="display:none;">
                <button class="action-btn" onclick="copyOutput()"><i class="ti ti-copy" aria-hidden="true"></i> Copy</button>
                <button class="action-btn" onclick="doMix()"><i class="ti ti-refresh" aria-hidden="true"></i> Re‑mix</button>
                <button class="action-btn" onclick="useAsInput()"><i class="ti ti-arrow-down" aria-hidden="true"></i> Use as input</button>
            </div>
        </div>

        <div id="historySection" style="display:none;">
            <hr class="divider">
            <div class="history-row">
                <span class="history-label">History</span>
                <button class="history-clear" onclick="clearHistory()">Clear</button>
            </div>
            <div id="historyList"></div>
        </div>
    </div>

    <script>
        let mode = 'char-ngram';
        let history = [];

        document.querySelectorAll('.mode-btn').forEach(b => {
            b.addEventListener('click', () => {
                document.querySelectorAll('.mode-btn').forEach(x => x.classList.remove('active'));
                b.classList.add('active');
                mode = b.dataset.mode;
                updateAdvancedVisibility();
            });
        });

        document.getElementById('ngramSize').addEventListener('input', function() {
            document.getElementById('ngramSizeVal').textContent = this.value;
        });
        document.getElementById('outputLen').addEventListener('input', function() {
            document.getElementById('outputLenVal').textContent = this.value;
        });
        document.getElementById('randomness').addEventListener('input', function() {
            document.getElementById('randomnessVal').textContent = this.value;
        });

        function updateAdvancedVisibility() {
            const ngramGroup = document.getElementById('ngramGroup');
            const outputLenGroup = document.getElementById('outputLenGroup');
            const randomnessGroup = document.getElementById('randomnessGroup');
            if (mode === 'char-ngram' || mode === 'markov') {
                ngramGroup.style.display = 'flex';
                outputLenGroup.style.display = 'flex';
                randomnessGroup.style.display = 'flex';
            } else if (mode === 'cento' || mode === 'word-shuffle' || mode === 'line-shuffle') {
                ngramGroup.style.display = 'none';
                outputLenGroup.style.display = 'none';
                randomnessGroup.style.display = 'flex';
            }
        }

        function toggleAdvanced() {
            const section = document.getElementById('advancedSection');
            const btn = document.getElementById('toggleOptions');
            section.classList.toggle('visible');
            btn.textContent = section.classList.contains('visible') ? 'Options ▴' : 'Options ▾';
            updateAdvancedVisibility();
        }

        function getWords(text) {
            return text.split(/\s+/).filter(w => w.length > 0);
        }

        function getLines(text) {
            return text.split(/\n+/).map(s => s.trim()).filter(s => s.length > 0);
        }

        function getSentences(text) {
            return text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 0);
        }

        function charNgram(text) {
            const n = parseInt(document.getElementById('ngramSize').value);
            const targetLen = parseInt(document.getElementById('outputLen').value);
            const randomness = parseInt(document.getElementById('randomness').value) / 100;
            if (text.length < n) return text;

            const map = {};
            for (let i = 0; i <= text.length - n; i++) {
                const key = text.substring(i, i + n);
                const nextChar = i + n < text.length ? text[i + n] : '';
                if (!map[key]) map[key] = [];
                if (nextChar) map[key].push(nextChar);
            }

            const keys = Object.keys(map);
            if (keys.length === 0) return text;

            let seed = keys[Math.floor(Math.random() * keys.length)];
            let result = seed;
            while (result.length < targetLen) {
                const lastN = result.substring(result.length - n);
                const candidates = map[lastN];
                if (!candidates || candidates.length === 0) {
                    const randomKey = keys[Math.floor(Math.random() * keys.length)];
                    result += randomKey;
                    continue;
                }
                if (Math.random() < randomness) {
                    result += candidates[Math.floor(Math.random() * candidates.length)];
                } else {
                    const mostCommon = candidates.sort((a, b) =>
                        candidates.filter(v => v === a).length - candidates.filter(v => v === b).length
                    ).pop();
                    result += mostCommon;
                }
            }
            return result;
        }

        function markovChain(text) {
            const n = parseInt(document.getElementById('ngramSize').value);
            const targetLen = parseInt(document.getElementById('outputLen').value);
            const randomness = parseInt(document.getElementById('randomness').value) / 100;
            const words = getWords(text);
            if (words.length < n) return words.join(' ');

            const map = {};
            for (let i = 0; i <= words.length - n; i++) {
                const key = words.slice(i, i + n).join(' ');
                const nextWord = i + n < words.length ? words[i + n] : '';
                if (!map[key]) map[key] = [];
                if (nextWord) map[key].push(nextWord);
            }

            const keys = Object.keys(map);
            if (keys.length === 0) return words.join(' ');

            let seed = keys[Math.floor(Math.random() * keys.length)];
            let resultWords = seed.split(' ');
            while (resultWords.length < targetLen / 5) {
                const lastN = resultWords.slice(-n).join(' ');
                const candidates = map[lastN];
                if (!candidates || candidates.length === 0) {
                    const randomKey = keys[Math.floor(Math.random() * keys.length)];
                    resultWords = resultWords.concat(randomKey.split(' '));
                    continue;
                }
                if (Math.random() < randomness) {
                    resultWords.push(candidates[Math.floor(Math.random() * candidates.length)]);
                } else {
                    const mostCommon = candidates.sort((a, b) =>
                        candidates.filter(v => v === a).length - candidates.filter(v => v === b).length
                    ).pop();
                    resultWords.push(mostCommon);
                }
            }
            return resultWords.join(' ');
        }

        function cento(text) {
            const randomness = parseInt(document.getElementById('randomness').value) / 100;
            const lines = getLines(text);
            if (lines.length === 0) return text;
            let shuffled = lines.slice();
            let swaps = Math.floor(randomness * lines.length * 2);
            for (let i = 0; i < swaps; i++) {
                let x = Math.floor(Math.random() * shuffled.length);
                let y = Math.floor(Math.random() * shuffled.length);
                [shuffled[x], shuffled[y]] = [shuffled[y], shuffled[x]];
            }
            return shuffled.join('\n');
        }

        function wordShuffle(text) {
            const randomness = parseInt(document.getElementById('randomness').value) / 100;
            const words = getWords(text);
            if (words.length === 0) return text;
            let shuffled = words.slice();
            let swaps = Math.floor(randomness * words.length * 2);
            for (let i = 0; i < swaps; i++) {
                let x = Math.floor(Math.random() * shuffled.length);
                let y = Math.floor(Math.random() * shuffled.length);
                [shuffled[x], shuffled[y]] = [shuffled[y], shuffled[x]];
            }
            let result = [];
            let lineLen = 4 + Math.floor(Math.random() * 6);
            for (let i = 0; i < shuffled.length; i += lineLen) {
                result.push(shuffled.slice(i, i + lineLen).join(' '));
                lineLen = 4 + Math.floor(Math.random() * 6);
            }
            return result.join('\n');
        }

        function lineShuffle(text) {
            const randomness = parseInt(document.getElementById('randomness').value) / 100;
            const lines = getLines(text);
            if (lines.length === 0) return text;
            let shuffled = lines.slice();
            let swaps = Math.floor(randomness * lines.length * 2);
            for (let i = 0; i < swaps; i++) {
                let x = Math.floor(Math.random() * shuffled.length);
                let y = Math.floor(Math.random() * shuffled.length);
                [shuffled[x], shuffled[y]] = [shuffled[y], shuffled[x]];
            }
            return shuffled.join('\n');
        }

        function doMix() {
            const text = document.getElementById('inputText').value.trim();
            if (!text) {
                flashEmpty();
                return;
            }

            let result = '';
            switch (mode) {
                case 'char-ngram':
                    result = charNgram(text);
                    break;
                case 'markov':
                    result = markovChain(text);
                    break;
                case 'cento':
                    result = cento(text);
                    break;
                case 'word-shuffle':
                    result = wordShuffle(text);
                    break;
                case 'line-shuffle':
                    result = lineShuffle(text);
                    break;
                default:
                    result = text;
            }

            animateMixer();
            showResult(result);
            addToHistory(result);
        }

        function animateMixer() {
            const btn = document.getElementById('mixBtn');
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => { btn.style.transform = ''; }, 200);
        }

        function showResult(text) {
            const box = document.getElementById('outputBox');
            box.style.opacity = '0';
            setTimeout(() => {
                box.textContent = text;
                box.classList.remove('empty');
                box.style.opacity = '1';
                document.getElementById('outputActions').style.display = 'flex';
            }, 180);
        }

        function flashEmpty() {
            const ta = document.getElementById('inputText');
            ta.style.borderColor = 'var(--color-border-danger)';
            setTimeout(() => ta.style.borderColor = '', 600);
        }

        function copyOutput() {
            const text = document.getElementById('outputBox').textContent;
            if (navigator.clipboard) navigator.clipboard.writeText(text);
        }

        function useAsInput() {
            const text = document.getElementById('outputBox').textContent;
            document.getElementById('inputText').value = text;
        }

        function addToHistory(text) {
            history.unshift(text.slice(0, 120) + (text.length > 120 ? '…' : ''));
            if (history.length > 5) history.pop();
            renderHistory();
        }

        function renderHistory() {
            const section = document.getElementById('historySection');
            const list = document.getElementById('historyList');
            if (history.length === 0) {
                section.style.display = 'none';
                return;
            }
            section.style.display = '';
            list.innerHTML = '';
            history.forEach((h, i) => {
                const div = document.createElement('div');
                div.className = 'history-item';
                div.textContent = h;
                div.title = 'Click to restore';
                div.addEventListener('click', () => {
                    document.getElementById('outputBox').textContent = history[i];
                    document.getElementById('outputBox').classList.remove('empty');
                    document.getElementById('outputActions').style.display = 'flex';
                });
                list.appendChild(div);
            });
        }

        function clearHistory() {
            history = [];
            renderHistory();
        }

        updateAdvancedVisibility();
    </script>
</body>
</html>
```
