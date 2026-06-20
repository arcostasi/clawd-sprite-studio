export const CANVAS_SIZE = 384;

export const PAL_FIXED = Object.freeze({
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

export function shade(hex = '#C2613F', amt = 0) {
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

export function createPalette(bodyColor = '#C2613F') {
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

export function heart(cell, c, r, palette) {
  cell(c, r, 1, 1, palette.red);
  cell(c + 2, r, 1, 1, palette.red);
  cell(c, r + 1, 3, 1, palette.red);
  cell(c + 1, r + 2, 1, 1, palette.red);
  cell(c, r, 1, 1, shade(palette.red, 30));
}

export function zee(cell, c, r, palette) {
  cell(c, r, 3, 1, palette.cream);
  cell(c + 1, r + 1, 1, 1, palette.cream);
  cell(c, r + 2, 3, 1, palette.cream);
}

export function drawClawd(canvas, t, anim = 'idle', theme = 'none', expr = 'happy', options = {}) {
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

export function drawTheme(cell, theme, dy, t, palette, ctx) {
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
