import { ANIMS, DEFAULT_OPTIONS, DEFAULT_STATE, EXPRS, THEMES } from './data.js';
import { getTranslation } from './i18n.js';
import { drawClawd } from './sprite.js';
import { announce, render } from './ui.js';

const state = { ...DEFAULT_STATE };
const options = { ...DEFAULT_OPTIONS };
const missingContextWarnings = new WeakSet();
const startTime = performance.now();

function setState(patch) {
  Object.assign(state, patch);
  renderApp();
}

function renderApp() {
  render({ state, options, setState, savePng });
  drawFrame(performance.now());
}

function drawFrame(now) {
  const t = ((now - startTime) / 1000) * options.speed;

  document.querySelectorAll('canvas[data-kind]').forEach((canvas) => {
    const { anim, theme, expr } = canvasState(canvas);
    const ok = drawClawd(canvas, t, anim, theme, expr, { bodyColor: options.bodyColor });

    if (!ok && !missingContextWarnings.has(canvas)) {
      missingContextWarnings.add(canvas);
      console.warn('Clawd Sprite Studio: 2D canvas context is unavailable.', canvas);
    }
  });
}

function canvasState(canvas) {
  const kind = canvas.dataset.kind;

  if (kind === 'hero') {
    return {
      anim: state.heroAnim,
      theme: state.heroTheme,
      expr: state.heroExpr,
    };
  }

  if (kind === 'anim-card') {
    return {
      anim: validOrDefault(canvas.dataset.anim, ANIMS, 'idle'),
      theme: 'none',
      expr: 'happy',
    };
  }

  if (kind === 'theme-card') {
    return {
      anim: 'idle',
      theme: validOrDefault(canvas.dataset.theme, THEMES, 'none'),
      expr: 'happy',
    };
  }

  if (kind === 'expr-card') {
    return {
      anim: 'idle',
      theme: 'none',
      expr: validOrDefault(canvas.dataset.expr, EXPRS, 'happy'),
    };
  }

  return { anim: 'idle', theme: 'none', expr: 'happy' };
}

function validOrDefault(value, list, fallback) {
  return list.includes(value) ? value : fallback;
}

function savePng() {
  const canvas = document.querySelector('canvas[data-kind="hero"]');
  const translation = getTranslation(state.lang);

  if (!canvas) {
    showExportError(translation.exportError);
    return;
  }

  try {
    const href = canvas.toDataURL('image/png');
    if (!href || href === 'data:,') throw new Error('Canvas export returned an empty data URL.');

    const link = document.createElement('a');
    link.download = `clawd-${state.heroTheme}-${state.heroExpr}.png`;
    link.href = href;
    document.body.append(link);
    link.click();
    link.remove();
  } catch (error) {
    console.error('Clawd Sprite Studio: PNG export failed.', error);
    showExportError(translation.exportError);
  }
}

function showExportError(message) {
  announce(message);
  window.alert(message);
}

function loop(now) {
  drawFrame(now);
  window.requestAnimationFrame(loop);
}

renderApp();
window.requestAnimationFrame(loop);
