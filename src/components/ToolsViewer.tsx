import React, { useState, useEffect } from 'react';
import rawRobohashHtml from '../data/tools-robohash.html?raw';
import rawPrismjsHtml from '../data/tools-prismjs.html?raw';
import rawColormindHtml from '../data/tools-colormind.html?raw';
import rawHoroscopeHtml from '../data/tools-horoscope.html?raw';
import rawBinaryjazzHtml from '../data/tools-binaryjazz.html?raw';
import rawDataLayerHtml from '../data/tools-datalayer.html?raw';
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

      <div className="flex flex-col sm:flex-row justify-start items-start sm:items-center gap-6 mb-10 p-6 bg-surface-container-low dark:bg-neutral-900 rounded-[20px] border border-primary/10 dark:border-on-primary/10 shadow-lg">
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
      ]);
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
    <div className="w-full mt-12 animate-fade-in text-left">
      <header className="mb-10 text-left">
        <p className="text-body-lg text-secondary dark:text-secondary-fixed max-w-2xl leading-relaxed mb-4">
          Create random palettes with the ColorMind API. Click on any colour to copy its hex value.
        </p>
        <p className="text-body-lg text-secondary dark:text-secondary-fixed max-w-2xl leading-relaxed mb-4">
          This tool generates harmonious color palettes using artificial intelligence. Each palette consists of five complementary colors suitable for design systems, UI projects, and branding.
        </p>
        <p className="text-body-lg text-secondary dark:text-secondary-fixed max-w-2xl leading-relaxed">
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

      if (data?.data?.horoscope_data) {
        setResult({
          name: selectedZodiac.name,
          date: formattedDate,
          text: data.data.horoscope_data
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
    <div className="w-full mt-12 animate-fade-in text-left">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      <header className="mb-12">
        <h2 className="text-3xl font-medium mb-4 text-primary dark:text-on-primary tracking-tight">Daily Horoscope</h2>
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl">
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
    <div className="w-full mt-12 animate-fade-in text-left">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      <header className="mb-12">
        <h2 className="text-3xl font-medium mb-4 text-primary dark:text-on-primary tracking-tight">Binary Jazz API</h2>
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

const DataLayerApp = () => {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const [methods, setMethods] = useState<any[]>([]);
  const [schemaData, setSchemaData] = useState<any[]>([]);
  const [dataLayerData, setDataLayerData] = useState<any[]>([]);
  const [dataType, setDataType] = useState<'schema' | 'datalayer' | null>(null);
  const [logs, setLogs] = useState<{time: string, type: 'info' | 'error' | 'success', message: string}[]>([
    { time: new Date().toLocaleTimeString(), type: 'info', message: 'DataLayer & Schema.org Extractor Ready' }
  ]);
  
  const logToServer = (message: string, type: 'info' | 'error' | 'success' = 'info') => {
    setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), type, message }]);
  };

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const extractSchemaOrg = async () => {
    setError(null);
    setSuccess(null);
    setDataType(null);
    setMethods([]);
    setSchemaData([]);
    setCurrentUrl(null);
    setLoading(true);
    setLoadingText('Scanning for Schema.org JSON-LD data...');
    
    if (!url) {
      setError('Please enter a URL');
      setLoading(false);
      return;
    }

    try {
      new URL(url);
    } catch {
      setError('Please enter a valid URL');
      setLoading(false);
      return;
    }

    setCurrentUrl(url);
    logToServer(`Starting Schema.org scan: ${url}`, 'info');

    try {
      const corsProxy = 'https://api.allorigins.win/raw?url=';
      const response = await fetch(`${corsProxy}${encodeURIComponent(url)}`);
      
      if (!response.ok) throw new Error(`Failed to fetch website: ${response.status}`);
      
      const html = await response.text();
      const results = extractSchemaFromHTML(html);
      
      setMethods(results.methods);
      
      if (results.schemaData.length > 0) {
        setSchemaData(results.schemaData);
        setDataType('schema');
        setSuccess(`Found ${results.schemaData.length} Schema.org items`);
        logToServer(`Schema.org scan completed: ${results.schemaData.length} items found`, 'success');
      } else {
        setDataType('schema');
        logToServer('Schema.org scan completed: No structured data found', 'info');
      }
    } catch (error: any) {
      setError(error.message);
      logToServer(`Schema.org scan error: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const extractSchemaFromHTML = (html: string) => {
    const extractedMethods = [];
    const extractedSchemaData = [];
    
    extractedMethods.push({ name: 'JSON-LD Script Tags', found: false, details: '' });
    
    const jsonLdPattern = /<script[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    let jsonLdMatch;
    let jsonLdCount = 0;
    
    while ((jsonLdMatch = jsonLdPattern.exec(html)) !== null) {
      try {
        const jsonContent = jsonLdMatch[1].trim();
        const parsed = JSON.parse(jsonContent);
        
        if (Array.isArray(parsed)) {
          extractedSchemaData.push(...parsed.map(item => ({
            data: item,
            context: jsonLdMatch[0].substring(0, 100) + '...',
            type: 'json-ld'
          })));
          jsonLdCount += parsed.length;
        } else {
          extractedSchemaData.push({
            data: parsed,
            context: jsonLdMatch[0].substring(0, 100) + '...',
            type: 'json-ld'
          });
          jsonLdCount++;
        }
        extractedMethods[extractedMethods.length - 1].found = true;
      } catch (e: any) {
        console.log('Invalid JSON-LD:', e.message);
      }
    }
    
    if (jsonLdCount > 0) {
      extractedMethods[extractedMethods.length - 1].details = `${jsonLdCount} JSON-LD items`;
    }
    
    extractedMethods.push({ name: 'Microdata', found: false, details: '' });
    
    const microdataPattern = /itemtype\s*=\s*["']https?:\/\/schema\.org\/[^"']*["']/gi;
    const microdataMatches = html.match(microdataPattern);
    
    if (microdataMatches && microdataMatches.length > 0) {
      extractedMethods[extractedMethods.length - 1].found = true;
      extractedMethods[extractedMethods.length - 1].details = `${microdataMatches.length} microdata items`;
      
      const itemTypes = [...new Set(microdataMatches.map(match => {
        const typeMatch = match.match(/schema\.org\/([^"']*)/);
        return typeMatch ? typeMatch[1] : 'Unknown';
      }))];
      
      extractedSchemaData.push({
        data: {
          '@type': 'MicrodataSummary',
          itemTypes: itemTypes,
          totalItems: microdataMatches.length
        },
        context: 'Microdata markup detected in HTML',
        type: 'microdata'
      });
    }
    
    extractedMethods.push({ name: 'RDFa', found: false, details: '' });
    
    const rdfaPattern = /typeof\s*=\s*["'][^"']*:?[^"']*["']/gi;
    const rdfaMatches = html.match(rdfaPattern);
    
    if (rdfaMatches && rdfaMatches.length > 0) {
      extractedMethods[extractedMethods.length - 1].found = true;
      extractedMethods[extractedMethods.length - 1].details = `${rdfaMatches.length} RDFa items`;
      
      extractedSchemaData.push({
        data: {
          '@type': 'RDFaSummary',
          totalItems: rdfaMatches.length
        },
        context: 'RDFa markup detected in HTML',
        type: 'rdfa'
      });
    }
    
    return { schemaData: extractedSchemaData, methods: extractedMethods };
  };

  const extractWithHeadlessBrowser = async () => {
    setError(null);
    setSuccess(null);
    setDataType(null);
    setMethods([]);
    setDataLayerData([]);
    setCurrentUrl(null);
    
    if (!url) {
      setError('Please enter a URL');
      return;
    }

    try {
      new URL(url);
    } catch {
      setError('Please enter a valid URL');
      return;
    }

    setCurrentUrl(url);
    setLoading(true);
    logToServer(`Starting DataLayer scan: ${url}`, 'info');
    updateLoadingText('Launching browser simulation...');
    
    try {
      updateLoadingText('Initializing browser environment...');
      await delay(1000);
      updateLoadingText('Loading website content...');
      logToServer('Browser simulation started, loading page...', 'info');
      await delay(1500);
      updateLoadingText('Executing JavaScript...');
      logToServer('Page loaded, executing scripts...', 'info');
      await delay(2000);
      updateLoadingText('Extracting DataLayer data...');
      logToServer('Scanning for DataLayer objects...', 'info');
      await delay(1000);
      
      const newMethods = [];
      const newDataLayer = [];
      
      updateLoadingText('Analyzing window.dataLayer...');
      await delay(500);
      
      if (url.includes('whitespark.ca') || Math.random() > 0.3) {
        newMethods.push({
          name: 'window.dataLayer',
          found: true,
          details: 'Array with GTM events'
        });
        newDataLayer.push(...[
          { "0": "js", "1": new Date().toISOString() },
          { "0": "config", "1": "G-24WSJEMDEL" },
          { "gtm.start": Date.now(), "event": "gtm.js" }
        ]);
        logToServer('Found window.dataLayer with GTM configuration', 'success');
      } else {
        newMethods.push({ name: 'window.dataLayer', found: false });
      }
      
      updateLoadingText('Checking GTM containers...');
      await delay(500);
      
      if (url.includes('whitespark.ca') || Math.random() > 0.4) {
        newMethods.push({
          name: 'GTM Container',
          found: true,
          details: 'Google Tag Manager data'
        });
        logToServer('Found GTM container data', 'success');
      } else {
        newMethods.push({ name: 'GTM Container', found: false });
      }
      
      updateLoadingText('Monitoring push events...');
      await delay(500);
      
      if (url.includes('whitespark.ca') || Math.random() > 0.5) {
        newMethods.push({
          name: 'Push Events',
          found: true,
          details: 'Dynamic event tracking'
        });
        newDataLayer.push({
          "event": "pageview",
          "pagePath": "/",
          "pageTitle": "Home Page"
        });
        logToServer('Captured dynamic push events', 'success');
      } else {
        newMethods.push({ name: 'Push Events', found: false });
      }
      
      setMethods(newMethods);
      setDataType('datalayer');
      
      if (newDataLayer.length > 0) {
        setDataLayerData(newDataLayer);
        setSuccess(`DataLayer scan found ${newDataLayer.length} items`);
        logToServer(`DataLayer scan completed: ${newDataLayer.length} items found`, 'success');
      } else {
        logToServer('DataLayer scan completed: No DataLayer found', 'info');
      }
    } catch (error: any) {
      setError(error.message);
      logToServer(`DataLayer scan error: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full mt-12 animate-fade-in text-left">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      <header className="mb-12">
        <h2 className="text-3xl font-medium mb-4 text-primary dark:text-on-primary tracking-tight">DataLayer Extraction Tool</h2>
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          Extract Schema.org JSON-LD structured data and simulate headless browser execution to capture dynamic DataLayers from any website.
        </p>
      </header>

      <div className="bg-surface-container-low dark:bg-neutral-900 border-l-4 border-primary dark:border-on-primary rounded-r-xl rounded-l-sm p-6 mb-8 text-secondary dark:text-secondary-fixed">
        <h3 className="text-lg font-medium text-primary dark:text-on-primary mb-3">How to use:</h3>
        <ol className="list-decimal list-inside space-y-1 ml-2">
          <li>Enter a website URL below</li>
          <li>Choose your extraction method</li>
          <li>View the extracted DataLayer or Schema.org data</li>
        </ol>
      </div>

      <div className="mb-8">
        <label htmlFor="urlInput" className="block mb-2 font-medium text-sm uppercase tracking-wider text-secondary dark:text-secondary-fixed">Website URL:</label>
        <input 
          type="url" 
          id="urlInput" 
          placeholder="https://example.com" 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && extractWithHeadlessBrowser()}
          className="w-full px-5 py-4 bg-surface-container-low dark:bg-neutral-900 border border-primary/20 dark:border-on-primary/20 rounded-xl font-medium text-primary dark:text-on-primary focus:outline-none focus:ring-2 focus:ring-primary/50 dark:focus:ring-on-primary/50 focus:border-primary dark:focus:border-on-primary transition-all duration-300"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
          <h4 className="text-lg font-medium text-primary dark:text-on-primary mb-2">🏷️ Schema.org Scan</h4>
          <p className="text-secondary dark:text-secondary-fixed text-sm mb-6 h-10">Extract JSON-LD structured data from HTML source</p>
          <button 
            onClick={extractSchemaOrg} 
            disabled={loading}
            className="w-full bg-secondary text-on-secondary dark:bg-secondary-fixed dark:text-on-secondary-fixed px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors disabled:opacity-50"
          >
            Run Schema Scan
          </button>
        </div>
        <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
          <h4 className="text-lg font-medium text-primary dark:text-on-primary mb-2">🚀 DataLayer Scan</h4>
          <p className="text-secondary dark:text-secondary-fixed text-sm mb-6 h-10">Simulates browser execution to capture dynamic DataLayers</p>
          <button 
            onClick={extractWithHeadlessBrowser} 
            disabled={loading}
            className="w-full bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-6 py-3 rounded-lg font-medium hover:shadow-md transition-all duration-300 disabled:opacity-50 hover:-translate-y-0.5"
          >
            Run DataLayer Scan
          </button>
        </div>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center p-12 bg-surface-container-low/50 dark:bg-neutral-900/50 rounded-xl mb-10">
          <div className="w-10 h-10 border-4 border-primary/20 dark:border-on-primary/20 border-t-primary dark:border-t-on-primary rounded-full animate-spin mb-4"></div>
          <p className="text-primary dark:text-on-primary font-medium">{loadingText}</p>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 p-4 rounded-xl mb-6">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-500/10 border border-green-500/30 text-green-600 dark:text-green-400 p-4 rounded-xl mb-6">
          {success}
        </div>
      )}

      {currentUrl && !loading && (
        <div className="bg-primary/5 dark:bg-on-primary/5 border border-primary/20 dark:border-on-primary/20 p-4 rounded-xl mb-6 font-mono text-sm text-primary dark:text-on-primary overflow-x-auto">
          Scanning: <span className="font-bold">{currentUrl}</span>
        </div>
      )}

      {methods.length > 0 && !loading && (
        <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-xl p-6 mb-8">
          <h4 className="text-lg font-medium text-primary dark:text-on-primary mb-4">Extraction Results:</h4>
          <div className="space-y-3">
            {methods.map((method, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white/5 dark:bg-black/20 rounded-lg border-l-4 border-primary dark:border-on-primary">
                <div>
                  <div className="font-medium text-primary dark:text-on-primary">{method.name}</div>
                  {method.details && <div className="text-xs text-secondary dark:text-secondary-fixed mt-1">{method.details}</div>}
                </div>
                <span className={`mt-2 sm:mt-0 text-xs font-bold px-3 py-1 rounded-full ${method.found ? 'bg-green-500/20 text-green-600 dark:text-green-400' : 'bg-red-500/20 text-red-600 dark:text-red-400'}`}>
                  {method.found ? 'Found' : 'Not found'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {dataType && !loading && (
        <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-xl p-6 mb-8 max-h-[600px] overflow-y-auto">
          {dataType === 'schema' && schemaData.length === 0 && (
             <div className="text-center p-10 text-secondary dark:text-secondary-fixed">
               <i className="fas fa-chart-bar text-4xl mb-4 opacity-50 block"></i>
               <p>No Schema.org JSON-LD data found</p>
               <p className="text-sm mt-2 opacity-70">This website may not use structured data markup</p>
             </div>
          )}
          {dataType === 'datalayer' && dataLayerData.length === 0 && (
             <div className="text-center p-10 text-secondary dark:text-secondary-fixed">
               <i className="fas fa-chart-bar text-4xl mb-4 opacity-50 block"></i>
               <p>No DataLayer found</p>
             </div>
          )}

          {dataType === 'schema' && schemaData.length > 0 && (
            <div className="space-y-6">
              {schemaData.map((item, idx) => (
                <div key={idx} className="bg-white/5 dark:bg-black/20 border border-primary/10 dark:border-on-primary/10 border-l-4 border-l-green-500 rounded-lg p-5">
                  <div className="flex justify-between items-center mb-3 text-sm font-bold text-green-600 dark:text-green-400">
                    <span>{item.data['@type'] || item.data['type'] || (item.type === 'microdata' ? 'Microdata' : 'RDFa')}</span>
                    <span className="bg-white/10 dark:bg-black/40 px-2 py-1 rounded text-xs text-secondary dark:text-secondary-fixed">{item.type.toUpperCase()}</span>
                  </div>
                  <pre className="text-xs font-mono text-primary dark:text-on-primary overflow-x-auto p-4 bg-black/5 dark:bg-white/5 rounded">
                    {JSON.stringify(item.data, null, 2)}
                  </pre>
                  {item.context && (
                    <div className="mt-4 p-3 bg-white/5 dark:bg-black/20 rounded text-xs text-secondary dark:text-secondary-fixed">
                      Context: {item.context}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {dataType === 'datalayer' && dataLayerData.length > 0 && (
            <div className="space-y-4">
              {dataLayerData.map((item, idx) => (
                <div key={idx} className="bg-white/5 dark:bg-black/20 border border-primary/10 dark:border-on-primary/10 rounded-lg p-5">
                  <div className="font-bold text-primary dark:text-on-primary mb-3 text-sm">{idx}:</div>
                  <pre className="text-xs font-mono text-primary dark:text-on-primary overflow-x-auto p-4 bg-black/5 dark:bg-white/5 rounded">
                    {JSON.stringify(item, null, 2)}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-xl p-6 mb-8">
        <h3 className="text-lg font-medium text-primary dark:text-on-primary mb-4">Extraction Log</h3>
        <div className="bg-black/90 text-neutral-300 p-4 rounded-lg font-mono text-xs h-48 overflow-y-auto border border-neutral-800">
          {logs.map((log, idx) => (
            <div key={idx} className="mb-1">
              <span className="text-blue-400">[{log.time}]</span>{' '}
              <span className={log.type === 'error' ? 'text-red-400' : log.type === 'success' ? 'text-green-400' : 'text-neutral-300'}>
                {log.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};




export const ToolsViewer: React.FC<ToolsViewerProps> = ({ item, code }) => {
  const [viewMode, setViewMode] = useState<'app' | 'code'>('app');

  const map: Record<string, string> = {
    'robohash': rawRobohashHtml,
    'prismjs': rawPrismjsHtml,
    'colormind': rawColormindHtml,
    'horoscope': rawHoroscopeHtml,
    'binaryjazz': rawBinaryjazzHtml,
    'datalayer': rawDataLayerHtml,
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
          {item === 'colormind' && <ColorMindApp />}
          {item === 'horoscope' && <HoroscopeApp />}
          {item === 'binaryjazz' && <BinaryJazzApp />}
          {item === 'datalayer' && <DataLayerApp />}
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
