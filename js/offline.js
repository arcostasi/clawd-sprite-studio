// File-protocol fallback generated from the ES module sources.
// GitHub Pages and any HTTP server use js/main.js instead.
(() => {
'use strict';

// Source: js/data.js
const ANIMS = ['idle', 'walk', 'wave', 'sleep', 'celebrate'];

const THEMES = [
  'none',
  'chef',
  'astronaut',
  'programmer',
  'ninja',
  'detective',
  'pirate',
  'scientist',
];

const EXPRS = [
  'happy',
  'laugh',
  'love',
  'wink',
  'cool',
  'surprised',
  'sleepy',
  'angry',
  'sad',
];

const DEFAULT_STATE = Object.freeze({
  heroAnim: 'wave',
  heroTheme: 'none',
  heroExpr: 'happy',
  lang: 'pt',
});

const DEFAULT_OPTIONS = Object.freeze({
  speed: 1,
  stageDark: true,
  bodyColor: '#C2613F',
});


// Source: js/i18n.js
const LANGS = [
  { code: 'en', name: 'English' },
  { code: 'zh', name: '\u4e2d\u6587' },
  { code: 'hi', name: '\u0939\u093f\u0928\u094d\u0926\u0940' },
  { code: 'es', name: 'Espa\u00f1ol' },
  { code: 'fr', name: 'Fran\u00e7ais' },
  { code: 'ar', name: '\u0627\u0644\u0639\u0631\u0628\u064a\u0629' },
  { code: 'pt', name: 'Portugu\u00eas' },
  { code: 'ru', name: '\u0420\u0443\u0441\u0441\u043a\u0438\u0439' },
];

const TR = {
  en: {
    eyebrow: 'Anthropic mascot',
    subtitle: 'Build your Clawd: pick an animation, an expression, and an outfit, then save it as a transparent sticker to use in chat.',
    yourClawd: 'Your Clawd', clawdClassic: 'Classic Clawd', clawdWord: 'Clawd',
    animation: 'Animation', expression: 'Expression', outfit: 'Outfit',
    savePng: 'Save PNG (sticker)', sec1: 'Animations', sec2: 'Outfits', sec3: 'Expressions & stickers',
    footer: 'Click the cards to build your Clawd on the stage. Every exported sticker has a transparent background, ready to paste in chat.',
    exportError: 'Could not export PNG. The canvas is unavailable or blocked by the browser.',
    anim: ['Idle', 'Walking', 'Waving', 'Sleeping', 'Celebrating'],
    theme: ['Classic', 'Chef', 'Astronaut', 'Programmer', 'Ninja', 'Detective', 'Pirate', 'Scientist'],
    expr: ['Happy', 'Laughing', 'In love', 'Wink', 'Cool', 'Surprised', 'Sleepy', 'Angry', 'Sad'],
  },
  pt: {
    eyebrow: 'Mascote da Anthropic',
    subtitle: 'Monte o seu Clawd: escolha uma anima\u00e7\u00e3o, uma express\u00e3o e um figurino, e salve como sticker transparente para usar no chat.',
    yourClawd: 'Seu Clawd', clawdClassic: 'Clawd Cl\u00e1ssico', clawdWord: 'Clawd',
    animation: 'Anima\u00e7\u00e3o', expression: 'Express\u00e3o', outfit: 'Figurino',
    savePng: 'Salvar PNG (sticker)', sec1: 'Anima\u00e7\u00f5es', sec2: 'Figurinos', sec3: 'Express\u00f5es & stickers',
    footer: 'Clique nos cart\u00f5es para montar seu Clawd no palco. Cada sticker exportado tem fundo transparente, pronto para colar no chat.',
    exportError: 'N\u00e3o foi poss\u00edvel exportar o PNG. O canvas est\u00e1 indispon\u00edvel ou bloqueado pelo navegador.',
    anim: ['Parado', 'Andando', 'Acenando', 'Dormindo', 'Comemorando'],
    theme: ['Cl\u00e1ssico', 'Chef', 'Astronauta', 'Programador', 'Ninja', 'Detetive', 'Pirata', 'Cientista'],
    expr: ['Feliz', 'Risada', 'Apaixonado', 'Piscadinha', 'Estiloso', 'Surpreso', 'Sonolento', 'Bravo', 'Triste'],
  },
  es: {
    eyebrow: 'Mascota de Anthropic',
    subtitle: 'Crea tu Clawd: elige una animaci\u00f3n, una expresi\u00f3n y un atuendo, y gu\u00e1rdalo como un sticker transparente para usar en el chat.',
    yourClawd: 'Tu Clawd', clawdClassic: 'Clawd Cl\u00e1sico', clawdWord: 'Clawd',
    animation: 'Animaci\u00f3n', expression: 'Expresi\u00f3n', outfit: 'Atuendo',
    savePng: 'Guardar PNG (sticker)', sec1: 'Animaciones', sec2: 'Atuendos', sec3: 'Expresiones y stickers',
    footer: 'Haz clic en las tarjetas para crear tu Clawd en el escenario. Cada sticker exportado tiene fondo transparente, listo para pegar en el chat.',
    exportError: 'No se pudo exportar el PNG. El canvas no est\u00e1 disponible o el navegador lo bloque\u00f3.',
    anim: ['Quieto', 'Caminando', 'Saludando', 'Durmiendo', 'Celebrando'],
    theme: ['Cl\u00e1sico', 'Chef', 'Astronauta', 'Programador', 'Ninja', 'Detective', 'Pirata', 'Cient\u00edfico'],
    expr: ['Feliz', 'Risa', 'Enamorado', 'Gui\u00f1o', 'Genial', 'Sorprendido', 'So\u00f1oliento', 'Enojado', 'Triste'],
  },
  zh: {
    eyebrow: 'Anthropic \u5409\u7965\u7269',
    subtitle: '\u6253\u9020\u4f60\u7684 Clawd\uff1a\u9009\u62e9\u4e00\u4e2a\u52a8\u753b\u3001\u4e00\u4e2a\u8868\u60c5\u548c\u4e00\u5957\u670d\u88c5\uff0c\u7136\u540e\u4fdd\u5b58\u4e3a\u900f\u660e\u8d34\u7eb8\u5728\u804a\u5929\u4e2d\u4f7f\u7528\u3002',
    yourClawd: '\u4f60\u7684 Clawd', clawdClassic: '\u7ecf\u5178 Clawd', clawdWord: 'Clawd',
    animation: '\u52a8\u753b', expression: '\u8868\u60c5', outfit: '\u670d\u88c5',
    savePng: '\u4fdd\u5b58 PNG\uff08\u8d34\u7eb8\uff09', sec1: '\u52a8\u753b', sec2: '\u670d\u88c5', sec3: '\u8868\u60c5\u548c\u8d34\u7eb8',
    footer: '\u70b9\u51fb\u5361\u7247\u5728\u821e\u53f0\u4e0a\u6253\u9020\u4f60\u7684 Clawd\u3002\u6bcf\u4e2a\u5bfc\u51fa\u7684\u8d34\u7eb8\u90fd\u6709\u900f\u660e\u80cc\u666f\uff0c\u53ef\u76f4\u63a5\u7c98\u8d34\u5230\u804a\u5929\u4e2d\u3002',
    exportError: '\u65e0\u6cd5\u5bfc\u51fa PNG\u3002Canvas \u4e0d\u53ef\u7528\u6216\u88ab\u6d4f\u89c8\u5668\u963b\u6b62\u3002',
    anim: ['\u5f85\u673a', '\u884c\u8d70', '\u6325\u624b', '\u7761\u89c9', '\u5e86\u795d'],
    theme: ['\u7ecf\u5178', '\u53a8\u5e08', '\u5b87\u822a\u5458', '\u7a0b\u5e8f\u5458', '\u5fcd\u8005', '\u4fa6\u63a2', '\u6d77\u76d7', '\u79d1\u5b66\u5bb6'],
    expr: ['\u5f00\u5fc3', '\u5927\u7b11', '\u7231\u5fc3', '\u7728\u773c', '\u9177', '\u60ca\u8bb6', '\u56f0\u5021', '\u751f\u6c14', '\u4f24\u5fc3'],
  },
  hi: {
    eyebrow: 'Anthropic \u0936\u0941\u092d\u0902\u0915\u0930',
    subtitle: '\u0905\u092a\u0928\u093e Clawd \u092c\u0928\u093e\u090f\u0901: \u090f\u0915 \u090f\u0928\u093f\u092e\u0947\u0936\u0928, \u090f\u0915 \u092d\u093e\u0935 \u0914\u0930 \u090f\u0915 \u092a\u094b\u0936\u093e\u0915 \u091a\u0941\u0928\u0947\u0902, \u092b\u093f\u0930 \u0907\u0938\u0947 \u091a\u0948\u091f \u092e\u0947\u0902 \u0909\u092a\u092f\u094b\u0917 \u0915\u0947 \u0932\u093f\u090f \u092a\u093e\u0930\u0926\u0930\u094d\u0936\u0940 \u0938\u094d\u091f\u093f\u0915\u0930 \u0915\u0947 \u0930\u0942\u092a \u092e\u0947\u0902 \u0938\u0939\u0947\u091c\u0947\u0902\u0964',
    yourClawd: '\u0906\u092a\u0915\u093e Clawd', clawdClassic: '\u0915\u094d\u0932\u093e\u0938\u093f\u0915 Clawd', clawdWord: 'Clawd',
    animation: '\u090f\u0928\u093f\u092e\u0947\u0936\u0928', expression: '\u092d\u093e\u0935', outfit: '\u092a\u094b\u0936\u093e\u0915',
    savePng: 'PNG \u0938\u0939\u0947\u091c\u0947\u0902 (\u0938\u094d\u091f\u093f\u0915\u0930)', sec1: '\u090f\u0928\u093f\u092e\u0947\u0936\u0928', sec2: '\u092a\u094b\u0936\u093e\u0915\u0947\u0902', sec3: '\u092d\u093e\u0935 \u0914\u0930 \u0938\u094d\u091f\u093f\u0915\u0930',
    footer: '\u0938\u094d\u091f\u0947\u091c \u092a\u0930 \u0905\u092a\u0928\u093e Clawd \u092c\u0928\u093e\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0915\u093e\u0930\u094d\u0921 \u092a\u0930 \u0915\u094d\u0932\u093f\u0915 \u0915\u0930\u0947\u0902\u0964 \u0939\u0930 \u0928\u093f\u0930\u094d\u092f\u093e\u0924 \u0915\u093f\u092f\u093e \u0917\u092f\u093e \u0938\u094d\u091f\u093f\u0915\u0930 \u092a\u093e\u0930\u0926\u0930\u094d\u0936\u0940 \u092a\u0943\u0937\u094d\u0920\u092d\u0942\u092e\u093f \u0935\u093e\u0932\u093e \u0939\u094b\u0924\u093e \u0939\u0948\u0964',
    exportError: 'PNG \u0928\u093f\u0930\u094d\u092f\u093e\u0924 \u0928\u0939\u0940\u0902 \u0939\u094b \u0938\u0915\u093e\u0964 Canvas \u0909\u092a\u0932\u092c\u094d\u0927 \u0928\u0939\u0940\u0902 \u0939\u0948 \u092f\u093e \u092c\u094d\u0930\u093e\u0909\u091c\u093c\u0930 \u0928\u0947 \u0930\u094b\u0915 \u0926\u093f\u092f\u093e\u0964',
    anim: ['\u0938\u094d\u0925\u093f\u0930', '\u091a\u0932\u0928\u093e', '\u0939\u093e\u0925 \u0939\u093f\u0932\u093e\u0928\u093e', '\u0938\u094b\u0928\u093e', '\u091c\u0936\u094d\u0928'],
    theme: ['\u0915\u094d\u0932\u093e\u0938\u093f\u0915', '\u0936\u0947\u092b', '\u0905\u0902\u0924\u0930\u093f\u0915\u094d\u0937 \u092f\u093e\u0924\u094d\u0930\u0940', '\u092a\u094d\u0930\u094b\u0917\u094d\u0930\u093e\u092e\u0930', '\u0928\u093f\u0902\u091c\u093e', '\u091c\u093e\u0938\u0942\u0938', '\u0938\u092e\u0941\u0926\u094d\u0930\u0940 \u0921\u093e\u0915\u0942', '\u0935\u0948\u091c\u094d\u091e\u093e\u0928\u093f\u0915'],
    expr: ['\u0916\u0941\u0936', '\u0939\u0901\u0938\u0940', '\u092a\u094d\u092f\u093e\u0930', '\u092a\u0932\u0915', '\u0938\u094d\u091f\u093e\u0907\u0932\u093f\u0936', '\u0939\u0948\u0930\u093e\u0928', '\u0928\u0940\u0902\u0926', '\u0917\u0941\u0938\u094d\u0938\u093e', '\u0909\u0926\u093e\u0938'],
  },
  fr: {
    eyebrow: "Mascotte d'Anthropic",
    subtitle: 'Composez votre Clawd : choisissez une animation, une expression et une tenue, puis enregistrez-le comme autocollant transparent \u00e0 utiliser dans le chat.',
    yourClawd: 'Votre Clawd', clawdClassic: 'Clawd Classique', clawdWord: 'Clawd',
    animation: 'Animation', expression: 'Expression', outfit: 'Tenue',
    savePng: 'Enregistrer le PNG (sticker)', sec1: 'Animations', sec2: 'Tenues', sec3: 'Expressions et stickers',
    footer: 'Cliquez sur les cartes pour composer votre Clawd sur la sc\u00e8ne. Chaque autocollant export\u00e9 a un fond transparent, pr\u00eat \u00e0 coller dans le chat.',
    exportError: "Impossible d'exporter le PNG. Le canvas est indisponible ou bloqu\u00e9 par le navigateur.",
    anim: ['Immobile', 'Marche', 'Salut', 'Dodo', 'F\u00eate'],
    theme: ['Classique', 'Chef', 'Astronaute', 'Programmeur', 'Ninja', 'D\u00e9tective', 'Pirate', 'Scientifique'],
    expr: ['Heureux', 'Rire', 'Amoureux', "Clin d'\u0153il", 'Cool', 'Surpris', 'Endormi', 'F\u00e2ch\u00e9', 'Triste'],
  },
  ar: {
    eyebrow: 'Anthropic \u062a\u0645\u064a\u0645\u0629',
    subtitle: '\u0635\u0645\u0651\u0645 Clawd \u0627\u0644\u062e\u0627\u0635 \u0628\u0643: \u0627\u062e\u062a\u0631 \u062d\u0631\u0643\u0629 \u0648\u062a\u0639\u0628\u064a\u0631\u064b\u0627 \u0648\u0632\u064a\u064b\u0651\u0627\u060c \u062b\u0645 \u0627\u062d\u0641\u0638\u0647 \u0643\u0645\u0644\u0635\u0642 \u0634\u0641\u0627\u0641 \u0644\u0627\u0633\u062a\u062e\u062f\u0627\u0645\u0647 \u0641\u064a \u0627\u0644\u062f\u0631\u062f\u0634\u0629.',
    yourClawd: 'Clawd \u0627\u0644\u062e\u0627\u0635 \u0628\u0643', clawdClassic: 'Clawd \u0627\u0644\u0643\u0644\u0627\u0633\u064a\u0643\u064a', clawdWord: 'Clawd',
    animation: '\u0627\u0644\u062d\u0631\u0643\u0629', expression: '\u0627\u0644\u062a\u0639\u0628\u064a\u0631', outfit: '\u0627\u0644\u0632\u064a',
    savePng: '\u062d\u0641\u0638 PNG (\u0645\u0644\u0635\u0642)', sec1: '\u0627\u0644\u062d\u0631\u0643\u0627\u062a', sec2: '\u0627\u0644\u0623\u0632\u064a\u0627\u0621', sec3: '\u0627\u0644\u062a\u0639\u0628\u064a\u0631\u0627\u062a \u0648\u0627\u0644\u0645\u0644\u0635\u0642\u0627\u062a',
    footer: '\u0627\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062a \u0644\u062a\u0635\u0645\u064a\u0645 Clawd \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629. \u0643\u0644 \u0645\u0644\u0635\u0642 \u0645\u064f\u0635\u062f\u0651\u0631 \u0644\u0647 \u062e\u0644\u0641\u064a\u0629 \u0634\u0641\u0627\u0641\u0629\u060c \u062c\u0627\u0647\u0632 \u0644\u0644\u0635\u0642 \u0641\u064a \u0627\u0644\u062f\u0631\u062f\u0634\u0629.',
    exportError: '\u062a\u0639\u0630\u0651\u0631 \u062a\u0635\u062f\u064a\u0631 PNG. Canvas \u063a\u064a\u0631 \u0645\u062a\u0627\u062d \u0623\u0648 \u0645\u062d\u0638\u0648\u0631 \u0645\u0646 \u0627\u0644\u0645\u062a\u0635\u0641\u062d.',
    anim: ['\u062b\u0627\u0628\u062a', '\u064a\u0645\u0634\u064a', '\u064a\u0644\u0648\u0651\u062d', '\u0646\u0627\u0626\u0645', '\u064a\u062d\u062a\u0641\u0644'],
    theme: ['\u0643\u0644\u0627\u0633\u064a\u0643\u064a', '\u0637\u0627\u0647\u064d', '\u0631\u0627\u0626\u062f \u0641\u0636\u0627\u0621', '\u0645\u0628\u0631\u0645\u062c', '\u0646\u064a\u0646\u062c\u0627', '\u0645\u062d\u0642\u0642', '\u0642\u0631\u0635\u0627\u0646', '\u0639\u0627\u0644\u0645'],
    expr: ['\u0633\u0639\u064a\u062f', '\u064a\u0636\u062d\u0643', '\u0645\u063a\u0631\u0645', '\u063a\u0645\u0632\u0629', '\u0631\u0627\u0626\u0639', '\u0645\u062a\u0641\u0627\u062c\u0626', '\u0646\u0639\u0633\u0627\u0646', '\u063a\u0627\u0636\u0628', '\u062d\u0632\u064a\u0646'],
  },
  ru: {
    eyebrow: '\u041c\u0430\u0441\u043a\u043e\u0442 Anthropic',
    subtitle: '\u0421\u043e\u0437\u0434\u0430\u0439\u0442\u0435 \u0441\u0432\u043e\u0435\u0433\u043e Clawd: \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0430\u043d\u0438\u043c\u0430\u0446\u0438\u044e, \u0432\u044b\u0440\u0430\u0436\u0435\u043d\u0438\u0435 \u0438 \u043d\u0430\u0440\u044f\u0434, \u0437\u0430\u0442\u0435\u043c \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u0435 \u043a\u0430\u043a \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u044b\u0439 \u0441\u0442\u0438\u043a\u0435\u0440 \u0434\u043b\u044f \u0447\u0430\u0442\u0430.',
    yourClawd: '\u0412\u0430\u0448 Clawd', clawdClassic: '\u041a\u043b\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043a\u0438\u0439 Clawd', clawdWord: 'Clawd',
    animation: '\u0410\u043d\u0438\u043c\u0430\u0446\u0438\u044f', expression: '\u0412\u044b\u0440\u0430\u0436\u0435\u043d\u0438\u0435', outfit: '\u041d\u0430\u0440\u044f\u0434',
    savePng: '\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c PNG (\u0441\u0442\u0438\u043a\u0435\u0440)', sec1: '\u0410\u043d\u0438\u043c\u0430\u0446\u0438\u0438', sec2: '\u041d\u0430\u0440\u044f\u0434\u044b', sec3: '\u0412\u044b\u0440\u0430\u0436\u0435\u043d\u0438\u044f \u0438 \u0441\u0442\u0438\u043a\u0435\u0440\u044b',
    footer: '\u041d\u0430\u0436\u0438\u043c\u0430\u0439\u0442\u0435 \u043d\u0430 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438, \u0447\u0442\u043e\u0431\u044b \u0441\u043e\u0431\u0440\u0430\u0442\u044c \u0441\u0432\u043e\u0435\u0433\u043e Clawd \u043d\u0430 \u0441\u0446\u0435\u043d\u0435. \u0423 \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u044d\u043a\u0441\u043f\u043e\u0440\u0442\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u043e\u0433\u043e \u0441\u0442\u0438\u043a\u0435\u0440\u0430 \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u044b\u0439 \u0444\u043e\u043d.',
    exportError: '\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u044d\u043a\u0441\u043f\u043e\u0440\u0442\u0438\u0440\u043e\u0432\u0430\u0442\u044c PNG. Canvas \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d \u0438\u043b\u0438 \u0437\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u043d \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u043e\u043c.',
    anim: ['\u041f\u043e\u043a\u043e\u0439', '\u0425\u043e\u0434\u044c\u0431\u0430', '\u041f\u0440\u0438\u0432\u0435\u0442', '\u0421\u043e\u043d', '\u041f\u0440\u0430\u0437\u0434\u043d\u0438\u043a'],
    theme: ['\u041a\u043b\u0430\u0441\u0441\u0438\u043a\u0430', '\u041f\u043e\u0432\u0430\u0440', '\u041a\u043e\u0441\u043c\u043e\u043d\u0430\u0432\u0442', '\u041f\u0440\u043e\u0433\u0440\u0430\u043c\u043c\u0438\u0441\u0442', '\u041d\u0438\u043d\u0434\u0437\u044f', '\u0414\u0435\u0442\u0435\u043a\u0442\u0438\u0432', '\u041f\u0438\u0440\u0430\u0442', '\u0423\u0447\u0451\u043d\u044b\u0439'],
    expr: ['\u0420\u0430\u0434\u043e\u0441\u0442\u044c', '\u0421\u043c\u0435\u0445', '\u0412\u043b\u044e\u0431\u043b\u0451\u043d', '\u041f\u043e\u0434\u043c\u0438\u0433\u0438\u0432\u0430\u043d\u0438\u0435', '\u041a\u0440\u0443\u0442\u043e\u0439', '\u0423\u0434\u0438\u0432\u043b\u0435\u043d\u0438\u0435', '\u0421\u043e\u043d\u043d\u044b\u0439', '\u0417\u043b\u043e\u0439', '\u0413\u0440\u0443\u0441\u0442\u044c'],
  },
};

function getTranslation(lang) {
  return TR[lang] || TR.pt;
}

function getDirection(lang) {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

function applyLocale(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = getDirection(lang);
}

function labelOf(names, labels, name) {
  const index = names.indexOf(name);
  return index >= 0 ? labels[index] || name : '';
}


// Source: js/sprite.js
const CANVAS_SIZE = 384;

const PAL_FIXED = Object.freeze({
  eye: '#241F1C',
  cream: '#F4F1EA',
  white: '#FFFFFF',
  gray: '#CFC8BA',
  grayD: '#8B8576',
  ninja: '#2C2A28',
  glass: '#5C86B0',
  red: '#C0392B',
  gold: '#D8A24A',
  green: '#5B8C5A',
});

function shade(hex = '#C2613F', amt = 0) {
  let h = String(hex || '#C2613F').replace('#', '');
  if (h.length === 3) h = h.split('').map((x) => x + x).join('');

  const parsed = /^[0-9a-fA-F]{6}$/.test(h) ? h : 'C2613F';
  const r = parseInt(parsed.slice(0, 2), 16);
  const g = parseInt(parsed.slice(2, 4), 16);
  const b = parseInt(parsed.slice(4, 6), 16);
  const clamp = (value) => Math.max(0, Math.min(255, Math.round(value)));
  const adjust = (value) => clamp(value + (amt >= 0 ? (255 - value) * (amt / 100) : value * (amt / 100)));

  return `#${[adjust(r), adjust(g), adjust(b)].map((value) => value.toString(16).padStart(2, '0')).join('')}`;
}

function createPalette(bodyColor = '#C2613F') {
  const base = bodyColor || '#C2613F';

  return {
    ...PAL_FIXED,
    body: base,
    light: shade(base, 26),
    hi: shade(base, 50),
    dark: shade(base, -28),
    out: shade(base, -50),
  };
}

function heart(cell, c, r, palette) {
  cell(c, r, 1, 1, palette.red);
  cell(c + 2, r, 1, 1, palette.red);
  cell(c, r + 1, 3, 1, palette.red);
  cell(c + 1, r + 2, 1, 1, palette.red);
  cell(c, r, 1, 1, shade(palette.red, 30));
}

function zee(cell, c, r, palette) {
  cell(c, r, 3, 1, palette.cream);
  cell(c + 1, r + 1, 1, 1, palette.cream);
  cell(c, r + 2, 3, 1, palette.cream);
}

function drawClawd(canvas, t, anim = 'idle', theme = 'none', expr = 'happy', options = {}) {
  if (!canvas || typeof canvas.getContext !== 'function') return false;

  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  const px = 16;
  const grid = 24;
  const sourceSize = grid * px;
  const round = (value) => Math.round(value);
  const palette = createPalette(options.bodyColor);

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.scale(canvas.width / sourceSize, canvas.width / sourceSize);
  ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = 1;

  const cell = (c, r, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(round(c * px), round(r * px), Math.ceil(w * px), Math.ceil(h * px));
  };

  let dy = 0;
  let legShift = 0;
  let eyesClosed = false;
  let armPhase = 0;

  if (anim === 'idle') dy = round(Math.sin(t * 2.0) * 0.5 + 0.5);
  if (anim === 'walk') {
    dy = round(Math.abs(Math.sin(t * 7)) * 0.8);
    legShift = Math.floor(t * 7) % 2;
  }
  if (anim === 'wave') {
    dy = round(Math.sin(t * 2.2) * 0.5 + 0.5);
    armPhase = Math.sin(t * 9);
  }
  if (anim === 'sleep') {
    dy = round(Math.sin(t * 1.1) * 0.6 + 1.4);
    eyesClosed = true;
  }
  if (anim === 'celebrate') dy = round(-Math.abs(Math.sin(t * 4.5)) * 3);

  const blink = expr === 'happy' && (t % 3.4) < 0.12;

  [7, 10, 13, 16].forEach((c, index) => {
    let len = 4;
    if (anim === 'walk') len = legShift === (index % 2) ? 4 : 3;
    cell(c, 16 + dy, 1, len, palette.dark);
    cell(c, 16 + dy + len - 1, 1, 1, palette.out);
  });

  const body = [
    [6, 9, 14],
    [7, 7, 16],
    [8, 6, 17],
    [9, 5, 18],
    [10, 5, 18],
    [11, 5, 18],
    [12, 5, 18],
    [13, 5, 18],
    [14, 5, 18],
    [15, 6, 17],
    [16, 6, 17],
    [17, 7, 16],
  ];
  const band = (r) => {
    if (r <= 6) return palette.hi;
    if (r <= 8) return palette.light;
    if (r <= 13) return palette.body;
    if (r <= 15) return palette.dark;
    return palette.out;
  };

  body.forEach(([r, c0, c1]) => {
    cell(c0, r + dy, c1 - c0 + 1, 1, band(r));
    cell(c0, r + dy, 1, 1, palette.out);
    cell(c1, r + dy, 1, 1, palette.out);
  });
  cell(7, 8 + dy, 2, 2, palette.hi);

  const eL = 7;
  const eR = 14;
  const eY = 9;
  const eye = (c) => {
    cell(c, eY + dy, 3, 3, palette.eye);
    cell(c, eY + dy, 1, 1, palette.cream);
    cell(c + 1, eY + dy, 1, 1, palette.eye);
  };

  if (eyesClosed || expr === 'sleepy' || blink) {
    cell(eL, eY + 1 + dy, 3, 1, palette.out);
    cell(eR, eY + 1 + dy, 3, 1, palette.out);
  } else {
    switch (expr) {
      case 'wink':
        eye(eL);
        cell(eR, eY + 1 + dy, 3, 1, palette.out);
        break;
      case 'love':
        heart(cell, eL, eY + dy, palette);
        heart(cell, eR, eY + dy, palette);
        break;
      case 'surprised':
        cell(eL, eY - 1 + dy, 3, 4, palette.eye);
        cell(eL, eY - 1 + dy, 1, 1, palette.cream);
        cell(eR, eY - 1 + dy, 3, 4, palette.eye);
        cell(eR, eY - 1 + dy, 1, 1, palette.cream);
        break;
      case 'cool':
        cell(6, eY + dy, 12, 2, palette.eye);
        cell(6, eY + dy, 1, 1, palette.glass);
        cell(11, eY + dy, 2, 1, palette.glass);
        break;
      case 'angry':
        cell(eL, eY + 1 + dy, 3, 2, palette.eye);
        cell(eR, eY + 1 + dy, 3, 2, palette.eye);
        cell(eL, eY - 1 + dy, 2, 1, palette.out);
        cell(eL + 2, eY + dy, 1, 1, palette.out);
        cell(eR + 1, eY - 1 + dy, 2, 1, palette.out);
        cell(eR, eY + dy, 1, 1, palette.out);
        break;
      case 'laugh':
        cell(eL, eY + 1 + dy, 1, 1, palette.eye);
        cell(eL + 1, eY + dy, 1, 1, palette.eye);
        cell(eL + 2, eY + 1 + dy, 1, 1, palette.eye);
        cell(eR, eY + 1 + dy, 1, 1, palette.eye);
        cell(eR + 1, eY + dy, 1, 1, palette.eye);
        cell(eR + 2, eY + 1 + dy, 1, 1, palette.eye);
        break;
      case 'sad':
        eye(eL);
        eye(eR);
        cell(eL, eY - 1 + dy, 1, 1, palette.out);
        cell(eR + 2, eY - 1 + dy, 1, 1, palette.out);
        break;
      default:
        eye(eL);
        eye(eR);
    }
  }

  const mouthY = 14;
  let mouth = 'smile';
  if (expr === 'sad' || expr === 'angry') mouth = 'frown';
  else if (expr === 'surprised') mouth = 'o';
  else if (expr === 'laugh') mouth = 'open';
  else if (eyesClosed || expr === 'sleepy') mouth = 'small';

  if (mouth === 'smile') {
    cell(10, mouthY + dy, 1, 1, palette.out);
    cell(11, mouthY + 1 + dy, 2, 1, palette.out);
    cell(13, mouthY + dy, 1, 1, palette.out);
  } else if (mouth === 'frown') {
    cell(11, mouthY + dy, 2, 1, palette.out);
    cell(10, mouthY + 1 + dy, 1, 1, palette.out);
    cell(13, mouthY + 1 + dy, 1, 1, palette.out);
  } else if (mouth === 'o') {
    cell(11, mouthY + dy, 2, 2, palette.out);
  } else if (mouth === 'open') {
    cell(10, mouthY + dy, 4, 2, palette.out);
    cell(11, mouthY + 1 + dy, 2, 1, palette.red);
  } else if (mouth === 'small') {
    cell(11, mouthY + dy, 2, 1, palette.out);
  }

  drawTheme(cell, theme, dy, t, palette, ctx);

  if (anim === 'wave') {
    cell(18, 12 + dy, 1, 1, palette.dark);
    cell(19, 11 + dy, 1, 1, palette.body);
    cell(20, 10 + dy, 1, 1, palette.light);
    const up = armPhase > 0 ? 0 : 1;
    cell(20, 8 + dy + up, 2, 2, palette.light);
    cell(20, 8 + dy + up, 2, 1, palette.hi);
  }

  if (anim === 'sleep') {
    [
      [18, 6, 0],
      [20, 4, 0.4],
      [22, 2, 0.8],
    ].forEach(([zc, zr, phase]) => {
      const k = (t * 0.55 + phase) % 1;
      ctx.globalAlpha = Math.max(0, 1 - k);
      zee(cell, zc, zr - k * 2 + dy, palette);
      ctx.globalAlpha = 1;
    });
  }

  if (anim === 'celebrate') {
    const colors = [palette.gold, palette.red, palette.glass, palette.green, palette.cream];
    for (let i = 0; i < 9; i += 1) {
      const cx = 3 + (i * 2.5) % 18;
      const cy = (t * 5 + i * 2.4) % 20;
      ctx.globalAlpha = 0.9;
      cell(round(cx), round(cy), 1, 1, colors[i % colors.length]);
      ctx.globalAlpha = 1;
    }
  }

  ctx.globalAlpha = 1;
  return true;
}

function drawTheme(cell, theme, dy, t, palette, ctx) {
  if (!theme || theme === 'none') return;

  if (theme === 'chef') {
    cell(7, 5 + dy, 10, 1, palette.gray);
    cell(7, 4 + dy, 10, 1, palette.cream);
    cell(8, 1 + dy, 8, 3, palette.cream);
    cell(6, 2 + dy, 2, 2, palette.cream);
    cell(16, 2 + dy, 2, 2, palette.cream);
    cell(10, 0 + dy, 4, 2, palette.white);
    cell(8, 2 + dy, 1, 2, palette.gray);
  } else if (theme === 'astronaut') {
    cell(4, 5 + dy, 16, 1, palette.gray);
    cell(4, 5 + dy, 1, 11, palette.gray);
    cell(19, 5 + dy, 1, 11, palette.gray);
    cell(4, 15 + dy, 16, 1, palette.gray);
    cell(3, 16 + dy, 18, 1, palette.grayD);
    ctx.globalAlpha = 0.16;
    cell(5, 6 + dy, 14, 9, palette.glass);
    ctx.globalAlpha = 1;
    ctx.globalAlpha = 0.5;
    cell(6, 7 + dy, 3, 1, palette.white);
    cell(6, 8 + dy, 2, 1, palette.white);
    ctx.globalAlpha = 1;
    cell(11, 3 + dy, 1, 2, palette.gray);
    cell(11, 2 + dy, 1, 1, palette.red);
  } else if (theme === 'programmer') {
    const frame = (c) => {
      cell(c, 9 + dy, 4, 1, palette.eye);
      cell(c, 11 + dy, 4, 1, palette.eye);
      cell(c, 9 + dy, 1, 3, palette.eye);
      cell(c + 3, 9 + dy, 1, 3, palette.eye);
      cell(c + 1, 10 + dy, 2, 1, palette.glass);
    };
    frame(6);
    frame(13);
    cell(10, 10 + dy, 3, 1, palette.eye);
    cell(4, 10 + dy, 2, 1, palette.eye);
    cell(18, 10 + dy, 2, 1, palette.eye);
  } else if (theme === 'ninja') {
    cell(5, 7 + dy, 14, 2, palette.ninja);
    cell(5, 7 + dy, 14, 1, palette.red);
    const flap = Math.sin(t * 6) > 0 ? 0 : 1;
    cell(18, 7 + dy, 3, 1, palette.ninja);
    cell(20, 8 + dy + flap, 2, 1, palette.ninja);
    cell(18, 9 + dy, 2, 1, palette.ninja);
    cell(5, 12 + dy, 14, 4, palette.ninja);
  } else if (theme === 'detective') {
    cell(6, 3 + dy, 12, 3, palette.grayD);
    cell(7, 2 + dy, 10, 1, palette.grayD);
    cell(5, 4 + dy, 1, 2, palette.grayD);
    cell(18, 4 + dy, 1, 2, palette.grayD);
    cell(5, 5 + dy, 14, 1, palette.gray);
    cell(11, 2 + dy, 2, 1, shade(palette.grayD, -20));
    cell(8, 4 + dy, 1, 1, palette.gray);
    cell(12, 4 + dy, 1, 1, palette.gray);
    cell(15, 3 + dy, 1, 1, palette.gray);
    cell(19, 13 + dy, 3, 1, palette.gold);
    cell(19, 16 + dy, 3, 1, palette.gold);
    cell(19, 13 + dy, 1, 4, palette.gold);
    cell(21, 13 + dy, 1, 4, palette.gold);
    ctx.globalAlpha = 0.35;
    cell(20, 14 + dy, 1, 2, palette.glass);
    ctx.globalAlpha = 1;
    cell(22, 17 + dy, 1, 1, palette.grayD);
    cell(23, 18 + dy, 1, 1, palette.grayD);
  } else if (theme === 'pirate') {
    cell(5, 8 + dy, 14, 1, palette.ninja);
    cell(5, 4 + dy, 14, 2, palette.ninja);
    cell(7, 2 + dy, 10, 2, palette.ninja);
    cell(4, 4 + dy, 2, 1, palette.ninja);
    cell(18, 4 + dy, 2, 1, palette.ninja);
    cell(11, 2 + dy, 2, 1, palette.gold);
    cell(10, 3 + dy, 1, 1, palette.cream);
    cell(13, 3 + dy, 1, 1, palette.cream);
    cell(13, 9 + dy, 4, 3, palette.ninja);
  } else if (theme === 'scientist') {
    cell(5, 6 + dy, 14, 1, shade(palette.grayD, -20));
    const goggles = (c) => {
      cell(c, 4 + dy, 3, 3, palette.grayD);
      cell(c + 1, 5 + dy, 1, 1, palette.glass);
    };
    goggles(7);
    goggles(14);
    cell(10, 5 + dy, 4, 1, palette.grayD);
    ctx.globalAlpha = 0.4;
    cell(7, 4 + dy, 3, 1, palette.white);
    cell(14, 4 + dy, 3, 1, palette.white);
    ctx.globalAlpha = 1;
  }
}


// Source: js/ui.js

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

function render({ state, options, setState, savePng }) {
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

function announce(message) {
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


// Source: js/main.js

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


})();
