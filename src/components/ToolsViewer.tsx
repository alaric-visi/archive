import React, { useState, useEffect } from 'react';
import rawRobohashHtml from '../data/tools-robohash.html?raw';
import rawPrismjsHtml from '../data/tools-prismjs.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export interface ToolsViewerProps {
  item: string;
  code?: string;
}

const RobohashApp = () => {
  const [images, setImages] = useState<number[]>([]);

  const generateImages = () => {
    const newImages = Array.from({ length: 10 }, () => Math.floor(Math.random() * 1000000));
    setImages(newImages);
  };

  useEffect(() => {
    generateImages();
  }, []);

  return (
    <div className="w-full mt-12 animate-fade-in">
      <header className="mb-10 text-left">
        <p className="text-body-lg text-secondary dark:text-secondary-fixed max-w-2xl leading-relaxed">
          Generate unique robot avatars instantly. Each robot is created from a hash of random data, ensuring no two are alike.
        </p>
      </header>

      <main>
        <div className="flex justify-start mb-8">
          <button 
            onClick={generateImages}
            className="group relative inline-flex items-center gap-2.5 px-6 py-3 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary/60 dark:bg-on-primary/60 group-hover:bg-on-primary dark:group-hover:bg-primary transition-colors"></span>
            Generate New Robots
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-12">
          {images.map((num, i) => (
            <div 
              key={`${num}-${i}`}
              className="w-full aspect-square bg-surface-container-low dark:bg-surface-container-high rounded-2xl flex items-center justify-center overflow-hidden border border-primary/10 dark:border-on-primary/10 hover:border-primary/40 dark:hover:border-on-primary/40 transition-colors"
            >
              <img 
                src={`https://robohash.org/set_set2/bgset_bg1/${num}?size=300x300`} 
                alt={`Robohash ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = '<div class="text-error font-medium text-xs font-label-mono">ERROR</div>';
                }}
              />
            </div>
          ))}
        </div>
      </main>

      <footer>
        <div className="flex justify-start pt-6 border-t border-primary/20 dark:border-on-primary/20">
          <a href="https://robohash.org/" target="_blank" rel="noopener noreferrer" 
             className="group relative inline-flex items-center gap-2 px-4 py-2 text-[10px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            Powered by Robohash
          </a>
        </div>
      </footer>
    </div>
  );
};

const PrismJSApp = () => {
  const [theme, setTheme] = useState('default');

  useEffect(() => {
    const PRISM_VERSION = "1.30.0";
    const head = document.head;

    const bundles: Record<string, {css: string[], js: string[], preClass: string}> = {
      default: {
        css: [`https://cdn.jsdelivr.net/npm/prismjs@${PRISM_VERSION}/themes/prism.css`],
        js: [`https://cdn.jsdelivr.net/npm/prismjs@${PRISM_VERSION}/prism.min.js`],
        preClass: ""
      },
      okaidia: {
        css: [`https://cdn.jsdelivr.net/npm/prismjs@${PRISM_VERSION}/themes/prism-okaidia.css`],
        js: [`https://cdn.jsdelivr.net/npm/prismjs@${PRISM_VERSION}/prism.min.js`],
        preClass: ""
      },
      dark: {
        css: [`https://cdn.jsdelivr.net/npm/prismjs@${PRISM_VERSION}/themes/prism-dark.css`],
        js: [`https://cdn.jsdelivr.net/npm/prismjs@${PRISM_VERSION}/prism.min.js`],
        preClass: ""
      },
      "line-numbers": {
        css: [
          `https://cdn.jsdelivr.net/npm/prismjs@${PRISM_VERSION}/themes/prism.css`,
          `https://cdn.jsdelivr.net/npm/prismjs@${PRISM_VERSION}/plugins/line-numbers/prism-line-numbers.css`
        ],
        js: [
          `https://cdn.jsdelivr.net/npm/prismjs@${PRISM_VERSION}/prism.min.js`,
          `https://cdn.jsdelivr.net/npm/prismjs@${PRISM_VERSION}/plugins/line-numbers/prism-line-numbers.min.js`
        ],
        preClass: "line-numbers"
      }
    };

    function appendScript(url: string) {
      const script = document.createElement("script");
      script.src = url;
      script.defer = true;
      script.setAttribute("data-prism", "");
      head.appendChild(script);
      return script;
    }

    function cleanupPrismAssets() {
      document.querySelectorAll("link[data-prism]").forEach(link => link.remove());
      document.querySelectorAll("script[data-prism]").forEach(script => script.remove());
    }

    function applyPreClass(className: string) {
      document.querySelectorAll(".prism-code-container pre").forEach(pre => {
        pre.className = pre.className.replace(/line-numbers/g, '');
        if (className === "line-numbers") {
          pre.classList.add("line-numbers");
        }
      });
    }

    const bundle = bundles[theme];
    if (!bundle) return;

    cleanupPrismAssets();

    bundle.css.forEach(href => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.setAttribute("data-prism", "");
      head.appendChild(link);
    });

    const [coreJs, ...pluginJs] = bundle.js;
    const coreScript = appendScript(coreJs);

    coreScript.onload = () => {
      const globalPrism = (window as any).Prism;
      if (typeof globalPrism === "undefined") return;
      if (pluginJs.length === 0) {
        applyPreClass(bundle.preClass);
        globalPrism.highlightAll();
        return;
      }
      function loadPlugins(idx: number) {
        if (idx >= pluginJs.length) {
          applyPreClass(bundle.preClass);
          globalPrism.highlightAll();
          return;
        }
        const plugin = appendScript(pluginJs[idx]);
        plugin.onload = () => loadPlugins(idx + 1);
        plugin.onerror = () => loadPlugins(idx + 1);
      }
      loadPlugins(0);
    };

    return () => {
      cleanupPrismAssets();
    };
  }, [theme]);

  return (
    <div className="w-full mt-12 animate-fade-in text-left prism-code-container">
      <header className="mb-10 text-left">
        <p className="text-body-lg text-secondary dark:text-secondary-fixed max-w-2xl leading-relaxed mb-4">
          ✨ <strong>Prism.js live theming</strong> — switch syntax themes on the fly. Perfect for embedded iframes, documentation, or code showcases.
        </p>
        <p className="text-body-lg text-secondary dark:text-secondary-fixed max-w-2xl leading-relaxed">
          Prism.js is a lightweight, extensible syntax highlighter. Use the dropdown to toggle between <strong>Default</strong>, <strong>Okaidia</strong>, <strong>Dark</strong>, and <strong>Line Numbers</strong> plugins.
        </p>
      </header>

      <div className="flex flex-col sm:flex-row justify-start items-start sm:items-center gap-6 mb-10 p-6 bg-surface-container-low dark:bg-surface-container-high rounded-[20px] border border-primary/10 dark:border-on-primary/10 shadow-lg">
        <label htmlFor="bundle" className="text-primary dark:text-on-primary font-medium text-base whitespace-nowrap">
          🎨 Syntax theme
        </label>
        <div className="relative inline-block min-w-[220px] w-full sm:w-auto">
          <select 
            id="bundle" 
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="appearance-none w-full py-3 pr-12 pl-5 text-[15px] rounded-xl bg-background dark:bg-neutral-900 text-primary dark:text-on-primary border border-primary/20 dark:border-on-primary/20 cursor-pointer transition-all duration-200 font-medium font-body hover:border-primary/40 dark:hover:border-on-primary/40 focus:outline-none focus:border-primary/60 dark:focus:border-on-primary/60 shadow-sm"
          >
            <option value="default">🌿 Default</option>
            <option value="okaidia">🍃 Okaidia</option>
            <option value="dark">🌙 Dark</option>
            <option value="line-numbers">🔢 Default + Line Numbers</option>
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-primary/60 dark:text-on-primary/60 text-xs">
            ▼
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-7 pb-12">
        <pre className="!m-0 !rounded-2xl !border !border-primary/10 dark:!border-on-primary/10 shadow-lg hover:-translate-y-0.5 transition-transform duration-200"><code className="language-js">{`function calculateTotal(items, taxRate = 0.08) {
  const subtotal = items.reduce((sum, { price, quantity }) =>
    sum + (price * quantity), 0);
  const tax = subtotal * taxRate;
  return { subtotal, tax, total: subtotal + tax };
}

const cart = [
  { name: 'TypeScript Handbook', price: 29.99, quantity: 1 },
  { name: 'Mechanical Keyboard', price: 89.00, quantity: 1 },
  { name: 'USB-C Cable', price: 12.50, quantity: 2 }
];

const invoice = calculateTotal(cart);
console.table(invoice);`}</code></pre>

        <pre className="!m-0 !rounded-2xl !border !border-primary/10 dark:!border-on-primary/10 shadow-lg hover:-translate-y-0.5 transition-transform duration-200"><code className="language-css">{`.dashboard {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.75rem;
  padding: 1.5rem;
  background: radial-gradient(circle at 20% 30%, rgba(30,30,40,0.6), #0a0a0a);
}

.glass-card {
  background: rgba(20, 20, 30, 0.65);
  backdrop-filter: blur(12px);
  border-radius: 28px;
  border: 1px solid rgba(255,255,255,0.12);
  padding: 1.5rem;
  transition: all 0.25s cubic-bezier(0.2, 0.9, 0.4, 1.1);
}

.glass-card:hover {
  transform: translateY(-6px);
  border-color: rgba(255,255,255,0.25);
  box-shadow: 0 20px 32px -12px rgba(0,0,0,0.5);
}`}</code></pre>

        <pre className="!m-0 !rounded-2xl !border !border-primary/10 dark:!border-on-primary/10 shadow-lg hover:-translate-y-0.5 transition-transform duration-200"><code className="language-html">{`<!-- Accessible component with micro-interactions -->
<div class="theme-preview">
  <h3>🎯 Code snippet gallery</h3>
  <div class="chip-container">
    <span class="chip">prism.js</span>
    <span class="chip">themes</span>
    <span class="chip">iframe-friendly</span>
  </div>
  <button class="copy-btn" aria-label="Copy code">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M16 1H4C2.9 1 2 1.9 2 3v14h2V3h12V1z" fill="currentColor"/>
      <path d="M20 5H8C6.9 5 6 5.9 6 7v14c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2z" fill="currentColor"/>
    </svg>
    Copy
  </button>
</div>`}</code></pre>
      </div>
    </div>
  );
};

export const ToolsViewer: React.FC<ToolsViewerProps> = ({ item, code }) => {
  const [viewMode, setViewMode] = useState<'app' | 'code'>('app');

  const map: Record<string, string> = {
    'robohash': rawRobohashHtml,
    'prismjs': rawPrismjsHtml,
  };
  const activeCode = code || map[item] || rawRobohashHtml;

  return (
    <div className="w-full flex flex-col relative z-10">
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-primary/20 dark:border-outline-variant">
        <div className="flex items-center gap-3">
          <a
            href="/notes/tools"
            className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
            title="Back to Tools"
          >
            <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </a>
          <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
            {item.toUpperCase().replace('-', ' ')}
          </h2>
        </div>
        <div className="flex gap-4">
          {viewMode === 'code' && (
            <button 
              onClick={() => navigator.clipboard.writeText(activeCode)}
              className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
            >
              Copy
            </button>
          )}
          <button 
            onClick={() => setViewMode(v => v === 'app' ? 'code' : 'app')}
            className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
          >
            {viewMode === 'app' ? 'View Code' : 'View App'}
          </button>
        </div>
      </div>
      
      {viewMode === 'app' ? (
        <>
          {item === 'robohash' && <RobohashApp />}
          {item === 'prismjs' && <PrismJSApp />}
        </>
      ) : (
        <div className="w-full bg-neutral-100 dark:bg-neutral-900 overflow-hidden rounded-md border border-primary/20 dark:border-on-primary/20">
          <div className="w-full overflow-x-auto font-label-mono text-[10px] p-4">
            <SyntaxHighlighter
              language="html"
              style={vscDarkPlus}
              showLineNumbers={true}
              wrapLines={true}
              wrapLongLines={true}
              customStyle={{
                backgroundColor: 'transparent',
                background: 'transparent',
                padding: 0,
                margin: 0,
                border: 'none',
                boxShadow: 'none',
                overflowX: 'hidden',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                overflowWrap: 'anywhere',
              }}
              codeTagProps={{
                style: {
                  fontFamily: 'inherit',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  overflowWrap: 'anywhere',
                }
              }}
            >
              {activeCode}
            </SyntaxHighlighter>
          </div>
        </div>
      )}
    </div>
  );
};
