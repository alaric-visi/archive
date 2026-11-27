import React, { useState, useEffect, useRef } from 'react';
import rawRobohashHtml from '../data/robohash-loader.html?raw';
import rawPrismjsHtml from '../data/tools-prismjs.html?raw';
import rawColormindHtml from '../data/tools-colormind.html?raw';
import rawHoroscopeHtml from '../data/tools-horoscope.html?raw';
import rawBinaryjazzHtml from '../data/tools-binaryjazz.html?raw';
import rawColourPaletteHtml from '../data/tools-colour-palette.html?raw';
import rawMorseCodeHtml from '../data/tools-morse-code.html?raw';
import rawUrlExtractorHtml from '../data/tools-url-extractor.html?raw';
import rawHtmlEntityEscaperHtml from '../data/tools-html-entity-escaper.html?raw';
import rawPhoneticAlphabetHtml from '../data/tools-phonetic-alphabet.html?raw';
import rawSemaphoreHtml from '../data/tools-semaphore.html?raw';
import rawToolsCutUpMachineHtml from '../data/tools-cut-up-machine.html?raw';
import rawToolsTextMixerHtml from '../data/tools-text-mixer.html?raw';
import rawTokiPonaHtml from '../data/tools-toki-pona.html?raw';

import rawToolsCurrencyFreaksHtml from '../data/tools-currency-freaks.html?raw';
import rawHostIoHtml from '../data/tools-host-io.html?raw';
import rawCruxApiHtml from '../data/tools-crux-api.html?raw';
import rawLogoDevHtml from '../data/tools-logo-dev.html?raw';
import rawColorApiHtml from '../data/tools-color-api.html?raw';
import rawWebSpeechApiHtml from '../data/tools-web-speech-api.html?raw';
import rawGeoDbHtml from '../data/tools-geo-db.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export interface ToolsViewerProps {
  item: string;
  code?: string;
  hostToken?: string;
  cruxApiToken?: string;
  logoDevToken?: string;
}

const RobohashApp = () => {
  const [images, setImages] = useState<number[]>([]);

  const generateImages = () => {
    const newImages = Array.from({ length: 12 }, () => Math.floor(Math.random() * 1000000));
    setImages(newImages);
  };

  useEffect(() => {
    generateImages();
  }, []);

  return (
    <div className="w-full mt-0 animate-fade-in">
      <header className="mb-6 text-left">
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          Generate unique robot avatars instantly. Each robot is created from a hash of random data, ensuring no two are alike.
        </p>
      </header>

      <main>
        <div className="flex justify-start mb-8">
          <button 
            onClick={generateImages}
            className="group relative z-10 overflow-hidden inline-flex items-center gap-2.5 px-6 py-3 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:text-on-primary dark:hover:text-primary transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] before:absolute before:inset-0 before:w-full before:scale-x-0 before:origin-left before:bg-primary dark:before:bg-on-primary before:transition-transform before:duration-300 before:ease-out hover:before:scale-x-100 before:-z-10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary/60 dark:bg-on-primary/60 group-hover:bg-on-primary dark:group-hover:bg-primary transition-colors"></span>
            Generate New Robots
          </button>
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-6 mb-12">
          {images.map((num, i) => (
            <div 
              key={`${num}-${i}`}
              className="w-full aspect-square bg-surface-container-low dark:bg-surface-container-high rounded-2xl flex items-center justify-center overflow-hidden border border-primary/10 dark:border-on-primary/10 hover:border-primary/40 dark:hover:border-on-primary/40 transition-colors relative"
            >
              <div className="absolute inset-0 z-0 transition-opacity duration-300" style={{ pointerEvents: 'none' }}>
                <iframe srcDoc={rawRobohashHtml} className="w-full h-full border-none pointer-events-none" title="Loading..." />
              </div>
              <img 
                src={`https://robohash.org/set_set2/bgset_bg1/${num}?size=300x300`} 
                alt={`Robohash ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110 relative z-10 opacity-0"
                style={{ transition: 'opacity 0.3s, transform 0.5s' }}
                loading="lazy"
                onLoad={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  img.style.opacity = '1';
                  const iframeContainer = img.previousElementSibling as HTMLElement;
                  if (iframeContainer) {
                    iframeContainer.style.opacity = '0';
                    setTimeout(() => {
                      if (iframeContainer && iframeContainer.parentNode) {
                        iframeContainer.parentNode.removeChild(iframeContainer);
                      }
                    }, 300);
                  }
                }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = '<div class="text-error font-medium text-xs font-label-mono relative z-20">ERROR</div>';
                }}
              />
            </div>
          ))}
        </div>
      </main>

      <footer>
        <div className="flex justify-start pt-6 border-t border-primary/20 dark:border-on-primary/20">
          <a href="https://robohash.org/" target="_blank" rel="noopener noreferrer" 
             className="group relative z-10 overflow-hidden inline-flex items-center gap-2 px-4 py-2 text-[10px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-primary dark:text-on-primary border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary hover:text-on-primary dark:hover:text-primary transition-all duration-300 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] before:absolute before:inset-0 before:w-full before:scale-x-0 before:origin-left before:bg-primary dark:before:bg-on-primary before:transition-transform before:duration-300 before:ease-out hover:before:scale-x-100 before:-z-10"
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
    <div className="w-full min-w-0 max-w-full mt-0 animate-fade-in text-left prism-code-container">
      <header className="mb-6 text-left">
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          ✨ <strong>Prism.js live theming</strong> — switch syntax themes on the fly. Perfect for embedded iframes, documentation, or code showcases.
        </p>
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          Prism.js is a lightweight, extensible syntax highlighter. Use the dropdown to toggle between <strong>Default</strong>, <strong>Okaidia</strong>, <strong>Dark</strong>, and <strong>Line Numbers</strong> plugins.
        </p>
      </header>

      <div className="flex flex-col sm:flex-row justify-start items-start sm:items-center gap-6 mb-10 p-6 bg-surface-container-low dark:bg-neutral-900 rounded-[20px] border border-primary/10 dark:border-on-primary/10 shadow-lg">
        <label htmlFor="bundle" className="text-primary dark:text-on-primary font-medium text-base whitespace-nowrap">
          🎨 Syntax theme
        </label>
        <div className="relative inline-block min-w-[220px] w-full sm:w-auto">
          <select 
            id="bundle" 
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="appearance-none w-full py-3 pr-12 pl-5 text-[15px] rounded-xl bg-background dark:bg-neutral-900 text-primary dark:text-on-primary border border-primary/20 dark:border-on-primary/20 cursor-pointer transition-all duration-200 font-medium font-body hover:border-primary/40 dark:hover:border-on-primary/40 focus:outline-none focus:border-primary/60 dark:focus:border-on-primary/60 shadow-sm dark:[color-scheme:dark]"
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

      <div className="flex flex-col gap-7 pb-12 w-full min-w-0">
        <pre className="!max-w-full !overflow-x-auto !m-0 !rounded-2xl !border !border-primary/10 dark:!border-on-primary/10 shadow-lg hover:-translate-y-0.5 transition-transform duration-200"><code className="language-js">{`function calculateTotal(items, taxRate = 0.08) {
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

        <pre className="!max-w-full !overflow-x-auto !m-0 !rounded-2xl !border !border-primary/10 dark:!border-on-primary/10 shadow-lg hover:-translate-y-0.5 transition-transform duration-200"><code className="language-css">{`.dashboard {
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

        <pre className="!max-w-full !overflow-x-auto !m-0 !rounded-2xl !border !border-primary/10 dark:!border-on-primary/10 shadow-lg hover:-translate-y-0.5 transition-transform duration-200"><code className="language-html">{`<!-- Accessible component with micro-interactions -->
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

const ColorMindApp = () => {
  const [colors, setColors] = useState<number[][]>([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(false);
  
  const colorRoles = ["Primary", "Secondary", "Accent", "Background", "Text"];

  const fetchPalette = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://colormind.io/api/", {
        method: "POST",
        body: JSON.stringify({ model: "default" })
      });
      if (!response.ok) throw new Error("Failed to fetch color palette");
      const data = await response.json();
      setColors(data.result);
    } catch (error) {
      console.error("Error fetching palette:", error);
      setColors([
        [255, 105, 54],
        [59, 29, 34],
        [39, 22, 30],
        [38, 14, 14],
        [233, 233, 240]
      ].map(color => [
        Math.floor(Math.random() * 256),
        Math.floor(Math.random() * 256),
        Math.floor(Math.random() * 256)
      ]));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPalette();
  }, []);

  const generateRandomPalette = () => {
    const randomPalette = [];
    for (let i = 0; i < 5; i++) {
      randomPalette.push([
        Math.floor(Math.random() * 256),
        Math.floor(Math.random() * 256),
        Math.floor(Math.random() * 256)
      ]);
    }
    setColors(randomPalette);
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
  };

  const copyToClipboard = (hexColor: string) => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(hexColor).then(() => {
        setNotification(true);
        setTimeout(() => setNotification(false), 2000);
      }).catch(err => {
        console.error("Clipboard API failed: ", err);
      });
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = hexColor;
      textarea.style.position = "fixed";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setNotification(true);
        setTimeout(() => setNotification(false), 2000);
      } catch (ex) {
        console.error("execCommand fallback failed", ex);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div className="w-full mt-0 animate-fade-in text-left">
      <header className="mb-10 text-left">
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          Create random palettes with the ColorMind API. Click on any colour to copy its hex value.
        </p>
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          This tool generates harmonious color palettes using artificial intelligence. Each palette consists of five complementary colors suitable for design systems, UI projects, and branding.
        </p>
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          Click "Generate Palette" for AI-curated colors or "Random Colors" for completely random combinations.
        </p>
      </header>

      <div className="flex flex-wrap gap-4 mb-10 p-6 bg-surface-container-low dark:bg-neutral-900 rounded-[20px] border border-primary/10 dark:border-on-primary/10 shadow-lg">
        <button 
          onClick={fetchPalette} 
          disabled={loading}
          className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-primary text-on-primary dark:bg-on-primary dark:text-primary font-medium font-body hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none min-w-[180px]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 6V3L8 7L12 11V8C15.31 8 18 10.69 18 14C18 17.31 15.31 20 12 20C8.69 20 6 17.31 6 14H4C4 18.42 7.58 22 12 22C16.42 22 20 18.42 20 14C20 9.58 16.42 6 12 6Z" fill="currentColor" />
          </svg>
          Generate Palette
        </button>
        <button 
          onClick={generateRandomPalette} 
          disabled={loading}
          className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-transparent text-primary dark:text-on-primary border border-primary dark:border-on-primary font-medium font-body hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none min-w-[180px]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.59 9.17L5.41 4L4 5.41L9.17 10.62L10.59 9.17ZM14.5 4L16.54 6.04L4 18.59L5.41 20L17.96 7.46L20 9.5V4H14.5ZM14.83 13.41L13.42 14.82L16.55 17.95L14.5 20H20V14.5L17.96 16.54L14.83 13.41Z" fill="currentColor" />
          </svg>
          Random Colors
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-10 h-10 border-4 border-primary/20 dark:border-on-primary/20 border-t-primary dark:border-t-on-primary rounded-full animate-spin"></div>
          <p className="text-secondary dark:text-secondary-fixed">Generating your palette...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-12">
          {colors.map((color, idx) => {
            const hexColor = rgbToHex(color[0], color[1], color[2]);
            return (
              <div key={idx} className="bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <div 
                  className="h-36 flex items-center justify-center cursor-pointer hover:opacity-90 active:scale-95 transition-all"
                  style={{ backgroundColor: hexColor }}
                  onClick={() => copyToClipboard(hexColor)}
                >
                  <span className="bg-black/80 text-white px-4 py-2 rounded-md font-label-mono text-sm border border-white/10 shadow-sm">{hexColor}</span>
                </div>
                <div className="p-4">
                  <div className="font-semibold text-primary dark:text-on-primary mb-1">{colorRoles[idx]}</div>
                  <div className="text-sm text-secondary dark:text-secondary-fixed">RGB: {color[0]}, {color[1]}, {color[2]}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <footer className="mt-10 py-5 text-secondary dark:text-secondary-fixed text-sm border-t border-primary/10 dark:border-on-primary/10">
        <p>Powered by the <a href="http://colormind.io/api-access/" target="_blank" rel="noreferrer" className="text-primary dark:text-on-primary border-b border-primary/30 dark:border-on-primary/30 hover:border-primary dark:hover:border-on-primary transition-colors">Colormind API</a></p>
      </footer>

      {notification && (
        <div className="fixed bottom-6 right-6 bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-6 py-3 rounded-lg shadow-xl font-medium animate-fade-in z-50">
          Color copied to clipboard!
        </div>
      )}
    </div>
  );
};

const HoroscopeApp = () => {
  const zodiacSigns = [
    { name: "Aries", value: "aries", icon: "fa-fire", dates: "Mar 21 - Apr 19" },
    { name: "Taurus", value: "taurus", icon: "fa-leaf", dates: "Apr 20 - May 20" },
    { name: "Gemini", value: "gemini", icon: "fa-gem", dates: "May 21 - Jun 20" },
    { name: "Cancer", value: "cancer", icon: "fa-water", dates: "Jun 21 - Jul 22" },
    { name: "Leo", value: "leo", icon: "fa-sun", dates: "Jul 23 - Aug 22" },
    { name: "Virgo", value: "virgo", icon: "fa-star", dates: "Aug 23 - Sep 22" },
    { name: "Libra", value: "libra", icon: "fa-balance-scale", dates: "Sep 23 - Oct 22" },
    { name: "Scorpio", value: "scorpio", icon: "fa-moon", dates: "Oct 23 - Nov 21" },
    { name: "Sagittarius", value: "sagittarius", icon: "fa-arrow-up", dates: "Nov 22 - Dec 21" },
    { name: "Capricorn", value: "capricorn", icon: "fa-mountain", dates: "Dec 22 - Jan 19" },
    { name: "Aquarius", value: "aquarius", icon: "fa-wind", dates: "Jan 20 - Feb 18" },
    { name: "Pisces", value: "pisces", icon: "fa-fish", dates: "Feb 19 - Mar 20" }
  ];

  const [selectedZodiac, setSelectedZodiac] = useState<typeof zodiacSigns[0] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [showRequired, setShowRequired] = useState(false);
  const [result, setResult] = useState<{name: string, date: string, text: string} | null>(null);

  const fetchHoroscope = async () => {
    if (!selectedZodiac) {
      setShowRequired(true);
      return;
    }

    setLoading(true);
    setResult(null);
    setError(false);

    try {
      const targetUrl = `https://horoscope-app-api.vercel.app/api/v1/get-horoscope/daily?sign=${selectedZodiac.value}&day=today`;
      const apiUrl = "https://corsproxy.io/?" + encodeURIComponent(targetUrl);

      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error(`API returned ${response.status}: ${response.statusText}`);

      const data = await response.json();
      
      const today = new Date();
      const formattedDate = today.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
      });

      if (data?.data?.horoscope) {
        setResult({
          name: selectedZodiac.name,
          date: formattedDate,
          text: data.data.horoscope
        });
      } else {
        showSampleHoroscope();
      }
    } catch (error) {
      console.error("Error fetching horoscope:", error);
      showSampleHoroscope();
    } finally {
      setLoading(false);
    }
  };

  const showSampleHoroscope = () => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });

    const sampleHoroscopes: Record<string, string> = {
      aries: "Today, the cosmic energy aligns with your ambitious nature. You'll find yourself with extra motivation to tackle challenging projects. An unexpected opportunity may arise in your professional life—be ready to seize it. Your natural leadership abilities will shine in group settings.",
      taurus: "The stars suggest a focus on personal relationships today. You may find deeper connections with loved ones or form new bonds with like-minded individuals. Financial matters require careful attention—avoid impulsive decisions. Your practical nature will guide you well.",
      gemini: "Communication flows effortlessly today. Your ideas will be well-received in meetings or conversations. A chance encounter could lead to valuable networking opportunities. Balance your social energy with moments of reflection to process new information.",
      cancer: "Emotional clarity emerges today. You'll have insights into personal matters that have been puzzling you. Home and family deserve your attention—small gestures can strengthen bonds. Trust your intuition when making decisions.",
      leo: "Creative energy peaks today. Your unique perspective will be appreciated by others. Social invitations may come your way—embrace opportunities to connect. Remember to balance generosity with self-care.",
      virgo: "Attention to detail serves you well today. Your analytical skills will help solve complex problems. Health and wellness routines yield positive results. An organized approach to tasks will maximize your productivity.",
      libra: "Harmony in relationships takes center stage. Your diplomatic skills will resolve minor conflicts. Aesthetic pursuits bring satisfaction—consider creative expression. Balance your needs with those of others.",
      scorpio: "Transformative energy surrounds you today. Let go of what no longer serves your growth. Your intensity can be channeled into productive projects. Deep conversations may reveal valuable insights.",
      sagittarius: "Adventure calls—even in small ways. New perspectives emerge through learning or travel. Optimism will attract positive opportunities. Share your philosophical insights with others.",
      capricorn: "Discipline and structure lead to success today. Long-term planning yields results. Your reputation for reliability opens doors professionally. Balance ambition with moments of relaxation.",
      aquarius: "Innovative ideas flow freely today. Your unique perspective can solve problems others overlook. Community connections bring unexpected benefits. Embrace your individuality while collaborating.",
      pisces: "Intuition guides you effectively today. Creative or spiritual pursuits bring fulfillment. Compassionate actions strengthen relationships. Dreams may contain meaningful messages—pay attention."
    };

    setResult({
      name: selectedZodiac?.name || "Unknown",
      date: formattedDate,
      text: selectedZodiac ? sampleHoroscopes[selectedZodiac.value] : "The cosmic alignment today brings clarity and opportunity..."
    });
  };

  return (
    <div className="w-full mt-0 animate-fade-in text-left">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      <header className="mb-6">
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          Select your zodiac sign to discover what the stars have in store for you today. Your personalized reading will provide insights into opportunities, challenges, and cosmic influences affecting your day.
        </p>
      </header>

      <div className="mb-10">
        <h3 className="text-sm font-medium uppercase tracking-widest text-secondary dark:text-secondary-fixed mb-6">Select Your Sign</h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {zodiacSigns.map((sign) => (
            <div 
              key={sign.value}
              onClick={() => {
                setSelectedZodiac(sign);
                setShowRequired(false);
              }}
              className={`relative overflow-hidden p-5 flex flex-col rounded-xl border cursor-pointer transition-all duration-300
                ${selectedZodiac?.value === sign.value 
                  ? 'bg-primary/5 dark:bg-on-primary/10 border-primary/30 dark:border-on-primary/40 shadow-lg -translate-y-1' 
                  : 'bg-surface-container-low dark:bg-neutral-900 border-primary/10 dark:border-on-primary/10 hover:bg-primary/5 dark:hover:bg-on-primary/5 hover:border-primary/20 dark:hover:border-on-primary/20 hover:-translate-y-1 shadow-sm hover:shadow-md'
                }`}
            >
              <div className="text-2xl text-primary dark:text-on-primary mb-3">
                <i className={`fas ${sign.icon}`}></i>
              </div>
              <div className="text-primary dark:text-on-primary font-medium text-sm mb-1">{sign.name}</div>
              <div className="text-secondary dark:text-secondary-fixed text-xs">{sign.dates}</div>
            </div>
          ))}
        </div>

        {showRequired && (
          <div className="mt-6 flex items-center gap-3 p-4 rounded-xl bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 text-secondary dark:text-secondary-fixed font-medium animate-fade-in">
            <i className="fas fa-exclamation-circle opacity-70"></i> 
            Please select a zodiac sign to continue
          </div>
        )}
      </div>

      <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-xl p-5 mb-8 max-w-sm">
        <div className="text-xs uppercase tracking-widest text-secondary dark:text-secondary-fixed mb-1">Today's Date</div>
        <div className="text-lg font-medium text-primary dark:text-on-primary">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
        </div>
      </div>

      <div className="mb-12">
        <button 
          onClick={fetchHoroscope}
          disabled={loading}
          className="group relative overflow-hidden bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-10 py-4 rounded-xl font-medium tracking-wide transition-all duration-300 hover:shadow-xl hover:-translate-y-1 disabled:opacity-50 disabled:hover:shadow-none disabled:hover:translate-y-0"
        >
          <span className="relative z-10">Get Today's Horoscope</span>
          <div className="absolute inset-0 bg-white/20 dark:bg-black/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></div>
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-4 py-8 text-secondary dark:text-secondary-fixed">
          <div className="w-8 h-8 border-2 border-primary/20 dark:border-on-primary/20 border-t-primary dark:border-t-on-primary rounded-full animate-spin"></div>
          <p>Consulting the stars...</p>
        </div>
      )}

      {error && (
        <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-xl p-8 mb-8 animate-fade-in">
          <i className="fas fa-exclamation-triangle text-2xl text-secondary dark:text-secondary-fixed mb-4"></i>
          <h3 className="text-xl font-medium text-primary dark:text-on-primary mb-2">Something went wrong</h3>
          <p className="text-secondary dark:text-secondary-fixed">We couldn't retrieve your horoscope. Please try again later.</p>
        </div>
      )}

      {result && !loading && (
        <div className="relative overflow-hidden bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-2xl p-10 mb-12 shadow-sm animate-fade-in">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 dark:via-on-primary/20 to-transparent"></div>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <h2 className="text-3xl font-medium text-primary dark:text-on-primary tracking-tight">{result.name}</h2>
            <div className="text-secondary dark:text-secondary-fixed">{result.date}</div>
          </div>
          
          <div className="text-lg leading-relaxed text-primary/80 dark:text-on-primary/80 font-body">
            <span className="float-left text-5xl font-medium leading-none mr-3 mt-1 text-primary dark:text-on-primary">
              {result.text.charAt(0)}
            </span>
            {result.text.slice(1)}
          </div>
        </div>
      )}
    </div>
  );
};

const BinaryJazzApp = () => {
  const [genre, setGenre] = useState<string>("Click generate to get a random musical genre");
  const [loading, setLoading] = useState<boolean>(false);
  const [status, setStatus] = useState<{text: string, type: 'info' | 'loading' | 'error'}>({
    text: "Ready to generate",
    type: "info"
  });

  const fetchGenre = async () => {
    setLoading(true);
    setStatus({ text: "Fetching genre from API...", type: "loading" });

    try {
      const targetUrl = "https://binaryjazz.us/wp-json/genrenator/v1/genre/1/";
      const res = await fetch(targetUrl);

      if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
      }

      const data = await res.json();
      const newGenre = Array.isArray(data) ? data[0] : data;

      setTimeout(() => {
        setGenre(newGenre);
        setStatus({ text: "Genre generated successfully", type: "info" });
        setLoading(false);
      }, 300);

    } catch (err) {
      console.error("Error fetching genre:", err);
      setGenre("⚠️ Could not fetch genre. Please try again.");
      setStatus({ text: "Failed to fetch genre", type: "error" });

      setTimeout(() => {
        setLoading(false);
        setStatus({ text: "Ready to generate", type: "info" });
      }, 2000);
    }
  };

  return (
    <div className="w-full mt-0 animate-fade-in text-left">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      <header className="mb-6">
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          Generate random, totally-made-up musical genres from the Binary Jazz API with a single click.
        </p>
        <div className="flex flex-wrap gap-6">
          <a href="https://binaryjazz.us/genrenator-api/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary dark:text-on-primary hover:opacity-80 transition-opacity font-medium border-b border-primary/30 dark:border-on-primary/30 hover:border-primary dark:hover:border-on-primary pb-1">
            <i className="fas fa-external-link-alt text-sm"></i>
            BinaryJazz API
          </a>
        </div>
      </header>

      <div className="bg-surface-container-low dark:bg-neutral-900 border-l-4 border-primary dark:border-on-primary rounded-r-xl rounded-l-sm p-8 md:p-12 mb-10 shadow-lg relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group">
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/5 dark:via-on-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
        <span className="relative z-10 text-2xl md:text-3xl font-semibold text-primary dark:text-on-primary drop-shadow-sm leading-tight block">
          {genre}
        </span>
      </div>

      <div className="mb-12 max-w-3xl">
        <button 
          onClick={fetchGenre}
          disabled={loading}
          className="group relative inline-flex items-center justify-center gap-3 bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-8 py-4 rounded-xl font-medium tracking-wide transition-all duration-300 hover:shadow-xl hover:-translate-y-1 disabled:opacity-60 disabled:hover:shadow-none disabled:hover:translate-y-0 disabled:cursor-not-allowed overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/10 dark:bg-white/10 scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left transition-transform duration-500 ease-out z-0"></div>
          <i className={`fas fa-random relative z-10 transition-transform duration-300 ${loading ? 'animate-spin' : 'group-hover:rotate-90'}`}></i>
          <span className="relative z-10">Generate Random Genre</span>
        </button>

        <div className="flex items-center gap-2 mt-6 text-sm font-medium text-secondary dark:text-secondary-fixed">
          <span className={`w-2.5 h-2.5 rounded-full ${status.type === 'loading' ? 'bg-orange-500 animate-pulse' : status.type === 'error' ? 'bg-red-500' : 'bg-green-500 animate-[pulse_2s_infinite]'}`}></span>
          <span>{status.text}</span>
        </div>
      </div>

      <footer className="mt-10 py-6 text-secondary dark:text-secondary-fixed text-sm border-t border-primary/10 dark:border-on-primary/10">
        <p>Built with the <a href="https://binaryjazz.us/genrenator-api/" target="_blank" rel="noopener noreferrer" className="text-primary dark:text-on-primary border-b border-primary/30 dark:border-on-primary/30 hover:border-primary dark:hover:border-on-primary transition-colors pb-0.5">BinaryJazz API</a></p>
      </footer>
    </div>
  );
};

const ColourPaletteApp = () => {
  const [primaryColour, setPrimaryColour] = useState<string>("#FF6936");
  const [harmonyType, setHarmonyType] = useState<string>("complementary");
  const [palette, setPalette] = useState<number[][]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);

  const colourRoles = ["Primary", "Secondary", "Accent", "Background", "Text"];

  useEffect(() => {
    generateFromColour(primaryColour, harmonyType);
  }, []);

  const hexToRgb = (hex: string): [number, number, number] => {
    const cleanHex = hex.replace('#', '');
    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);
    return [r, g, b];
  };

  const rgbToHsl = (r: number, g: number, b: number): [number, number, number] => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return [h * 360, s, l];
  };

  const hslToRgb = (h: number, s: number, l: number): [number, number, number] => {
    h /= 360;
    let r, g, b;

    if (s === 0) {
      r = g = b = l;
    } else {
      const hue2rgb = (p: number, q: number, t: number) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };

      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
  };

  const rgbToHex = (r: number, g: number, b: number): string => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
  };

  const generateHarmoniousPalette = (baseColour: [number, number, number], type: string): number[][] => {
    const [r, g, b] = baseColour;
    const newPalette = [baseColour];
    const hsl = rgbToHsl(r, g, b);
    let [h, s, l] = hsl;

    s = Math.max(s, 0.4);
    l = Math.max(0.2, Math.min(l, 0.9));

    switch (type) {
      case 'complementary':
        newPalette.push(hslToRgb((h + 180) % 360, s * 0.9, l * 0.7));
        newPalette.push(hslToRgb((h + 180) % 360, s * 0.7, l * 0.5));
        newPalette.push(hslToRgb(h, s * 0.5, l * 0.9));
        newPalette.push(hslToRgb(h, s * 0.3, l * 0.2));
        break;
      case 'analogous':
        newPalette.push(hslToRgb((h + 30) % 360, s * 0.8, l * 0.6));
        newPalette.push(hslToRgb((h + 330) % 360, s * 0.8, l * 0.8));
        newPalette.push(hslToRgb((h + 15) % 360, s * 0.6, l * 0.9));
        newPalette.push(hslToRgb((h + 345) % 360, s * 0.4, l * 0.2));
        break;
      case 'triadic':
        newPalette.push(hslToRgb((h + 120) % 360, s * 0.9, l * 0.6));
        newPalette.push(hslToRgb((h + 240) % 360, s * 0.9, l * 0.4));
        newPalette.push(hslToRgb((h + 60) % 360, s * 0.7, l * 0.8));
        newPalette.push(hslToRgb((h + 180) % 360, s * 0.5, l * 0.2));
        break;
      case 'monochromatic':
        newPalette.push(hslToRgb(h, s * 0.9, l * 0.8));
        newPalette.push(hslToRgb(h, s * 0.8, l * 0.6));
        newPalette.push(hslToRgb(h, s * 0.6, l * 0.4));
        newPalette.push(hslToRgb(h, s * 0.4, l * 0.2));
        break;
    }
    return newPalette;
  };

  const generateFromColour = (colorHex: string, type: string) => {
    setLoading(true);
    setTimeout(() => {
      const baseColour = hexToRgb(colorHex);
      const generated = generateHarmoniousPalette(baseColour, type);
      setPalette(generated);
      setLoading(false);
    }, 300);
  };

  const handleGenerate = () => {
    generateFromColour(primaryColour, harmonyType);
  };

  const generateRandomPalette = () => {
    const randomBase: [number, number, number] = [
      Math.floor(Math.random() * 256),
      Math.floor(Math.random() * 256),
      Math.floor(Math.random() * 256)
    ];
    const hex = rgbToHex(randomBase[0], randomBase[1], randomBase[2]);
    setPrimaryColour(hex);
    setLoading(true);
    setTimeout(() => {
      const generated = generateHarmoniousPalette(randomBase, harmonyType);
      setPalette(generated);
      setLoading(false);
    }, 300);
  };

  const copyToClipboard = (hexColor: string) => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(hexColor).then(() => {
        showNotification();
      }).catch(err => {
        console.error("Clipboard API failed: ", err);
      });
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = hexColor;
      textarea.style.position = "fixed";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        showNotification();
      } catch (ex) {
        console.error("execCommand fallback failed", ex);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const showNotification = () => {
    setNotification(true);
    setTimeout(() => setNotification(false), 2000);
  };

  return (
    <div className="w-full mt-0 animate-fade-in text-left">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />

      <header className="mb-12">
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          Generate harmonious colour schemes based on your selected base colour using colour theory algorithms.
        </p>
      </header>

      <div className="flex flex-col gap-8 mb-10 w-full items-start">
        <div className="flex flex-wrap gap-8 items-start w-full">
          <div className="flex flex-col items-center gap-4">
            <div className="relative w-28 h-28 flex-shrink-0">
              <style>{`
                input[type="color"].color-picker-circle::-webkit-color-swatch-wrapper {
                  padding: 0;
                }
                input[type="color"].color-picker-circle::-webkit-color-swatch {
                  border: none;
                  border-radius: 50%;
                }
                input[type="color"].color-picker-circle::-moz-color-swatch {
                  border: none;
                  border-radius: 50%;
                }
              `}</style>
              <input 
                type="color" 
                value={primaryColour}
                onChange={(e) => {
                  setPrimaryColour(e.target.value.toUpperCase());
                }}
                className="color-picker-circle w-full h-full rounded-full border-4 border-primary/20 dark:border-on-primary/20 cursor-pointer overflow-hidden p-0 bg-transparent transition-transform hover:scale-105"
                style={{ WebkitAppearance: 'none', appearance: 'none' }}
              />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 font-label-mono text-sm px-3 py-1 bg-surface-container-high dark:bg-neutral-800 rounded-md border border-primary/10 shadow-sm text-primary dark:text-on-primary whitespace-nowrap">
                {primaryColour}
              </div>
            </div>
          </div>

          <div className="flex flex-col min-w-[300px] flex-1">
            <div className="grid grid-cols-2 gap-3 w-full">
              {['complementary', 'analogous', 'triadic', 'monochromatic'].map(type => (
                <button
                  key={type}
                  onClick={() => {
                    setHarmonyType(type);
                    generateFromColour(primaryColour, type);
                  }}
                  className={`px-4 py-3 text-sm font-medium rounded-lg border transition-all duration-300 capitalize
                    ${harmonyType === type 
                      ? 'bg-primary/10 dark:bg-on-primary/20 border-primary/40 dark:border-on-primary/50 text-primary dark:text-on-primary shadow-sm' 
                      : 'bg-surface-container-low dark:bg-neutral-900 border-primary/10 dark:border-on-primary/10 text-secondary hover:bg-primary/5 hover:border-primary/20 dark:hover:border-on-primary/30'
                    }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 w-full">
          <button 
            onClick={handleGenerate}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-on-primary dark:bg-on-primary dark:text-primary font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all min-w-[200px]"
          >
            <i className="fas fa-palette"></i>
            Generate Palette
          </button>
          <button 
            onClick={generateRandomPalette}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-surface-container-low dark:bg-neutral-800 text-primary dark:text-on-primary border border-primary/20 dark:border-on-primary/20 font-medium hover:bg-primary/5 dark:hover:bg-on-primary/10 transition-all min-w-[200px]"
          >
            <i className="fas fa-random"></i>
            Random Colour
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-10 h-10 border-4 border-primary/20 dark:border-on-primary/20 border-t-primary dark:border-t-on-primary rounded-full animate-spin"></div>
          <p className="text-secondary dark:text-secondary-fixed">Generating your palette...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 mb-10 w-full animate-fade-in">
          {palette.map((color, idx) => {
            const hexColor = rgbToHex(color[0], color[1], color[2]);
            return (
              <div key={idx} className="bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <div 
                  className="h-32 sm:h-40 flex items-center justify-center cursor-pointer hover:opacity-90 active:scale-95 transition-all group"
                  style={{ backgroundColor: hexColor }}
                  onClick={() => copyToClipboard(hexColor)}
                >
                  <span className="bg-black/80 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-md font-label-mono text-xs sm:text-sm border border-white/10 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">Copy</span>
                </div>
                <div className="p-4">
                  <div className="font-semibold text-primary dark:text-on-primary mb-1 text-sm sm:text-base">{colourRoles[idx]}</div>
                  <div className="font-label-mono text-xs sm:text-sm text-primary dark:text-on-primary mb-1">{hexColor}</div>
                  <div className="text-xs text-secondary dark:text-secondary-fixed">RGB: {color[0]}, {color[1]}, {color[2]}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <button 
        onClick={() => { setShowModal(true); document.body.style.overflow = "hidden"; }}
        className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-low dark:bg-neutral-800 text-secondary border border-primary/10 hover:border-primary/30 transition-all font-medium text-sm w-fit"
      >
        <i className="fas fa-info-circle"></i>
        About the Algorithm
      </button>

      {/* Modal Overlay */}
      {showModal && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[3000] flex items-center justify-center p-4 animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowModal(false);
              document.body.style.overflow = "";
            }
          }}
        >
          <div className="bg-surface-container-high dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto relative shadow-2xl">
            <button 
              onClick={() => { setShowModal(false); document.body.style.overflow = ""; }}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-surface-container-low dark:bg-neutral-800 text-secondary hover:text-primary dark:hover:text-on-primary transition-colors"
            >
              <i className="fas fa-times"></i>
            </button>
            <h2 className="text-2xl font-semibold mb-6 text-primary dark:text-on-primary">About the Algorithm</h2>
            <div className="text-secondary dark:text-secondary-fixed space-y-4 leading-relaxed">
              <p>This colour palette generator uses colour theory algorithms to create harmonious colour schemes based on your selected base colour.</p>
              <p>The algorithm converts your chosen colour from RGB to HSL (Hue, Saturation, Lightness) colour space, then calculates related colours based on different harmony rules:</p>
              
              <ul className="space-y-3 my-6 pl-4 border-l-2 border-primary/20 dark:border-on-primary/20">
                <li className="pl-4">
                  <strong className="block text-primary dark:text-on-primary mb-1">Complementary</strong>
                  Uses colours directly opposite on the colour wheel (180° hue difference). Creates high contrast and vibrant schemes.
                </li>
                <li className="pl-4">
                  <strong className="block text-primary dark:text-on-primary mb-1">Analogous</strong>
                  Uses colours adjacent to each other on the colour wheel (30° hue difference). Creates serene and comfortable designs.
                </li>
                <li className="pl-4">
                  <strong className="block text-primary dark:text-on-primary mb-1">Triadic</strong>
                  Uses three colours evenly spaced around the colour wheel (120° hue difference). Creates vibrant yet balanced schemes.
                </li>
                <li className="pl-4">
                  <strong className="block text-primary dark:text-on-primary mb-1">Monochromatic</strong>
                  Uses variations in saturation and lightness of a single hue. Creates cohesive and elegant designs.
                </li>
              </ul>
              
              <p>Each generated palette includes five colours: Primary (your selected colour), Secondary, Accent, Background, and Text. The algorithm automatically adjusts saturation and lightness to ensure good contrast and visual appeal.</p>
              <p>Click on any colour swatch to copy its hex code to your clipboard for use in your design projects.</p>
            </div>
          </div>
        </div>
      )}

      {notification && (
        <div className="fixed bottom-6 right-6 bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-6 py-3 rounded-lg shadow-xl font-medium animate-fade-in z-[4000] flex items-center gap-2">
          <i className="fas fa-check-circle"></i>
          Color copied to clipboard!
        </div>
      )}
    </div>
  );
};




const NimiPonaFrame: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number>(760);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    let ro: ResizeObserver | null = null;
    let mo: MutationObserver | null = null;

    const measure = () => {
      try {
        const doc = iframe.contentDocument;
        const app = doc?.getElementById('app');
        if (!app) return;
        const next = Math.max(680, Math.ceil(app.scrollHeight) + 16);
        setHeight((prev) => (Math.abs(prev - next) > 2 ? next : prev));
      } catch {
        // ignore
      }
    };

    const attach = () => {
      try {
        const doc = iframe.contentDocument;
        const app = doc?.getElementById('app');
        if (!doc || !app) return;
        measure();
        ro?.disconnect();
        mo?.disconnect();
        ro = new ResizeObserver(measure);
        ro.observe(app);
        mo = new MutationObserver(measure);
        mo.observe(app, { childList: true, subtree: true, attributes: true });
      } catch {
        // ignore
      }
    };

    iframe.addEventListener('load', attach);
    if (iframe.contentDocument?.readyState === 'complete') attach();
    window.addEventListener('resize', measure);

    return () => {
      iframe.removeEventListener('load', attach);
      window.removeEventListener('resize', measure);
      ro?.disconnect();
      mo?.disconnect();
    };
  }, []);

  return (
    <div className="w-full bg-[#f4efe4] dark:bg-[#12161f] relative pointer-events-auto">
      <iframe
        ref={iframeRef}
        src="/embedded-apps/nimi-pona/index.html"
        scrolling="no"
        style={{ height: `${height}px` }}
        allow="fullscreen; autoplay; clipboard-write; clipboard-read"
        className="w-full border-none pointer-events-auto block overflow-hidden bg-[#f4efe4] dark:bg-[#12161f]"
        title="nimi pona — Toki Pona"
      />
    </div>
  );
};

const MorseCodeFrame: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number>(820);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    let ro: ResizeObserver | null = null;
    let mo: MutationObserver | null = null;

    const measure = () => {
      try {
        const doc = iframe.contentDocument;
        const app = doc?.getElementById('app');
        if (!app) return;
        const next = Math.max(680, Math.ceil(app.scrollHeight) + 16);
        setHeight((prev) => (Math.abs(prev - next) > 2 ? next : prev));
      } catch {
        // ignore
      }
    };

    const attach = () => {
      try {
        const doc = iframe.contentDocument;
        const app = doc?.getElementById('app');
        if (!doc || !app) return;
        measure();
        ro?.disconnect();
        mo?.disconnect();
        ro = new ResizeObserver(measure);
        ro.observe(app);
        mo = new MutationObserver(measure);
        mo.observe(app, { childList: true, subtree: true, attributes: true });
      } catch {
        // ignore
      }
    };

    iframe.addEventListener('load', attach);
    if (iframe.contentDocument?.readyState === 'complete') attach();
    window.addEventListener('resize', measure);

    return () => {
      iframe.removeEventListener('load', attach);
      window.removeEventListener('resize', measure);
      ro?.disconnect();
      mo?.disconnect();
    };
  }, []);

  return (
    <div className="w-full bg-[#f3ecde] dark:bg-[#110e0a] relative pointer-events-auto">
      <iframe
        ref={iframeRef}
        src="/embedded-apps/morse-code/index.html"
        scrolling="no"
        style={{ height: `${height}px` }}
        allow="fullscreen; autoplay; clipboard-write; clipboard-read; microphone"
        className="w-full border-none pointer-events-auto block overflow-hidden bg-[#f3ecde] dark:bg-[#110e0a]"
        title="Morse Code"
      />
    </div>
  );
};

const EntityEscaperFrame: React.FC = () => {
  return (
    <div className="flex flex-none w-full h-[calc(100svh-81px)] min-h-[680px] bg-[#f6f7f9] dark:bg-[#1a1a1a] relative overflow-hidden pointer-events-auto">
      <iframe
        src="/embedded-apps/entity-escaper/index.html"
        allow="fullscreen; clipboard-write; clipboard-read"
        className="w-full h-full border-none pointer-events-auto block bg-[#f6f7f9] dark:bg-[#1a1a1a]"
        title="Entity Escaper"
      />
    </div>
  );
};

const UrlExtractorFrame: React.FC = () => {
  return (
    <div className="flex flex-none w-full h-[calc(100svh-81px)] min-h-[680px] bg-[#ffffff] dark:bg-[#0f172a] relative overflow-hidden pointer-events-auto">
      <iframe
        src="/embedded-apps/url-extractor/index.html"
        allow="fullscreen; clipboard-write; clipboard-read"
        className="w-full h-full border-none pointer-events-auto block bg-[#ffffff] dark:bg-[#0f172a]"
        title="URL Extractor"
      />
    </div>
  );
};

const CutUpMachineFrame: React.FC = () => {
  return (
    <div className="flex flex-none w-full h-[calc(100svh-81px)] min-h-[680px] bg-[#f2f1ec] dark:bg-[#0c0b16] relative overflow-hidden pointer-events-auto">
      <iframe
        src="/embedded-apps/cut-up-machine/index.html"
        allow="fullscreen; clipboard-write; clipboard-read"
        className="w-full h-full border-none pointer-events-auto block bg-[#f2f1ec] dark:bg-[#0c0b16]"
        title="The Cut Up Machine"
      />
    </div>
  );
};

const TextMixerFrame: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const syncIframeTheme = () => {
    try {
      const dark = document.documentElement.classList.contains('dark');
      const doc = iframeRef.current?.contentDocument;
      if (doc?.documentElement) {
        doc.documentElement.classList.toggle('dark', dark);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    syncIframeTheme();
    const observer = new MutationObserver(syncIframeTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-none w-full h-[calc(100svh-81px)] min-h-[680px] bg-[#f4f1e8] dark:bg-[#1a1918] relative overflow-hidden pointer-events-auto">
      <iframe
        ref={iframeRef}
        src="/embedded-apps/text-mixer/index.html"
        onLoad={syncIframeTheme}
        allow="fullscreen; clipboard-write; clipboard-read"
        className="w-full h-full border-none pointer-events-auto block bg-[#f4f1e8] dark:bg-[#1a1918]"
        title="Text Mixer"
      />
    </div>
  );
};

const MorseCodeApp = () => {
  return (
    <div className="w-full mt-0 animate-fade-in h-[900px]">
      <iframe 
        srcDoc={rawMorseCodeHtml} 
        className="w-full h-full border-0" 
        allow="autoplay; clipboard-write; clipboard-read"
        title="Morse Code Tool"
      />
    </div>
  );
};

const UrlExtractorApp = () => {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [status, setStatus] = useState('Ready. Enter a URL to begin.');
  const [extractedUrls, setExtractedUrls] = useState<any[]>([]);
  
  const [filterText, setFilterText] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [uniqueOnly, setUniqueOnly] = useState(true);
  const [showBadges, setShowBadges] = useState(true);

  const CORS_PROXIES = [
      'https://api.allorigins.win/raw?url=',
      'https://corsproxy.io/?',
      'https://api.codetabs.com/v1/proxy?quest='
  ];

  const getUrlType = (urlStr: string, baseOrigin: string) => {
      try {
          const urlObj = new URL(urlStr);
          const baseObj = new URL(baseOrigin);
          const isInternal = urlObj.hostname === baseObj.hostname ||
                            urlObj.hostname.endsWith('.' + baseObj.hostname) ||
                            !urlObj.hostname.includes('.');
          const pathname = urlObj.pathname.toLowerCase();
          if (pathname.match(/\.(jpg|jpeg|png|gif|webp|svg|ico|bmp|tiff)$/)) {
              return isInternal ? 'internal-image' : 'external-image';
          }
          if (pathname.match(/\.css$/)) {
              return isInternal ? 'internal-css' : 'external-css';
          }
          if (pathname.match(/\.js$/)) {
              return isInternal ? 'internal-js' : 'external-js';
          }
          if (pathname.match(/\.(pdf|doc|docx|xls|xlsx|ppt|pptx)$/)) {
              return isInternal ? 'internal-doc' : 'external-doc';
          }
          return isInternal ? 'internal' : 'external';
      } catch {
          return 'external';
      }
  };

  const cleanAndNormalizeUrl = (urlStr: string, base: URL) => {
      if (urlStr.startsWith('data:') || urlStr.startsWith('#') || urlStr === '') {
          return null;
      }
      urlStr = urlStr.split('#')[0];
      try {
          if (urlStr.startsWith('//')) {
              urlStr = base.protocol + urlStr;
          } else if (urlStr.startsWith('/')) {
              urlStr = base.origin + urlStr;
          } else if (!urlStr.startsWith('http')) {
              urlStr = new URL(urlStr, base.origin).href;
          }
          const urlObj = new URL(urlStr);
          const trackingParams = ['utm_', 'fbclid', 'gclid', 'msclkid', 'dclid', 'ref', 'source'];
          urlObj.searchParams.forEach((value, key) => {
              if (trackingParams.some(param => key.startsWith(param))) {
                  urlObj.searchParams.delete(key);
              }
          });
          let cleanUrl = urlObj.href;
          if (cleanUrl.endsWith('/')) {
              cleanUrl = cleanUrl.slice(0, -1);
          }
          return cleanUrl;
      } catch {
          return urlStr;
      }
  };

  const extractUrlsFromHTML = (html: string, baseUrl: string) => {
      const urls: any[] = [];
      const base = new URL(baseUrl);
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');

      const addUrl = (urlStr: string | null) => {
          if (urlStr && urlStr.trim() && !urlStr.startsWith('javascript:') && !urlStr.startsWith('mailto:')) {
              const cleanUrl = cleanAndNormalizeUrl(urlStr.trim(), base);
              if (cleanUrl) {
                  urls.push({
                      url: cleanUrl,
                      type: getUrlType(cleanUrl, base.origin),
                      original: urlStr.trim()
                  });
              }
          }
      };

      const urlAttributes = [
          { selector: 'a[href]', attr: 'href' },
          { selector: 'img[src]', attr: 'src' },
          { selector: 'link[href]', attr: 'href' },
          { selector: 'script[src]', attr: 'src' },
          { selector: 'iframe[src]', attr: 'src' },
          { selector: 'source[src]', attr: 'src' },
          { selector: 'video[src]', attr: 'src' },
          { selector: 'audio[src]', attr: 'src' },
          { selector: 'embed[src]', attr: 'src' },
          { selector: 'object[data]', attr: 'data' },
          { selector: 'form[action]', attr: 'action' },
          { selector: '*[data-src]', attr: 'data-src' },
          { selector: '*[data-href]', attr: 'data-href' },
          { selector: '*[data-url]', attr: 'data-url' }
      ];

      urlAttributes.forEach(({ selector, attr }) => {
          const elements = doc.querySelectorAll(selector);
          elements.forEach(element => {
              addUrl(element.getAttribute(attr));
          });
      });
      
      const imgElements = doc.querySelectorAll('img[srcset]');
      imgElements.forEach(element => {
          const srcset = element.getAttribute('srcset');
          if (srcset) {
              srcset.split(',').forEach(part => {
                  const src = part.trim().split(' ')[0];
                  if (src) addUrl(src);
              });
          }
      });

      const metaElements = doc.querySelectorAll('meta[content]');
      metaElements.forEach(el => {
          const property = el.getAttribute('property');
          const itemprop = el.getAttribute('itemprop');
          if (property && ['og:image', 'og:url', 'og:video'].includes(property)) {
              addUrl(el.getAttribute('content'));
          }
          if (itemprop && ['image', 'url'].includes(itemprop)) {
              addUrl(el.getAttribute('content'));
          }
      });

      const styleElements = doc.querySelectorAll('*[style*="url("]');
      styleElements.forEach(el => {
          const style = el.getAttribute('style');
          if (style) {
              const urlMatch = style.match(/url\(['"]?([^'")]+)['"]?\)/i);
              if (urlMatch) addUrl(urlMatch[1]);
          }
      });

      return urls;
  };

  const fetchWithTimeout = (urlStr: string, timeoutMs: number) => {
      return Promise.race([
          fetch(urlStr),
          new Promise<Response>((_, reject) =>
              setTimeout(() => reject(new Error('Request timeout')), timeoutMs)
          )
      ]);
  };

  const handleFetch = async () => {
      if (!url.trim()) {
          setError('Please enter a valid URL');
          return;
      }
      
      let fullUrl = url.trim();
      try {
          new URL(fullUrl.startsWith('http') ? fullUrl : `https://${fullUrl}`);
      } catch {
          setError('Please enter a valid URL (e.g., https://example.com)');
          return;
      }

      fullUrl = fullUrl.startsWith('http') ? fullUrl : `https://${fullUrl}`;
      
      setIsLoading(true);
      setError('');
      setSuccess('');
      setExtractedUrls([]);
      setStatus(`Fetching ${new URL(fullUrl).hostname}...`);

      try {
          let html = null;
          let lastError = null;

          for (let i = 0; i < CORS_PROXIES.length; i++) {
              const proxyUrl = CORS_PROXIES[i] + encodeURIComponent(fullUrl);
              try {
                  setStatus(`Trying proxy ${i + 1}/${CORS_PROXIES.length}...`);
                  const response = await fetchWithTimeout(proxyUrl, 15000);
                  if (!response.ok) {
                      throw new Error(`HTTP ${response.status}`);
                  }
                  html = await response.text();
                  break;
              } catch (err: any) {
                  lastError = err;
                  console.warn(`Proxy ${i} failed:`, err);
              }
          }

          if (!html) {
              throw new Error(`All proxies failed. Last error: ${lastError?.message || 'Unknown error'}`);
          }

          setStatus('Extracting URLs from HTML...');
          const urls = extractUrlsFromHTML(html, fullUrl);

          if (urls.length === 0) {
              throw new Error('No URLs found on this webpage');
          }

          setExtractedUrls(urls);
          setSuccess(`Successfully extracted ${urls.length} URLs from ${new URL(fullUrl).hostname}`);
          setStatus(`Complete!`);
      } catch (err: any) {
          console.error('Fetch error:', err);
          setError(`Failed to fetch webpage: ${err.message}. Try a different URL or check your connection.`);
          setStatus('Error');
      } finally {
          setIsLoading(false);
      }
  };

  const getFilteredUrls = () => {
      let filtered = [...extractedUrls];

      if (filterText) {
          const filterLower = filterText.toLowerCase();
          filtered = filtered.filter(item =>
              item.url.toLowerCase().includes(filterLower) ||
              item.original.toLowerCase().includes(filterLower)
          );
      }

      if (typeFilter !== 'all') {
          filtered = filtered.filter(item => item.type.includes(typeFilter));
      }

      if (uniqueOnly) {
          const seen = new Set();
          filtered = filtered.filter(item => {
              if (seen.has(item.url)) return false;
              seen.add(item.url);
              return true;
          });
      }

      return filtered;
  };

  const handleCopy = () => {
      const filtered = getFilteredUrls();
      if (filtered.length === 0) {
          setError('No URLs to copy.');
          return;
      }
      const text = filtered.map(u => u.url).join('\n');
      navigator.clipboard.writeText(text).then(() => {
          setSuccess(`Copied ${filtered.length} URLs to clipboard`);
      }).catch(() => {
          setError('Failed to copy to clipboard.');
      });
  };

  const handleRemoveDupes = () => {
      setUniqueOnly(true);
      setSuccess('Duplicate filter applied.');
  };

  const handleClear = () => {
      setUrl('');
      setExtractedUrls([]);
      setError('');
      setSuccess('');
      setStatus('Ready. Enter a URL to begin.');
  };

  const filteredUrls = getFilteredUrls();

  const getBadgeStyle = (type: string) => {
      if (type.includes('image')) return { bg: 'bg-[#7c2d12] dark:bg-[#7c2d12]', text: 'text-[#fed7aa] dark:text-[#fed7aa]', label: 'IMG' };
      if (type.includes('css')) return { bg: 'bg-[#5b21b6] dark:bg-[#5b21b6]', text: 'text-[#ede9fe] dark:text-[#ede9fe]', label: 'CSS' };
      if (type.includes('js')) return { bg: 'bg-[#92400e] dark:bg-[#92400e]', text: 'text-[#fef3c7] dark:text-[#fef3c7]', label: 'JS' };
      if (type.includes('doc')) return { bg: 'bg-[#78350f] dark:bg-[#78350f]', text: 'text-[#fde68a] dark:text-[#fde68a]', label: 'EXT' };
      if (type.includes('internal')) return { bg: 'bg-primary/20 dark:bg-on-primary/20', text: 'text-primary dark:text-on-primary', label: 'INT' };
      return { bg: 'bg-[#78350f] dark:bg-[#78350f]', text: 'text-[#fde68a] dark:text-[#fde68a]', label: 'EXT' };
  };

  return (
    <div className="w-full mt-0 animate-fade-in text-left">
      <header className="mb-6">
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          Fetch and extract all links, images, scripts and assets from any webpage.
        </p>
      </header>

      <div className="flex flex-col gap-6 w-full">
        <div className="flex gap-4 items-center flex-wrap md:flex-nowrap">
            <input 
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleFetch()}
              className="flex-1 w-full p-3 bg-transparent border border-primary/20 dark:border-on-primary/20 rounded-lg text-primary dark:text-on-primary focus:outline-none focus:border-primary transition-colors"
            />
            <button 
              onClick={handleFetch}
              disabled={isLoading}
              className={`px-6 py-3 rounded-lg font-medium transition-all w-full md:w-auto ${isLoading ? 'bg-surface-container-low dark:bg-neutral-800 text-secondary cursor-not-allowed opacity-50' : 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary hover:shadow-lg'}`}
            >
              {isLoading ? 'Fetching...' : 'Fetch & Extract'}
            </button>
        </div>

        {error && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-sm">
                {error}
            </div>
        )}
        {success && (
            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-500 text-sm">
                {success}
            </div>
        )}

        {extractedUrls.length > 0 && (
            <div className="flex flex-col gap-4 mt-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 rounded-lg bg-surface-container-low dark:bg-neutral-800 border border-primary/10 text-center">
                        <div className="text-2xl font-bold text-primary dark:text-on-primary">{extractedUrls.length}</div>
                        <div className="text-xs text-secondary uppercase tracking-wider mt-1">Total URLs</div>
                    </div>
                    <div className="p-4 rounded-lg bg-surface-container-low dark:bg-neutral-800 border border-primary/10 text-center">
                        <div className="text-2xl font-bold text-primary dark:text-on-primary">{new Set(extractedUrls.map(u => u.url)).size}</div>
                        <div className="text-xs text-secondary uppercase tracking-wider mt-1">Unique URLs</div>
                    </div>
                    <div className="p-4 rounded-lg bg-surface-container-low dark:bg-neutral-800 border border-primary/10 text-center">
                        <div className="text-2xl font-bold text-primary dark:text-on-primary">{extractedUrls.filter(u => u.type.includes('internal')).length}</div>
                        <div className="text-xs text-secondary uppercase tracking-wider mt-1">Internal</div>
                    </div>
                    <div className="p-4 rounded-lg bg-surface-container-low dark:bg-neutral-800 border border-primary/10 text-center">
                        <div className="text-2xl font-bold text-primary dark:text-on-primary">{extractedUrls.filter(u => u.type.includes('external')).length}</div>
                        <div className="text-xs text-secondary uppercase tracking-wider mt-1">External</div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 p-4 bg-surface-container-low dark:bg-neutral-800 rounded-lg border border-primary/10">
                    <input 
                      type="text"
                      placeholder="Filter by keyword..."
                      value={filterText}
                      onChange={(e) => setFilterText(e.target.value)}
                      className="px-3 py-2 text-sm bg-transparent border border-primary/20 dark:border-on-primary/20 rounded-md text-primary dark:text-on-primary focus:outline-none flex-1 min-w-[200px]"
                    />
                    <select 
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="px-3 py-2 text-sm bg-transparent border border-primary/20 dark:border-on-primary/20 rounded-md text-primary dark:text-on-primary focus:outline-none appearance-none"
                    >
                        <option value="all">All Types</option>
                        <option value="internal">Internal Links</option>
                        <option value="external">External Links</option>
                        <option value="image">Images</option>
                        <option value="css">CSS</option>
                        <option value="js">JavaScript</option>
                    </select>
                    <label className="flex items-center gap-2 text-sm text-secondary cursor-pointer">
                        <input type="checkbox" checked={uniqueOnly} onChange={(e) => setUniqueOnly(e.target.checked)} className="accent-primary" />
                        Unique only
                    </label>
                    <label className="flex items-center gap-2 text-sm text-secondary cursor-pointer">
                        <input type="checkbox" checked={showBadges} onChange={(e) => setShowBadges(e.target.checked)} className="accent-primary" />
                        Show badges
                    </label>
                </div>

                <div className="w-full bg-surface-container-low dark:bg-neutral-900 border border-primary/20 dark:border-on-primary/20 rounded-lg overflow-hidden flex flex-col">
                    <div className="max-h-[500px] overflow-y-auto p-4 flex flex-col gap-2 font-mono text-[11px] md:text-xs">
                        {filteredUrls.length === 0 ? (
                            <div className="text-center text-secondary py-8">No URLs match the current filters.</div>
                        ) : (
                            filteredUrls.map((item, idx) => {
                                const badge = getBadgeStyle(item.type);
                                return (
                                    <div key={idx} className="flex flex-wrap md:flex-nowrap items-center gap-3 p-2 rounded-md hover:bg-primary/5 dark:hover:bg-on-primary/10 break-all">
                                        {showBadges && (
                                            <span className={`px-2 py-0.5 rounded font-bold shrink-0 ${badge.bg} ${badge.text}`}>
                                                {badge.label}
                                            </span>
                                        )}
                                        <span className="text-primary dark:text-on-primary opacity-80">{item.url}</span>
                                    </div>
                                );
                            })
                        )}
                    </div>
                    <div className="flex flex-wrap gap-2 p-4 border-t border-primary/10">
                        <button onClick={() => {
                            const sorted = [...extractedUrls].sort((a, b) => a.url.localeCompare(b.url));
                            setExtractedUrls(sorted);
                        }} className="px-4 py-2 text-xs font-medium rounded-md bg-surface-container-high dark:bg-neutral-800 text-primary dark:text-on-primary hover:bg-primary/10">Sort A-Z</button>
                        <button onClick={handleRemoveDupes} className="px-4 py-2 text-xs font-medium rounded-md bg-amber-500/20 text-amber-600 dark:text-amber-400 hover:bg-amber-500/30">Remove Duplicates</button>
                        <div className="flex-1"></div>
                        <button onClick={handleClear} className="px-4 py-2 text-xs font-medium rounded-md bg-red-500/20 text-red-600 dark:text-red-400 hover:bg-red-500/30">Clear</button>
                        <button onClick={handleCopy} className="px-4 py-2 text-xs font-medium rounded-md bg-primary text-on-primary dark:bg-on-primary dark:text-primary hover:opacity-90">Copy All</button>
                    </div>
                </div>
            </div>
        )}
        
        <div className="text-xs text-secondary mt-2">
            Status: {status}
        </div>
      </div>
    </div>
  );
};

const HtmlEntityEscaperApp = () => {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const escapeHtml = (text: string) => {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  const output = escapeHtml(input);

  const handleCopy = async () => {
    if (output) {
      try {
        await navigator.clipboard.writeText(output);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      } catch (err) {
        console.error('Failed to copy', err);
      }
    }
  };

  return (
    <div className="w-full mt-0 animate-fade-in text-left">
      <header className="mb-6">
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          Escape HTML entities: &lt; &gt; &amp; &quot; &apos;
        </p>
      </header>

      <div className="flex flex-col gap-6 w-full max-w-3xl">
        <div className="flex flex-col gap-2">
          <label htmlFor="input" className="text-secondary dark:text-secondary-fixed font-medium text-sm">Input Text:</label>
          <textarea 
            id="input" 
            placeholder="Paste your text here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full p-4 border border-primary/20 dark:border-on-primary/20 rounded-lg bg-transparent text-primary dark:text-on-primary min-h-[150px] font-mono text-sm focus:outline-none focus:border-primary transition-colors"
          ></textarea>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="output" className="text-secondary dark:text-secondary-fixed font-medium text-sm">Escaped Output:</label>
          <textarea 
            id="output" 
            readOnly
            value={output}
            className="w-full p-4 border border-primary/20 dark:border-on-primary/20 rounded-lg bg-surface-container-low dark:bg-neutral-900 text-primary dark:text-on-primary min-h-[150px] font-mono text-sm focus:outline-none"
          ></textarea>
        </div>

        <button 
          onClick={handleCopy}
          className={`w-full py-4 rounded-lg font-medium transition-all ${copied ? 'bg-green-500 text-white' : 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary hover:shadow-lg hover:-translate-y-0.5'}`}
        >
          {copied ? 'Copied!' : 'Copy to Clipboard'}
        </button>
      </div>
    </div>
  );
};

const PhoneticAlphabetApp = () => {
  const [text, setText] = useState('');

  const ukPhonetic: Record<string, string> = {
      'A': 'Apple', 'B': 'Bravo', 'C': 'Charlie', 'D': 'Delta',
      'E': 'Echo', 'F': 'Freddie', 'G': 'Golf', 'H': 'Hotel',
      'I': 'India', 'J': 'Juliette', 'K': 'Kilo', 'L': 'London',
      'M': 'Monkey', 'N': 'November', 'O': 'Orange', 'P': 'Papa',
      'Q': 'Queen', 'R': 'Robert', 'S': 'Sugar', 'T': 'Tommy',
      'U': 'Uncle', 'V': 'Victor', 'W': 'Whiskey', 'X': 'X-Ray',
      'Y': 'Yellow', 'Z': 'Zulu',
      '0': 'Zero', '1': 'One', '2': 'Two', '3': 'Three',
      '4': 'Four', '5': 'Five', '6': 'Six', '7': 'Seven',
      '8': 'Eight', '9': 'Nine'
  };

  const renderPhonetic = () => {
    if (!text.trim()) {
      return <div className="text-secondary italic text-center py-10">Enter text above to see the phonetic conversion</div>;
    }

    const elements: JSX.Element[] = [];
    let i = 0;
    
    for (const char of text.toUpperCase()) {
      if (ukPhonetic[char]) {
        elements.push(
          <span key={i} className="inline-block mx-1 my-1">
            <span className="font-bold text-primary dark:text-on-primary mr-1">{char}:</span>
            <span className="text-secondary dark:text-secondary-fixed">{ukPhonetic[char]}</span>
          </span>
        );
      } else if (char === ' ') {
        elements.push(
          <span key={i} className="inline-block mx-1 my-1">
            <span className="text-secondary dark:text-secondary-fixed opacity-50">[space]</span>
          </span>
        );
      } else if (char === '\n') {
        elements.push(<br key={i} />);
      } else {
        elements.push(
          <span key={i} className="inline-block mx-1 my-1">
            <span className="text-secondary dark:text-secondary-fixed">{char}</span>
          </span>
        );
      }
      i++;
    }
    
    return <div className="leading-relaxed">{elements}</div>;
  };

  return (
    <div className="w-full mt-0 animate-fade-in text-left">
      <header className="mb-6">
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          Convert text to the UK/NATO phonetic alphabet
        </p>
      </header>

      <div className="flex flex-col gap-6 w-full">
        <div className="flex flex-col gap-2">
          <label htmlFor="textInput" className="text-secondary dark:text-secondary-fixed font-medium text-sm">Enter your text:</label>
          <textarea 
            id="textInput" 
            placeholder="Type or paste text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full p-4 border border-primary/20 dark:border-on-primary/20 rounded-lg bg-transparent text-primary dark:text-on-primary min-h-[120px] text-base focus:outline-none focus:border-primary transition-colors"
          ></textarea>
        </div>

        <div className="flex flex-col gap-2">
          <div className="text-secondary dark:text-secondary-fixed font-medium text-sm">Phonetic Output:</div>
          <div className="w-full p-6 border border-primary/20 dark:border-on-primary/20 rounded-lg bg-surface-container-low dark:bg-neutral-900 min-h-[150px]">
            {renderPhonetic()}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-primary/10">
          <div className="text-secondary dark:text-secondary-fixed font-medium text-sm mb-4 uppercase tracking-wider">Reference</div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 text-sm">
            {Object.entries(ukPhonetic).map(([char, word]) => (
              <div key={char} className="text-secondary dark:text-secondary-fixed">
                <span className="font-bold text-primary dark:text-on-primary mr-2">{char}</span>
                {word}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const SemaphoreApp = () => {
    const defaultText = "Semaphore is a hand held signalling system used in a visual telegraphy to communicate messages over distances with two flags";

    const [inputText, setInputText] = useState(defaultText);
    const [isAnimating, setIsAnimating] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');

    const semaphorePositions: Record<string, [number, number]> = {
        'a': [225, 180],
        'b': [225, 135],
        'c': [225, 90],
        'd': [225, 45],
        'e': [180, 45],
        'f': [180, 90],
        'g': [180, 135],
        'h': [135, 90],
        'i': [90, 135],
        'j': [0, 180],
        'k': [180, 225],
        'l': [135, 225],
        'm': [90, 45],
        'n': [45, 90],
        'o': [315, 135],
        'p': [315, 90],
        'q': [315, 45],
        'r': [135, 180],
        's': [90, 180],
        't': [90, 225],
        'u': [135, 315],
        'v': [225, 0],
        'w': [315, 225],
        'x': [315, 180],
        'y': [135, 45],
        'z': [90, 315],
        ' ': [0, 0]
    };

    useEffect(() => {
        if (isAnimating && currentIndex < displayText.length) {
            const timer = setTimeout(() => {
                setCurrentIndex(currentIndex + 1);
            }, 200);
            return () => clearTimeout(timer);
        } else if (currentIndex >= displayText.length && isAnimating) {
            setIsAnimating(false);
        }
    }, [currentIndex, isAnimating, displayText]);

    const handleTranslate = () => {
        const cleaned = inputText.toLowerCase().replace(/[^a-z ]/g, '');
        setDisplayText(cleaned);
        setCurrentIndex(0);
        setIsAnimating(true);
    };

    const handleClear = () => {
        setInputText('');
        setDisplayText('');
        setCurrentIndex(0);
        setIsAnimating(false);
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleTranslate();
        }
    };

    const renderFlag = (angle: number, side: 'left' | 'right') => {
        const cx = 50;
        const cy = 50;
        const length = 35;
        const rad = (angle * Math.PI) / 180;
        const x = cx + length * Math.cos(rad);
        const y = cy + length * Math.sin(rad);

        const flagLength = 12;
        const flagWidth = 8;
        const flagColor = side === 'left' ? '#2563eb' : '#dc2626';
        
        return (
            <g className="transition-transform duration-100 ease-in-out">
                <line
                    x1={cx}
                    y1={cy}
                    x2={x}
                    y2={y}
                    stroke="#888"
                    strokeWidth="2"
                />
                <rect
                    x={x}
                    y={y}
                    width={flagWidth}
                    height={flagLength}
                    fill={flagColor}
                    transform={`rotate(${angle + 90} ${x} ${y})`}
                />
            </g>
        );
    };

    const renderSemaphore = (char: string) => {
        const position = semaphorePositions[char] || [0, 0];

        return (
            <svg width="100%" height="100%" viewBox="0 0 100 100" className="drop-shadow-sm">
                <circle cx="50" cy="50" r="4" fill="#888" />
                {renderFlag(position[0], 'left')}
                {renderFlag(position[1], 'right')}
            </svg>
        );
    };

    return (
        <div className="w-full mt-0 animate-fade-in text-left">
            <header className="mb-6">
                <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
                    Translate text to the Semaphore flag signalling system.
                </p>
            </header>

            <div className="flex flex-col gap-6 w-full">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <textarea
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={handleKeyPress}
                            placeholder="Enter text to translate"
                            className="w-full p-4 border border-primary/20 dark:border-on-primary/20 rounded-lg bg-transparent text-primary dark:text-on-primary min-h-[120px] resize-y focus:outline-none focus:border-primary transition-colors font-mono text-sm"
                        />
                    </div>
                    
                    <div className="flex md:flex-col gap-3 justify-start">
                        <button
                            onClick={handleTranslate}
                            disabled={!inputText.trim() || isAnimating}
                            className={`px-6 py-4 rounded-lg font-medium transition-all min-w-[140px] flex-1 md:flex-none ${!inputText.trim() || isAnimating ? 'bg-surface-container-low dark:bg-neutral-800 text-secondary cursor-not-allowed opacity-50' : 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary hover:shadow-lg'}`}
                        >
                            {isAnimating ? 'TRANSLATING' : 'TRANSLATE'}
                        </button>

                        <button
                            onClick={handleClear}
                            className="px-6 py-4 rounded-lg font-medium transition-all border border-primary/20 dark:border-on-primary/20 text-primary dark:text-on-primary hover:bg-primary/5 dark:hover:bg-on-primary/10 flex-1 md:flex-none"
                        >
                            CLEAR
                        </button>
                    </div>
                </div>

                <div className="w-full p-6 border border-primary/20 dark:border-on-primary/20 rounded-lg bg-surface-container-low dark:bg-neutral-900 mt-4">
                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-primary/10">
                        <div className="flex items-center gap-2">
                            <span className={`w-2.5 h-2.5 rounded-full shadow-sm ${isAnimating ? 'bg-green-500 shadow-green-500/50' : 'bg-secondary opacity-50'}`}></span>
                            <span className="text-sm font-medium text-primary dark:text-on-primary uppercase tracking-wider">
                                {isAnimating
                                    ? `TRANSMITTING: ${currentIndex}/${displayText.length}`
                                    : displayText
                                        ? 'TRANSMISSION COMPLETE'
                                        : 'AWAITING INPUT'
                                }
                            </span>
                        </div>

                        {displayText && (
                            <div className="text-xs text-secondary font-mono">
                                {displayText.length} CHAR{displayText.length !== 1 ? 'S' : ''}
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-[repeat(auto-fill,minmax(60px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-2 md:gap-3">
                        {displayText ? (
                            displayText.split('').map((char, idx) => (
                                <div
                                    key={idx}
                                    className={`aspect-square flex items-center justify-center border rounded-md transition-all duration-300 ${idx < currentIndex ? 'border-primary/20 bg-surface-container-high dark:bg-neutral-800' : 'border-primary/5 bg-surface-container dark:bg-neutral-950 opacity-40 grayscale-[0.8]'}`}
                                >
                                    {idx < currentIndex ? renderSemaphore(char) : (
                                        <div className="w-2 h-2 rounded-full bg-secondary/30"></div>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full flex flex-col items-center justify-center py-16 text-secondary dark:text-secondary-fixed">
                                <div className="mb-4 opacity-50">
                                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"></path>
                                    </svg>
                                </div>
                                <p className="text-sm italic tracking-wide">ENTER TEXT TO SEE SEMAPHORE FLAGS</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-primary/10">
                    <div className="flex flex-wrap gap-6 text-xs text-secondary uppercase tracking-wider font-medium">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 border border-primary/30 rounded-sm"></div>
                            <span>INACTIVE SIGNAL</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-primary/20 dark:bg-on-primary/20 border border-primary/40 rounded-sm"></div>
                            <span>ACTIVE SIGNAL</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-4 bg-[#2563eb] rounded-sm"></div>
                            <span>LEFT FLAG</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-4 bg-[#dc2626] rounded-sm"></div>
                            <span>RIGHT FLAG</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const HostIoApp = ({ hostToken }: { hostToken?: string }) => {
    const [domain, setDomain] = useState('example.com');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
    const [data, setData] = useState<any>(null);

    const API_BASE = 'https://host.io';

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB') + ' ' + date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    };

    const showStatus = (message: string, type: 'success' | 'error' = 'success') => {
        setStatus({ message, type });
        if (type === 'success') {
            setTimeout(() => setStatus(null), 3000);
        }
    };

    const fetchHostIOData = async (endpoint: string) => {
        const url = `${API_BASE}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${hostToken || ''}`
        };

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: headers
            });

            if (!response.ok) {
                if (response.status === 404) {
                    const errorData = await response.json().catch(() => ({}));
                    throw new Error(errorData.error || 'Domain not found');
                } else if (response.status === 401 || response.status === 403 || response.status === 400) {
                    throw new Error('Authentication failed - Please check your HOST_TOKEN');
                } else {
                    throw new Error(`HTTP ${response.status}`);
                }
            }

            return await response.json();
        } catch (error: any) {
            throw new Error(`Failed to fetch data: ${error.message}`);
        }
    };

    const handleFetch = async (domainToFetch: string = domain) => {
        if (!domainToFetch || !domainToFetch.trim()) {
            showStatus('Please enter a valid domain', 'error');
            return;
        }

        if (!hostToken) {
            showStatus('Host.io token is missing. Please set HOST_TOKEN in your Netlify environment.', 'error');
            return;
        }

        let cleanDomain = domainToFetch.trim().toLowerCase();
        if (cleanDomain.startsWith('http://')) cleanDomain = cleanDomain.replace('http://', '');
        if (cleanDomain.startsWith('https://')) cleanDomain = cleanDomain.replace('https://', '');
        if (cleanDomain.startsWith('www.')) cleanDomain = cleanDomain.replace('www.', '');
        cleanDomain = cleanDomain.replace(/\/$/, '');
        
        setDomain(cleanDomain);
        setLoading(true);
        setStatus(null);
        setData(null);

        try {
            const fullData = await fetchHostIOData(`/api/full/${cleanDomain}`);
            setData(fullData);
            showStatus(`Successfully analysed ${cleanDomain}`);
        } catch (error: any) {
            console.error('Error:', error);
            showStatus(error.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    const renderDataRow = (label: string, value: any) => {
        let displayValue: React.ReactNode = value || 'N/A';

        if (Array.isArray(value)) {
            if (value.length === 0) {
                displayValue = 'None';
            } else {
                displayValue = (
                    <div className="flex flex-col gap-1">
                        {value.map((item, i) => (
                            <div key={i} className="text-xs break-all text-secondary dark:text-secondary-fixed">{item}</div>
                        ))}
                    </div>
                );
            }
        } else if (typeof value === 'object' && value !== null) {
            displayValue = (
                <div className="flex flex-col gap-1">
                    {Object.entries(value).map(([k, v], i) => (
                        <div key={i} className="text-xs break-all">
                            <span className="font-semibold text-primary dark:text-on-primary">{k}:</span> <span className="text-secondary dark:text-secondary-fixed">{String(v)}</span>
                        </div>
                    ))}
                </div>
            );
        } else if (typeof value === 'string' && (value.startsWith('http') || label === 'URL')) {
            displayValue = (
                <a href={value.startsWith('http') ? value : `http://${value}`} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline break-all">
                    {value}
                </a>
            );
        }

        return (
            <div className="flex flex-col sm:flex-row justify-between py-3 border-b border-primary/10 dark:border-on-primary/10 last:border-0 gap-1 sm:gap-4">
                <div className="text-xs font-medium text-secondary dark:text-secondary-fixed shrink-0">{label}</div>
                <div className="text-sm font-normal text-primary dark:text-on-primary sm:text-right break-words min-w-0 flex-1">{displayValue}</div>
            </div>
        );
    };

    const renderWebData = () => {
        if (!data?.web || data.web.error) return <div className="text-red-500 text-sm bg-red-500/10 p-3 rounded border-l-2 border-red-500">No web metadata available</div>;
        const w = data.web;
        return (
            <div className="flex flex-col">
                {renderDataRow('Domain', w.domain)}
                {w.rank && renderDataRow('Global Rank', `#${w.rank}`)}
                {renderDataRow('URL', w.url)}
                {renderDataRow('IP Address', w.ip)}
                {renderDataRow('Last Scraped', formatDate(w.date))}
                {w.length && renderDataRow('Content Size', `${Math.round(w.length / 1024)} KB`)}
                {renderDataRow('Encoding', w.encoding)}
                {renderDataRow('Title', w.title)}
                {renderDataRow('Description', w.description)}
                {w.copyright && renderDataRow('Copyright', w.copyright)}
                {w.server && renderDataRow('Server', w.server)}
                {w.links && w.links.length > 0 && renderDataRow('External Links', w.links)}
            </div>
        );
    };

    const renderDNSData = () => {
        if (!data?.dns || data.dns.error) return <div className="text-red-500 text-sm bg-red-500/10 p-3 rounded border-l-2 border-red-500">No DNS records available</div>;
        const d = data.dns;
        return (
            <div className="flex flex-col">
                {renderDataRow('Domain', d.domain)}
                {d.a && d.a.length > 0 && renderDataRow('A Records (IPv4)', d.a)}
                {d.aaaa && d.aaaa.length > 0 && renderDataRow('AAAA Records (IPv6)', d.aaaa)}
                {d.mx && d.mx.length > 0 && renderDataRow('MX Records (Mail)', d.mx)}
                {d.ns && d.ns.length > 0 && renderDataRow('NS Records (Nameservers)', d.ns)}
            </div>
        );
    };

    const renderIPData = () => {
        if (!data?.ipinfo || Object.keys(data.ipinfo).length === 0) return <div className="text-red-500 text-sm bg-red-500/10 p-3 rounded border-l-2 border-red-500">No IP information available</div>;
        
        return (
            <div className="flex flex-col gap-4">
                {Object.entries(data.ipinfo).map(([ip, info]: [string, any]) => (
                    <div key={ip} className="pb-3 border-b border-primary/10 dark:border-on-primary/10 last:border-0 last:pb-0">
                        <h4 className="text-blue-500 font-medium mb-2 text-sm">{ip}</h4>
                        <div className="flex flex-col">
                            {info.city && renderDataRow('City', info.city)}
                            {info.region && renderDataRow('Region', info.region)}
                            {info.country && renderDataRow('Country', info.country)}
                            {info.loc && renderDataRow('Location', info.loc)}
                            {info.timezone && renderDataRow('Timezone', info.timezone)}
                        </div>
                        {info.asn && (
                            <div className="mt-3 p-3 bg-primary/5 dark:bg-on-primary/5 rounded-md border border-primary/10">
                                <h5 className="text-xs font-semibold text-secondary mb-2 uppercase tracking-wider">ASN Information</h5>
                                {info.asn.asn && renderDataRow('ASN', info.asn.asn)}
                                {info.asn.name && renderDataRow('Name', info.asn.name)}
                                {info.asn.domain && renderDataRow('Domain', info.asn.domain)}
                                {info.asn.route && renderDataRow('Route', info.asn.route)}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        );
    };

    const renderRelatedData = () => {
        if (!data?.related || Object.keys(data.related).length === 0) return <div className="text-red-500 text-sm bg-red-500/10 p-3 rounded border-l-2 border-red-500">No related domain data available</div>;
        
        return (
            <div className="flex flex-col gap-5">
                {Object.entries(data.related).map(([field, items]: [string, any]) => {
                    if (!items || items.length === 0) return null;
                    return (
                        <div key={field}>
                            <h4 className="text-blue-500 font-medium mb-3 text-sm capitalize">{field.replace('backlinks', 'Back Links')}</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                {items.map((item: any, i: number) => (
                                    <div key={i} className="bg-primary/5 dark:bg-on-primary/5 border border-primary/10 dark:border-on-primary/20 rounded-md p-3">
                                        <div className="font-medium text-sm mb-1 break-all text-primary dark:text-on-primary">{item.value}</div>
                                        <div className="text-xs text-secondary flex items-center">
                                            Related: <span className="ml-1.5 bg-blue-500/20 text-blue-500 dark:bg-blue-400/20 dark:text-blue-300 px-2 py-0.5 rounded-full font-semibold">{item.count.toLocaleString()}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    const renderExtendedData = () => {
        if (!data) return <div className="text-red-500 text-sm bg-red-500/10 p-3 rounded border-l-2 border-red-500">No extended data available</div>;
        
        const dataPoints = [
            { name: 'Web Metadata', has: !!data.web },
            { name: 'DNS Records', has: !!data.dns },
            { name: 'IP Information', has: !!data.ipinfo && Object.keys(data.ipinfo).length > 0 },
            { name: 'Related Domains', has: !!data.related && Object.keys(data.related).length > 0 }
        ];

        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {dataPoints.map((point, i) => (
                    <div key={i} className="p-3 border border-primary/20 dark:border-on-primary/20 rounded-md flex justify-between items-center bg-surface-container-low dark:bg-neutral-900">
                        <span className="text-xs text-secondary dark:text-secondary-fixed font-medium">{point.name}</span>
                        <span className={point.has ? 'text-green-500' : 'text-red-500'}>
                            {point.has ? '✓' : '✗'}
                        </span>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className="w-full mt-0 animate-fade-in text-left font-sans">
            <header className="mb-6">
                <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl flex flex-wrap items-center gap-3">
                    Obtain comprehensive domain intelligence including web metadata, DNS records, IP information, and related domains.
                    {!hostToken && (
                        <span className="text-[10px] uppercase tracking-wider bg-red-500/10 text-red-500 px-2 py-1 rounded border border-red-500/20">Missing Token</span>
                    )}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-0 sm:gap-2 rounded-lg overflow-hidden border border-primary/20 dark:border-on-primary/20 bg-surface-container-low dark:bg-neutral-900 p-1 focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
                    <input 
                        type="text" 
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleFetch(domain)}
                        placeholder="Enter domain (e.g., google.com)"
                        className="flex-1 bg-transparent px-4 py-3 text-sm outline-none text-primary dark:text-on-primary min-w-0"
                    />
                    <button 
                        onClick={() => handleFetch(domain)}
                        disabled={loading || !domain.trim()}
                        className="bg-primary dark:bg-on-primary text-on-primary dark:text-primary px-6 py-3 text-sm font-semibold sm:rounded-md transition-colors hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                        {loading ? 'Analysing...' : 'Analyse Domain'}
                    </button>
                </div>

                {status && (
                    <div className={`mt-4 p-3 rounded-md text-sm font-medium border-l-4 ${status.type === 'success' ? 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500' : 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500'}`}>
                        {status.message}
                    </div>
                )}
            </header>

            <div className="w-full">
                {loading ? (
                    <div className="py-20 flex flex-col items-center justify-center text-secondary dark:text-secondary-fixed">
                        <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
                        <div className="text-sm tracking-wide font-medium">Fetching domain intelligence...</div>
                    </div>
                ) : !data ? (
                    <div className="py-12 border border-dashed border-primary/20 dark:border-on-primary/20 rounded-xl flex flex-col items-start px-8 bg-surface-container-low/50 dark:bg-neutral-900/30">
                        <h3 className="text-lg font-medium text-primary dark:text-on-primary mb-2">Try an example domain</h3>
                        <div className="flex flex-wrap gap-2 mt-4">
                            {['google.com', 'facebook.com', 'github.com', 'bbc.co.uk'].map(d => (
                                <button 
                                    key={d}
                                    onClick={() => handleFetch(d)}
                                    className="px-4 py-2 text-xs font-mono font-medium rounded bg-primary/5 dark:bg-on-primary/5 hover:bg-primary/10 border border-primary/10 text-primary dark:text-on-primary transition-colors"
                                >
                                    {d}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                        <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/20 dark:border-on-primary/20 rounded-xl overflow-hidden flex flex-col shadow-sm">
                            <div className="bg-primary/5 dark:bg-black/30 px-5 py-4 border-b border-primary/10 dark:border-on-primary/10 flex items-center gap-2">
                                <span className="text-blue-500">🌐</span>
                                <h3 className="font-semibold text-sm tracking-wide">Web Metadata</h3>
                            </div>
                            <div className="p-5 flex-1">
                                {renderWebData()}
                            </div>
                        </div>

                        <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/20 dark:border-on-primary/20 rounded-xl overflow-hidden flex flex-col shadow-sm">
                            <div className="bg-primary/5 dark:bg-black/30 px-5 py-4 border-b border-primary/10 dark:border-on-primary/10 flex items-center gap-2">
                                <span className="text-purple-500">⚙️</span>
                                <h3 className="font-semibold text-sm tracking-wide">DNS Records</h3>
                            </div>
                            <div className="p-5 flex-1">
                                {renderDNSData()}
                            </div>
                        </div>

                        <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/20 dark:border-on-primary/20 rounded-xl overflow-hidden flex flex-col shadow-sm">
                            <div className="bg-primary/5 dark:bg-black/30 px-5 py-4 border-b border-primary/10 dark:border-on-primary/10 flex items-center gap-2">
                                <span className="text-emerald-500">📡</span>
                                <h3 className="font-semibold text-sm tracking-wide">IP Information</h3>
                            </div>
                            <div className="p-5 flex-1">
                                {renderIPData()}
                            </div>
                        </div>

                        <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/20 dark:border-on-primary/20 rounded-xl overflow-hidden flex flex-col shadow-sm">
                            <div className="bg-primary/5 dark:bg-black/30 px-5 py-4 border-b border-primary/10 dark:border-on-primary/10 flex items-center gap-2">
                                <span className="text-amber-500">🔗</span>
                                <h3 className="font-semibold text-sm tracking-wide">Related Domains</h3>
                            </div>
                            <div className="p-5 flex-1 max-h-[400px] overflow-y-auto">
                                {renderRelatedData()}
                            </div>
                        </div>

                        <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/20 dark:border-on-primary/20 rounded-xl overflow-hidden lg:col-span-2 shadow-sm">
                            <div className="bg-primary/5 dark:bg-black/30 px-5 py-4 border-b border-primary/10 dark:border-on-primary/10 flex items-center gap-2">
                                <span className="text-rose-500">📊</span>
                                <h3 className="font-semibold text-sm tracking-wide">Extended Intelligence</h3>
                            </div>
                            <div className="p-5">
                                {renderExtendedData()}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const CruxApiApp = ({ cruxApiToken }: { cruxApiToken?: string }) => {
    const [url, setUrl] = useState('https://web.dev');
    const [formFactor, setFormFactor] = useState('');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
    const [data, setData] = useState<any>(null);
    const [showDebug, setShowDebug] = useState(false);
    const [debugLogs, setDebugLogs] = useState<string[]>([]);

    const addDebugLog = (entry: string) => {
        const timestamp = new Date().toISOString().split('T')[1].split('.')[0];
        setDebugLogs(prev => [...prev, `[${timestamp}] ${entry}`]);
    };

    const clearDebugLog = () => setDebugLogs([]);

    const THRESHOLDS = {
        lcp: { good: 2500, poor: 4000 },
        inp: { good: 200, poor: 500 },
        cls: { good: 0.1, poor: 0.25 }
    };

    const METRICS: Record<string, any> = {
        largest_contentful_paint: {
            name: "Largest Contentful Paint (LCP)",
            unit: "ms",
            description: "Loading performance",
            icon: "fa-tachometer-alt",
            goodThreshold: THRESHOLDS.lcp.good,
            poorThreshold: THRESHOLDS.lcp.poor
        },
        interaction_to_next_paint: {
            name: "Interaction to Next Paint (INP)",
            unit: "ms",
            description: "Responsiveness",
            icon: "fa-mouse-pointer",
            goodThreshold: THRESHOLDS.inp.good,
            poorThreshold: THRESHOLDS.inp.poor
        },
        cumulative_layout_shift: {
            name: "Cumulative Layout Shift (CLS)",
            unit: "",
            description: "Visual stability",
            icon: "fa-ruler-combined",
            goodThreshold: THRESHOLDS.cls.good,
            poorThreshold: THRESHOLDS.cls.poor
        }
    };

    const formatDate = (dateObj: any) => {
        if (!dateObj) return 'N/A';
        const { year, month, day } = dateObj;
        return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    };

    const getStatusInfo = (metricKey: string, value: number) => {
        const metric = METRICS[metricKey];
        if (!metric) return { status: 'unknown', text: 'Unknown', colorClass: '' };

        if (value <= metric.goodThreshold) return { status: 'good', text: 'Good', colorClass: 'bg-green-500/15 text-green-500' };
        if (value <= metric.poorThreshold) return { status: 'needs-improvement', text: 'Needs Improvement', colorClass: 'bg-yellow-500/15 text-yellow-500' };
        return { status: 'poor', text: 'Poor', colorClass: 'bg-red-500/15 text-red-500' };
    };

    const formatValue = (value: number, metricKey: string) => {
        const metric = METRICS[metricKey];
        if (!metric) return value;
        if (metricKey === 'cumulative_layout_shift') return parseFloat(value.toString()).toFixed(3);
        return `${value}${metric.unit}`;
    };

    const getBarColor = (metricKey: string, bin: any) => {
        const metric = METRICS[metricKey];
        if (!metric) return '#6b7280';

        if (metricKey === 'cumulative_layout_shift') {
            const value = bin.end || bin.start || 0;
            if (value <= metric.goodThreshold) return '#34a853';
            if (value <= metric.poorThreshold) return '#fbbc05';
            return '#ea4335';
        }

        if (bin.end && bin.end <= metric.goodThreshold) return '#34a853';
        if (bin.start && bin.start >= metric.poorThreshold) return '#ea4335';
        return '#fbbc05';
    };

    const queryCruxAPI = async (targetUrl: string, targetFormFactor: string) => {
        addDebugLog(`Starting API query for URL: ${targetUrl}`);
        addDebugLog(`Form factor: ${targetFormFactor || 'All'}`);

        const requestBody: any = {
            url: targetUrl,
            metrics: [
                'largest_contentful_paint',
                'interaction_to_next_paint',
                'cumulative_layout_shift'
            ]
        };
        if (targetFormFactor) requestBody.formFactor = targetFormFactor;

        try {
            if (!cruxApiToken) {
                throw new Error("CrUX API token is missing. Please set CRUX_API in your Netlify environment.");
            }

            const response = await fetch(`https://chromeuxreport.googleapis.com/v1/records:queryRecord?key=${cruxApiToken}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorText = await response.text();
                addDebugLog(`Error response: ${errorText}`);
                if (response.status === 401 || response.status === 403) {
                     throw new Error('Authentication failed - Please check your CRUX_API token');
                }
                throw new Error(`HTTP ${response.status}`);
            }

            const resData = await response.json();
            addDebugLog('Successfully received API response');
            return resData;
        } catch (error: any) {
            addDebugLog(`ERROR in API call: ${error.name} - ${error.message}`);
            return { error: { message: error.message } };
        }
    };

    const handleAnalyze = async () => {
        const cleanUrl = url.trim();
        if (!cleanUrl) {
            setStatus({ message: 'Please enter a URL', type: 'error' });
            return;
        }

        try {
            new URL(cleanUrl);
        } catch (e) {
            setStatus({ message: 'Please enter a valid URL (include https://)', type: 'error' });
            return;
        }

        clearDebugLog();
        setLoading(true);
        setStatus(null);
        setData(null);

        try {
            const resData = await queryCruxAPI(cleanUrl, formFactor);
            setData(resData);
        } catch (error: any) {
            setStatus({ message: `Analysis error: ${error.message}`, type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const renderHistogram = (histogramData: any[], metricKey: string) => {
        return (
            <div className="mt-3">
                <div className="flex h-6 rounded overflow-hidden mb-1.5">
                    {histogramData.map((bin, index) => {
                        const density = bin.density || 0;
                        const widthPercent = density * 100;
                        if (widthPercent === 0) return null;
                        return (
                            <div 
                                key={index} 
                                className="flex items-center justify-center text-[10px] font-bold text-black"
                                style={{ width: `${widthPercent}%`, backgroundColor: getBarColor(metricKey, bin) }}
                            >
                                {widthPercent > 10 ? `${(density * 100).toFixed(1)}%` : ''}
                            </div>
                        );
                    })}
                </div>
                <div className="flex justify-between text-[11px] text-secondary">
                    {histogramData.map((bin, index) => {
                        if (index === 0) return <span key={index}>{bin.end ? `< ${formatValue(bin.end, metricKey)}` : 'All'}</span>;
                        if (index === histogramData.length - 1) return <span key={index}>{bin.start ? `> ${formatValue(bin.start, metricKey)}` : 'All'}</span>;
                        return null;
                    })}
                </div>
            </div>
        );
    };

    return (
        <div className="w-full mt-0 animate-fade-in text-left font-sans">
            <header className="mb-6">
                <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl flex flex-wrap items-center gap-3">
                    Query Google's Chrome UX Report (CrUX) API to retrieve real-user performance data for any URL.
                    {!cruxApiToken && (
                        <span className="text-[10px] uppercase tracking-wider bg-red-500/10 text-red-500 px-2 py-1 rounded border border-red-500/20">Missing Token</span>
                    )}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-0 sm:gap-2 rounded-lg overflow-hidden border border-primary/20 dark:border-on-primary/20 bg-surface-container-low dark:bg-neutral-900 p-1 focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
                    <input 
                        type="url" 
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                        placeholder="https://example.com"
                        className="flex-1 bg-transparent px-4 py-3 text-sm outline-none text-primary dark:text-on-primary min-w-0"
                    />
                    <select 
                        value={formFactor} 
                        onChange={(e) => setFormFactor(e.target.value)}
                        className="bg-primary/5 dark:bg-on-primary/5 px-4 py-3 text-sm outline-none text-primary dark:text-on-primary border-none cursor-pointer sm:border-l border-primary/10"
                    >
                        <option value="">All Devices</option>
                        <option value="PHONE">Phone</option>
                        <option value="DESKTOP">Desktop</option>
                        <option value="TABLET">Tablet</option>
                    </select>
                    <button 
                        onClick={handleAnalyze}
                        disabled={loading || !url.trim()}
                        className="bg-primary dark:bg-on-primary text-on-primary dark:text-primary px-6 py-3 text-sm font-semibold sm:rounded-md transition-colors hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                        {loading ? 'Analysing...' : 'Analyse'}
                    </button>
                </div>

                {status && (
                    <div className={`mt-4 p-3 rounded-md text-sm font-medium border-l-4 ${status.type === 'success' ? 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500' : 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500'}`}>
                        {status.message}
                    </div>
                )}
            </header>

            <div className="w-full">
                {loading ? (
                    <div className="py-20 flex flex-col items-center justify-center text-secondary dark:text-secondary-fixed">
                        <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
                        <div className="text-sm tracking-wide font-medium">Querying CrUX API...</div>
                    </div>
                ) : data?.error ? (
                    <div className="p-4 bg-red-500/10 border border-red-500 rounded-md mb-6">
                        <h3 className="text-red-500 font-semibold mb-1 flex items-center gap-2">⚠️ Error</h3>
                        <p className="text-sm text-secondary">{data.error.message || 'No data available for this URL'}</p>
                    </div>
                ) : data?.record ? (
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-wrap gap-4 p-4 bg-surface-container-low dark:bg-neutral-900 rounded-lg border border-primary/10 dark:border-on-primary/10 text-sm">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-secondary uppercase tracking-wider mb-1">URL</span>
                                <span className="font-medium break-all">{url}</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] text-secondary uppercase tracking-wider mb-1">Device</span>
                                <span className="font-medium">{formFactor || 'All Devices'}</span>
                            </div>
                            {data.record.collectionPeriod && (
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-secondary uppercase tracking-wider mb-1">Collection Period</span>
                                    <span className="font-medium">
                                        {formatDate(data.record.collectionPeriod.firstDate)} to {formatDate(data.record.collectionPeriod.lastDate)}
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {Object.keys(METRICS).map(metricKey => {
                                const metricData = data.record.metrics?.[metricKey];
                                if (!metricData) return null;
                                
                                const metricInfo = METRICS[metricKey];
                                const p75 = metricData.percentiles?.p75;
                                const statusInfo = getStatusInfo(metricKey, p75);

                                return (
                                    <div key={metricKey} className="bg-surface-container-low dark:bg-neutral-900 p-5 rounded-xl border border-primary/20 dark:border-on-primary/20 hover:border-primary/40 transition-colors shadow-sm">
                                        <div className="flex justify-between items-start mb-3">
                                            <div className="font-semibold text-sm flex items-center gap-2">
                                                {metricInfo.name}
                                            </div>
                                            <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${statusInfo.colorClass}`}>
                                                {statusInfo.text}
                                            </div>
                                        </div>
                                        
                                        <div className="text-3xl font-bold mb-4 tracking-tight text-primary dark:text-on-primary">
                                            {formatValue(p75, metricKey)}
                                        </div>
                                        
                                        {metricData.histogram && renderHistogram(metricData.histogram, metricKey)}
                                        
                                        <div className="mt-4 pt-4 border-t border-primary/10 dark:border-on-primary/10 text-xs text-secondary leading-relaxed">
                                            75% of users experience {metricInfo.name.split('(')[0].trim()} ≤ <strong className="text-primary dark:text-on-primary">{formatValue(p75, metricKey)}</strong>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : null}

                <div className="mt-8">
                    <button 
                        onClick={() => setShowDebug(!showDebug)}
                        className="text-xs text-blue-500 hover:underline"
                    >
                        {showDebug ? 'Hide Debug Log' : 'Show Debug Log'}
                    </button>
                    
                    {showDebug && (
                        <div className="mt-2 p-4 bg-black border border-primary/20 rounded-md font-mono text-[10px] text-gray-400 max-h-64 overflow-y-auto whitespace-pre-wrap">
                            {debugLogs.length === 0 ? 'No logs yet.' : debugLogs.join('\n')}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const LogoDevApp = ({ logoDevToken }: { logoDevToken?: string }) => {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<any[]>([]);
    const [status, setStatus] = useState<{ text: string, color: string }>({ text: 'Ready', color: '#44ff44' });
    const [error, setError] = useState<string | null>(null);
    const [notification, setNotification] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

    const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 2300);
    };

    const performSearch = async (searchQuery: string = query) => {
        const cleanQuery = searchQuery.trim();
        if (!cleanQuery) {
            setError('Please enter a company name');
            return;
        }

        setLoading(true);
        setError(null);
        setResults([]);
        
        try {
            setStatus({ text: 'Searching...', color: '#44ff44' });

            if (!logoDevToken) {
                throw new Error('Logo Dev Secret is missing.');
            }

            const response = await fetch(`https://api.logo.dev/search?q=${encodeURIComponent(cleanQuery)}`, {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${logoDevToken}` }
            });

            if (response.status === 401) {
                throw new Error('Authentication failed (401)');
            }

            if (!response.ok) {
                throw new Error(`API returned ${response.status}`);
            }

            const data = await response.json();
            setResults(data);
            setStatus({ text: `Found ${data.length} results`, color: '#44ff44' });
        } catch (error: any) {
            console.error('Search error:', error);
            setError(`Failed to fetch logos: ${error.message}`);
            setStatus({ text: 'Error', color: '#ff4444' });
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            showNotification('Logo URL copied to clipboard!');
        } catch (err) {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.cssText = 'position:fixed;left:-9999px;opacity:0';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                showNotification('Logo URL copied to clipboard!');
            } catch (e) {
                showNotification('Failed to copy', 'error');
            }
            document.body.removeChild(textarea);
        }
    };

    return (
        <div className="w-full mt-0 animate-fade-in text-left font-sans">
            {notification && (
                <div className={`fixed top-5 right-5 px-5 py-3 rounded-lg z-[1000] shadow-lg animate-fade-in ${notification.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                    {notification.message}
                </div>
            )}
            <header className="mb-6">
                <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl flex flex-wrap items-center gap-3">
                    Find and download professional logos instantly
                    {!logoDevToken && (
                        <span className="text-[10px] uppercase tracking-wider bg-red-500/10 text-red-500 px-2 py-1 rounded border border-red-500/20">Missing Token</span>
                    )}
                </p>
            </header>

            <div className="bg-surface-container-low dark:bg-neutral-900 rounded-xl p-8 mb-8 border border-primary/10 dark:border-on-primary/10">
                <div className="flex flex-col sm:flex-row gap-2 mb-5">
                    <input 
                        type="text" 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && performSearch()}
                        placeholder="Search for a company (e.g., Google, Nike, Apple)..."
                        className="flex-1 px-5 py-4 border-2 border-primary/20 dark:border-on-primary/20 rounded-lg bg-transparent text-primary dark:text-on-primary text-base transition-colors focus:outline-none focus:border-primary/50 dark:focus:border-on-primary/50"
                    />
                    <button 
                        onClick={() => performSearch()}
                        disabled={loading}
                        className="px-8 py-4 bg-primary text-on-primary dark:bg-on-primary dark:text-primary rounded-lg text-base font-medium transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        {loading ? 'Searching...' : 'Search'}
                    </button>
                </div>

                <div className="flex flex-wrap gap-2 mt-2">
                    {['Google', 'Apple', 'Microsoft', 'Amazon', 'Nike', 'Stripe', 'Spotify'].map(company => (
                        <button 
                            key={company}
                            onClick={() => { setQuery(company); performSearch(company); }}
                            className="px-4 py-2 bg-primary/5 dark:bg-neutral-800 rounded-full text-sm text-secondary dark:text-gray-300 transition-colors hover:bg-primary/10 dark:hover:bg-neutral-700"
                        >
                            {company}
                        </button>
                    ))}
                </div>

                <div className="mt-5 p-4 bg-primary/5 dark:bg-neutral-950 rounded-lg font-mono text-sm text-secondary dark:text-gray-400">
                    <strong>Status:</strong> <span style={{ color: status.color }}>{status.text}</span>
                </div>
            </div>

            <div>
                {loading && (
                    <div className="text-center py-10 text-secondary dark:text-gray-400">
                        <div className="w-10 h-10 border-4 border-primary/20 dark:border-neutral-800 border-t-primary dark:border-t-indigo-500 rounded-full animate-spin mx-auto mb-5"></div>
                        <p>Searching for logos...</p>
                    </div>
                )}

                {error && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-5 rounded-lg my-5 text-center">
                        <h3 className="font-bold text-lg mb-2">Error</h3>
                        <p>{error}</p>
                    </div>
                )}

                {!loading && !error && results.length > 0 && (
                    <>
                        <div className="bg-green-500/10 border border-green-500/30 text-green-500 dark:text-green-400 p-5 rounded-lg my-5 text-center">
                            <h3 className="font-bold text-lg mb-1">✓ Found {results.length} logos</h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-5">
                            {results.map((result, index) => {
                                const { domain = '', name = 'Unknown', logo_url = '' } = result;
                                return (
                                    <div key={index} className="bg-surface-container-low dark:bg-neutral-900 rounded-xl p-5 text-center border border-primary/10 dark:border-neutral-800 transition-all hover:-translate-y-1 hover:border-primary/30 dark:hover:border-neutral-600 flex flex-col items-center h-full">
                                        <div className="w-[140px] h-[140px] mx-auto mb-4 flex items-center justify-center bg-white dark:bg-black rounded-lg border border-primary/10 dark:border-neutral-800 overflow-hidden flex-shrink-0">
                                            <img 
                                                src={logo_url} 
                                                alt={`${name} logo`} 
                                                className="w-[130px] h-[130px] object-contain block"
                                                onError={(e) => {
                                                    (e.target as HTMLElement).parentElement!.innerHTML = '<div class="text-secondary dark:text-gray-500 text-xs">Logo not available</div>';
                                                }}
                                            />
                                        </div>
                                        <h3 className="text-lg mb-1 text-primary dark:text-white leading-tight w-full truncate">{name}</h3>
                                        <p className="text-blue-500 dark:text-indigo-400 text-sm mb-4 w-full truncate">{domain}</p>
                                        <div className="flex gap-1 w-full mt-auto">
                                            <button 
                                                onClick={() => copyToClipboard(logo_url)}
                                                className="flex-1 px-4 py-2 bg-primary/5 dark:bg-neutral-800 text-primary dark:text-gray-300 rounded-md text-sm transition-colors hover:bg-primary/10 dark:hover:bg-neutral-700"
                                            >
                                                Copy URL
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}

                {!loading && !error && results.length === 0 && query && status.text !== 'Ready' && (
                    <div className="text-center text-secondary dark:text-gray-400 py-10 col-span-full">
                        <h3 className="text-xl mb-2 text-primary dark:text-white">No logos found</h3>
                        <p>Try searching for a different company name</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export const ToolsViewer: React.FC<ToolsViewerProps> = ({ item, code, hostToken, cruxApiToken, logoDevToken }) => {
  const [viewMode, setViewMode] = useState<'app' | 'code'>('app');

  const map: Record<string, string> = {
    'robohash': rawRobohashHtml,
    'prismjs': rawPrismjsHtml,
    'colormind': rawColormindHtml,
    'horoscope': rawHoroscopeHtml,
    'binaryjazz': rawBinaryjazzHtml,
    'colour-palette': rawColourPaletteHtml,
    'morse-code': rawMorseCodeHtml,
    'url-extractor': rawUrlExtractorHtml,
    'entity-escaper': rawHtmlEntityEscaperHtml,
    'phonetic-alphabet': rawPhoneticAlphabetHtml,
    'nimi-pona': rawTokiPonaHtml,
    'semaphore': rawSemaphoreHtml,
    'cut-up-machine': rawToolsCutUpMachineHtml,
    'text-mixer': rawToolsTextMixerHtml,
    'currency-freaks': rawToolsCurrencyFreaksHtml,
    'host-io': rawHostIoHtml,
    'crux-api': rawCruxApiHtml,
    'logo-dev': rawLogoDevHtml,
    'color-api': rawColorApiHtml,
    'web-speech-api': rawWebSpeechApiHtml,
    'geo-db': rawGeoDbHtml,
  };
  const activeCode = code || map[item] || rawRobohashHtml;

  if (item === 'nimi-pona') {
    return <NimiPonaFrame />;
  }

  if (item === 'morse-code') {
    return <MorseCodeFrame />;
  }

  if (item === 'entity-escaper') {
    return <EntityEscaperFrame />;
  }

  if (item === 'url-extractor') {
    return <UrlExtractorFrame />;
  }

  if (item === 'cut-up-machine') {
    return <CutUpMachineFrame />;
  }

  if (item === 'text-mixer') {
    return <TextMixerFrame />;
  }

  const isOverlayHeader = ['colormind', 'colour-palette', 'color-api'].includes(item);
  const isLanguageItem = ['morse-code', 'nimi-pona', 'semaphore', 'phonetic-alphabet', 'cut-up-machine', 'text-mixer', 'web-speech-api'].includes(item);
  const isDeveloperItem = ['prismjs', 'url-extractor', 'entity-escaper', 'host-io', 'crux-api', 'logo-dev'].includes(item);
  const parentUrl = isOverlayHeader
    ? "/colour-theory"
    : isLanguageItem
      ? "/language-signals-and-text"
      : isDeveloperItem
        ? "/developer-and-web-utilities"
        : "/generators-and-data";
  const parentTitle = isOverlayHeader
    ? "Back to Colour Theory"
    : isLanguageItem
      ? "Back to Language, Signals & Text"
      : isDeveloperItem
        ? "Back to Developer & Web Utilities"
        : "Back to Generators & Data";

  return (
    <div className={`w-full h-full flex flex-col relative z-10 min-w-0 pointer-events-auto overflow-y-auto scrollbar-custom ${isOverlayHeader ? 'min-h-[calc(100svh-81px)] px-8 pt-20 pb-12 md:pb-24' : ''}`}>
      <div className={`${isOverlayHeader ? 'absolute top-0 left-0 right-0 z-[100] pointer-events-none p-8 pt-10' : 'mb-8 pb-4 border-b border-primary/20 dark:border-outline-variant'} flex justify-between items-start dark:text-on-primary text-primary`}>
        <div className="flex items-center gap-3 pointer-events-auto">
          <a
            href={parentUrl}
            className={`group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary ${!isOverlayHeader ? 'bg-background dark:bg-neutral-950 border-primary/40 dark:border-on-primary/40' : ''}`}
            title={parentTitle}
          >
            <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </a>
          <h2 className={`font-label-mono text-[10px] font-bold uppercase tracking-widest ${isOverlayHeader ? 'px-2 py-1 border bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary' : 'text-primary dark:text-on-primary'}`}>
            {item.toUpperCase().replace('-', ' ')}
          </h2>
        </div>
        <div className="flex gap-4 pointer-events-auto">
          {viewMode === 'code' && (
            <button 
              onClick={() => navigator.clipboard.writeText(activeCode)}
              className={`px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer ${isOverlayHeader ? 'bg-transparent text-primary dark:text-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary' : 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'}`}
            >
              Copy
            </button>
          )}
          <button 
            onClick={() => setViewMode(v => v === 'app' ? 'code' : 'app')}
            className={`px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer ${isOverlayHeader ? 'bg-transparent text-primary dark:text-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary' : 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'}`}
          >
            {viewMode === 'app' ? 'View Code' : 'View App'}
          </button>
        </div>
      </div>
      
      {viewMode === 'app' ? (
        <>
          {item === 'robohash' && <RobohashApp />}
          {item === 'prismjs' && <PrismJSApp />}
          {item === 'colormind' && <ColorMindApp />}
          {item === 'horoscope' && <HoroscopeApp />}
          {item === 'binaryjazz' && <BinaryJazzApp />}
          {item === 'colour-palette' && <ColourPaletteApp />}
          {item === 'morse-code' && <MorseCodeApp />}
          {item === 'url-extractor' && <UrlExtractorApp />}
          {item === 'entity-escaper' && <HtmlEntityEscaperApp />}
          {item === 'phonetic-alphabet' && <PhoneticAlphabetApp />}
          {item === 'semaphore' && <SemaphoreApp />}
          {item === 'host-io' && <HostIoApp hostToken={hostToken} />}
          {item === 'crux-api' && <CruxApiApp cruxApiToken={cruxApiToken} />}
          {item === 'logo-dev' && <LogoDevApp logoDevToken={logoDevToken} />}
          {item === 'color-api' && (
            <div className="w-full mt-0 animate-fade-in h-[800px] rounded-xl overflow-hidden border border-primary/20 dark:border-on-primary/20">
              <iframe 
                srcDoc={rawColorApiHtml} 
                className="w-full h-full border-0" 
                allow="autoplay; clipboard-write; clipboard-read; speech-synthesis"
                title="Color API Tool"
              />
            </div>
          )}
          {item === 'web-speech-api' && (
            <div className="w-full mt-0 animate-fade-in h-[900px]">
              <iframe 
                srcDoc={rawWebSpeechApiHtml} 
                className="w-full h-full border-0" 
                allow="autoplay; clipboard-write; clipboard-read; speech-synthesis"
                title="Web Speech API Tool"
              />
            </div>
          )}
          {item === 'geo-db' && (
            <div className="w-full mt-0 animate-fade-in h-[900px]">
              <iframe 
                srcDoc={rawGeoDbHtml} 
                className="w-full h-full border-0" 
                allow="autoplay; clipboard-write; clipboard-read"
                title="GEO DB Tool"
              />
            </div>
          )}
          {item === 'currency-freaks' && (
            <div className="w-full mt-0 animate-fade-in h-[900px]">
              <iframe 
                srcDoc={rawToolsCurrencyFreaksHtml} 
                className="w-full h-full border-0" 
                allow="autoplay; clipboard-write; clipboard-read"
                title="Currency Freaks Tool"
              />
            </div>
          )}
          {item === 'cut-up-machine' && (
            <div className="w-full mt-0 animate-fade-in h-[900px]">
              <iframe 
                srcDoc={rawToolsCutUpMachineHtml} 
                className="w-full h-full border-0" 
                allow="autoplay; clipboard-write; clipboard-read"
                title="Cut Up Machine"
              />
            </div>
          )}
          {item === 'text-mixer' && (
            <div className="w-full mt-0 animate-fade-in h-[900px]">
              <iframe 
                srcDoc={rawToolsTextMixerHtml} 
                className="w-full h-full border-0" 
                allow="autoplay; clipboard-write; clipboard-read"
                title="Text Mixer"
              />
            </div>
          )}
          {item === 'toki-pona' && (
            <div className="w-full mt-0 animate-fade-in h-[900px]">
              <iframe 
                srcDoc={rawTokiPonaHtml} 
                className="w-full h-full border-0" 
                allow="autoplay; clipboard-write; clipboard-read"
                title="Toki Pona"
              />
            </div>
          )}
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
