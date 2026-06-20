export const ANIMS = ['idle', 'walk', 'wave', 'sleep', 'celebrate'];

export const THEMES = [
  'none',
  'chef',
  'astronaut',
  'programmer',
  'ninja',
  'detective',
  'pirate',
  'scientist',
];

export const EXPRS = [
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

export const DEFAULT_STATE = Object.freeze({
  heroAnim: 'wave',
  heroTheme: 'none',
  heroExpr: 'happy',
  lang: 'pt',
});

export const DEFAULT_OPTIONS = Object.freeze({
  speed: 1,
  stageDark: true,
  bodyColor: '#C2613F',
});
