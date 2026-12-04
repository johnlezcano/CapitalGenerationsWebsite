import CleanCSS from 'clean-css';
import { PurgeCSS } from 'purgecss';

export function minifyCss(css) {
  const result = new CleanCSS({ level: 1, rebase: false, inline: ['none'] }).minify(css);
  if (result.errors.length) throw new Error(result.errors.join('\n'));
  return result.styles;
}

// Build a complete stylesheet for this page at every breakpoint, including
// navigation, focus, FAQ, reduced motion, and JavaScript-controlled states.
export async function servicesStyles(css, html, javascript) {
  const [result] = await new PurgeCSS().purge({
    content: [{ raw: html, extension: 'html' }, { raw: javascript, extension: 'js' }],
    css: [{ raw: css }],
    safelist: ['is-open', 'menu-open', 'is-scrolled', 'is-visible', 'sr-only'],
    dynamicAttributes: ['open', 'aria-expanded', 'aria-current', 'data-active', 'data-page-path'],
    keyframes: false,
    fontFace: false,
    variables: false,
  });
  if (!result?.css) throw new Error('Services stylesheet generation failed.');
  return minifyCss(result.css);
}
