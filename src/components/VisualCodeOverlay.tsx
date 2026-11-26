import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, prism } from 'react-syntax-highlighter/dist/esm/styles/prism';

export interface VisualCodeOverlayProps {
  code: string;
  language?: string;
  /** 'dark' forces dark theme (for dark-canvas scenes); 'auto' follows isDark */
  theme?: 'dark' | 'auto';
  isDark?: boolean;
}

const CODE_FONT_FAMILY =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';

export const VisualCodeOverlay: React.FC<VisualCodeOverlayProps> = ({
  code,
  language = 'html',
  theme = 'dark',
  isDark = true,
}) => {
  const useDarkTheme = theme === 'dark' || isDark;
  const backdropClass =
    theme === 'dark'
      ? 'bg-[#0d1014]/85'
      : 'bg-[#f4f6f8]/90 dark:bg-[#0d1014]/85';

  return (
    <div
      className={`absolute inset-0 pt-16 px-edge-margin-mobile md:px-edge-margin-desktop pb-20 z-[80] pointer-events-auto ${backdropClass} backdrop-blur-lg overflow-hidden`}
    >
      <div className="w-full h-full overflow-auto scrollbar-custom rounded-sm border border-black/10 dark:border-white/10">
        <SyntaxHighlighter
          language={language}
          style={useDarkTheme ? vscDarkPlus : prism}
          showLineNumbers={true}
          lineNumberStyle={{
            minWidth: '3.25em',
            paddingRight: '1.25em',
            textAlign: 'right',
            userSelect: 'none',
            opacity: 0.45,
          }}
          customStyle={{
            margin: 0,
            padding: '1.25rem 1.5rem',
            backgroundColor: 'transparent',
            minHeight: '100%',
            border: 'none',
            boxShadow: 'none',
            fontFamily: CODE_FONT_FAMILY,
            fontSize: '13px',
            lineHeight: '1.55',
            letterSpacing: 'normal',
            wordSpacing: 'normal',
            whiteSpace: 'pre',
            wordBreak: 'normal',
            overflowWrap: 'normal',
            tabSize: 2,
            textShadow: 'none',
            overflow: 'visible',
          }}
          codeTagProps={{
            style: {
              fontFamily: CODE_FONT_FAMILY,
              fontSize: '13px',
              lineHeight: '1.55',
              letterSpacing: 'normal',
              wordSpacing: 'normal',
              whiteSpace: 'pre',
              wordBreak: 'normal',
              overflowWrap: 'normal',
              tabSize: 2,
              textShadow: 'none',
            },
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
};
