import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface CodeOutputProps {
    css: string;
}

export function CodeOutput({ css }: CodeOutputProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(css);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy', err);
        }
    };

    return (
        <div className="control-section">
            <div className="flex items-center justify-between">
                <label className="control-label">Generated CSS</label>
                <button
                    onClick={handleCopy}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white/50 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-lg transition-all duration-200"
                >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    {copied ? 'Copied!' : 'Copy'}
                </button>
            </div>
            <div className="relative">
                <pre className="p-3 bg-black/40 rounded-lg border border-white/10 overflow-x-auto max-w-full">
                    <code className="text-[11px] font-mono text-white/90 break-all whitespace-pre-wrap">{css}</code>
                </pre>
            </div>
        </div>
    );
}
