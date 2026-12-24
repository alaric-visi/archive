import PrismLight from 'react-syntax-highlighter/dist/esm/prism-light';
import css from 'react-syntax-highlighter/dist/esm/languages/prism/css';
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript';
import markup from 'react-syntax-highlighter/dist/esm/languages/prism/markup';
import tsx from 'react-syntax-highlighter/dist/esm/languages/prism/tsx';

// Only the languages the "View Code" panels show. Markup comes first so that CSS and
// JavaScript can attach themselves to <style> and <script> blocks.
PrismLight.registerLanguage('markup', markup);
PrismLight.registerLanguage('css', css);
PrismLight.registerLanguage('javascript', javascript);
PrismLight.registerLanguage('tsx', tsx);

export { PrismLight as SyntaxHighlighter };
