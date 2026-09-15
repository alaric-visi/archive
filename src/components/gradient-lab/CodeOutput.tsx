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
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Generated CSS</label>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-accent bg-secondary hover:bg-accent/10 border border-border hover:border-accent/50 rounded-lg transition-all duration-200"
                >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    {copied ? 'Copied!' : 'Copy'}
                </button>
            </div>
            <div className="relative">
                <pre className="p-3 bg-secondary/80 rounded-lg border border-border overflow-x-auto max-w-full">
                    <code className="text-[11px] font-mono text-foreground break-all whitespace-pre-wrap">{css}</code>
                </pre>
            </div>
        </div>
    );
}
