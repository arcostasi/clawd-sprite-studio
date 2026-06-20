import { ANIMS, EXPRS, THEMES } from './data.js';
import { applyLocale, getTranslation, labelOf, LANGS } from './i18n.js';

const elements = {
  languageList: document.querySelector('#language-list'),
  animGrid: document.querySelector('#anim-grid'),
  themeGrid: document.querySelector('#theme-grid'),
  exprGrid: document.querySelector('#expr-grid'),
  heroSummary: document.querySelector('#hero-summary'),
  animLabel: document.querySelector('#animation-label'),
  exprLabel: document.querySelector('#expression-label'),
  themeLabel: document.querySelector('#outfit-label'),
  saveButton: document.querySelector('#save-png'),
  status: document.querySelector('#app-status'),
  heroCanvas: document.querySelector('#hero-canvas'),
  stage: document.querySelector('[data-stage]'),
};

export function render({ state, options, setState, savePng }) {
  const translation = getTranslation(state.lang);

  applyLocale(state.lang);
  renderTranslations(translation);
  renderHeroDetails(state, translation);
  renderLanguages(state, setState);
  renderPicker(elements.animGrid, ANIMS, translation.anim, 'heroAnim', 'anim-card', state, setState);
  renderPicker(elements.themeGrid, THEMES, translation.theme, 'heroTheme', 'theme-card', state, setState);
  renderPicker(elements.exprGrid, EXPRS, translation.expr, 'heroExpr', 'expr-card', state, setState);
  renderSaveButton(translation, savePng);

  elements.stage?.classList.toggle('hero__stage--light', options.stageDark === false);
  if (elements.heroCanvas) {
    elements.heroCanvas.setAttribute('aria-label', `${elements.heroSummary.textContent}. ${translation.savePng}`);
  }
}

export function announce(message) {
  if (!elements.status) return;
  elements.status.textContent = message;
}

function renderTranslations(translation) {
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (key && typeof translation[key] === 'string') {
      element.textContent = translation[key];
    }
  });
}

function renderHeroDetails(state, translation) {
  const themeIndex = THEMES.indexOf(state.heroTheme);
  const themeLabel = labelOf(THEMES, translation.theme, state.heroTheme);

  elements.heroSummary.textContent = state.heroTheme === 'none'
    ? translation.clawdClassic
    : `${translation.clawdWord} ${translation.theme[themeIndex] || ''}`;
  elements.animLabel.textContent = labelOf(ANIMS, translation.anim, state.heroAnim);
  elements.exprLabel.textContent = labelOf(EXPRS, translation.expr, state.heroExpr);
  elements.themeLabel.textContent = themeLabel;
}

function renderLanguages(state, setState) {
  if (!elements.languageList) return;

  const fragment = document.createDocumentFragment();

  LANGS.forEach((lang) => {
    const selected = state.lang === lang.code;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = selected
      ? 'language-switcher__button language-switcher__button--selected'
      : 'language-switcher__button';
    button.textContent = lang.name;
    button.lang = lang.code;
    button.setAttribute('aria-pressed', String(selected));
    button.addEventListener('click', () => setState({ lang: lang.code }));
    fragment.append(button);
  });

  elements.languageList.replaceChildren(fragment);
}

function renderPicker(container, names, labels, stateKey, kind, state, setState) {
  if (!container) return;

  const fragment = document.createDocumentFragment();

  names.forEach((name, index) => {
    const label = labels[index] || name;
    const selected = state[stateKey] === name;
    const button = document.createElement('button');
    const canvasWrap = document.createElement('span');
    const canvas = document.createElement('canvas');
    const text = document.createElement('span');

    button.type = 'button';
    button.className = selected ? 'card card--selected' : 'card';
    button.setAttribute('aria-pressed', String(selected));
    button.setAttribute('aria-label', label);
    button.addEventListener('click', () => setState({ [stateKey]: name }));

    canvasWrap.className = kind === 'expr-card' ? 'card__thumb card__thumb--small' : 'card__thumb';
    canvas.className = 'card__canvas';
    canvas.width = 384;
    canvas.height = 384;
    canvas.dataset.kind = kind;
    canvas.setAttribute('aria-hidden', 'true');

    if (kind === 'anim-card') canvas.dataset.anim = name;
    if (kind === 'theme-card') canvas.dataset.theme = name;
    if (kind === 'expr-card') canvas.dataset.expr = name;

    text.className = 'card__label';
    text.textContent = label;

    canvasWrap.append(canvas);
    button.append(canvasWrap, text);
    fragment.append(button);
  });

  container.replaceChildren(fragment);
}

function renderSaveButton(translation, savePng) {
  if (!elements.saveButton) return;

  elements.saveButton.textContent = `\u2b07 ${translation.savePng}`;
  elements.saveButton.onclick = savePng;
}
