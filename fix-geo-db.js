const fs = require('fs');
let html = fs.readFileSync('src/data/tools-geo-db.html', 'utf8');

const variables = `
        :root {
            color-scheme: light dark;
            --bg-color: transparent;
            --text-main: #ffffff;
            --text-muted: #aaaaaa;
            --text-subtle: #888888;
            
            --surface: transparent;
            --surface-raised: #111111;
            --surface-overlay: #222222;
            --surface-hover: #2a2a2a;
            --surface-active: #1a3a5f;
            
            --border: #333333;
            --border-light: #444444;
            
            --primary: #4a90e2;
            --primary-hover: #357ae8;
            
            --danger-bg: rgba(239, 68, 68, 0.1);
            --danger-border: rgba(239, 68, 68, 0.3);
            --danger-text: #fca5a5;
        }

        html:not(.dark) {
            --bg-color: transparent;
            --text-main: #111111;
            --text-muted: #555555;
            --text-subtle: #666666;
            
            --surface: transparent;
            --surface-raised: #f9f9f9;
            --surface-overlay: #ffffff;
            --surface-hover: #f0f0f0;
            --surface-active: #e6f0fa;
            
            --border: #cccccc;
            --border-light: #bbbbbb;
            
            --primary: #4a90e2;
            --primary-hover: #357ae8;
            
            --danger-bg: rgba(239, 68, 68, 0.1);
            --danger-border: rgba(239, 68, 68, 0.3);
            --danger-text: #dc2626;
        }
`;

// Insert variables after * { ... } block
html = html.replace(/(\* \{\s*margin: 0;\s*padding: 0;\s*box-sizing: border-box;\s*\})/, '$1\n' + variables);

// Replace colors
html = html.replace(/#000(?!0)/g, 'var(--bg-color)');
html = html.replace(/#fff(?!f)/g, 'var(--text-main)');
html = html.replace(/#aaa/g, 'var(--text-muted)');
html = html.replace(/#888/g, 'var(--text-subtle)');
html = html.replace(/#666/g, 'var(--text-subtle)');

html = html.replace(/#111/g, 'var(--surface-raised)');
html = html.replace(/#222/g, 'var(--surface-overlay)');
html = html.replace(/#2a2a2a/g, 'var(--surface-hover)');
html = html.replace(/#1a3a5f/g, 'var(--surface-active)');

html = html.replace(/#333/g, 'var(--border)');
html = html.replace(/#444/g, 'var(--border-light)');

html = html.replace(/#4a90e2/g, 'var(--primary)');
html = html.replace(/#357ae8/g, 'var(--primary-hover)');

html = html.replace(/rgba\(239, 68, 68, 0\.1\)/g, 'var(--danger-bg)');
html = html.replace(/rgba\(239, 68, 68, 0\.3\)/g, 'var(--danger-border)');
html = html.replace(/#fca5a5/g, 'var(--danger-text)');

// Flatten Layout
html = html.replace(/body \{\s*font-family: [^;]+;\s*background: [^;]+;\s*color: [^;]+;\s*line-height: 1\.5;\s*padding: 16px;\s*-webkit-font-smoothing: antialiased;\s*\}/, 
`body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: var(--bg-color);
            color: var(--text-main);
            line-height: 1.5;
            padding: 0;
            margin: 0;
            height: 100vh;
            overflow: hidden;
            -webkit-font-smoothing: antialiased;
        }`);

html = html.replace(/\.container \{\s*max-width: 1200px;\s*margin: 0 auto;\s*\}/,
`.container {
            width: 100%;
            height: 100vh;
            overflow: hidden;
            display: flex;
            flex-direction: column;
        }`);

// Also fix .tab-content and .results-container scroll overrides if they exist
// Search area border/background:
html = html.replace(/\.search-area \{\s*background: var\(--surface-raised\);\s*border-radius: 8px;\s*padding: 20px;\s*margin-bottom: 20px;\s*border: 1px solid var\(--border\);\s*\}/,
`.search-area {
            background: transparent;
            padding: 20px;
            margin-bottom: 0;
            border-bottom: 1px solid var(--border);
        }`);

// Remove media query paddings
html = html.replace(/body \{\s*padding: 12px;\s*\}/g, '');
html = html.replace(/\.search-area \{\s*padding: 16px;\s*\}/g, '');

const syncThemeScript = `
    <script>
        (function syncTheme() {
            try {
                if (window.parent && window.parent !== window) {
                    const parentHtml = window.parent.document.documentElement;
                    const localHtml = document.documentElement;
                    
                    const updateTheme = () => {
                        if (parentHtml.classList.contains('dark')) {
                            localHtml.classList.add('dark');
                        } else {
                            localHtml.classList.remove('dark');
                        }
                    };
                    
                    updateTheme();
                    
                    const observer = new MutationObserver((mutations) => {
                        mutations.forEach((mutation) => {
                            if (mutation.attributeName === 'class') {
                                updateTheme();
                            }
                        });
                    });
                    observer.observe(parentHtml, { attributes: true });
                    return;
                }
            } catch (e) {
                console.warn('Could not sync theme with parent window.', e);
            }
            
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                document.documentElement.classList.add('dark');
            }
        })();
    </script>
</body>
</html>`;

html = html.replace(/<\/body>\s*<\/html>/, syncThemeScript);

fs.writeFileSync('src/data/tools-geo-db.html', html);
console.log('Fixed tools-geo-db.html successfully.');
