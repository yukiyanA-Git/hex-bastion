/**
 * HEX BASTION - Cinematic 3D Cyber-Chess Edition
 * Compiled from modular ES source code in src/
 */

/**
 * HEX BASTION - Audio Synthesizer Module
 * Web Audio API based procedural sound effects (no external audio files required)
 */
class SoundController {
  constructor() {
    this.ctx = null;
    const isMuted = localStorage.getItem('hex_bastion_muted') === 'true';
    this.enabled = !isMuted;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) this.ctx = new AudioContext();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playDeploy() {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(750, now + 0.12);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.15);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } catch (e) {}
  }

  playStep() {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.08);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.08);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch (e) {}
  }

  playLaser() {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(700, now);
      osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.1);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } catch (e) {}
  }

  playReversal() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.05);
        gain.gain.setValueAtTime(0.2, now + i * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.05);
        osc.stop(now + i * 0.05 + 0.25);
      });
    } catch (e) {}
  }

  playHit() {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.2);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    } catch (e) {}
  }

  playBuff() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.linearRampToValueAtTime(880, now + 0.25);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch (e) {}
  }

  playAlert() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.setValueAtTime(600, now + 0.1);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {}
  }

  playCountdown() {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(600, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } catch (e) {}
  }

  playStartHorn() {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(880, now + 0.1);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    } catch (e) {}
  }
}

const sounds = new SoundController();


// ================= Hex Geometry (Vertical) =================
/**
 * HEX BASTION - Hex Coordinate & Math Utilities
 */


function cubeAdd(a, b) {
  return { q: a.q + b.q, r: a.r + b.r, s: a.s + b.s };
}

function cubeKey(c) {
  return `${c.q},${c.r}`;
}

function getDirIndexBetween(from, to) {
  const dq = to.q - from.q;
  const dr = to.r - from.r;
  const ds = to.s - from.s;
  for (let i = 0; i < 6; i++) {
    if (HEX_DIRECTIONS[i].q === dq && HEX_DIRECTIONS[i].r === dr && HEX_DIRECTIONS[i].s === ds) {
      return i;
    }
  }
  return null;
}

function hexRound(q, r, s) {
  let rq = Math.round(q);
  let rr = Math.round(r);
  let rs = Math.round(s);
  const qDiff = Math.abs(rq - q);
  const rDiff = Math.abs(rr - r);
  const sDiff = Math.abs(rs - s);
  if (qDiff > rDiff && qDiff > sDiff) rq = -rr - rs;
  else if (rDiff > sDiff) rr = -rq - rs;
  else rs = -rq - rr;
  return { q: rq, r: rr, s: rs };
}

function hexToWorld3D(q, r, size, isFlipped = false) {
  const tq = isFlipped ? -q : q;
  const tr = isFlipped ? -r : r;
  const x = size * (Math.sqrt(3) * tq + Math.sqrt(3) / 2 * tr);
  const z = size * (1.5 * tr);
  return { x, z };
}

function worldToHex3D(x, z, size, isFlipped = false) {
  const tr = z / (1.5 * size);
  const tq = (x / (Math.sqrt(3) * size)) - (tr / 2);
  const rounded = hexRound(tq, tr, -tq - tr);
  let q = rounded.q;
  let r = rounded.r;
  if (isFlipped) {
    q = -q;
    r = -r;
  }
  return `${q},${r}`;
}

function hexToPixel(q, r, size, centerX, centerY, isFlipped = false) {
  const tq = isFlipped ? -q : q;
  const tr = isFlipped ? -r : r;
  const x = centerX + size * (Math.sqrt(3) * tq + Math.sqrt(3) / 2 * tr);
  const y = centerY + size * (3 / 2 * tr);
  return { x, y };
}

function pixelToHex(px, py, size, centerX, centerY, isFlipped = false) {
  const x = px - centerX;
  const y = py - centerY;
  let q = (Math.sqrt(3) / 3 * x - 1 / 3 * y) / size;
  let r = (2 / 3 * y) / size;
  const rounded = hexRound(q, r, -q - r);
  if (isFlipped) {
    rounded.q = -rounded.q;
    rounded.r = -rounded.r;
    rounded.s = -rounded.s;
  }
  return rounded;
}


// ================= Units & Cards Database =================
/**
 * HEX BASTION - Game Constants & Database
 */

const HEX_DIRECTIONS = [
  { q: 0,  r: -1, s: 1,  angle: -Math.PI / 2 },       // 0: North
  { q: 1,  r: -1, s: 0,  angle: -Math.PI / 6 },       // 1: North-East
  { q: 1,  r: 0,  s: -1, angle: Math.PI / 6 },        // 2: South-East
  { q: 0,  r: 1,  s: -1, angle: Math.PI / 2 },        // 3: South
  { q: -1, r: 1,  s: 0,  angle: 5 * Math.PI / 6 },    // 4: South-West
  { q: -1, r: 0,  s: 1,  angle: -5 * Math.PI / 6 }    // 5: North-West
];

const TERRAIN = {
  EMPTY: 'EMPTY',
  HIGH_GROUND: 'HIGH_GROUND',
  OBSTACLE: 'OBSTACLE',
  CORE_BOTTOM: 'CORE_BOTTOM',
  CORE_TOP: 'CORE_TOP'
};

const UNIT_TYPES = {
  ARROW: {
    id: 'ARROW',
    name: 'アロータワー',
    emoji: '🏹',
    role: '早撃・機動',
    cost: 2,
    power: 1,
    recast: 2.5,
    fireRate: 2.2,
    moveCooldown: 2.2,
    moveType: 'ALL_ADJACENT',
    range: 3,
    hp: 4,
    dirs: [0],
    desc: '標準型。全方向1マス移動。正面3マス早撃ち（威力1）。機動力と扱いやすさが抜群。'
  },
  SPREAD: {
    id: 'SPREAD',
    name: 'スプレッド',
    emoji: '💥',
    role: '扇状近接',
    cost: 3,
    power: 1,
    recast: 3.0,
    fireRate: 2.0,
    moveCooldown: 2.2,
    moveType: 'ALL_ADJACENT',
    range: 1,
    hp: 5,
    dirs: [0, 1, 5],
    desc: '扇状迎撃型。全方向1マス移動。正面3方向の至近マスを一斉制圧（威力1×3方向）。'
  },
  SNIPER: {
    id: 'SNIPER',
    name: 'レールガン',
    emoji: '🎯',
    role: '長距離狙撃',
    cost: 4,
    power: 2,
    recast: 4.5,
    fireRate: 3.2,
    moveCooldown: 3.2,
    moveType: 'ALL_ADJACENT',
    range: 5,
    hp: 3,
    dirs: [0],
    desc: '長距離狙撃砲。直線5マス射程・高威力（威力2）。高台に陣取ると3ダメージの必殺砲に化ける。'
  },
  REFLECTOR: {
    id: 'REFLECTOR',
    name: 'リフレクター',
    emoji: '🪞',
    role: '屈折反射',
    cost: 2,
    power: 0,
    recast: 3.0,
    fireRate: 999,
    moveCooldown: 2.0,
    moveType: 'ALL_ADJACENT',
    range: 0,
    hp: 5,
    dirs: [],
    desc: '反射板。全方向1マス移動。味方レーザーを60度屈折させ、障害物越しの奇襲を作る。'
  },
  TANK: {
    id: 'TANK',
    name: 'アイアンクラッド',
    emoji: '🛡️',
    role: '重装突撃',
    cost: 5,
    power: 1,
    recast: 5.0,
    fireRate: 3.0,
    moveCooldown: 2.5,
    moveType: 'FORWARD_ONLY',
    range: 2,
    hp: 8,
    shield: 1,
    dirs: [0],
    desc: '重装要塞型。【前方3方向のみ移動可能】。高HP8＆シールド1枚。肉壁として敵弾を防ぐ。'
  },
  DISRUPTOR: {
    id: 'DISRUPTOR',
    name: 'ディスラプター',
    emoji: '🌀',
    role: '撹乱妨害',
    cost: 3,
    power: 1,
    recast: 3.5,
    fireRate: 2.6,
    moveCooldown: 2.0,
    moveType: 'ALL_ADJACENT',
    range: 3,
    hp: 4,
    dirs: [0],
    desc: '妨害撹乱型。全方向1マス移動。敵にビームを当てるとダメージに加え向きを狂わせる。'
  }
};

// All 10 Tactical Cards with distinct intuitive Animal Motifs & Scope Badges
const BUFF_CARDS_DB = [
  {
    id: 'STEALTH',
    name: 'ステルス【カメレオン】',
    icon: '🦎',
    cost: 3,
    tag: '光学迷彩',
    scope: 'ALL',
    scopeLabel: '🌐 自軍全体',
    duration: '10秒間',
    desc: '【10秒間】相手画面から自軍の全ユニットの姿が見えなくなる。カメレオンの擬態で不意打ちの挟み撃ちに最適。'
  },
  {
    id: 'INVINCIBLE',
    name: 'インビンシブル【ゴリラ】',
    icon: '🦍',
    cost: 3,
    tag: '絶対無敵',
    scope: 'SINGLE',
    scopeLabel: '🎯 味方単体',
    duration: '10秒間',
    desc: '指定した味方1体を【10秒間】完全無敵化。ゴリラの如き剛力でダメージ・反転・ディスラプト妨害を一切無効化。'
  },
  {
    id: 'HYPER_BOOST',
    name: 'ハイパーブースト【チーター】',
    icon: '🐆',
    cost: 2,
    tag: '俊足跳躍',
    scope: 'ALL',
    scopeLabel: '🌐 自軍全体',
    duration: '3回分',
    desc: '次の【3回】の移動可能距離が2マス（2ヘックス跳躍）に延長。チーターの爆発的瞬発力で敵警戒網を一気に飛び越える。'
  },
  {
    id: 'QUICK_STEP',
    name: 'クイックステップ【兎】',
    icon: '🐇',
    cost: 2,
    tag: 'リキャ半減',
    scope: 'ALL',
    scopeLabel: '🌐 自軍全体',
    duration: '5回分',
    desc: '次の【5回】の移動リキャスト（足止め時間）が50%短縮。脱兎の跳躍ステップで盤面を駆け巡る。'
  },
  {
    id: 'MIND_DISRUPT',
    name: 'マインドシャッフル【狐】',
    icon: '🦊',
    cost: 2,
    tag: '手札破壊',
    scope: 'ENEMY',
    scopeLabel: '⚡ 敵全体',
    duration: '即時1回',
    desc: '相手が保持している未消費の戦術カードを全て【強制再抽選】し、妖狐の化かし術で相手の作戦を崩壊させる。'
  },
  {
    id: 'SPY_SATELLITE',
    name: 'スパイサテライト【梟】',
    icon: '🦉',
    cost: 2,
    tag: '情報看破',
    scope: 'ALL',
    scopeLabel: '🌐 看破',
    duration: '試合終了まで',
    desc: '相手の隠された非公開カードを自画面で全て【常時表向きオープン】にする。梟の千里眼で奇襲を完全に見破る。'
  },
  {
    id: 'SCAFFOLD',
    name: 'フォートレス【亀】',
    icon: '🐢',
    cost: 3,
    tag: '高台要塞',
    scope: 'TILE',
    scopeLabel: '🗺️ 平地マス',
    duration: '永続',
    desc: '任意の平地ヘックスを1箇所【高台】に隆起させる（射程+1 ＆ 低地からの反転無効要塞化）。大亀の甲羅シェルター。'
  },
  {
    id: 'OVERCHARGE',
    name: 'スナイプレンジ【鷹】',
    icon: '🦅',
    cost: 3,
    tag: '射程延長',
    scope: 'SINGLE',
    scopeLabel: '🎯 味方単体',
    duration: '永続',
    desc: '指定した味方ユニット1体の射程を永続的に【+2マス】延長する。鷹の鋭い遠視力で長距離狙撃砲に化ける。'
  },
  {
    id: 'ANTIHACK',
    name: 'ハックシールド【サイ】',
    icon: '🦏',
    cost: 2,
    tag: '耐性付与',
    scope: 'SINGLE',
    scopeLabel: '🎯 味方単体',
    duration: '反転1回消費',
    desc: '指定した味方ユニットに剛角シールドを付与し、次の【オセロ反転を1度完全無効化】する。前線防衛の盾。'
  },
  {
    id: 'ENERGY_SURGE',
    name: 'ギガントサージ【象】',
    icon: '🐘',
    cost: 3,
    tag: 'HP1.3倍',
    scope: 'SINGLE',
    scopeLabel: '🎯 味方単体',
    duration: '永続',
    desc: '指定した味方ユニット1体の最大HPと現在HPを永続的に【1.3倍】に強化する。巨象の強靭な生命力で前線の要塞と化す。'
  }
];

/**
 * Centralized 3D Unit Visual Configuration
 * Keeps team shading bands, rim/outline colors, label offsets, and unit silhouette proportions
 * in a single extensible registry.
 */
const UNIT_VISUAL_CONFIG = {
  teamPalettes: {
    ally: {
      rimColor: 0x38bdf8,     // Crisp Blue-Cyan contour edge
      seamGlow: 0x00b8ff,     // Base ring & direction marker (Blue)
      floorEmissive: 0x0369a1,// Subtle blue floor tint under ally unit
      floorEdge: 0x38bdf8     // Blue floor border under ally unit
    },
    enemy: {
      rimColor: 0xff4d6d,     // Crisp Crimson-Red contour edge
      seamGlow: 0xff2a55,     // Base ring & direction marker (Red)
      floorEmissive: 0x991b1b,// Subtle red floor tint under enemy unit
      floorEdge: 0xfb7185     // Red floor border under enemy unit
    }
  },
  // Character-specific color palettes (shared by both ally & enemy; team is shown on rim/base/floor)
  characterPalettes: {
    ARROW: {
      // Mid-brightness Sky Blue (dark navy fin edges)
      armorDark: 0x0c4a6e,
      armorHeavy: 0x0369a1,
      armorMid: 0x0ea5e9,
      armorLight: 0x38bdf8,
      accent: 0x7dd3fc,
      detailGlow: 0x38bdf8,
      emissiveTint: 0x082f49
    },
    SNIPER: {
      // Darkest Deep Navy Blue (glow restricted to top twin rails)
      armorDark: 0x050b1a,
      armorHeavy: 0x0a1633,
      armorMid: 0x0f2047,
      armorLight: 0x162b5c,
      accent: 0x1d4ed8,
      detailGlow: 0x7dd3fc,
      emissiveTint: 0x040914
    },
    TANK: {
      // Dark Steel & Iron Navy + Silver Crest (heavy fortress)
      armorDark: 0x0f172a,
      armorHeavy: 0x172554,
      armorMid: 0x1e293b,
      armorLight: 0x334155,
      accent: 0x94a3b8,
      detailGlow: 0xcbd5e1,
      emissiveTint: 0x090d16
    },
    SPREAD: {
      // Forest / Emerald Green (distinct from Arrow's sky blue)
      armorDark: 0x064e3b,
      armorHeavy: 0x047857,
      armorMid: 0x059669,
      armorLight: 0x10b981,
      accent: 0x34d399,
      detailGlow: 0x6ee7b7,
      emissiveTint: 0x022c22
    },
    REFLECTOR: {
      // Brightest Silver / Platinum Mirror (dark gray diagonal stripe on shield)
      armorDark: 0x64748b,
      armorHeavy: 0x94a3b8,
      armorMid: 0xcbd5e1,
      armorLight: 0xe2e8f0,
      accent: 0xf1f5f9,
      stripeColor: 0x334155,
      detailGlow: 0xe2e8f0,
      emissiveTint: 0x334155
    },
    DISRUPTOR: {
      // Vivid Violet / Purple (electromagnetic disruptor)
      armorDark: 0x3b0764,
      armorHeavy: 0x581c87,
      armorMid: 0x7e22ce,
      armorLight: 0x9333ea,
      accent: 0xc084fc,
      detailGlow: 0xd8b4fe,
      emissiveTint: 0x2e1065
    }
  },
  selectionHighlight: {
    activeGold: 0xffb703,     // Rich saturated gold ONLY for currently active CTB turn unit
    activeEdge: 0xfde047,     // Bright gold edge for active turn hex/unit
    activeFloor: 0xd97706,    // Gold floor fill for active turn unit
    activeRingBorder: 0x451a03, // Dark amber border so gold ring never washes out to white/gray
    inspectedEdge: 0xf0f9ff   // White/pale-cyan outline ONLY for clicked non-active unit
  },
  label: {
    offsetX: 0.0,
    offsetY: 0.02,
    offsetZ: 1.25,
    maxWorldZ: 7.45, // Keeps bottom-row and r=4 labels cleanly inside viewport
    scale: [1.58, 0.52, 1.0]
  },
  units: {
    ARROW: {
      silhouette: 'LOW_WIDE_ARROWHEAD_FINS',
      headHeight: 1.35,
      scale: 1.08,
      rimIntensity: 0.95
    },
    SNIPER: {
      silhouette: 'TALL_BOX_TOWER_TWIN_RAILS',
      headHeight: 2.25,
      scale: 1.08,
      rimIntensity: 0.95
    },
    TANK: {
      silhouette: 'WIDE_SQUAT_SHIELD_TANK',
      headHeight: 1.48,
      scale: 1.12,
      rimIntensity: 0.95
    },
    SPREAD: {
      silhouette: 'TRI_BARREL_FAN_ARTILLERY',
      headHeight: 1.58,
      scale: 1.08,
      rimIntensity: 0.95
    },
    REFLECTOR: {
      silhouette: 'FLAT_WIDE_TRIANGLE_PRISM',
      headHeight: 1.45,
      scale: 1.08,
      rimIntensity: 0.95
    },
    DISRUPTOR: {
      silhouette: 'GYRO_PULSE_PYLON',
      headHeight: 1.88,
      scale: 1.08,
      rimIntensity: 0.95
    }
  }
};


// ================= CTB 3v3 Tactics Modules =================
/**
 * HEX BASTION - Extensible CTB (Conditional Turn-Based) Configuration
 * Data-driven registries for units, cards, gimmicks, stages, and action weights.
 * Add new units, cards, gimmicks, or stages here without modifying core engine logic.
 */

const CTB_ACTION_COSTS = {
  move: 55,
  rotate: 50,
  wait: 50
};

const CTB_GIMMICKS = {
  HIGH_GROUND: {
    id: 'HIGH_GROUND',
    name: '高台 (CLIFF)',
    icon: '⛰️',
    rangeBonus: 1,
    atkMult: 1.3,
    desc: '射程+1・攻撃力1.3倍の要塞地形'
  },
  BOOST_PAD: {
    id: 'BOOST_PAD',
    name: '加速パネル',
    icon: '⚡',
    ctReductionRatio: 0.25,
    desc: '踏むと次回行動CTを25%短縮（サイド展開の要）'
  },
  OBSTACLE: {
    id: 'OBSTACLE',
    name: '防壁モノリス',
    icon: '🧱',
    blocksMove: true,
    blocksNonPiercing: true,
    desc: '移動と通常射撃を遮断する遮蔽物（貫通砲は通過）'
  }
};

const CTB_UNIT_CONFIGS = {
  arrow: {
    id: 'arrow',
    legacyType: 'ARROW',
    nameJa: 'アロー',
    emoji: '🏹',
    roleJa: '高速遊撃',
    maxHp: 55,
    atk: 16,
    speed: 16,
    moveRange: 2,
    attackRange: 3,
    attackCost: 95,
    attackLabelJa: '連射',
    attackWeightLabel: '中',
    piercing: false,
    arcMode: 'CONE', // Forward 120° cone
    coreGuard: false,
    frontArmor: 0,
    skill: {
      id: 'arrow_recall',
      nameJa: '帰還',
      icon: '↩️',
      category: 'support',
      descJa: '自軍コア正面マス（塞がっていれば最寄りのコア隣接空きマス）へ戻り敵コア方向を向く。行動回数を消費せずそのまま通常行動可。'
    },
    desc: '高機動・高速ターン。移動範囲2・射程3（前方扇状）。先陣を切って高台や加速パネルを確保する。'
  },
  railgun: {
    id: 'railgun',
    legacyType: 'SNIPER',
    nameJa: 'レールガン',
    emoji: '🎯',
    roleJa: '直線貫通砲',
    maxHp: 65,
    atk: 24,
    speed: 11,
    moveRange: 2,
    attackRange: 4,
    attackCost: 145,
    attackLabelJa: '貫通砲',
    attackWeightLabel: '重',
    piercing: true,
    arcMode: 'LINE', // Straight piercing line
    coreGuard: false,
    frontArmor: 0,
    skill: {
      id: 'railgun_meteor',
      nameJa: 'メテオ',
      icon: '☄️',
      category: 'attack',
      castRange: 5,
      splashRadius: 1,
      damage: 12,
      descJa: '5マス以内の着弾点とその周囲1マスにいる敵駒全員へ12ダメージ（空マス可、障害物・高台・向き無視、コア無効）。'
    },
    desc: '防壁・敵駒を貫通する直線4マス砲。重い行動だが、高台に乗れば射程5・火力1.3倍の必殺砲台。'
  },
  ironclad: {
    id: 'ironclad',
    legacyType: 'TANK',
    nameJa: 'アイアンクラッド',
    emoji: '🛡️',
    roleJa: '重装甲守護',
    maxHp: 105,
    atk: 28,
    speed: 9,
    moveRange: 2,
    attackRange: 1,
    attackCost: 110,
    attackLabelJa: '重撃',
    attackWeightLabel: '中',
    piercing: false,
    arcMode: 'CONE',
    coreGuard: true, // Adjacent to own Core reduces Core damage by 35%
    frontArmor: 0.25, // 25% damage reduction when hit from the front
    skill: {
      id: 'ironclad_drain',
      nameJa: 'ドレイン',
      icon: '🩸',
      category: 'attack',
      range: 1,
      ratio: 0.30,
      maxDamage: 20,
      healRatio: 0.5,
      descJa: '隣接敵駒1体へ現存HPの30%（上限20・切捨）ダメージを与え、与ダメの半分（切捨）を回復する。'
    },
    desc: '高耐久の盾役。正面被ダメ25%軽減＆自軍コア隣接時にコア被ダメ35%軽減（守護）を発動。'
  },
  spread: {
    id: 'spread',
    legacyType: 'SPREAD',
    nameJa: 'スプレッド',
    emoji: '💥',
    roleJa: '扇状制圧',
    maxHp: 80,
    atk: 18,
    speed: 12,
    moveRange: 2,
    attackRange: 2,
    attackCost: 105,
    attackLabelJa: '扇状砲',
    attackWeightLabel: '中',
    piercing: false,
    aoeCone: true, // Hits all enemies inside the forward cone simultaneously
    arcMode: 'CONE',
    coreGuard: false,
    frontArmor: 0,
    skill: {
      id: 'spread_nova',
      nameJa: '円範囲',
      icon: '💥',
      category: 'attack',
      radius: 2,
      damage: 8,
      descJa: '周囲2マス以内の敵駒全員へ8ダメージ（向き・障害物・高台無視、コア・味方無効）。'
    },
    desc: '近〜中距離の扇状制圧砲。射程2の前方扇状にいる敵をまとめて同時攻撃する。'
  },
  reflector: {
    id: 'reflector',
    legacyType: 'REFLECTOR',
    nameJa: 'リフレクター',
    emoji: '🪞',
    roleJa: '反射装甲',
    maxHp: 90,
    atk: 14,
    speed: 13,
    moveRange: 2,
    attackRange: 2,
    attackCost: 95,
    attackLabelJa: '反射光',
    attackWeightLabel: '軽',
    piercing: false,
    arcMode: 'CONE',
    coreGuard: false,
    frontArmor: 0.35, // 35% front prism armor
    skill: {
      id: 'reflector_stance',
      nameJa: '反射姿勢',
      icon: '🪞',
      category: 'support',
      descJa: '次の自分の番まで射程2以上の攻撃を受けたとき、攻撃者の向きを60度（離れる側）へずらす。'
    },
    desc: 'プリズム装甲の遊撃盾。正面からの被ダメを35%軽減しつつ素早く前線を支える。'
  },
  disruptor: {
    id: 'disruptor',
    legacyType: 'DISRUPTOR',
    nameJa: 'ディスラプター',
    emoji: '🌀',
    roleJa: '遅延妨害',
    maxHp: 65,
    atk: 15,
    speed: 14,
    moveRange: 2,
    attackRange: 3,
    attackCost: 100,
    attackLabelJa: '遅延波',
    attackWeightLabel: '中',
    piercing: false,
    arcMode: 'CONE',
    coreGuard: false,
    frontArmor: 0,
    skill: {
      id: 'disruptor_seal',
      nameJa: '封印',
      icon: '🔇',
      category: 'support',
      descJa: '次に番が来る敵駒1体の次の番でのカードとスキル使用を封じる。'
    },
    desc: '中距離パルス砲。スキル「封印」で次に動く敵のカードとスキルを封じる。'
  }
};

const DEFAULT_CTB_DECK = ['hyper_boost', 'quick_step', 'overdrive'];

const CTB_AI_DIFFICULTY_PROFILES = {
  EASY: {
    id: 'EASY',
    cardUseChance: 0.45,
    skillUseChance: 0.5,
    moveNoise: 45,
    preferCoreAttack: false,
    evaluateIncomingDamage: false,
    evaluatePinchRisk: false,
    evaluatePinchOpportunity: false,
    prioritizeLethal: false,
    prioritizeNextActor: false,
    conserveCardsAndSkills: false,
    reactToCoreSupport: false
  },
  NORMAL: {
    id: 'NORMAL',
    cardUseChance: 1.0,
    skillUseChance: 1.0,
    moveNoise: 0,
    preferCoreAttack: true,
    evaluateIncomingDamage: false,
    evaluatePinchRisk: false,
    evaluatePinchOpportunity: false,
    prioritizeLethal: false,
    prioritizeNextActor: false,
    conserveCardsAndSkills: false,
    reactToCoreSupport: false
  },
  HARD: {
    id: 'HARD',
    cardUseChance: 1.0,
    skillUseChance: 1.0,
    moveNoise: 0,
    preferCoreAttack: true,
    evaluateIncomingDamage: true,
    evaluatePinchRisk: true,
    evaluatePinchOpportunity: true,
    prioritizeLethal: true,
    prioritizeNextActor: true,
    conserveCardsAndSkills: true,
    reactToCoreSupport: true
  }
};

const CTB_CORE_SUPPORT_CONFIG = {
  chargeInterval: 10,
  maxTargets: 3,
  buffs: [
    {
      id: 'guard',
      nameJa: '守り',
      icon: '🛡️',
      color: '#38bdf8',
      descJa: '被ダメージ10%軽減（被弾1回まで）'
    },
    {
      id: 'offense',
      nameJa: '攻め',
      icon: '⚔️',
      color: '#fb923c',
      descJa: '与ダメージ10%アップ（攻撃1回まで・攻撃スキルも対象）'
    },
    {
      id: 'mobility',
      nameJa: '移動',
      icon: '💨',
      color: '#34d399',
      descJa: '移動距離+1（移動1回まで）'
    }
  ]
};

const CTB_CARDS_DB = [
  {
    id: 'hyper_boost',
    nameJa: 'ハイパーブースト',
    animalJa: 'チーター',
    icon: '🐆',
    weight: 70,
    weightLabel: '+70',
    weightClass: 'ultra',
    targetType: 'none',
    durationType: 'unit_turns',
    durationCount: 2,
    durationLabel: '各味方2回',
    descJa: '使用者以外の味方全員のCT30%前進＋素早さ+35%（各味方の次の2回行動まで）。重さ+70。'
  },
  {
    id: 'quick_step',
    nameJa: 'クイックステップ',
    animalJa: '兎',
    icon: '🐇',
    weight: 35,
    weightLabel: '+35',
    weightClass: 'medium',
    targetType: 'none',
    durationType: 'self_turn',
    durationCount: 1,
    durationLabel: 'この番',
    descJa: 'この番の移動範囲+2、移動後に攻撃可能。重さ+35。'
  },
  {
    id: 'overdrive',
    nameJa: 'オーバードライブ',
    animalJa: 'ライオン',
    icon: '🦁',
    weight: 50,
    weightLabel: '+50',
    weightClass: 'heavy',
    targetType: 'none',
    durationType: 'self_turn',
    durationCount: 1,
    durationLabel: 'この番',
    descJa: 'この番の攻撃力+40%（攻撃型スキルにも乗る）。重さ+50。'
  },
  {
    id: 'stealth',
    nameJa: 'ステルス',
    animalJa: 'カメレオン',
    icon: '🦎',
    weight: 50,
    weightLabel: '+50',
    weightClass: 'heavy',
    targetType: 'none',
    durationType: 'global_turns',
    durationCount: 5,
    durationLabel: '全体5回',
    descJa: '味方全員が単体攻撃・単体対象スキルの対象外（範囲・コアは無効／攻撃した駒は解除）。全体5回行動まで。重さ+50。'
  },
  {
    id: 'invincible',
    nameJa: 'インビンシブル',
    animalJa: 'ゴリラ',
    icon: '🦍',
    weight: 45,
    weightLabel: '+45',
    weightClass: 'heavy',
    targetType: 'ally',
    durationType: 'hits',
    durationCount: 2,
    durationLabel: '被弾2回',
    descJa: '味方1体（自分可）が攻撃を2回受けても0ダメージ（封印等攻撃以外は通る／0ダメは反転しない）。重さ+45。'
  },
  {
    id: 'snipe_range',
    nameJa: 'スナイプレンジ',
    animalJa: '鷹',
    icon: '🦅',
    weight: 30,
    weightLabel: '+30',
    weightClass: 'light',
    targetType: 'ally',
    durationType: 'unit_turns',
    durationCount: 3,
    durationLabel: '対象3回',
    descJa: '味方1体（自分可）の射程+2（対象の次の3回行動まで）。重さ+30。'
  },
  {
    id: 'position_swap',
    nameJa: 'ポジションスワップ',
    animalJa: 'タヌキ',
    icon: '🦝',
    weight: 50,
    weightLabel: '+50',
    weightClass: 'heavy',
    targetType: 'ally_other',
    durationType: 'instant',
    durationCount: 0,
    durationLabel: '即時',
    descJa: '行動中の駒と他の味方1体の位置を入れ替える（向き・CTそのまま、入れ替え後も行動可）。重さ+50。'
  },
  {
    id: 'turn_shuffle',
    nameJa: 'ターンシャッフル',
    animalJa: '狐',
    icon: '🦊',
    weight: 35,
    weightLabel: '+35',
    weightClass: 'medium',
    targetType: 'none',
    durationType: 'instant',
    durationCount: 0,
    durationLabel: '即時',
    descJa: '敵全員のCT値を敵同士でシャッフルする（敵全体の手数は不変）。重さ+35。'
  },
  {
    id: 'spy_satellite',
    nameJa: 'スパイサテライト',
    animalJa: '梟',
    icon: '🦉',
    weight: 20,
    weightLabel: '+20',
    weightClass: 'light',
    targetType: 'none',
    durationType: 'match',
    durationCount: 0,
    durationLabel: '試合中',
    descJa: '相手カード可視化＆敵が最初に使ったカードを次の自軍駒に強制発動（両者使用時はコピー相殺）。重さ+20。'
  },
  {
    id: 'fortress',
    nameJa: 'フォートレス',
    animalJa: '亀',
    icon: '🐢',
    weight: 35,
    weightLabel: '+35',
    weightClass: 'medium',
    targetType: 'flat_hex',
    durationType: 'global_turns',
    durationCount: 10,
    durationLabel: '全体10回',
    descJa: '平地1マスを高台にする（射程+1・火力1.3倍／駒がいるマス可）。全体10回行動まで。重さ+35。'
  }
];

const CTB_STAGES = {
  STANDARD_3V3: {
    id: 'STANDARD_3V3',
    nameJa: '中央高台アリーナ (3v3)',
    qBound: 3,
    rBound: 4,
    coreHp: 120,
    allyCore: { q: 0, r: 4 },
    enemyCore: { q: 0, r: -4 },
    // Vertical hex grid bounds (South-to-North): q in [-3..3], r in [-4..4]
    highGrounds: [
      { q: 0, r: 0 },
      { q: -1, r: 0 },
      { q: 1, r: 0 }
    ],
    boostPads: [
      { q: -2, r: 1 },
      { q: 2, r: -1 },
      { q: -2, r: -1 },
      { q: 2, r: 1 }
    ],
    obstacles: [
      { q: -1, r: 2 },
      { q: 1, r: -2 }
    ],
    allySpawns: [
      { kind: 'arrow', q: -2, r: 3, dir: 0 },
      { kind: 'ironclad', q: 0, r: 3, dir: 0 },
      { kind: 'railgun', q: 2, r: 3, dir: 0 }
    ],
    enemySpawns: [
      { kind: 'arrow', q: 2, r: -3, dir: 3 },
      { kind: 'ironclad', q: 0, r: -3, dir: 3 },
      { kind: 'railgun', q: -2, r: -3, dir: 3 }
    ]
  },
  ARENA_5V5: {
    id: 'ARENA_5V5',
    nameJa: '防衛線アリーナ (5v5)',
    qBound: 4,
    rBound: 5,
    coreHp: 180,
    allyCore: { q: 0, r: 5 },
    enemyCore: { q: 0, r: -5 },
    // 9x11 = 99 hexes (q in [-4..4], r in [-5..5])
    highGrounds: [
      { q: 0, r: 0 },
      { q: -2, r: 0 },
      { q: 2, r: 0 },
      { q: -1, r: 2 },
      { q: 1, r: -2 }
    ],
    boostPads: [
      { q: -3, r: 1 },
      { q: 3, r: -1 },
      { q: -3, r: -1 },
      { q: 3, r: 1 }
    ],
    obstacles: [
      { q: -1, r: 1 },
      { q: 1, r: -1 },
      { q: -2, r: -2 },
      { q: 2, r: 2 }
    ],
    allySpawns: [
      { kind: 'spread', q: -2, r: 3, dir: 0 },
      { kind: 'ironclad', q: 0, r: 3, dir: 0 },
      { kind: 'arrow', q: 2, r: 3, dir: 0 },
      { kind: 'railgun', q: -1, r: 4, dir: 0 },
      { kind: 'disruptor', q: 1, r: 4, dir: 0 }
    ],
    enemySpawns: [
      { kind: 'spread', q: 2, r: -3, dir: 3 },
      { kind: 'ironclad', q: 0, r: -3, dir: 3 },
      { kind: 'arrow', q: -2, r: -3, dir: 3 },
      { kind: 'railgun', q: 1, r: -4, dir: 3 },
      { kind: 'disruptor', q: -1, r: -4, dir: 3 }
    ]
  },
  GRAND_8V8: {
    id: 'GRAND_8V8',
    nameJa: '大要塞戦線 (8v8)',
    qBound: 5,
    rBound: 6,
    coreHp: 240,
    allyCore: { q: 0, r: 6 },
    enemyCore: { q: 0, r: -6 },
    // 11x13 = 143 hexes (q in [-5..5], r in [-6..6])
    highGrounds: [
      { q: 0, r: 0 },
      { q: -2, r: 0 },
      { q: 2, r: 0 },
      { q: -3, r: 2 },
      { q: 3, r: -2 },
      { q: 1, r: 2 },
      { q: -1, r: -2 }
    ],
    boostPads: [
      { q: -4, r: 1 },
      { q: 4, r: -1 },
      { q: -4, r: -1 },
      { q: 4, r: 1 },
      { q: -2, r: 3 },
      { q: 2, r: -3 }
    ],
    obstacles: [
      { q: -1, r: 1 },
      { q: 1, r: -1 },
      { q: -3, r: -1 },
      { q: 3, r: 1 },
      { q: 0, r: 3 },
      { q: 0, r: -3 }
    ],
    allySpawns: [
      { kind: 'spread', q: -3, r: 4, dir: 0 },
      { kind: 'ironclad', q: -1, r: 4, dir: 0 },
      { kind: 'ironclad', q: 1, r: 4, dir: 0 },
      { kind: 'reflector', q: 3, r: 4, dir: 0 },
      { kind: 'arrow', q: -4, r: 5, dir: 0 },
      { kind: 'railgun', q: -2, r: 5, dir: 0 },
      { kind: 'disruptor', q: 2, r: 5, dir: 0 },
      { kind: 'arrow', q: 4, r: 5, dir: 0 }
    ],
    enemySpawns: [
      { kind: 'spread', q: 3, r: -4, dir: 3 },
      { kind: 'ironclad', q: 1, r: -4, dir: 3 },
      { kind: 'ironclad', q: -1, r: -4, dir: 3 },
      { kind: 'reflector', q: -3, r: -4, dir: 3 },
      { kind: 'arrow', q: 4, r: -5, dir: 3 },
      { kind: 'railgun', q: 2, r: -5, dir: 3 },
      { kind: 'disruptor', q: -2, r: -5, dir: 3 },
      { kind: 'arrow', q: -4, r: -5, dir: 3 }
    ]
  }
};


/**
 * HEX BASTION - CTB (Conditional Turn-Based) 3v3 Tactics Engine
 * Ported & enhanced from the Pillowfort CTB prototype with:
 * - Wider 63-hex arena to suppress first-turn advantage
 * - Board gimmicks (High Ground, Boost Pads, Obstacles)
 * - Move-then-Attack / Post-move facing & action flexibility
 * - Core defense mechanics (Long-range Core Armor + Ironclad Core Guard + AI defense)
 */


function ctbHexDist(a, b) {
  const dq = a.q - b.q;
  const dr = a.r - b.r;
  const ds = -a.q - a.r - (-b.q - b.r);
  return Math.max(Math.abs(dq), Math.abs(dr), Math.abs(ds));
}

function ctbClosestDir(from, to, hexToWorldFn) {
  const wf = hexToWorldFn(from.q, from.r);
  const wt = hexToWorldFn(to.q, to.r);
  const dx = wt.x - wf.x;
  const dz = wt.z - wf.z;
  if (Math.hypot(dx, dz) < 1e-4) return 0;
  const len = Math.hypot(dx, dz);
  const nx = dx / len;
  const nz = dz / len;
  let bestDir = 0;
  let bestDot = -2;
  for (let d = 0; d < 6; d++) {
    const dirVec = HEX_DIRECTIONS[d];
    const dw = hexToWorldFn(dirVec.q, dirVec.r);
    const dLen = Math.hypot(dw.x, dw.z) || 1;
    const dot = nx * (dw.x / dLen) + nz * (dw.z / dLen);
    if (dot > bestDot) {
      bestDot = dot;
      bestDir = d;
    }
  }
  return bestDir;
}

class CtbTacticsEngine {
  constructor(stageId = 'STANDARD_3V3') {
    this.stage = CTB_STAGES[stageId] || CTB_STAGES.STANDARD_3V3;
    this.units = [];
    this.cores = { ally: null, enemy: null };
    this.cards = [];
    this.activeUnitId = null;
    this.turnCount = 1;
    this.winner = null;
    this.totalDamageDealt = 0;
    this.hasMovedThisTurn = false;
    this.boostPadCooldowns = new Map();
    this.turnCardWeight = 0;
    this.turnCardUsed = false;
    this.teamStealthTurns = { ally: 0, enemy: 0 };
    this.fortressBuffs = [];
    this.spyRevealed = { ally: false, enemy: false };
    this.spyState = {
      ally: { active: false, consumedCopy: false },
      enemy: { active: false, consumedCopy: false },
      cancelled: false,
      pendingTrigger: null
    };
    this.spyPendingSwap = null;
    this.lastSpyForcedTrigger = null;
    this.coreSupport = {
      ally: { count: 0, nextBuffId: this._pickRandomCoreBuffId() },
      enemy: { count: 0, nextBuffId: this._pickRandomCoreBuffId() }
    };
    this.lastCoreSupportTrigger = null;
  }

  _pickRandomCoreBuffId() {
    const buffs = CTB_CORE_SUPPORT_CONFIG.buffs;
    return buffs[Math.floor(Math.random() * buffs.length)].id;
  }

  getCoreBuffDef(buffId) {
    return CTB_CORE_SUPPORT_CONFIG.buffs.find((b) => b.id === buffId) || CTB_CORE_SUPPORT_CONFIG.buffs[0];
  }

  _pickRandomDeck(count = 3) {
    const ids = CTB_CARDS_DB.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    return ids.slice(0, count);
  }

  _normalizeDeck(deckIds) {
    const validIds = new Set(CTB_CARDS_DB.map((c) => c.id));
    if (Array.isArray(deckIds)) {
      const unique = [];
      for (const id of deckIds) {
        if (validIds.has(id) && !unique.includes(id)) unique.push(id);
      }
      if (unique.length === 3) return unique;
    }
    return [...DEFAULT_CTB_DECK];
  }

  reset(grid, hexToWorldFn, stageId = null, decks = null, coreSeeds = null) {
    if (stageId && CTB_STAGES[stageId]) {
      this.stage = CTB_STAGES[stageId];
    }
    this.grid = grid;
    this.hexToWorldFn = hexToWorldFn;
    this.turnCount = 1;
    this.winner = null;
    this.totalDamageDealt = 0;
    this.hasMovedThisTurn = false;
    this.boostPadCooldowns.clear();
    this.turnCardWeight = 0;
    this.turnCardUsed = false;
    this.teamStealthTurns = { ally: 0, enemy: 0 };
    this.fortressBuffs = [];
    this.spyRevealed = { ally: false, enemy: false };
    this.spyState = {
      ally: { active: false, consumedCopy: false },
      enemy: { active: false, consumedCopy: false },
      cancelled: false,
      pendingTrigger: null
    };
    this.spyPendingSwap = null;
    this.lastSpyForcedTrigger = null;
    this.coreSupport = {
      ally: { count: 0, nextBuffId: coreSeeds?.ally || this._pickRandomCoreBuffId() },
      enemy: { count: 0, nextBuffId: coreSeeds?.enemy || this._pickRandomCoreBuffId() }
    };
    this.lastCoreSupportTrigger = null;

    const s = this.stage;
    this.cores = {
      ally: { team: 'ally', nameJa: '自軍コア', q: s.allyCore.q, r: s.allyCore.r, hp: s.coreHp, maxHp: s.coreHp },
      enemy: { team: 'enemy', nameJa: '敵コア', q: s.enemyCore.q, r: s.enemyCore.r, hp: s.coreHp, maxHp: s.coreHp }
    };

    const spawn = (id, team, spec, initOffset) => {
      const cfg = CTB_UNIT_CONFIGS[spec.kind];
      return {
        id,
        team,
        kind: spec.kind,
        legacyType: cfg.legacyType,
        nameJa: cfg.nameJa,
        emoji: cfg.emoji,
        roleJa: cfg.roleJa,
        q: spec.q,
        r: spec.r,
        key: `${spec.q},${spec.r}`,
        dir: spec.dir,
        hp: cfg.maxHp,
        maxHp: cfg.maxHp,
        atk: cfg.atk,
        speed: cfg.speed,
        moveRange: cfg.moveRange,
        attackRange: cfg.attackRange,
        ct: Math.round((100 / cfg.speed) * 10) + initOffset,
        alive: true,
        speedBuffTurns: 0,
        snipeRangeTurns: 0,
        invincibleHits: 0,
        stealthed: false,
        quickStepActive: false,
        overdriveActive: false,
        skillUsed: false,
        stanceActive: false,
        sealed: false,
        reversedOnce: false,
        coreBuffs: { guard: false, offense: false, mobility: false }
      };
    };

    this.units = [
      ...s.allySpawns.map((sp, i) => spawn(`ally_${sp.kind}_${i}`, 'ally', sp, 0)),
      ...s.enemySpawns.map((sp, i) => spawn(`enemy_${sp.kind}_${i}`, 'enemy', sp, 2))
    ];

    const allyDeckIds = this._normalizeDeck(decks?.ally);
    const enemyDeckIds = decks?.enemy && Array.isArray(decks.enemy) && decks.enemy.length === 3
      ? this._normalizeDeck(decks.enemy)
      : this._pickRandomDeck(3);

    const buildDeckCards = (team, ids) => ids.map((id) => {
      const def = CTB_CARDS_DB.find((c) => c.id === id);
      return { ...def, instanceId: `ctb_${team}_${def.id}`, used: false };
    });

    this.cardsByTeam = {
      ally: buildDeckCards('ally', allyDeckIds),
      enemy: buildDeckCards('enemy', enemyDeckIds)
    };
    this.cards = this.cardsByTeam.ally;

    this.advanceToNextTurn();
  }

  getCardsForTeam(team = 'ally') {
    if (this.cardsByTeam && this.cardsByTeam[team]) {
      return this.cardsByTeam[team];
    }
    return this.cards;
  }

  getUnit(id) {
    if (!id) return undefined;
    return this.units.find((u) => u.id === id);
  }

  getUnitAt(q, r) {
    return this.units.find((u) => u.alive && u.q === q && u.r === r);
  }

  getActiveUnit() {
    return this.getUnit(this.activeUnitId);
  }

  isHighGround(q, r) {
    const cell = this.grid.get(`${q},${r}`);
    return cell ? cell.terrain === TERRAIN.HIGH_GROUND : false;
  }

  isBoostPad(q, r) {
    const cell = this.grid.get(`${q},${r}`);
    return !!(cell && cell.gimmick === 'BOOST_PAD');
  }

  getEffectiveSpeed(unit) {
    return unit.speedBuffTurns > 0 ? unit.speed * 1.35 : unit.speed;
  }

  getEffectiveMove(unit) {
    return unit.moveRange
      + (unit.quickStepActive ? 2 : 0)
      + (unit.coreBuffs?.mobility ? 1 : 0);
  }

  getEffectiveRange(unit) {
    return unit.attackRange
      + (this.isHighGround(unit.q, unit.r) ? CTB_GIMMICKS.HIGH_GROUND.rangeBonus : 0)
      + (unit.snipeRangeTurns > 0 ? 2 : 0);
  }

  getEffectiveAtk(unit) {
    let atk = unit.atk;
    if (this.isHighGround(unit.q, unit.r)) {
      atk = Math.round(atk * CTB_GIMMICKS.HIGH_GROUND.atkMult);
    }
    if (unit.overdriveActive) {
      atk = Math.round(atk * 1.4);
    }
    if (unit.coreBuffs?.offense) {
      atk = Math.round(atk * 1.1);
    }
    return atk;
  }

  computeWaitTicks(unit, actionCost) {
    const spd = this.getEffectiveSpeed(unit);
    return Math.max(15, Math.round((actionCost / spd) * 10));
  }

  advanceToNextTurn() {
    const alive = this.units.filter((u) => u.alive);
    if (alive.length === 0 || this.winner) {
      this.activeUnitId = null;
      return null;
    }

    alive.sort((a, b) => {
      if (a.ct !== b.ct) return a.ct - b.ct;
      if (b.speed !== a.speed) return b.speed - a.speed;
      return a.team === 'ally' ? -1 : 1;
    });

    const next = alive[0];
    const minCt = next.ct;
    for (const u of alive) {
      u.ct = Math.max(0, u.ct - minCt);
    }
    this.activeUnitId = next.id;
    this.hasMovedThisTurn = false;
    this.turnCardWeight = 0;
    this.turnCardUsed = false;
    this.spyPendingSwap = null;
    this.lastSpyForcedTrigger = null;
    next.stanceActive = false; // Reflector stance lasts until its next turn begins

    // Spy Satellite: forced copy on next turn of the spying team (ignores sealed)
    if (
      this.spyState?.pendingTrigger &&
      !this.spyState.cancelled &&
      this.spyState.pendingTrigger.targetTeam === next.team
    ) {
      const pending = this.spyState.pendingTrigger;
      this.spyState.pendingTrigger = null;
      this.lastSpyForcedTrigger = this._triggerSpyCopyOnUnit(next, pending.cardId);
    }

    return next;
  }

  getCtbTimeline(count = 8, previewCost = undefined, previewHyperBoost = false, previewWeight = 0) {
    const alive = this.units.filter((u) => u.alive);
    if (alive.length === 0) return [];

    const activeId = this.activeUnitId;
    const nodes = alive.map((u) => {
      let ct = u.ct;
      let spd = this.getEffectiveSpeed(u);
      if (previewHyperBoost && u.team === 'ally' && u.id !== activeId) {
        spd = u.speed * 1.35;
        ct = Math.max(5, Math.round(ct * 0.7));
      }
      return {
        unit: u,
        ct,
        spd,
        actedOnce: false,
        isPreviewTarget: false
      };
    });

    const entries = [];
    const activeNode = nodes.find((n) => n.unit.id === activeId);
    if (activeNode) {
      entries.push({
        unitId: activeNode.unit.id,
        team: activeNode.unit.team,
        kind: activeNode.unit.kind,
        emoji: activeNode.unit.emoji,
        nameJa: activeNode.unit.nameJa,
        ct: 0,
        isCurrent: true,
        isPreview: false
      });

      const baseCost = previewCost !== undefined ? previewCost : CTB_UNIT_CONFIGS[activeNode.unit.kind].attackCost;
      const wait = Math.max(15, Math.round((baseCost / activeNode.spd) * 10))
        + (this.turnCardWeight || 0)
        + (previewWeight || 0);
      activeNode.ct += wait;
      activeNode.isPreviewTarget = previewCost !== undefined || previewWeight > 0;
    }

    while (entries.length < count) {
      nodes.sort((a, b) => {
        if (a.ct !== b.ct) return a.ct - b.ct;
        if (b.spd !== a.spd) return b.spd - a.spd;
        return a.unit.team === 'ally' ? -1 : 1;
      });
      const pick = nodes[0];
      const delta = pick.ct;
      for (const n of nodes) {
        n.ct = Math.max(0, n.ct - delta);
      }

      const isPrev = pick.isPreviewTarget && !pick.actedOnce;
      entries.push({
        unitId: pick.unit.id,
        team: pick.unit.team,
        kind: pick.unit.kind,
        emoji: pick.unit.emoji,
        nameJa: pick.unit.nameJa,
        ct: Math.round(delta),
        isCurrent: false,
        isPreview: isPrev
      });

      pick.actedOnce = true;
      pick.isPreviewTarget = false;
      const defaultCost = CTB_UNIT_CONFIGS[pick.unit.kind].attackCost;
      pick.ct += Math.max(15, Math.round((defaultCost / pick.spd) * 10));
    }

    return entries;
  }

  getReachableForActive() {
    const u = this.getActiveUnit();
    if (!u || this.hasMovedThisTurn) return new Map();

    const blocked = new Set();
    for (const other of this.units) {
      if (other.alive && other.id !== u.id) {
        blocked.add(`${other.q},${other.r}`);
      }
    }
    blocked.add(`${this.cores.ally.q},${this.cores.ally.r}`);
    blocked.add(`${this.cores.enemy.q},${this.cores.enemy.r}`);

    const maxRange = this.getEffectiveMove(u);
    const visited = new Map();
    const queue = [{ q: u.q, r: u.r, dist: 0 }];
    visited.set(`${u.q},${u.r}`, 0);

    while (queue.length > 0) {
      const cur = queue.shift();
      if (cur.dist >= maxRange) continue;
      for (const d of HEX_DIRECTIONS) {
        const nq = cur.q + d.q;
        const nr = cur.r + d.r;
        const k = `${nq},${nr}`;
        const cell = this.grid.get(k);
        if (!cell || cell.terrain === TERRAIN.OBSTACLE || blocked.has(k)) continue;
        if (!visited.has(k) || visited.get(k) > cur.dist + 1) {
          visited.set(k, cur.dist + 1);
          queue.push({ q: nq, r: nr, dist: cur.dist + 1 });
        }
      }
    }

    visited.delete(`${u.q},${u.r}`);
    return visited;
  }

  getAttackZoneForUnit(u, dirOverride = undefined) {
    const cfg = CTB_UNIT_CONFIGS[u.kind];
    const range = this.getEffectiveRange(u);
    const dir = dirOverride !== undefined ? dirOverride : u.dir;
    const result = [];

    if (cfg.piercing) {
      const d = HEX_DIRECTIONS[((dir % 6) + 6) % 6];
      for (let step = 1; step <= range; step++) {
        const q = u.q + d.q * step;
        const r = u.r + d.r * step;
        if (!this.grid.has(`${q},${r}`)) break;
        result.push({ q, r });
      }
      return result;
    }

    const oWorld = this.hexToWorldFn(u.q, u.r);
    const dirVec = HEX_DIRECTIONS[((dir % 6) + 6) % 6];
    const dw = this.hexToWorldFn(dirVec.q, dirVec.r);
    const dLen = Math.hypot(dw.x, dw.z) || 1;
    const fx = dw.x / dLen;
    const fz = dw.z / dLen;

    this.grid.forEach((cell) => {
      if (cell.terrain === TERRAIN.OBSTACLE) return;
      const dist = ctbHexDist(u, cell);
      if (dist < 1 || dist > range) return;
      const cw = this.hexToWorldFn(cell.q, cell.r);
      const dx = cw.x - oWorld.x;
      const dz = cw.z - oWorld.z;
      const len = Math.hypot(dx, dz) || 1;
      const dot = (dx / len) * fx + (dz / len) * fz;
      if (dot >= 0.42) {
        result.push({ q: cell.q, r: cell.r });
      }
    });

    return result;
  }

  getValidAttackTargets(u, dirOverride = undefined) {
    const cfg = CTB_UNIT_CONFIGS[u.kind];
    const isSingleTarget = !cfg.piercing && !cfg.aoeCone;
    const zone = this.getAttackZoneForUnit(u, dirOverride);
    const enemyTeam = u.team === 'ally' ? 'enemy' : 'ally';
    const enemyCore = this.cores[enemyTeam];
    return zone.filter((hex) => {
      if (hex.q === enemyCore.q && hex.r === enemyCore.r && enemyCore.hp > 0) return true;
      return this.units.some((t) => {
        if (!t.alive || t.team !== enemyTeam || t.q !== hex.q || t.r !== hex.r) return false;
        if (isSingleTarget && t.stealthed) return false;
        return true;
      });
    });
  }

  finishUnitTurn(u, actionCost, boostPadTriggered = false) {
    let wait = this.computeWaitTicks(u, actionCost);
    if (boostPadTriggered) {
      wait = Math.max(15, Math.round(wait * (1 - CTB_GIMMICKS.BOOST_PAD.ctReductionRatio)));
    }
    wait += (this.turnCardWeight || 0);
    u.ct += wait;
    if (u.speedBuffTurns > 0) u.speedBuffTurns -= 1;
    if (u.snipeRangeTurns > 0) u.snipeRangeTurns -= 1;
    u.quickStepActive = false;
    u.overdriveActive = false;
    u.sealed = false; // Seal expires at the end of the sealed unit's turn
    this.hasMovedThisTurn = false;
    this.turnCardWeight = 0;
    this.turnCardUsed = false;
    this.spyPendingSwap = null;
    this.turnCount += 1;

    // Global turn ticks: Stealth (5 global turns) & Fortress (10 global turns)
    for (const tm of ['ally', 'enemy']) {
      if (this.teamStealthTurns[tm] > 0) {
        this.teamStealthTurns[tm] -= 1;
        if (this.teamStealthTurns[tm] <= 0) {
          this.teamStealthTurns[tm] = 0;
          for (const unit of this.units) {
            if (unit.team === tm) unit.stealthed = false;
          }
        }
      }
    }

    if (this.fortressBuffs.length > 0) {
      const remaining = [];
      for (const fb of this.fortressBuffs) {
        fb.remainingGlobalTurns -= 1;
        if (fb.remainingGlobalTurns <= 0) {
          const fu = this.getUnit(fb.unitId);
          if (fu && fu.alive) {
            fu.maxHp = Math.max(10, fu.maxHp - fb.appliedHpBonus);
            fu.hp = Math.min(fu.hp, fu.maxHp);
          }
        } else {
          remaining.push(fb);
        }
      }
      this.fortressBuffs = remaining;
    }

    // Tick boost pad cooldowns
    this.boostPadCooldowns.forEach((val, key) => {
      if (val <= 1) this.boostPadCooldowns.delete(key);
      else this.boostPadCooldowns.set(key, val - 1);
    });

    this.checkWinCondition();
    if (!this.winner) {
      this._tickCoreSupport(u.team);
      this.advanceToNextTurn();
    }
  }

  _tickCoreSupport(team) {
    const cs = this.coreSupport?.[team];
    if (!cs || !this.cores?.[team] || this.cores[team].hp <= 0) return;
    cs.count += 1;
    if (cs.count < CTB_CORE_SUPPORT_CONFIG.chargeInterval) return;

    const buffId = cs.nextBuffId;
    const buff = this.getCoreBuffDef(buffId);
    cs.count = 0;
    cs.nextBuffId = this._pickRandomCoreBuffId();

    const candidates = this.units
      .filter((unit) => unit.alive && unit.team === team)
      .sort((a, b) => (a.ct - b.ct) || (b.speed - a.speed))
      .slice(0, CTB_CORE_SUPPORT_CONFIG.maxTargets);

    const targetIds = [];
    const skippedIds = [];
    for (const target of candidates) {
      if (!target.coreBuffs) target.coreBuffs = { guard: false, offense: false, mobility: false };
      if (!target.coreBuffs[buffId]) {
        target.coreBuffs[buffId] = true;
        targetIds.push(target.id);
      } else {
        skippedIds.push(target.id);
      }
    }

    this.lastCoreSupportTrigger = {
      team,
      buffId,
      buff,
      targetIds,
      skippedIds,
      nextBuffId: cs.nextBuffId
    };
  }

  checkWinCondition() {
    if (this.cores.enemy.hp <= 0) {
      this.cores.enemy.hp = 0;
      this.winner = 'ally';
      return;
    }
    if (this.cores.ally.hp <= 0) {
      this.cores.ally.hp = 0;
      this.winner = 'enemy';
      return;
    }
    const allyAlive = this.units.some((u) => u.alive && u.team === 'ally');
    const enemyAlive = this.units.some((u) => u.alive && u.team === 'enemy');
    if (!enemyAlive) this.winner = 'ally';
    else if (!allyAlive) this.winner = 'enemy';
  }

  /**
   * Moves active unit to `target`.
   * If `endTurnImmediately` is false, unit enters post-move state where it can still Attack or Finish/Rotate!
   */
  executeMove(target, endTurnImmediately = false) {
    const u = this.getActiveUnit();
    if (!u || this.winner || this.hasMovedThisTurn) return { ok: false };
    const reachable = this.getReachableForActive();
    const targetKey = `${target.q},${target.r}`;
    if (!reachable.has(targetKey)) return { ok: false };

    const from = { q: u.q, r: u.r };
    u.dir = ctbClosestDir(from, target, this.hexToWorldFn);
    u.q = target.q;
    u.r = target.r;
    u.key = targetKey;
    this.hasMovedThisTurn = true;
    if (u.coreBuffs?.mobility) {
      u.coreBuffs.mobility = false;
    }

    let boostTriggered = false;
    if (this.isBoostPad(u.q, u.r) && !this.boostPadCooldowns.has(targetKey)) {
      boostTriggered = true;
      this.boostPadCooldowns.set(targetKey, 2);
    }
    u._boostTriggeredThisTurn = boostTriggered;

    const usedQuickStep = u.quickStepActive;

    if (endTurnImmediately) {
      this.finishUnitTurn(u, CTB_ACTION_COSTS.move, boostTriggered);
      u._boostTriggeredThisTurn = false;
    }

    return { ok: true, unit: u, from, usedQuickStep, boostTriggered, awaitingFollowup: !endTurnImmediately };
  }

  executePostMoveWait() {
    const u = this.getActiveUnit();
    if (!u || this.winner) return { ok: false };
    const boost = !!u._boostTriggeredThisTurn;
    u._boostTriggeredThisTurn = false;
    this.finishUnitTurn(u, CTB_ACTION_COSTS.move, boost);
    return { ok: true, unit: u };
  }

  executeRotate(newDir) {
    const u = this.getActiveUnit();
    if (!u || this.winner) return { ok: false };
    u.dir = ((newDir % 6) + 6) % 6;
    const cost = this.hasMovedThisTurn ? (CTB_ACTION_COSTS.move + 15) : CTB_ACTION_COSTS.rotate;
    const boost = !!u._boostTriggeredThisTurn;
    u._boostTriggeredThisTurn = false;
    this.finishUnitTurn(u, cost, boost);
    return { ok: true, unit: u };
  }

  executeWait() {
    const u = this.getActiveUnit();
    if (!u || this.winner) return { ok: false };
    if (this.hasMovedThisTurn) return this.executePostMoveWait();
    this.finishUnitTurn(u, CTB_ACTION_COSTS.wait, false);
    return { ok: true, unit: u };
  }

  checkPinchCondition(victim, attackerTeam) {
    for (let d = 0; d < 3; d++) {
      const d1 = HEX_DIRECTIONS[d];
      const d2 = HEX_DIRECTIONS[d + 3];
      const u1 = this.units.find((u) => u.alive && u.team === attackerTeam && u.q === victim.q + d1.q && u.r === victim.r + d1.r);
      const u2 = this.units.find((u) => u.alive && u.team === attackerTeam && u.q === victim.q + d2.q && u.r === victim.r + d2.r);
      if (u1 && u2) return true;
    }
    return false;
  }

  computeReflectAwayDir(attacker, reflector) {
    const wf = this.hexToWorldFn(reflector.q, reflector.r);
    const wa = this.hexToWorldFn(attacker.q, attacker.r);
    const ax = wa.x - wf.x;
    const az = wa.z - wf.z;
    const aLen = Math.hypot(ax, az) || 1;
    const nx = ax / aLen;
    const nz = az / aLen;

    const cwDir = (attacker.dir + 1) % 6;
    const ccwDir = (attacker.dir + 5) % 6;
    const dotFor = (dir) => {
      const dv = HEX_DIRECTIONS[dir];
      const dw = this.hexToWorldFn(dv.q, dv.r);
      const dLen = Math.hypot(dw.x, dw.z) || 1;
      return nx * (dw.x / dLen) + nz * (dw.z / dLen);
    };
    const cwDot = dotFor(cwDir);
    const ccwDot = dotFor(ccwDir);
    // Prefer direction pointing furthest away from Reflector; ties go clockwise
    return (ccwDot > cwDot + 1e-6) ? ccwDir : cwDir;
  }

  _previewUnitDamage(victim, rawDmg, attacker) {
    let dmg = rawDmg;
    let isInvincible = false;
    let isCoreGuarded = false;
    if (victim.invincibleHits > 0 && dmg > 0) {
      dmg = 0;
      isInvincible = true;
    }
    if (dmg > 0 && victim.coreBuffs?.guard) {
      dmg = Math.max(1, Math.round(dmg * 0.9));
      isCoreGuarded = true;
    }
    const afterHp = Math.max(0, victim.hp - dmg);
    const wouldPinchReverse = afterHp <= 0 && !victim.reversedOnce && attacker && this.checkPinchCondition(victim, attacker.team);
    return {
      targetType: 'unit',
      id: victim.id,
      nameJa: victim.nameJa,
      emoji: victim.emoji,
      q: victim.q,
      r: victim.r,
      currentHp: victim.hp,
      maxHp: victim.maxHp,
      expectedDmg: dmg,
      afterHp: wouldPinchReverse ? Math.max(1, Math.ceil(victim.maxHp * 0.3)) : afterHp,
      isLethal: afterHp <= 0 && !wouldPinchReverse,
      wouldReverse: !!wouldPinchReverse,
      isInvincible,
      isCoreGuarded
    };
  }

  previewAttackOutcome(u, targetHex = null) {
    if (!u || !u.alive) return [];
    const cfg = CTB_UNIT_CONFIGS[u.kind];
    const zone = this.getAttackZoneForUnit(u);
    const isSingleTarget = !cfg.piercing && !cfg.aoeCone;
    const hitHexes = (isSingleTarget && targetHex) ? [targetHex] : zone;
    const enemyTeam = u.team === 'ally' ? 'enemy' : 'ally';
    const enemyCore = this.cores[enemyTeam];
    const baseDmg = this.getEffectiveAtk(u);
    const results = [];

    for (const h of hitHexes) {
      if (h.q === enemyCore.q && h.r === enemyCore.r && enemyCore.hp > 0) {
        let coreDmg = baseDmg;
        if (ctbHexDist(u, enemyCore) >= 3) coreDmg = Math.max(1, Math.round(coreDmg * 0.7));
        const hasCoreGuard = this.units.some(
          (g) => g.alive && g.team === enemyTeam && CTB_UNIT_CONFIGS[g.kind].coreGuard && ctbHexDist(g, enemyCore) <= 1
        );
        if (hasCoreGuard) coreDmg = Math.max(1, Math.round(coreDmg * 0.65));
        const afterHp = Math.max(0, enemyCore.hp - coreDmg);
        results.push({
          targetType: 'core',
          id: enemyCore.team,
          nameJa: enemyCore.nameJa,
          emoji: '🔶',
          q: h.q,
          r: h.r,
          currentHp: enemyCore.hp,
          maxHp: enemyCore.maxHp,
          expectedDmg: coreDmg,
          afterHp,
          isLethal: afterHp <= 0,
          wouldReverse: false,
          isInvincible: false
        });
      }

      const victim = this.units.find((t) => {
        if (!t.alive || t.team !== enemyTeam || t.q !== h.q || t.r !== h.r) return false;
        if (isSingleTarget && t.stealthed) return false;
        return true;
      });
      if (victim) {
        let unitDmg = baseDmg;
        const vCfg = CTB_UNIT_CONFIGS[victim.kind];
        if (vCfg.frontArmor > 0) {
          const attackDirFromVictim = ctbClosestDir(victim, u, this.hexToWorldFn);
          const diff = Math.abs(attackDirFromVictim - victim.dir);
          if (diff <= 1 || diff >= 5) {
            unitDmg = Math.max(1, Math.round(unitDmg * (1 - vCfg.frontArmor)));
          }
        }
        results.push(this._previewUnitDamage(victim, unitDmg, u));
      }
    }
    return results;
  }

  previewSkillOutcome(u, targetHex = null) {
    if (!u || !u.alive) return [];
    const cfg = CTB_UNIT_CONFIGS[u.kind];
    const sk = cfg?.skill;
    if (!sk || sk.category !== 'attack') return [];
    const enemyTeam = u.team === 'ally' ? 'enemy' : 'ally';
    const enemies = this.units.filter((e) => e.alive && e.team === enemyTeam);
    const mult = (u.overdriveActive ? 1.4 : 1.0) * (u.coreBuffs?.offense ? 1.1 : 1.0);
    const results = [];

    if (sk.id === 'spread_nova') {
      const dmg = Math.round(sk.damage * mult);
      for (const v of enemies) {
        if (ctbHexDist(u, v) <= sk.radius) results.push(this._previewUnitDamage(v, dmg, u));
      }
    } else if (sk.id === 'railgun_meteor' && targetHex && ctbHexDist(u, targetHex) <= sk.castRange) {
      const dmg = Math.round(sk.damage * mult);
      for (const v of enemies) {
        if (ctbHexDist(targetHex, v) <= sk.splashRadius) results.push(this._previewUnitDamage(v, dmg, u));
      }
    } else if (sk.id === 'ironclad_drain') {
      const targets = targetHex
        ? enemies.filter((e) => !e.stealthed && e.q === targetHex.q && e.r === targetHex.r && ctbHexDist(u, e) === 1)
        : enemies.filter((e) => !e.stealthed && ctbHexDist(u, e) === 1);
      for (const v of targets) {
        const baseDrain = Math.min(sk.maxDamage, Math.floor(v.hp * sk.ratio));
        const dmg = Math.round(baseDrain * mult);
        results.push(this._previewUnitDamage(v, dmg, u));
      }
    }
    return results;
  }

  applyDamageToCtbUnit(victim, dmg, attacker, options = {}) {
    const beforeHp = victim.hp;
    let killed = false;
    let reversed = false;
    let reflectedRotateDir = null;
    let invincibleBlocked = false;
    let coreGuarded = false;

    if (victim.invincibleHits > 0 && dmg > 0) {
      victim.invincibleHits -= 1;
      dmg = 0;
      invincibleBlocked = true;
    }

    if (dmg > 0 && victim.coreBuffs?.guard) {
      dmg = Math.max(1, Math.round(dmg * 0.9));
      victim.coreBuffs.guard = false;
      coreGuarded = true;
    }

    if (dmg > 0) {
      victim.hp = Math.max(0, victim.hp - dmg);
      if (attacker && attacker.team === 'ally') this.totalDamageDealt += dmg;

      if (victim.hp <= 0) {
        if (!victim.reversedOnce && attacker && this.checkPinchCondition(victim, attacker.team)) {
          const oldTeam = victim.team;
          victim.team = attacker.team;
          victim.reversedOnce = true;
          victim.hp = Math.max(1, Math.ceil(victim.maxHp * 0.3));
          victim.dir = ctbClosestDir(victim, this.cores[oldTeam], this.hexToWorldFn);
          const vCfg = CTB_UNIT_CONFIGS[victim.kind];
          victim.ct = this.computeWaitTicks(victim, vCfg.attackCost);
          victim.stanceActive = false;
          victim.sealed = false;
          // skillUsed is preserved across reversal
          reversed = true;
        } else {
          victim.alive = false;
          killed = true;
        }
      }
    }

    if (victim.alive && !reversed && victim.stanceActive && attacker && attacker.alive && !options.ignoreReflect) {
      if (ctbHexDist(attacker, victim) >= 2) {
        const newDir = this.computeReflectAwayDir(attacker, victim);
        attacker.dir = newDir;
        reflectedRotateDir = newDir;
      }
    }

    return {
      targetType: 'unit',
      targetId: victim.id,
      q: victim.q,
      r: victim.r,
      beforeHp,
      afterHp: victim.hp,
      maxHp: victim.maxHp,
      damage: dmg,
      killed,
      reversed,
      invincibleBlocked,
      coreGuarded,
      newTeam: victim.team,
      newDir: victim.dir,
      reflectedRotateDir
    };
  }

  executeAttack(targetHex) {
    const u = this.getActiveUnit();
    if (!u || this.winner) return null;
    const cfg = CTB_UNIT_CONFIGS[u.kind];
    const zone = this.getAttackZoneForUnit(u);
    if (!zone.some((z) => z.q === targetHex.q && z.r === targetHex.r)) return null;

    const enemyTeam = u.team === 'ally' ? 'enemy' : 'ally';
    const enemyCore = this.cores[enemyTeam];
    const baseDmg = this.getEffectiveAtk(u);
    const hg = this.isHighGround(u.q, u.r);

    const hitHexes = (cfg.piercing || cfg.aoeCone) ? zone : [targetHex];
    const hits = [];

    for (const h of hitHexes) {
      if (h.q === enemyCore.q && h.r === enemyCore.r && enemyCore.hp > 0) {
        let coreDmg = baseDmg;
        // Core Armor against long-range sniping (dist >= 3)
        const dist = ctbHexDist(u, enemyCore);
        if (dist >= 3) {
          coreDmg = Math.max(1, Math.round(coreDmg * 0.7));
        }
        // Ironclad Core Guard passive: adjacent Ironclad reduces Core damage by 35%
        const hasCoreGuard = this.units.some(
          (g) => g.alive && g.team === enemyTeam && CTB_UNIT_CONFIGS[g.kind].coreGuard && ctbHexDist(g, enemyCore) <= 1
        );
        if (hasCoreGuard) {
          coreDmg = Math.max(1, Math.round(coreDmg * 0.65));
        }

        enemyCore.hp = Math.max(0, enemyCore.hp - coreDmg);
        if (u.team === 'ally') this.totalDamageDealt += coreDmg;
        hits.push({
          targetType: 'core',
          targetId: enemyCore.team,
          q: h.q,
          r: h.r,
          damage: coreDmg,
          killed: enemyCore.hp <= 0,
          highGroundBonus: hg,
          guarded: hasCoreGuard
        });
      }

      const victim = this.units.find((t) => t.alive && t.team === enemyTeam && t.q === h.q && t.r === h.r);
      if (victim) {
        let unitDmg = baseDmg;
        const vCfg = CTB_UNIT_CONFIGS[victim.kind];
        // Front armor check
        if (vCfg.frontArmor > 0) {
          const attackDirFromVictim = ctbClosestDir(victim, u, this.hexToWorldFn);
          const diff = Math.abs(attackDirFromVictim - victim.dir);
          if (diff <= 1 || diff >= 5) {
            unitDmg = Math.max(1, Math.round(unitDmg * (1 - vCfg.frontArmor)));
          }
        }
        const res = this.applyDamageToCtbUnit(victim, unitDmg, u);
        res.highGroundBonus = hg;
        hits.push(res);
      }
    }

    if (hits.length === 0) return null;

    // Attacking breaks stealth on the attacker & consumes core offense buff
    u.stealthed = false;
    if (u.coreBuffs?.offense) {
      u.coreBuffs.offense = false;
    }

    const lastHex = (cfg.piercing || cfg.aoeCone) ? zone[zone.length - 1] : targetHex;

    let cost = cfg.attackCost;
    if (this.hasMovedThisTurn) {
      cost += CTB_ACTION_COSTS.move;
    }
    const boost = !!u._boostTriggeredThisTurn;
    u._boostTriggeredThisTurn = false;
    this.finishUnitTurn(u, cost, boost);

    return {
      attackerId: u.id,
      hits,
      beamEndQ: lastHex.q,
      beamEndR: lastHex.r
    };
  }

  cancelArmedCard(team = 'ally') {
    const u = this.getActiveUnit();
    if (!u || u.team !== team) return null;
    if (u.quickStepActive) {
      u.quickStepActive = false;
      return 'quick_step';
    }
    if (u.overdriveActive) {
      u.overdriveActive = false;
      return 'overdrive';
    }
    return null;
  }

  findRecallDestination(u) {
    const allyCore = this.cores[u.team];
    const enemyTeam = u.team === 'ally' ? 'enemy' : 'ally';
    const enemyCore = this.cores[enemyTeam];
    const frontDir = ctbClosestDir(allyCore, enemyCore, this.hexToWorldFn);
    const frontVec = HEX_DIRECTIONS[frontDir];
    const frontHex = { q: allyCore.q + frontVec.q, r: allyCore.r + frontVec.r };

    const isFree = (q, r) => {
      const cell = this.grid.get(`${q},${r}`);
      if (!cell || cell.terrain === TERRAIN.OBSTACLE) return false;
      if (q === this.cores.ally.q && r === this.cores.ally.r) return false;
      if (q === this.cores.enemy.q && r === this.cores.enemy.r) return false;
      return !this.units.some((other) => other.alive && other.id !== u.id && other.q === q && other.r === r);
    };

    if (isFree(frontHex.q, frontHex.r)) return frontHex;

    // Fallback: closest free hex adjacent to own core relative to frontHex
    let best = null;
    let bestDist = Infinity;
    for (const d of HEX_DIRECTIONS) {
      const q = allyCore.q + d.q;
      const r = allyCore.r + d.r;
      if (!isFree(q, r)) continue;
      const dist = ctbHexDist({ q, r }, frontHex);
      if (dist < bestDist) {
        bestDist = dist;
        best = { q, r };
      }
    }
    return best;
  }

  canUseSkill(u) {
    if (!u || !u.alive || u.skillUsed || u.sealed || this.winner) return false;
    const cfg = CTB_UNIT_CONFIGS[u.kind];
    if (!cfg || !cfg.skill) return false;
    if (cfg.skill.category === 'support') {
      if (this.hasMovedThisTurn) return false;
      if (cfg.skill.id === 'arrow_recall') return !!this.findRecallDestination(u);
      if (cfg.skill.id === 'disruptor_seal') {
        const enemyTeam = u.team === 'ally' ? 'enemy' : 'ally';
        return this.units.some((e) => e.alive && e.team === enemyTeam);
      }
      return true;
    }
    return this.getValidSkillTargets(u).length > 0;
  }

  getValidSkillTargets(u) {
    const cfg = CTB_UNIT_CONFIGS[u.kind];
    if (!cfg || !cfg.skill) return [];
    const enemyTeam = u.team === 'ally' ? 'enemy' : 'ally';
    const enemies = this.units.filter((e) => e.alive && e.team === enemyTeam);

    if (cfg.skill.id === 'spread_nova') {
      // Returns all enemy hexes within radius 2 (if >= 1, skill can fire)
      return enemies.filter((e) => ctbHexDist(u, e) <= cfg.skill.radius).map((e) => ({ q: e.q, r: e.r }));
    }
    if (cfg.skill.id === 'railgun_meteor') {
      // Any hex (including empty) within castRange 5
      const targets = [];
      this.grid.forEach((cell) => {
        if (ctbHexDist(u, cell) <= cfg.skill.castRange) {
          targets.push({ q: cell.q, r: cell.r });
        }
      });
      return targets;
    }
    if (cfg.skill.id === 'ironclad_drain') {
      return enemies.filter((e) => !e.stealthed && ctbHexDist(u, e) === 1).map((e) => ({ q: e.q, r: e.r }));
    }
    return [];
  }

  executeSkill(targetHex = null) {
    const u = this.getActiveUnit();
    if (!this.canUseSkill(u)) return { ok: false };
    const cfg = CTB_UNIT_CONFIGS[u.kind];
    const sk = cfg.skill;
    const enemyTeam = u.team === 'ally' ? 'enemy' : 'ally';

    // Support skills (do NOT consume turn action)
    if (sk.category === 'support') {
      if (sk.id === 'arrow_recall') {
        const dest = this.findRecallDestination(u);
        if (!dest) return { ok: false };
        u.q = dest.q;
        u.r = dest.r;
        u.key = `${dest.q},${dest.r}`;
        u.dir = ctbClosestDir(u, this.cores[enemyTeam], this.hexToWorldFn);
        u.skillUsed = true;
        return { ok: true, category: 'support', skillId: sk.id, unit: u, dest };
      }
      if (sk.id === 'reflector_stance') {
        u.stanceActive = true;
        u.skillUsed = true;
        return { ok: true, category: 'support', skillId: sk.id, unit: u };
      }
      if (sk.id === 'disruptor_seal') {
        const enemies = this.units
          .filter((e) => e.alive && e.team === enemyTeam)
          .sort((a, b) => a.ct - b.ct);
        if (enemies.length === 0) return { ok: false };
        const target = enemies[0];
        target.sealed = true;
        u.skillUsed = true;
        return { ok: true, category: 'support', skillId: sk.id, unit: u, sealedTarget: target };
      }
      return { ok: false };
    }

    // Attack skills (replace normal attack; can be used after move; stack with Overdrive & Core Offense)
    const mult = (u.overdriveActive ? 1.4 : 1.0) * (u.coreBuffs?.offense ? 1.1 : 1.0);
    const hits = [];
    let healAmount = 0;

    if (sk.id === 'spread_nova') {
      const victims = this.units.filter((e) => e.alive && e.team === enemyTeam && ctbHexDist(u, e) <= sk.radius);
      if (victims.length === 0) return { ok: false };
      const dmg = Math.round(sk.damage * mult);
      for (const v of victims) {
        hits.push(this.applyDamageToCtbUnit(v, dmg, u));
      }
    } else if (sk.id === 'railgun_meteor') {
      if (!targetHex || ctbHexDist(u, targetHex) > sk.castRange) return { ok: false };
      const victims = this.units.filter((e) => e.alive && e.team === enemyTeam && ctbHexDist(targetHex, e) <= sk.splashRadius);
      const dmg = Math.round(sk.damage * mult);
      for (const v of victims) {
        hits.push(this.applyDamageToCtbUnit(v, dmg, u));
      }
    } else if (sk.id === 'ironclad_drain') {
      if (!targetHex || ctbHexDist(u, targetHex) !== 1) return { ok: false };
      const victim = this.units.find((e) => e.alive && e.team === enemyTeam && e.q === targetHex.q && e.r === targetHex.r);
      if (!victim) return { ok: false };
      const baseDrain = Math.min(sk.maxDamage, Math.floor(victim.hp * sk.ratio));
      const dmg = Math.round(baseDrain * mult);
      hits.push(this.applyDamageToCtbUnit(victim, dmg, u, { ignoreReflect: true }));
      healAmount = Math.floor(dmg * sk.healRatio);
      if (healAmount > 0 && u.alive) {
        u.hp = Math.min(u.maxHp, u.hp + healAmount);
      }
    } else {
      return { ok: false };
    }

    u.skillUsed = true;
    u.stealthed = false;
    if (u.coreBuffs?.offense) {
      u.coreBuffs.offense = false;
    }

    let cost = cfg.attackCost;
    if (this.hasMovedThisTurn) {
      cost += CTB_ACTION_COSTS.move;
    }
    const boost = !!u._boostTriggeredThisTurn;
    u._boostTriggeredThisTurn = false;
    this.finishUnitTurn(u, cost, boost);

    return {
      ok: true,
      category: 'attack',
      skillId: sk.id,
      unit: u,
      targetHex: targetHex || { q: u.q, r: u.r },
      hits,
      healAmount
    };
  }

  getValidCardTargets(cardId, team = 'ally') {
    const u = this.getActiveUnit();
    if (!u || u.team !== team) return [];
    const teamUnits = this.units.filter((unit) => unit.alive && unit.team === team);
    if (cardId === 'invincible' || cardId === 'snipe_range' || cardId === 'fortress') {
      return teamUnits.map((unit) => ({ q: unit.q, r: unit.r, unitId: unit.id }));
    }
    if (cardId === 'position_swap') {
      return teamUnits.filter((unit) => unit.id !== u.id).map((unit) => ({ q: unit.q, r: unit.r, unitId: unit.id }));
    }
    return [];
  }

  canUseCard(cardId, team = 'ally') {
    const u = this.getActiveUnit();
    if (!u || u.team !== team || u.sealed || this.turnCardUsed || this.winner || this.spyPendingSwap) return false;
    const card = this.getCardsForTeam(team).find((c) => c.id === cardId && !c.used);
    if (!card) return false;
    if (cardId === 'position_swap') {
      return this.units.some((other) => other.alive && other.team === team && other.id !== u.id);
    }
    return true;
  }

  _applyCardEffect(cardDef, caster, team, targetHex = null) {
    const cardId = cardDef.id;
    const findTeamUnitAt = (hex) => {
      if (!hex) return null;
      return this.units.find((unit) => unit.alive && unit.team === team && unit.q === hex.q && unit.r === hex.r) || null;
    };

    if (cardId === 'hyper_boost') {
      for (const ally of this.units) {
        if (!ally.alive || ally.team !== team) continue;
        if (ally.id !== caster.id) {
          ally.speedBuffTurns = 2;
          ally.ct = Math.max(5, Math.round(ally.ct * 0.7));
        }
      }
      return { affectedUnits: this.units.filter((a) => a.alive && a.team === team && a.id !== caster.id) };
    }

    if (cardId === 'quick_step') {
      caster.quickStepActive = true;
      return { targetUnit: caster };
    }

    if (cardId === 'overdrive') {
      caster.overdriveActive = true;
      return { targetUnit: caster };
    }

    if (cardId === 'stealth') {
      this.teamStealthTurns[team] = 5;
      for (const unit of this.units) {
        if (unit.alive && unit.team === team) {
          unit.stealthed = true;
        }
      }
      return { stealthTurns: 5 };
    }

    if (cardId === 'invincible') {
      const target = findTeamUnitAt(targetHex) || caster;
      target.invincibleHits = 2;
      return { targetUnit: target };
    }

    if (cardId === 'snipe_range') {
      const target = findTeamUnitAt(targetHex) || caster;
      target.snipeRangeTurns = 3;
      return { targetUnit: target };
    }

    if (cardId === 'position_swap') {
      const target = findTeamUnitAt(targetHex);
      if (!target || target.id === caster.id) return null;
      const oldQ = caster.q;
      const oldR = caster.r;
      caster.q = target.q;
      caster.r = target.r;
      caster.key = `${caster.q},${caster.r}`;
      target.q = oldQ;
      target.r = oldR;
      target.key = `${target.q},${target.r}`;
      return { targetUnit: target };
    }

    if (cardId === 'turn_shuffle') {
      const alive = this.units.filter((unit) => unit.alive);
      if (alive.length >= 2) {
        const cts = alive.map((unit) => unit.ct);
        for (let i = cts.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [cts[i], cts[j]] = [cts[j], cts[i]];
        }
        // Avoid identical order when CTs have distinct values
        if (alive.every((unit, idx) => unit.ct === cts[idx]) && new Set(cts).size > 1) {
          cts.push(cts.shift());
        }
        alive.forEach((unit, idx) => {
          unit.ct = cts[idx];
        });
      }
      return { shuffledCount: alive.length };
    }

    if (cardId === 'spy_satellite') {
      this.spyRevealed[team] = true;
      this.spyState[team].active = true;
      if (this.spyState.ally.active && this.spyState.enemy.active) {
        this.spyState.cancelled = true;
        this.spyState.pendingTrigger = null;
      }
      return { revealed: true, cancelled: this.spyState.cancelled };
    }

    if (cardId === 'fortress') {
      const target = findTeamUnitAt(targetHex) || caster;
      const existing = this.fortressBuffs.find((fb) => fb.unitId === target.id);
      if (existing) {
        existing.remainingGlobalTurns = 10;
        existing.q = target.q;
        existing.r = target.r;
        return { targetUnit: target, bonusHp: 0 };
      }
      const bonus = Math.max(1, Math.round(target.maxHp * 0.25));
      target.maxHp += bonus;
      target.hp += bonus;
      this.fortressBuffs.push({
        id: `fortress_${target.id}`,
        team,
        unitId: target.id,
        q: target.q,
        r: target.r,
        remainingGlobalTurns: 10,
        appliedHpBonus: bonus
      });
      return { targetUnit: target, bonusHp: bonus };
    }

    return null;
  }

  _triggerSpyCopyOnUnit(u, cardId) {
    const cardDef = CTB_CARDS_DB.find((c) => c.id === cardId);
    if (!cardDef) return null;

    this.turnCardUsed = true;
    this.turnCardWeight += cardDef.weight;

    if (cardId === 'position_swap') {
      const candidates = this.getValidCardTargets('position_swap', u.team);
      if (candidates.length === 0) {
        return { triggered: true, card: cardDef, unit: u, awaitingSwapTarget: false, noSwapTarget: true };
      }
      this.spyPendingSwap = { team: u.team, unitId: u.id, card: cardDef };
      return { triggered: true, card: cardDef, unit: u, awaitingSwapTarget: true };
    }

    const autoTarget = (cardId === 'invincible' || cardId === 'snipe_range' || cardId === 'fortress')
      ? { q: u.q, r: u.r }
      : null;
    const effectResult = this._applyCardEffect(cardDef, u, u.team, autoTarget);
    return { triggered: true, card: cardDef, unit: u, awaitingSwapTarget: false, ...(effectResult || {}) };
  }

  resolveSpyPendingSwap(targetHex) {
    if (!this.spyPendingSwap) return { ok: false };
    const u = this.getActiveUnit();
    const { team, card } = this.spyPendingSwap;
    if (!u || u.team !== team) return { ok: false };
    const res = this._applyCardEffect(card, u, team, targetHex);
    if (!res) return { ok: false };
    this.spyPendingSwap = null;
    return { ok: true, card, caster: u, ...res };
  }

  useCard(cardId, team = 'ally', targetHex = null) {
    if (!this.canUseCard(cardId, team)) return { ok: false };
    const u = this.getActiveUnit();
    const card = this.getCardsForTeam(team).find((c) => c.id === cardId && !c.used);

    const validTargets = this.getValidCardTargets(cardId, team);
    if (validTargets.length > 0) {
      if (!targetHex || !validTargets.some((t) => t.q === targetHex.q && t.r === targetHex.r)) {
        return { ok: false };
      }
    }

    const effectResult = this._applyCardEffect(card, u, team, targetHex);
    if (!effectResult) return { ok: false };

    card.used = true;
    this.turnCardUsed = true;
    this.turnCardWeight += card.weight;

    // Trigger opponent's Spy Satellite copy queue if active and not cancelled
    const oppTeam = team === 'ally' ? 'enemy' : 'ally';
    if (
      cardId !== 'spy_satellite' &&
      !this.spyState.cancelled &&
      this.spyState[oppTeam].active &&
      !this.spyState[oppTeam].consumedCopy
    ) {
      this.spyState[oppTeam].consumedCopy = true;
      this.spyState.pendingTrigger = { targetTeam: oppTeam, cardId };
    }

    return { ok: true, card, caster: u, ...effectResult };
  }

  _estimateThreatAtHex(q, r, targetTeam) {
    const oppTeam = targetTeam === 'ally' ? 'enemy' : 'ally';
    let threat = 0;
    for (const opp of this.units) {
      if (!opp.alive || opp.team !== oppTeam) continue;
      const dist = ctbHexDist({ q, r }, opp);
      const effReach = this.getEffectiveMove(opp) + this.getEffectiveRange(opp);
      if (dist <= effReach) {
        threat += this.getEffectiveAtk(opp) * (dist <= this.getEffectiveRange(opp) ? 1.0 : 0.65);
      }
    }
    return threat;
  }

  _getNextOpposingActorId(team) {
    const oppTeam = team === 'ally' ? 'enemy' : 'ally';
    const tl = this.getCtbTimeline(8);
    const slot = tl.find((s) => s.team === oppTeam && !s.isCurrent);
    return slot ? slot.unitId : null;
  }

  /**
   * Tactical AI differentiated by difficulty profile (EASY / NORMAL / HARD):
   * - EASY: skips some cards/skills, adds move score noise, doesn't always prioritize Core.
   * - NORMAL: baseline tactical AI.
   * - HARD: evaluates incoming damage, pinch risk/opportunity, lethal, next actor, card/skill conservation & core support preview.
   */
  decideEnemyAction(difficulty = 'NORMAL', rng = Math.random) {
    const u = this.getActiveUnit();
    if (!u || u.team !== 'enemy') return { action: 'wait' };

    const profile = CTB_AI_DIFFICULTY_PROFILES[difficulty] || CTB_AI_DIFFICULTY_PROFILES.NORMAL;
    const cfg = CTB_UNIT_CONFIGS[u.kind];
    const allyCore = this.cores.ally;
    const enemyCore = this.cores.enemy;
    const allies = this.units.filter((a) => a.alive && a.team === 'ally');
    const enemies = this.units.filter((e) => e.alive && e.team === 'enemy');
    const nextAllyId = profile.prioritizeNextActor ? this._getNextOpposingActorId('enemy') : null;

    // -1. Resolve Spy Satellite forced position_swap if pending
    if (this.spyPendingSwap && this.spyPendingSwap.team === 'enemy') {
      const others = enemies.filter((e) => e.id !== u.id);
      if (others.length > 0) {
        others.sort((a, b) => ctbHexDist(a, enemyCore) - ctbHexDist(b, enemyCore));
        return { action: 'spy_swap', targetHex: { q: others[0].q, r: others[0].r } };
      }
    }

    // -0.5. CPU Card Check (1 card per turn, ignores if sealed or already used)
    if (!u.sealed && !this.turnCardUsed && rng() <= profile.cardUseChance) {
      const availCards = this.getCardsForTeam('enemy').filter((c) => !c.used && this.canUseCard(c.id, 'enemy'));
      const allyCs = this.coreSupport?.ally;
      const enemyCs = this.coreSupport?.enemy;
      const allyOffenseSoon = profile.reactToCoreSupport && allyCs && allyCs.nextBuffId === 'offense' && allyCs.count >= 8;
      const enemyMobilitySoon = profile.reactToCoreSupport && enemyCs && enemyCs.nextBuffId === 'mobility' && enemyCs.count >= 9;

      for (const card of availCards) {
        if (card.id === 'spy_satellite') {
          return { action: 'use_card', cardId: card.id, targetHex: null };
        }
        if (card.id === 'invincible') {
          const cands = [...enemies].filter((e) => e.invincibleHits === 0);
          if (cands.length > 0) {
            if (profile.evaluateIncomingDamage) {
              cands.sort((a, b) => {
                const ta = this._estimateThreatAtHex(a.q, a.r, 'enemy') + (allyOffenseSoon ? 15 : 0) - a.hp * 0.4;
                const tb = this._estimateThreatAtHex(b.q, b.r, 'enemy') + (allyOffenseSoon ? 15 : 0) - b.hp * 0.4;
                return tb - ta;
              });
              if (!profile.conserveCardsAndSkills || this._estimateThreatAtHex(cands[0].q, cands[0].r, 'enemy') > 0 || allyOffenseSoon) {
                return { action: 'use_card', cardId: card.id, targetHex: { q: cands[0].q, r: cands[0].r } };
              }
            } else {
              cands.sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp);
              return { action: 'use_card', cardId: card.id, targetHex: { q: cands[0].q, r: cands[0].r } };
            }
          }
        }
        if (card.id === 'fortress') {
          const cands = [...enemies].filter((e) => !this.fortressBuffs.some((fb) => fb.unitId === e.id));
          if (cands.length > 0) {
            if (profile.conserveCardsAndSkills) {
              cands.sort((a, b) => (b.kind === 'railgun' || b.kind === 'arrow' ? 1 : 0) - (a.kind === 'railgun' || a.kind === 'arrow' ? 1 : 0));
            }
            return { action: 'use_card', cardId: card.id, targetHex: { q: cands[0].q, r: cands[0].r } };
          }
        }
        if (card.id === 'stealth' && this.teamStealthTurns.enemy === 0) {
          if (!profile.conserveCardsAndSkills || allies.some((a) => !CTB_UNIT_CONFIGS[a.kind].aoeCone && !CTB_UNIT_CONFIGS[a.kind].piercing)) {
            return { action: 'use_card', cardId: card.id, targetHex: null };
          }
        }
        if (card.id === 'hyper_boost' && enemies.length >= 2) {
          return { action: 'use_card', cardId: card.id, targetHex: null };
        }
        if (card.id === 'snipe_range') {
          const cand = enemies.find((e) => e.snipeRangeTurns === 0 && (e.kind === 'railgun' || e.kind === 'spread')) || (u.snipeRangeTurns === 0 ? u : null);
          if (cand) return { action: 'use_card', cardId: card.id, targetHex: { q: cand.q, r: cand.r } };
        }
        if (card.id === 'overdrive') {
          const atkTargets = this.getValidAttackTargets(u);
          const hasAtk = atkTargets.length > 0;
          const hasAtkSkill = cfg.skill && cfg.skill.category === 'attack' && this.canUseSkill(u);
          if (hasAtk || hasAtkSkill) {
            if (profile.conserveCardsAndSkills && hasAtk) {
              const previews = this.previewAttackOutcome(u, atkTargets[0]);
              const worthIt = previews.some((p) => !p.isInvincible && (p.targetType === 'core' || p.currentHp > 12));
              if (!worthIt && !hasAtkSkill) continue;
            }
            return { action: 'use_card', cardId: card.id, targetHex: null };
          }
        }
        if (card.id === 'quick_step' && !this.hasMovedThisTurn && this.getValidAttackTargets(u).length === 0) {
          if (enemyMobilitySoon) continue;
          return { action: 'use_card', cardId: card.id, targetHex: null };
        }
        if (card.id === 'turn_shuffle') {
          const tl = this.getCtbTimeline(4);
          if (tl.length >= 3 && tl[1].team === 'ally' && tl[2].team === 'ally') {
            return { action: 'use_card', cardId: card.id, targetHex: null };
          }
        }
        if (card.id === 'position_swap' && u.hp <= u.maxHp * 0.4) {
          const healthier = enemies.filter((e) => e.id !== u.id && e.hp > u.hp);
          if (healthier.length > 0) {
            healthier.sort((a, b) => ctbHexDist(a, enemyCore) - ctbHexDist(b, enemyCore));
            return { action: 'use_card', cardId: card.id, targetHex: { q: healthier[0].q, r: healthier[0].r } };
          }
        }
      }
    }

    // 0. CPU Skill Check (Support skills before moving/acting, Attack skills when condition met)
    if (this.canUseSkill(u) && cfg.skill && rng() <= profile.skillUseChance) {
      const sk = cfg.skill;
      if (sk.category === 'support') {
        if (sk.id === 'reflector_stance') {
          if (!profile.conserveCardsAndSkills || allies.some((a) => this.getEffectiveRange(a) >= 2 && ctbHexDist(a, u) <= this.getEffectiveRange(a) + 2)) {
            return { action: 'support_skill' };
          }
        }
        if (sk.id === 'disruptor_seal') {
          const nextAlly = allies.slice().sort((a, b) => a.ct - b.ct)[0];
          const allyHasUnusedCards = this.getCardsForTeam('ally').some((c) => !c.used);
          if (!profile.conserveCardsAndSkills || (nextAlly && (!nextAlly.skillUsed || allyHasUnusedCards))) {
            return { action: 'support_skill' };
          }
        }
        if (sk.id === 'arrow_recall') {
          const nearbyAllies = allies.filter((a) => ctbHexDist(u, a) <= 2).length;
          if (u.hp <= u.maxHp * 0.5 && nearbyAllies >= 2) {
            return { action: 'support_skill' };
          }
        }
      } else if (sk.category === 'attack') {
        if (sk.id === 'spread_nova') {
          const hits = allies.filter((a) => ctbHexDist(u, a) <= sk.radius);
          const hasLethalOrRev = profile.prioritizeLethal && this.previewSkillOutcome(u).some((p) => p.isLethal || p.wouldReverse);
          if (hits.length >= 2 || hasLethalOrRev) return { action: 'attack_skill', targetHex: { q: u.q, r: u.r } };
        } else if (sk.id === 'railgun_meteor') {
          let bestCell = null;
          let bestScore = 0;
          this.grid.forEach((cell) => {
            if (ctbHexDist(u, cell) > sk.castRange) return;
            const hits = allies.filter((a) => ctbHexDist(cell, a) <= sk.splashRadius);
            if (hits.length === 0) return;
            let score = hits.length >= 2 ? hits.length * 100 : 0;
            if (profile.prioritizeLethal) {
              const prev = this.previewSkillOutcome(u, { q: cell.q, r: cell.r });
              for (const p of prev) {
                if (p.wouldReverse) score += 250;
                else if (p.isLethal) score += 180;
                if (p.id === nextAllyId) score += 70;
              }
            }
            if (score > bestScore && (hits.length >= 2 || (profile.prioritizeLethal && score >= 180))) {
              bestScore = score;
              bestCell = { q: cell.q, r: cell.r };
            }
          });
          if (bestCell) return { action: 'attack_skill', targetHex: bestCell };
        } else if (sk.id === 'ironclad_drain') {
          const adjAllies = allies.filter((a) => !a.stealthed && ctbHexDist(u, a) === 1);
          if (adjAllies.length > 0) {
            const validAdj = profile.conserveCardsAndSkills ? adjAllies.filter((a) => a.invincibleHits === 0) : adjAllies;
            if (validAdj.length > 0 && (u.hp < u.maxHp * 0.85 || validAdj.some((a) => a.hp >= 40))) {
              validAdj.sort((a, b) => b.hp - a.hp);
              return { action: 'attack_skill', targetHex: { q: validAdj[0].q, r: validAdj[0].r } };
            }
          }
        }
      }
    }

    const currentTargets = this.getValidAttackTargets(u);

    if (currentTargets.length > 0) {
      if (cfg.piercing) return { action: 'attack', targetHex: currentTargets[0] };

      if (!profile.preferCoreAttack) {
        // EASY: may pick an immediate unit target instead of Core
        const unitTargets = currentTargets.filter((h) => !(h.q === allyCore.q && h.r === allyCore.r));
        if (unitTargets.length > 0) {
          const pickIdx = Math.floor(rng() * unitTargets.length);
          return { action: 'attack', targetHex: unitTargets[pickIdx] };
        }
        return { action: 'attack', targetHex: currentTargets[0] };
      }

      if (profile.prioritizeLethal || profile.evaluatePinchOpportunity || profile.prioritizeNextActor) {
        // HARD: score each target using previewAttackOutcome
        let bestHex = currentTargets[0];
        let bestScore = -1e9;
        for (const h of currentTargets) {
          const previews = this.previewAttackOutcome(u, h);
          let sc = 0;
          for (const p of previews) {
            if (p.targetType === 'core') {
              sc += p.isLethal ? 5000 : 220;
            } else {
              if (p.isInvincible) sc -= 300;
              if (profile.evaluatePinchOpportunity && p.wouldReverse) sc += 900;
              if (profile.prioritizeLethal && p.isLethal) sc += 650;
              if (profile.prioritizeNextActor && p.id === nextAllyId) sc += 250;
              sc += (100 - Math.min(100, p.afterHp)) + p.expectedDmg;
            }
          }
          if (sc > bestScore) {
            bestScore = sc;
            bestHex = h;
          }
        }
        return { action: 'attack', targetHex: bestHex };
      }

      // NORMAL: Core priority -> lowest HP unit
      const coreHit = currentTargets.find((h) => h.q === allyCore.q && h.r === allyCore.r);
      if (coreHit) return { action: 'attack', targetHex: coreHit };
      let bestHex = currentTargets[0];
      let lowestHp = Infinity;
      for (const h of currentTargets) {
        const ally = this.units.find((a) => a.alive && a.team === 'ally' && a.q === h.q && a.r === h.r);
        if (ally && ally.hp < lowestHp) {
          lowestHp = ally.hp;
          bestHex = h;
        }
      }
      return { action: 'attack', targetHex: bestHex };
    }

    let bestRotDir = -1;
    let bestRotScore = 0;
    for (let d = 0; d < 6; d++) {
      if (d === u.dir) continue;
      const targets = this.getValidAttackTargets(u, d);
      if (targets.length === 0) continue;
      let score = targets.length * 25;
      if (profile.preferCoreAttack && targets.some((h) => h.q === allyCore.q && h.r === allyCore.r)) score += 60;
      if (profile.prioritizeNextActor && targets.some((h) => {
        const a = this.units.find((al) => al.alive && al.team === 'ally' && al.q === h.q && al.r === h.r);
        return a && a.id === nextAllyId;
      })) score += 45;
      if (score > bestRotScore) {
        bestRotScore = score;
        bestRotDir = d;
      }
    }
    if (bestRotDir !== -1) {
      return { action: 'rotate', newDir: bestRotDir };
    }

    const reachable = this.getReachableForActive();
    if (reachable.size === 0) return { action: 'wait' };

    const coreThreat = allies.find((a) => ctbHexDist(a, enemyCore) <= 3);

    let bestMove = null;
    let bestMoveScore = -1e9;

    reachable.forEach((_, key) => {
      const cell = this.grid.get(key);
      if (!cell) return;
      let score = 0;
      const distToAllyCore = ctbHexDist(cell, allyCore);
      score -= distToAllyCore * 12;

      if (cell.terrain === TERRAIN.HIGH_GROUND) {
        score += u.kind === 'ironclad' ? 18 : 42;
      }
      if (cell.gimmick === 'BOOST_PAD' && !this.boostPadCooldowns.has(key)) {
        score += 24;
      }

      // Core defense priority
      if (coreThreat) {
        const distToThreat = ctbHexDist(cell, coreThreat);
        if (u.kind === 'ironclad' && ctbHexDist(cell, enemyCore) <= 1) {
          score += 55; // Core Guard!
        } else {
          score -= distToThreat * 14;
        }
      }

      if (u.kind === 'railgun' && cell.q === 0 && distToAllyCore <= 5) {
        score += 32;
      }

      let minAllyDist = 99;
      for (const a of allies) {
        minAllyDist = Math.min(minAllyDist, ctbHexDist(cell, a));
      }
      if (u.kind === 'ironclad') {
        score -= minAllyDist * 14;
      } else if (minAllyDist >= 2 && minAllyDist <= cfg.attackRange) {
        score += 20;
      }

      // HARD: incoming damage & pinch risk evaluation
      if (profile.evaluateIncomingDamage && u.invincibleHits === 0) {
        const threatDmg = this._estimateThreatAtHex(cell.q, cell.r, 'enemy');
        const hpRatio = u.hp / u.maxHp;
        score -= threatDmg * (hpRatio < 0.5 ? 2.2 : 1.1);
      }
      if (profile.evaluatePinchRisk && !u.reversedOnce && this.checkPinchCondition({ q: cell.q, r: cell.r }, 'ally')) {
        score -= (u.hp <= 40 ? 220 : 90);
      }

      // EASY: add random noise to move scoring
      if (profile.moveNoise > 0) {
        score += (rng() - 0.5) * 2 * profile.moveNoise;
      }

      if (score > bestMoveScore) {
        bestMoveScore = score;
        bestMove = { q: cell.q, r: cell.r };
      }
    });

    if (bestMove) return { action: 'move', targetHex: bestMove };
    return { action: 'wait' };
  }
}


// ================= Main Game Engine =================
class HexBastionGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');

    // UI Elements
    this.playerHpEl = document.getElementById('player-hp');
    this.enemyHpEl = document.getElementById('enemy-hp');
    this.playerMaxHpEl = document.getElementById('player-max-hp');
    this.enemyMaxHpEl = document.getElementById('enemy-max-hp');
    this.playerHpBar = document.getElementById('player-hp-bar');
    this.enemyHpBar = document.getElementById('enemy-hp-bar');
    this.playerUnitCountEl = document.getElementById('player-unit-count');
    this.enemyUnitCountEl = document.getElementById('enemy-unit-count');
    this.energyValEl = document.getElementById('energy-val');
    this.energyMeterEl = document.getElementById('energy-meter');
    this.gameTimerEl = document.getElementById('game-timer');
    this.combatBannerEl = document.getElementById('combat-banner');
    this.cardAlertBannerEl = document.getElementById('card-alert-banner');
    this.actionTextEl = document.getElementById('active-action-text');
    this.tooltipEl = document.getElementById('custom-tooltip');
    this.playerRateEl = document.getElementById('player-rate-val');

    // Start Setup Modal Elements
    this.startModal = document.getElementById('start-modal');
    this.modeOptCpu = document.getElementById('mode-opt-cpu');
    this.modeOptPvp = document.getElementById('mode-opt-pvp');
    this.setupCpuPanel = document.getElementById('setup-cpu-panel');
    this.setupPvpPanel = document.getElementById('setup-pvp-panel');
    this.cpuScaleCtb = document.getElementById('cpu-scale-ctb');
    this.cpuScale5 = document.getElementById('cpu-scale-5');
    this.cpuScale8 = document.getElementById('cpu-scale-8');
    this.cpuStartBtn = document.getElementById('cpu-start-btn');

    // CTB 3v3 Tactics Elements & State
    this.ctbTimelinePanel = document.getElementById('ctb-timeline-panel');
    this.ctbTurnBadge = document.getElementById('ctb-turn-badge');
    this.ctbTimelineList = document.getElementById('ctb-timeline-list');
    this.ctbCommandPanel = document.getElementById('ctb-command-panel');
    this.ctbActiveBadge = document.getElementById('ctb-active-badge');
    this.ctbGlobalEffectsEl = document.getElementById('ctb-global-effects');
    this.ctbBtnMove = document.getElementById('ctb-btn-move');
    this.ctbBtnAttack = document.getElementById('ctb-btn-attack');
    this.ctbAtkLabel = document.getElementById('ctb-atk-label');
    this.ctbAtkWeight = document.getElementById('ctb-atk-weight');
    this.ctbBtnSkill = document.getElementById('ctb-btn-skill');
    this.ctbSkillLabel = document.getElementById('ctb-skill-label');
    this.ctbSkillType = document.getElementById('ctb-skill-type');
    this.ctbBtnRotate = document.getElementById('ctb-btn-rotate');
    this.ctbBtnWait = document.getElementById('ctb-btn-wait');
    this.ctbBtnFinishMove = document.getElementById('ctb-btn-finish-move');
    this.ctbBtnCancelCard = document.getElementById('ctb-btn-cancel-card');
    this.ctbCardsRow = document.getElementById('ctb-cards-row');
    this.ctbEngine = new CtbTacticsEngine('STANDARD_3V3');
    this.selectedCtbDeck = [...DEFAULT_CTB_DECK];
    this.ctbMode = 'idle';
    this.ctbAttackZoneKeys = [];
    this.ctbSkillZoneKeys = [];
    this.ctbCardTargetKeys = [];
    this.ctbPendingCardId = null;
    this.ctbPreviewRotateDir = null;
    this.ctbRotateBarEl = document.getElementById('ctb-rotate-bar');
    this.ctbRotateCurEl = document.getElementById('ctb-rotate-cur');
    this.ctbRotateConfirmBtn = document.getElementById('ctb-rotate-confirm-btn');
    this.ctbAnimating = false;
    this.ctbPreviewCost = undefined;
    this.ctbPreviewHyperBoost = false;
    this.ctbPreviewWeight = 0;
    this.showUnitLabels = !window.location.search.includes('labels=0');
    this.perfToggleBtn = document.getElementById('perf-toggle-btn');
    this.startPerfBtn = document.getElementById('start-perf-btn');
    this.pvpTabHost = document.getElementById('pvp-tab-host');
    this.pvpTabGuest = document.getElementById('pvp-tab-guest');
    this.pvpTabRandom = document.getElementById('pvp-tab-random');
    this.pvpHostView = document.getElementById('pvp-host-view');
    this.pvpGuestView = document.getElementById('pvp-guest-view');
    this.pvpRandomView = document.getElementById('pvp-random-view');
    this.pvpTimer0 = document.getElementById('pvp-timer-0');
    this.pvpTimer20 = document.getElementById('pvp-timer-20');
    this.pvpTimer40 = document.getElementById('pvp-timer-40');
    this.pvpTimer60 = document.getElementById('pvp-timer-60');

    // Random Matchmaking & Host Scale Elements
    this.pvpHostScale3 = document.getElementById('pvp-host-scale-3');
    this.pvpHostScale5 = document.getElementById('pvp-host-scale-5');
    this.pvpHostScale8 = document.getElementById('pvp-host-scale-8');
    this.randomScale3 = document.getElementById('random-scale-3');
    this.randomScale5 = document.getElementById('random-scale-5');
    this.randomScale8 = document.getElementById('random-scale-8');
    this.camZoomInBtn = document.getElementById('cam-zoom-in-btn');
    this.camZoomOutBtn = document.getElementById('cam-zoom-out-btn');
    this.camFitBtn = document.getElementById('cam-fit-btn');
    this.randomMatchBtn = document.getElementById('random-match-btn');
    this.randomMatchSearching = document.getElementById('random-match-searching');
    this.searchingStatusText = document.getElementById('searching-status-text');
    this.searchingSubText = document.getElementById('searching-sub-text');
    this.randomCancelBtn = document.getElementById('random-cancel-btn');

    // Unit Inspector Elements
    this.unitInspectorBar = document.getElementById('unit-inspector-bar');
    this.inspectIcon = document.getElementById('inspect-icon');
    this.inspectName = document.getElementById('inspect-name');
    this.inspectRole = document.getElementById('inspect-role');
    this.inspectSide = document.getElementById('inspect-side');
    this.inspectDesc = document.getElementById('inspect-desc');
    this.inspectStatsRow = document.getElementById('inspect-stats-row');
    this.inspectStatHp = document.getElementById('inspect-stat-hp');
    this.inspectStatRange = document.getElementById('inspect-stat-range');
    this.inspectStatDir = document.getElementById('inspect-stat-dir');
    this.pvpCreateBtn = document.getElementById('pvp-create-btn');
    this.hostRoomInfo = document.getElementById('host-room-info');
    this.hostCodeVal = document.getElementById('host-code-val');
    this.copyHostCodeBtn = document.getElementById('copy-host-code-btn');
    this.guestCodeVal = document.getElementById('guest-code-val');
    this.guestJoinBtn = document.getElementById('guest-join-btn');

    // Briefing Elements
    this.briefingModal = document.getElementById('briefing-modal');
    this.briefingRuleBadge = document.getElementById('briefing-rule-badge');
    this.briefingSubText = document.getElementById('briefing-sub-text');
    this.briefingCardsContainer = document.getElementById('briefing-cards-container');
    this.draftUnitsContainer = document.getElementById('draft-units-container');
    this.draftTimerBadge = document.getElementById('draft-timer-badge');
    this.draftNeedCountEl = document.getElementById('draft-need-count');
    this.startBattleBtn = document.getElementById('start-battle-btn');
    this.briefingReadyStatus = document.getElementById('briefing-ready-status');
    this.countdownOverlay = document.getElementById('countdown-overlay');
    this.countdownText = document.getElementById('countdown-text');
    this.badgeMode = document.getElementById('badge-mode');
    this.badgePvp = document.getElementById('badge-pvp');
    this.enemyCardsContainer = document.getElementById('enemy-cards-container');

    // Modals for Manual & Archive
    this.cardArchiveModal = document.getElementById('card-archive-modal');
    this.helpModal = document.getElementById('help-modal');

    // Rates (Floor capped at 100)
    this.myRate = Math.max(100, parseInt(localStorage.getItem('hex_bastion_rate') || '100', 10));
    this.enemyRate = 100;
    this.playerRateEl.textContent = this.myRate;

    // Config (All modes unified on CTB turn-based system)
    this.gameMode = 'CTB_3V3'; // 'CTB_3V3' | 'CTB_5V5' | 'CTB_8V8'
    this.randomMatchMode = 'CTB_3V3';
    this.isRandomMatching = false;
    this.randomMatchTimeout = null;
    this.myDraftReady = false;
    this.enemyDraftReady = false;
    this.isPvP = false;
    this.isHost = true;
    this.myTeam = 'blue';
    this.enemyTeam = 'red';
    this.isFlipped = false;
    this.isBattleActive = false;

    // Draft State
    this.draftTimerSeconds = 20;
    this.draftTimerInterval = null;
    this.selectedDraftUnitIds = []; // Up to 3 or 6 units

    // Match Status
    this.playerHp = 20;
    this.enemyHp = 20;
    this.maxHp = 20;
    this.matchTime = 300;
    this.isGameOver = false;

    // Energy
    this.playerEnergy = 6;
    this.maxEnergy = 10;

    // Deck Slots
    this.deckSlots = [
      { unitId: 'ARROW', readyAt: 0 },
      { unitId: 'SPREAD', readyAt: 0 },
      { unitId: 'SNIPER', readyAt: 0 },
      { unitId: 'TANK', readyAt: 0 },
      { unitId: 'DISRUPTOR', readyAt: 0 }
    ];
    this.deckCardElements = [];
    this.selectedDeckIndex = null;

    // Cards
    this.myCards = [];
    this.enemyCards = [];
    this.buffCardElements = [];
    this.selectedBuffCard = null;

    // Buff Timers
    this.stealthTimer = 0;
    this.enemyStealthTimer = 0;
    this.hyperBoostCharges = 0;
    this.quickStepCharges = 0;
    this.spySatelliteActive = false;

    // Hex Arena
    this.hexRadius = 30;
    this.grid = new Map();
    this.units = new Map();

    // Selection
    this.selectedBoardUnitKey = null;
    this.validMoveHexes = [];

    // Visuals
    this.laserBeams = [];
    this.particles = [];
    this.floatingTexts = [];
    this.stats = { reversals: 0, damageDealt: 0 };

    // AI
    this.aiEnergy = 5;
    this.aiLastActionTime = 0;
    this.aiLastCardTime = 0;

    // Mouse & Camera Controls (Straight perspective aligned with core axis)
    this.hoverHexKey = null;
    this.mouseCanvasPos = { x: 0, y: 0 };
    this.cameraViewMode = 'ISO';              // 'ISO' (Straight 3D) | 'TOPDOWN' (2.5D Shogi/Chess view)
    this.cameraTheta = Math.PI / 6;           // Perfectly aligned with the core-to-core axis (30°)
    this.cameraPhi = Math.PI * 0.20;          // Comfortable commanding angle (~54° from vertical)
    this.cameraRadius = 25.0;                 // Distance from board center
    this.cameraLookAt = new THREE.Vector3(Math.sin(Math.PI / 6) * 0.9, 0.35, Math.cos(Math.PI / 6) * 0.9);
    this.cameraPanOffset = new THREE.Vector2(0, 0); // WASD camera pan offset
    this.keysDown = { w: false, a: false, s: false, d: false, shift: false };

    // CPU Difficulty (EASY: 3.0s interval, NORMAL: 1.6s, HARD: 0.9s)
    this.cpuDifficulty = 'NORMAL';

    // Draft Time Limit (0: none/unlimited, 20, 40, 60 seconds. Default 0 = unlimited)
    this.draftTimeLimit = 0;

    // Performance Mode (Low-spec optimizations for smooth 60 FPS)
    this.perfMode = (localStorage.getItem('hex_bastion_perf_mode') === 'true');

    // Recast inspector element
    this.inspectStatRecast = document.getElementById('inspect-stat-recast');

    // P2P
    this.peer = null;
    this.conn = null;

    // ================= Three.js 3D Engine Setup =================
    this.threeCanvas = document.getElementById('three-canvas');
    this.scene = null;
    this.camera = null;
    this.renderer3D = null;
    this.raycaster = null;
    this.mouseNDC = null;
    this.hexPillarMeshes = new Map();         // key -> THREE.Mesh
    this.hexPillarInteractiveList = [];        // array for Raycaster
    this.unitInteractiveList = [];             // array of unit hitboxes & sprites for Raycaster
    this.unit3DMeshes = new Map();             // key -> THREE.Group
    this.crystalCores = { blue: null, red: null };
    this.coreRipples = [];
    this.coreShakeTimer = { blue: 0, red: 0 };
    this.coreCollapse = { blue: 0, red: 0 };
    this.unitHitAnims = new Map();
    this.fxAnims = [];
    this.cameraShake = { timer: 0, intensity: 0 };
    this.laserBeams3D = [];
    this.selectedUnitRing3D = null;
    this.playerCoreSupportEl = document.getElementById('player-core-support');
    this.enemyCoreSupportEl = document.getElementById('enemy-core-support');
    this.ctbMobileCoreBarEl = document.getElementById('ctb-mobile-core-bar');

    this.initCanvas();
    this.initThree();
    this.initEventListeners();
    this.initSetupModal();
    this.setupDeckDOM();
    this.setupCardArchiveDOM();
    this.generateSymmetricalMap();
    this.updateMuteUI();
    this.applyPerfMode();
    window.__hbGame = this;
    this._perfSamples = [];
    this._perfOverlayEl = null;
    if (window.location.search.includes('perf=1')) {
      const el = document.createElement('div');
      el.id = 'hb-perf-overlay';
      el.style.cssText = 'position:fixed;bottom:4px;left:4px;z-index:9999;background:rgba(2,6,23,0.9);color:#38bdf8;font:11px monospace;padding:4px 6px;border:1px solid #38bdf8;border-radius:4px;pointer-events:none;max-width:370px;white-space:pre-wrap;';
      document.body.appendChild(el);
      this._perfOverlayEl = el;
    }
    this.updateUnitInspector();
    this.startModal.classList.remove('hidden');
    this.briefingModal.classList.add('hidden');
  }

  getMaxUnits() {
    return this.gameMode === 'TACTICAL' ? 8 : 5;
  }

  getRecastMultiplier() {
    return this.gameMode === 'TACTICAL' ? 2.0 : 1.0;
  }

  getHexRadius3D() {
    return (this.gameMode === 'TACTICAL') ? 1.05 : 1.30;
  }

  hexToWorld3D(q, r) {
    const tq = this.isFlipped ? -q : q;
    const tr = this.isFlipped ? -r : r;
    const size = this.getHexRadius3D();
    const x = size * (Math.sqrt(3) * tq + Math.sqrt(3) / 2 * tr);
    const z = size * (1.5 * tr);
    return { x, z };
  }

  worldToHex3D(x, z) {
    const size = this.getHexRadius3D();
    const tr = z / (1.5 * size);
    const tq = (x / (Math.sqrt(3) * size)) - (tr / 2);
    const rounded = this.hexRound(tq, tr, -tq - tr);
    let q = rounded.q;
    let r = rounded.r;
    if (this.isFlipped) {
      q = -q;
      r = -r;
    }
    return `${q},${r}`;
  }

  initCanvas() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = this.perfMode ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.25);
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.ctx.scale(dpr, dpr);

    this.displayWidth = rect.width;
    this.displayHeight = rect.height;
    this.centerX = rect.width / 2;
    this.centerY = rect.height / 2;

    this.hexRadius = this.gameMode === 'TACTICAL' ? 25 : 30;

    if (this.renderer3D) {
      this.renderer3D.setSize(rect.width, rect.height);
      this.renderer3D.setPixelRatio(dpr);
      if (this.camera) {
        this.camera.aspect = rect.width / rect.height;
        this.camera.updateProjectionMatrix();
        this.updateCameraPosition();
      }
    }
  }

  // ================= Three.js 3D Engine Initialization =================
  initThree() {
    if (!window.THREE) {
      console.warn("THREE.js is not loaded yet");
      return;
    }

    const rect = this.canvas.parentElement.getBoundingClientRect();
    const width = rect.width || 800;
    const height = rect.height || 700;

    if (!this.renderer3D) {
      this.renderer3D = new THREE.WebGLRenderer({
        canvas: this.threeCanvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
      const dpr = this.perfMode ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.25);
      this.renderer3D.setPixelRatio(dpr);
      this.renderer3D.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer3D.toneMappingExposure = 0.98;
      this.renderer3D.shadowMap.enabled = !this.perfMode;
      this.renderer3D.shadowMap.type = THREE.PCFSoftShadowMap;

      this.scene = new THREE.Scene();
      this.raycaster = new THREE.Raycaster();
      this.mouseNDC = new THREE.Vector2(-999, -999);

      // Camera: Quarter-view looking from front-bottom towards back-top
      this.camera = new THREE.PerspectiveCamera(40, width / height, 0.5, 120);
      this.updateCameraPosition();

      // Balanced Lighting Setup (Prevents cyan top-face wash-out across all modes)
      const ambientLight = new THREE.AmbientLight(0x0f172a, 1.55);
      this.scene.add(ambientLight);

      const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
      dirLight.position.set(15, 30, 20);
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.width = 1024;
      dirLight.shadow.mapSize.height = 1024;
      this.scene.add(dirLight);

      // Balanced Cyan PointLight for Player half (Bottom, +Z)
      const blueLight = new THREE.PointLight(0x00a8c6, 0.85, 38);
      blueLight.position.set(0, 8, 12);
      this.scene.add(blueLight);

      // Balanced Magenta PointLight for Enemy half (Top, -Z)
      const redLight = new THREE.PointLight(0xff3366, 1.75, 34);
      redLight.position.set(0, 8, -10);
      this.scene.add(redLight);

      // Amber Accent Light for Center High Ground
      const centerLight = new THREE.PointLight(0xfbbf24, 1.8, 28);
      centerLight.position.set(0, 6, 0);
      this.scene.add(centerLight);
    }

    this.renderer3D.setSize(width, height);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  updateCameraPosition() {
    if (!this.camera) return;
    const baseTheta = this.isFlipped ? (Math.PI / 6 + Math.PI) : (Math.PI / 6);
    this.cameraTheta = baseTheta;
    const mobileScale = (window.innerWidth <= 520) ? 1.12 : 1.0;
    const effectiveRadius = this.cameraRadius * mobileScale;
    const x = effectiveRadius * Math.sin(this.cameraPhi) * Math.sin(this.cameraTheta);
    const y = effectiveRadius * Math.cos(this.cameraPhi);
    const z = effectiveRadius * Math.sin(this.cameraPhi) * Math.cos(this.cameraTheta);

    // Keep camera centered with generous bottom margin so bottom move hexes & rings never clip against HUD
    const lookOffset = 2.2;
    const lx = Math.sin(baseTheta) * (this.isFlipped ? -lookOffset : lookOffset);
    const lz = Math.cos(baseTheta) * (this.isFlipped ? -lookOffset : lookOffset);

    // WASD pan offset rotated relative to camera angle
    const panWorldX = Math.cos(this.cameraTheta) * this.cameraPanOffset.x - Math.sin(this.cameraTheta) * this.cameraPanOffset.y;
    const panWorldZ = -Math.sin(this.cameraTheta) * this.cameraPanOffset.x - Math.cos(this.cameraTheta) * this.cameraPanOffset.y;

    this.camera.position.set(x + panWorldX, y, z + panWorldZ);
    this.cameraLookAt.set(lx + panWorldX, 0.35, lz + panWorldZ);
    this.camera.lookAt(this.cameraLookAt);
  }

  isCtbMode() {
    return true; // All modes (3v3, 5v5, 8v8, Online PvP) now use unified CTB
  }

  getCtbStageId() {
    if (this.gameMode === 'CTB_5V5' || this.gameMode === 'BLITZ') return 'ARENA_5V5';
    if (this.gameMode === 'CTB_8V8' || this.gameMode === 'TACTICAL') return 'GRAND_8V8';
    return 'STANDARD_3V3';
  }

  getMyCtbTeam() {
    return (this.isPvP && !this.isHost) ? 'enemy' : 'ally';
  }

  getEnemyCtbTeam() {
    return this.getMyCtbTeam() === 'ally' ? 'enemy' : 'ally';
  }

  getDefaultCameraRadius(viewMode = this.cameraViewMode) {
    const stageId = this.getCtbStageId();
    if (viewMode === 'TOPDOWN') {
      if (stageId === 'GRAND_8V8') return 45.5;
      if (stageId === 'ARENA_5V5') return 35.5;
      return 27.5;
    }
    if (stageId === 'GRAND_8V8') return 51.5;
    if (stageId === 'ARENA_5V5') return 39.0;
    return 29.5;
  }

  toggleCameraView() {
    this.cameraViewMode = (this.cameraViewMode === 'TOPDOWN') ? 'ISO' : 'TOPDOWN';
    if (this.cameraViewMode === 'TOPDOWN') {
      this.cameraPhi = 0.05;
      this.cameraRadius = this.getDefaultCameraRadius('TOPDOWN');
      this.showFloatingText("視点: 真上俯瞰 (2.5D)", { x: this.centerX, y: this.centerY - 100 }, '#38bdf8');
    } else {
      this.cameraPhi = Math.PI * 0.20; // ~54° elevated commanding angle, looking straight forward
      this.cameraRadius = this.getDefaultCameraRadius('ISO');
      this.showFloatingText("視点: 正面3D", { x: this.centerX, y: this.centerY - 100 }, '#38bdf8');
    }
    this.updateCameraPosition();
    sounds.playBuff();
  }

  resetCamera() {
    this.cameraPanOffset.set(0, 0);
    this.toggleCameraView();
  }

  toggleMute() {
    sounds.init();
    sounds.enabled = !sounds.enabled;
    localStorage.setItem('hex_bastion_muted', (!sounds.enabled).toString());
    this.updateMuteUI();
    if (sounds.enabled) sounds.playBuff();
  }

  updateMuteUI() {
    const isMuted = !sounds.enabled;
    const soundBtn = document.getElementById('sound-btn');
    const startMuteBtn = document.getElementById('start-mute-btn');
    const text = isMuted ? '🔇 ミュート中' : '🔊 音声: ON';

    if (soundBtn) {
      soundBtn.textContent = text;
      soundBtn.classList.toggle('muted', isMuted);
    }
    if (startMuteBtn) {
      startMuteBtn.textContent = text;
      startMuteBtn.classList.toggle('muted', isMuted);
    }
  }

  togglePerfMode() {
    sounds.init();
    this.perfMode = !this.perfMode;
    localStorage.setItem('hex_bastion_perf_mode', this.perfMode ? 'true' : 'false');
    this.applyPerfMode();
    if (sounds.enabled) sounds.playBuff();
  }

  applyPerfMode() {
    const isPerf = this.perfMode;
    if (this.perfToggleBtn) {
      this.perfToggleBtn.textContent = isPerf ? '⚡ 軽量: ON' : '⚡ 軽量: OFF';
      this.perfToggleBtn.style.color = isPerf ? '#34d399' : '#94a3b8';
      this.perfToggleBtn.style.borderColor = isPerf ? '#34d399' : 'rgba(56, 189, 248, 0.4)';
    }
    if (this.startPerfBtn) {
      this.startPerfBtn.textContent = isPerf ? '⚡ 軽量化: ON' : '⚡ 軽量化: OFF';
      this.startPerfBtn.style.color = isPerf ? '#34d399' : '#94a3b8';
      this.startPerfBtn.style.borderColor = isPerf ? '#34d399' : 'rgba(56, 189, 248, 0.4)';
    }

    if (this.renderer3D) {
      this.renderer3D.shadowMap.enabled = !isPerf;
      const dpr = isPerf ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.25);
      this.renderer3D.setPixelRatio(dpr);
    }
    if (this.canvas) {
      this.initCanvas();
    }
  }

  updateUnitInspector() {
    if (!this.unitInspectorBar) return;

    // 1. If a board unit is selected:
    if (this.selectedBoardUnitKey && this.units.has(this.selectedBoardUnitKey)) {
      const unit = this.units.get(this.selectedBoardUnitKey);
      const uData = UNIT_TYPES[unit.id] || {};
      const isPlayer = (unit.owner === this.myTeam);

      this.unitInspectorBar.classList.add('active-selection');
      if (this.inspectIcon) this.inspectIcon.textContent = unit.emoji || '⚔️';
      if (this.inspectName) this.inspectName.textContent = unit.name;
      if (this.inspectRole) this.inspectRole.textContent = uData.role || '戦闘ユニット';
      
      if (this.inspectSide) {
        this.inspectSide.textContent = isPlayer ? '自軍 (あなた)' : '敵軍';
        this.inspectSide.className = `inspector-side-tag ${isPlayer ? 'player' : 'enemy'}`;
      }

      if (this.inspectDesc) {
        if (this.isCtbMode() && unit.ctbKind && CTB_UNIT_CONFIGS[unit.ctbKind]) {
          const cfg = CTB_UNIT_CONFIGS[unit.ctbKind];
          const skTxt = cfg.skill ? ` | ✨${cfg.skill.nameJa}(${unit.skillUsed ? '済' : '可'})` : '';
          this.inspectDesc.textContent = `${cfg.desc}${skTxt}`;
        } else {
          this.inspectDesc.textContent = uData.desc || '直進および挟みオセロ反転が可能な主力駒';
        }
      }

      const dirNames = ['北 ⬆️', '北東 ↗️', '南東 ↘️', '南 ⬇️', '南西 ↙️', '北西 ↖️'];
      const dirStr = dirNames[unit.direction] || `${unit.direction * 60}°`;

      if (this.inspectStatHp) this.inspectStatHp.textContent = `HP:${unit.hp}/${unit.maxHp}${unit.shield ? `(+${unit.shield})` : ''}`;
      if (this.inspectStatRange) this.inspectStatRange.textContent = `射程:${unit.range}`;
      if (this.inspectStatDir) this.inspectStatDir.textContent = `向き:${dirStr}`;
      if (this.inspectStatRecast) {
        if (this.isCtbMode() && this.ctbEngine) {
          const ctbU = this.ctbEngine.getUnit(unit.ctbId);
          const isAct = ctbU && this.ctbEngine.activeUnitId === ctbU.id;
          const tags = [];
          if (ctbU) {
            tags.push(isAct ? '行動中' : `CT+${Math.round(ctbU.ct)}`);
            tags.push(ctbU.skillUsed ? 'スキル済' : 'スキル可');
            if (ctbU.invincibleHits > 0) tags.push(`🦍無敵${ctbU.invincibleHits}`);
            if (ctbU.snipeRangeTurns > 0) tags.push(`🦅射程+2(${ctbU.snipeRangeTurns})`);
            if (ctbU.stealthed) tags.push(`🦎隠密(${this.ctbEngine.teamStealthTurns[ctbU.team] || 0})`);
            if (ctbU.speedBuffTurns > 0) tags.push(`🐆加速(${ctbU.speedBuffTurns})`);
            const fb = (this.ctbEngine.fortressBuffs || []).find(f => f.unitId === ctbU.id);
            if (fb) tags.push(`🐢要塞(${fb.remainingGlobalTurns})`);
            if (ctbU.coreBuffs?.guard) tags.push('🛡️コア守り');
            if (ctbU.coreBuffs?.offense) tags.push('⚔️コア攻め');
            if (ctbU.coreBuffs?.mobility) tags.push('💨コア移動');
            if (ctbU.stanceActive) tags.push('🛡️反射');
            if (ctbU.sealed) tags.push('🔇封印');
            if (ctbU.reversedOnce) tags.push('🔄反転済');
          }
          this.inspectStatRecast.textContent = tags.length > 0 ? tags.join(' / ') : '⏱️ CTB';
          this.inspectStatRecast.style.color = (ctbU && ctbU.sealed) ? '#f87171' : (isAct ? '#facc15' : '#38bdf8');
        } else if (unit.fireCooldown > 0) {
          this.inspectStatRecast.textContent = `⚔️ 攻撃CD: ${unit.fireCooldown.toFixed(1)}s`;
          this.inspectStatRecast.style.color = '#f59e0b';
        } else {
          this.inspectStatRecast.textContent = `⚔️ 攻撃CD: READY`;
          this.inspectStatRecast.style.color = '#34d399';
        }
      }
      return;
    }

    // 2. If a deck card is selected for deployment:
    if (this.selectedDeckIndex !== null && this.deckSlots[this.selectedDeckIndex]) {
      const slot = this.deckSlots[this.selectedDeckIndex];
      const uData = UNIT_TYPES[slot.unitId] || {};

      this.unitInspectorBar.classList.add('active-selection');
      if (this.inspectIcon) this.inspectIcon.textContent = uData.emoji || '🚀';
      if (this.inspectName) this.inspectName.textContent = `出撃準備: ${uData.name}`;
      if (this.inspectRole) this.inspectRole.textContent = `コスト: ${uData.cost} ⚡`;
      if (this.inspectSide) {
        this.inspectSide.textContent = '配置待機中';
        this.inspectSide.className = 'inspector-side-tag player';
      }
      if (this.inspectDesc) {
        this.inspectDesc.textContent = `自軍手前側の空きマスをクリックして配置してください（${uData.desc}）`;
      }

      if (this.inspectStatHp) this.inspectStatHp.textContent = `HP: ${uData.hp}`;
      if (this.inspectStatRange) this.inspectStatRange.textContent = `射程: ${uData.range}マス`;
      if (this.inspectStatDir) this.inspectStatDir.textContent = `移動CD: ${(uData.moveCooldown * this.getRecastMultiplier()).toFixed(1)}s`;
      if (this.inspectStatRecast) {
        this.inspectStatRecast.textContent = `再出撃CD: ${(uData.recast * this.getRecastMultiplier()).toFixed(1)}s`;
        this.inspectStatRecast.style.color = '#38bdf8';
      }
      return;
    }

    // 3. Default idle status:
    this.unitInspectorBar.classList.remove('active-selection');
    if (this.inspectIcon) this.inspectIcon.textContent = '⚔️';
    if (this.inspectName) this.inspectName.textContent = '駒を選択してください';
    if (this.inspectRole) this.inspectRole.textContent = this.isBattleActive ? '未選択' : '出撃準備中';
    if (this.inspectSide) {
      this.inspectSide.textContent = this.isBattleActive ? '自軍操作可' : '編成フェーズ';
      this.inspectSide.className = 'inspector-side-tag player';
    }
    if (this.inspectDesc) {
      this.inspectDesc.textContent = '自軍の駒をクリックすると移動・向き変更が可能です（左クリック: ↻順回転 / 右クリック: ↺逆回転）';
    }

    if (this.inspectStatHp) this.inspectStatHp.textContent = `味方駒: ${this.getUnitCount(this.myTeam)}/${this.getMaxUnits()}`;
    if (this.inspectStatRange) this.inspectStatRange.textContent = `エネルギー: ${Math.floor(this.playerEnergy)}/${this.maxEnergy}`;
    if (this.inspectStatDir) this.inspectStatDir.textContent = '視点: 正面3D';
    if (this.inspectStatRecast) {
      this.inspectStatRecast.textContent = `移動: WASD (Shift加速)`;
      this.inspectStatRecast.style.color = '#94a3b8';
    }
  }



































  // ================= Match Setup Modal & P2P Setup =================
  renderCtbDeckPicker() {
    const grid = document.getElementById('ctb-deck-grid');
    const badge = document.getElementById('ctb-deck-count-badge');
    if (!grid || typeof CTB_CARDS_DB === 'undefined') return;
    grid.innerHTML = '';
    CTB_CARDS_DB.forEach((card) => {
      const selected = this.selectedCtbDeck.includes(card.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ctb-deck-card${selected ? ' selected' : ''}`;
      btn.dataset.cardId = card.id;
      btn.innerHTML = `
        <div class="ctb-deck-card-top">
          <span>${card.icon} ${card.nameJa}</span>
          <span class="ctb-deck-card-weight">${card.weightLabel}</span>
        </div>
        <div class="ctb-deck-card-desc">${card.descJa}</div>
      `;
      btn.addEventListener('click', () => {
        sounds.init();
        const idx = this.selectedCtbDeck.indexOf(card.id);
        if (idx >= 0) {
          this.selectedCtbDeck.splice(idx, 1);
        } else if (this.selectedCtbDeck.length < 3) {
          this.selectedCtbDeck.push(card.id);
        } else {
          // Replace oldest selection or inform user max 3
          this.selectedCtbDeck.shift();
          this.selectedCtbDeck.push(card.id);
        }
        sounds.playStep();
        this.renderCtbDeckPicker();
      });
      grid.appendChild(btn);
    });
    const count = this.selectedCtbDeck.length;
    if (badge) {
      badge.textContent = `${count} / 3`;
      badge.classList.toggle('invalid', count !== 3);
    }
    const valid = count === 3;
    if (this.cpuStartBtn) this.cpuStartBtn.disabled = !valid;
    const pvpCreate = document.getElementById('pvp-create-btn');
    if (pvpCreate) pvpCreate.disabled = !valid;
    const pvpJoin = document.getElementById('pvp-join-btn');
    if (pvpJoin) pvpJoin.disabled = !valid;
    if (this.randomMatchBtn) this.randomMatchBtn.disabled = !valid;
  }

  initSetupModal() {
    this.renderCtbDeckPicker();
    this.modeOptCpu.addEventListener('click', () => {
      sounds.init();
      this.modeOptCpu.classList.add('selected');
      this.modeOptPvp.classList.remove('selected');
      this.setupCpuPanel.classList.remove('hidden');
      this.setupPvpPanel.classList.add('hidden');
      this.isPvP = false;
    });

    this.modeOptPvp.addEventListener('click', () => {
      sounds.init();
      this.modeOptPvp.classList.add('selected');
      this.modeOptCpu.classList.remove('selected');
      this.setupPvpPanel.classList.remove('hidden');
      this.setupCpuPanel.classList.add('hidden');
      this.isPvP = true;
    });

    const selectCpuScale = (mode, activeBtn) => {
      sounds.init();
      this.gameMode = mode;
      [this.cpuScaleCtb, this.cpuScale5, this.cpuScale8].forEach(b => {
        if (b) b.classList.toggle('active', b === activeBtn);
      });
      this.cpuStartBtn.textContent = '⏱️ CTBバトル出撃 ➔';
    };

    if (this.cpuScaleCtb) {
      this.cpuScaleCtb.addEventListener('click', () => selectCpuScale('CTB_3V3', this.cpuScaleCtb));
    }
    if (this.cpuScale5) {
      this.cpuScale5.addEventListener('click', () => selectCpuScale('CTB_5V5', this.cpuScale5));
    }
    if (this.cpuScale8) {
      this.cpuScale8.addEventListener('click', () => selectCpuScale('CTB_8V8', this.cpuScale8));
    }

    // CPU Difficulty Selector
    document.querySelectorAll('.diff-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.init();
        document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.cpuDifficulty = btn.getAttribute('data-diff') || 'NORMAL';
        sounds.playStep();
      });
    });

    this.cpuStartBtn.addEventListener('click', () => {
      sounds.init();
      this.isPvP = false;
      this.isHost = true;
      this.myTeam = 'blue';
      this.enemyTeam = 'red';
      this.isFlipped = false;
      this.badgePvp.textContent = `VS CPU (${this.cpuDifficulty})`;
      this.badgePvp.style.color = 'var(--player-blue)';
      this.startModal.classList.add('hidden');
      this.applyGameModeSettings();
      this.startNewGame(false);
    });

    this.pvpTabHost.addEventListener('click', () => {
      sounds.init();
      this.pvpTabHost.classList.add('active');
      this.pvpTabGuest.classList.remove('active');
      this.pvpTabRandom.classList.remove('active');
      this.pvpHostView.classList.remove('hidden');
      this.pvpGuestView.classList.add('hidden');
      this.pvpRandomView.classList.add('hidden');
    });

    this.pvpTabGuest.addEventListener('click', () => {
      sounds.init();
      this.pvpTabGuest.classList.add('active');
      this.pvpTabHost.classList.remove('active');
      this.pvpTabRandom.classList.remove('active');
      this.pvpGuestView.classList.remove('hidden');
      this.pvpHostView.classList.add('hidden');
      this.pvpRandomView.classList.add('hidden');
    });

    this.pvpTabRandom.addEventListener('click', () => {
      sounds.init();
      this.pvpTabRandom.classList.add('active');
      this.pvpTabHost.classList.remove('active');
      this.pvpTabGuest.classList.remove('active');
      this.pvpRandomView.classList.remove('hidden');
      this.pvpHostView.classList.add('hidden');
      this.pvpGuestView.classList.add('hidden');
    });

    // Host Scale Buttons (CTB 3v3 / 5v5 / 8v8)
    const hostScaleBtns = [
      { btn: this.pvpHostScale3, mode: 'CTB_3V3' },
      { btn: this.pvpHostScale5, mode: 'CTB_5V5' },
      { btn: this.pvpHostScale8, mode: 'CTB_8V8' }
    ];
    hostScaleBtns.forEach(({ btn, mode }) => {
      if (!btn) return;
      btn.addEventListener('click', () => {
        sounds.init();
        this.gameMode = mode;
        hostScaleBtns.forEach(item => item.btn?.classList.toggle('active', item.btn === btn));
      });
    });

    // Random Matchmaking Scale Buttons (CTB 3v3 / 5v5 / 8v8)
    const randomScaleBtns = [
      { btn: this.randomScale3, mode: 'CTB_3V3' },
      { btn: this.randomScale5, mode: 'CTB_5V5' },
      { btn: this.randomScale8, mode: 'CTB_8V8' }
    ];
    randomScaleBtns.forEach(({ btn, mode }) => {
      if (!btn) return;
      btn.addEventListener('click', () => {
        sounds.init();
        this.randomMatchMode = mode;
        randomScaleBtns.forEach(item => item.btn?.classList.toggle('active', item.btn === btn));
      });
    });

    if (this.randomMatchBtn) {
      this.randomMatchBtn.addEventListener('click', () => {
        sounds.init();
        this.startRandomMatchmaking();
      });
    }

    if (this.randomCancelBtn) {
      this.randomCancelBtn.addEventListener('click', () => {
        sounds.init();
        this.cancelRandomMatchmaking();
      });
    }

    ['pvp-timer-0', 'pvp-timer-20', 'pvp-timer-40', 'pvp-timer-60'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => {
          sounds.init();
          ['pvp-timer-0', 'pvp-timer-20', 'pvp-timer-40', 'pvp-timer-60'].forEach(bId => {
            document.getElementById(bId)?.classList.remove('active');
          });
          btn.classList.add('active');
          this.draftTimeLimit = parseInt(btn.getAttribute('data-time'), 10);
          sounds.playStep();
        });
      }
    });

    const startMuteBtn = document.getElementById('start-mute-btn');
    if (startMuteBtn) {
      startMuteBtn.addEventListener('click', () => this.toggleMute());
    }

    this._pvpConnectTimer = null;
    this._pvpRemoteDeck = null;
    this._pvpCoreSeeds = null;
    this._rtdbRoomRef = null;
    this._rtdbGuestRef = null;
    this._rtdbActionsRef = null;
    this._rtdbOppConnRef = null;
    this._rtdbSeenKeys = new Set();
    this._rtdbLocalSeq = 0;
    this._rtdbRole = null;
    this.pvpHostStatusEl = document.getElementById('pvp-host-status');
    this.pvpHostCancelBtn = document.getElementById('pvp-host-cancel-btn');
    this.pvpHostWaitTextEl = document.getElementById('pvp-host-wait-text');
    this.pvpGuestStatusEl = document.getElementById('pvp-guest-status');
    this.pvpGuestCancelBtn = document.getElementById('pvp-guest-cancel-btn');

    this.pvpCreateBtn.addEventListener('click', async () => {
      sounds.init();
      await this._cleanupP2P(true);
      this.pvpCreateBtn.disabled = true;
      this.pvpCreateBtn.textContent = '部屋を作成中...';
      this._setPvpStatus('host', 'Firebase中継サーバーへ接続中...', 'info');

      try {
        const db = this._getPvpRtdb();
        if (!db) throw new Error('Firebase Realtime Database SDKが読み込まれていません');
        this._sweepStalePvpRooms(db);

        let code = '';
        let roomRef = null;
        for (let attempt = 0; attempt < 5; attempt++) {
          const candidate = 'hb-' + Math.floor(1000 + Math.random() * 9000);
          const ref = db.ref(`hex_bastion_rooms/${candidate}`);
          const snap = await ref.once('value');
          if (!snap.exists()) {
            code = candidate;
            roomRef = ref;
            break;
          }
        }
        if (!roomRef) throw new Error('空き部屋コードの確保に失敗しました。再試行してください。');

        const coreSeeds = {
          ally: this.ctbEngine._pickRandomCoreBuffId(),
          enemy: this.ctbEngine._pickRandomCoreBuffId()
        };
        const initialRoom = {
          code,
          status: 'waiting',
          createdAt: firebase.database.ServerValue.TIMESTAMP,
          mode: this.gameMode,
          coreSeeds,
          host: {
            connected: true,
            rate: this.myRate,
            deck: [...this.selectedCtbDeck]
          },
          guest: null
        };
        await roomRef.set(initialRoom);
        roomRef.onDisconnect().remove();

        this._rtdbRoomRef = roomRef;
        this._rtdbRole = 'host';
        this.isHost = true;
        this.myTeam = 'blue';
        this.enemyTeam = 'red';
        this.isFlipped = false;
        this.hostCodeVal.value = code;
        this.hostRoomInfo.classList.remove('hidden');
        this.pvpCreateBtn.textContent = '部屋を作成しました';
        this._setPvpStatus('host', '部屋作成済み・相手の参加待ち', 'success');
        if (this.pvpHostWaitTextEl) this.pvpHostWaitTextEl.textContent = 'Firebase待機中・相手の接続を待機中...';

        this._rtdbGuestRef = roomRef.child('guest');
        this._rtdbGuestRef.on('value', (snap) => {
          const g = snap.val();
          if (g && g.connected) {
            if (this._rtdbGuestRef) {
              this._rtdbGuestRef.off();
              this._rtdbGuestRef = null;
            }
            this._setPvpStatus('host', '✅ 相手が参加しました！対戦開始...', 'success');
            roomRef.once('value').then((fullSnap) => {
              const roomData = fullSnap.val() || initialRoom;
              this.setupRtdbMatch(roomRef, true, roomData);
            });
          }
        });
      } catch (e) {
        await this._cleanupP2P(false);
        this._setPvpStatus('host', `❌ 部屋作成失敗: ${e?.message || e}`, 'error');
        this.pvpCreateBtn.disabled = false;
        this.pvpCreateBtn.textContent = '部屋を作成し合言葉を発行';
      }
    });

    if (this.pvpHostCancelBtn) {
      this.pvpHostCancelBtn.addEventListener('click', async () => {
        sounds.init();
        await this._cleanupP2P(true);
        this.hostRoomInfo.classList.add('hidden');
        this.pvpCreateBtn.disabled = false;
        this.pvpCreateBtn.textContent = '部屋を作成し合言葉を発行';
        this._setPvpStatus('host', '部屋をキャンセルしました。', 'info');
      });
    }

    this.copyHostCodeBtn.addEventListener('click', () => {
      sounds.init();
      this.hostCodeVal.select();
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(this.hostCodeVal.value);
      this._setPvpStatus('host', `合言葉「${this.hostCodeVal.value}」をコピーしました。相手に共有してください。`, 'success');
    });

    this.guestJoinBtn.addEventListener('click', async () => {
      sounds.init();
      const code = this.guestCodeVal.value.trim().toLowerCase();
      if (!code) {
        this._setPvpStatus('guest', '⚠️ 合言葉を入力してください（例: hb-1234）', 'error');
        return;
      }

      await this._cleanupP2P(false);
      this.guestJoinBtn.disabled = true;
      this.guestJoinBtn.textContent = '接続中...';
      if (this.pvpGuestCancelBtn) this.pvpGuestCancelBtn.classList.remove('hidden');
      this._setPvpStatus('guest', `部屋「${code}」を確認中...`, 'info');

      let cancelledByTimeout = false;
      this._pvpConnectTimer = setTimeout(() => {
        cancelledByTimeout = true;
        this._cleanupP2P(false);
        this._setPvpStatus('guest', `⏱️ 接続タイムアウト（20秒）。通信環境を確認して再試行してください。`, 'error');
        this.guestJoinBtn.disabled = false;
        this.guestJoinBtn.textContent = '再試行する';
        if (this.pvpGuestCancelBtn) this.pvpGuestCancelBtn.classList.add('hidden');
      }, 20000);

      try {
        const db = this._getPvpRtdb();
        if (!db) throw new Error('Firebase Realtime Database SDKが読み込まれていません');

        const roomRef = db.ref(`hex_bastion_rooms/${code}`);
        const snap = await roomRef.once('value');
        if (cancelledByTimeout) return;

        if (!snap.exists()) {
          throw new Error(`指定された合言葉「${code}」の部屋が見つかりません（未作成または終了済み）。`);
        }
        const cur = snap.val();
        if (cur.status === 'ended') {
          throw new Error(`部屋「${code}」は既に対戦終了しています。`);
        }
        if (cur.status === 'playing' || (cur.guest && cur.guest.connected)) {
          throw new Error(`部屋「${code}」は既に満員（2人参加済み）です。`);
        }

        const txResult = await roomRef.child('guest').transaction((guest) => {
          if (guest && guest.connected) {
            return; // abort: already occupied
          }
          return {
            connected: true,
            rate: this.myRate,
            deck: [...this.selectedCtbDeck]
          };
        });

        if (cancelledByTimeout) return;
        if (!txResult.committed) {
          throw new Error(`部屋「${code}」は既に満員（2人参加済み）です。`);
        }

        await roomRef.child('status').set('playing');
        const fullRoomSnap = await roomRef.once('value');
        if (this._pvpConnectTimer) { clearTimeout(this._pvpConnectTimer); this._pvpConnectTimer = null; }
        this._setPvpStatus('guest', '✅ 接続確立！対戦を開始します...', 'success');
        if (this.pvpGuestCancelBtn) this.pvpGuestCancelBtn.classList.add('hidden');
        this.setupRtdbMatch(roomRef, false, fullRoomSnap.val());
      } catch (e) {
        if (cancelledByTimeout) return;
        if (this._pvpConnectTimer) { clearTimeout(this._pvpConnectTimer); this._pvpConnectTimer = null; }
        await this._cleanupP2P(false);
        this._setPvpStatus('guest', `❌ ${e?.message || e}`, 'error');
        this.guestJoinBtn.disabled = false;
        this.guestJoinBtn.textContent = '再試行する';
        if (this.pvpGuestCancelBtn) this.pvpGuestCancelBtn.classList.add('hidden');
      }
    });

    if (this.pvpGuestCancelBtn) {
      this.pvpGuestCancelBtn.addEventListener('click', async () => {
        sounds.init();
        await this._cleanupP2P(false);
        this.guestJoinBtn.disabled = false;
        this.guestJoinBtn.textContent = '参加する';
        this.pvpGuestCancelBtn.classList.add('hidden');
        this._setPvpStatus('guest', '接続をキャンセルしました。', 'info');
      });
    }

    // Start Page Quick Manual Buttons
    const startOpenHelpBtn = document.getElementById('start-open-help-btn');
    if (startOpenHelpBtn) {
      startOpenHelpBtn.addEventListener('click', () => {
        sounds.init();
        this.helpModal.classList.remove('hidden');
      });
    }

    const startOpenCardsBtn = document.getElementById('start-open-cards-btn');
    if (startOpenCardsBtn) {
      startOpenCardsBtn.addEventListener('click', () => {
        sounds.init();
        this.cardArchiveModal.classList.remove('hidden');
      });
    }

    const briefingOpenCardsBtn = document.getElementById('briefing-open-cards-btn');
    if (briefingOpenCardsBtn) {
      briefingOpenCardsBtn.addEventListener('click', () => {
        sounds.init();
        this.cardArchiveModal.classList.remove('hidden');
      });
    }
  }

  // ================= Serverless Random Matchmaking (Firebase RTDB) =================
  async startRandomMatchmaking() {
    if (this.isRandomMatching) return;
    this.isRandomMatching = true;
    this.gameMode = this.randomMatchMode;
    this.draftTimeLimit = 60;
    if (this.randomMatchBtn) this.randomMatchBtn.classList.add('hidden');
    if (this.randomMatchSearching) this.randomMatchSearching.classList.remove('hidden');
    if (this.searchingStatusText) this.searchingStatusText.textContent = 'Firebase中継で対戦相手を検索中...';
    if (this.searchingSubText) {
      const label = this.randomMatchMode === 'CTB_8V8' ? '8vs8 (CTB)' : (this.randomMatchMode === 'CTB_5V5' ? '5vs5 (CTB)' : '3vs3 (CTB)');
      this.searchingSubText.textContent = `${label} の待機部屋を探しています`;
    }

    try {
      const db = this._getPvpRtdb();
      if (!db) throw new Error('Firebase SDK未読込');
      const snap = await db.ref('hex_bastion_rooms').orderByChild('status').equalTo('waiting').limitToFirst(10).once('value');
      if (!this.isRandomMatching) return;

      let joined = false;
      if (snap.exists()) {
        const rooms = snap.val() || {};
        for (const [key, rm] of Object.entries(rooms)) {
          if (rm && rm.mode === this.randomMatchMode && !(rm.guest && rm.guest.connected)) {
            const roomRef = db.ref(`hex_bastion_rooms/${key}`);
            const tx = await roomRef.child('guest').transaction((guest) => {
              if (guest && guest.connected) return;
              return { connected: true, rate: this.myRate, deck: [...this.selectedCtbDeck] };
            });
            if (tx.committed) {
              await roomRef.child('status').set('playing');
              const fullSnap = await roomRef.once('value');
              joined = true;
              this.onMatchFound();
              this.setupRtdbMatch(roomRef, false, fullSnap.val());
              break;
            }
          }
        }
      }

      if (!joined && this.isRandomMatching) {
        const code = 'hb-' + Math.floor(1000 + Math.random() * 9000);
        const roomRef = db.ref(`hex_bastion_rooms/${code}`);
        const coreSeeds = {
          ally: this.ctbEngine._pickRandomCoreBuffId(),
          enemy: this.ctbEngine._pickRandomCoreBuffId()
        };
        const initialRoom = {
          code,
          status: 'waiting',
          createdAt: firebase.database.ServerValue.TIMESTAMP,
          mode: this.randomMatchMode,
          coreSeeds,
          host: { connected: true, rate: this.myRate, deck: [...this.selectedCtbDeck] },
          guest: null
        };
        await roomRef.set(initialRoom);
        roomRef.onDisconnect().remove();
        this._rtdbRoomRef = roomRef;
        this._rtdbRole = 'host';
        if (this.searchingStatusText) this.searchingStatusText.textContent = `対戦待機室を作成 (${code})`;
        if (this.searchingSubText) this.searchingSubText.textContent = '相手の参加を待っています...';

        this._rtdbGuestRef = roomRef.child('guest');
        this._rtdbGuestRef.on('value', (gSnap) => {
          const g = gSnap.val();
          if (g && g.connected && this.isRandomMatching) {
            if (this._rtdbGuestRef) { this._rtdbGuestRef.off(); this._rtdbGuestRef = null; }
            this.onMatchFound();
            roomRef.once('value').then((fullSnap) => {
              this.setupRtdbMatch(roomRef, true, fullSnap.val() || initialRoom);
            });
          }
        });
      }
    } catch (e) {
      if (this.searchingStatusText) this.searchingStatusText.textContent = `検索エラー: ${e?.message || e}`;
    }
  }

  onMatchFound() {
    this.isRandomMatching = false;
    if (this.randomMatchTimeout) {
      clearTimeout(this.randomMatchTimeout);
      this.randomMatchTimeout = null;
    }
    if (this.probePeer) {
      try { this.probePeer.destroy(); } catch(e){}
      this.probePeer = null;
    }
    this.draftTimeLimit = 60; // Draft time fixed at 60s for random matchmaking
    if (this.randomMatchSearching) this.randomMatchSearching.classList.add('hidden');
    if (this.randomMatchBtn) this.randomMatchBtn.classList.remove('hidden');
    sounds.playAlert();
  }

  async cancelRandomMatchmaking() {
    this.isRandomMatching = false;
    if (this.randomMatchTimeout) {
      clearTimeout(this.randomMatchTimeout);
      this.randomMatchTimeout = null;
    }
    await this._cleanupP2P(true);
    if (this.randomMatchSearching) this.randomMatchSearching.classList.add('hidden');
    if (this.randomMatchBtn) this.randomMatchBtn.classList.remove('hidden');
    sounds.playStep();
  }

  _getPvpRtdb() {
    if (typeof firebase === 'undefined' || !firebase.database) return null;
    const appName = 'hex-bastion-pvp';
    let app = firebase.apps.find((a) => a.name === appName);
    if (!app) {
      app = firebase.initializeApp({
        apiKey: 'AIzaSyDbA7V347WQurxLtBJF_eaci0OeG3Ly_bI',
        authDomain: 'hex-bastion-pvp-2026.firebaseapp.com',
        databaseURL: 'https://hex-bastion-pvp-2026-default-rtdb.asia-southeast1.firebasedatabase.app',
        projectId: 'hex-bastion-pvp-2026',
        storageBucket: 'hex-bastion-pvp-2026.firebasestorage.app',
        messagingSenderId: '666313523906',
        appId: '1:666313523906:web:2458ec6494ffb153f0b15b'
      }, appName);
    }
    return app.database();
  }

  async _sweepStalePvpRooms(db) {
    try {
      const cutoff = Date.now() - 3600000;
      const snap = await db.ref('hex_bastion_rooms').orderByChild('createdAt').endAt(cutoff).limitToFirst(10).once('value');
      if (!snap.exists()) return;
      const updates = {};
      snap.forEach((child) => { updates[child.key] = null; });
      await db.ref('hex_bastion_rooms').update(updates);
    } catch (e) { /* best-effort cleanup */ }
  }

  async _cleanupP2P(removeIfHost = false) {
    if (this._pvpConnectTimer) {
      clearTimeout(this._pvpConnectTimer);
      this._pvpConnectTimer = null;
    }
    if (this._rtdbGuestRef) {
      try { this._rtdbGuestRef.off(); } catch (e) {}
      this._rtdbGuestRef = null;
    }
    if (this._rtdbActionsRef) {
      try { this._rtdbActionsRef.off(); } catch (e) {}
      this._rtdbActionsRef = null;
    }
    if (this._rtdbOppConnRef) {
      try { this._rtdbOppConnRef.off(); } catch (e) {}
      this._rtdbOppConnRef = null;
    }
    if (this._rtdbRoomRef) {
      try {
        await this._rtdbRoomRef.onDisconnect().cancel();
        if (this._rtdbRole) {
          await this._rtdbRoomRef.child(`${this._rtdbRole}/connected`).onDisconnect().cancel();
        }
        if (removeIfHost && this._rtdbRole === 'host') {
          await this._rtdbRoomRef.remove();
        }
      } catch (e) {}
      this._rtdbRoomRef = null;
    }
    this._rtdbSeenKeys = new Set();
    this._rtdbLocalSeq = 0;
    this._rtdbRole = null;
  }

  _setPvpStatus(role, text, kind = 'info') {
    const el = role === 'host' ? this.pvpHostStatusEl : this.pvpGuestStatusEl;
    if (!el) return;
    el.textContent = text;
    el.className = `pvp-status-msg${kind === 'error' ? ' error' : (kind === 'success' ? ' success' : '')}`;
    el.classList.remove('hidden');
  }

  setupRtdbMatch(roomRef, isHost, roomData) {
    this._rtdbRoomRef = roomRef;
    this._rtdbRole = isHost ? 'host' : 'guest';
    this._rtdbSeenKeys = new Set();
    this._rtdbLocalSeq = 0;

    this.isPvP = true;
    this.isHost = isHost;
    this.myTeam = isHost ? 'blue' : 'red';
    this.enemyTeam = isHost ? 'red' : 'blue';
    this.isFlipped = !isHost;

    this.badgePvp.textContent = 'ONLINE PVP';
    this.badgePvp.style.color = '#34d399';
    this.startModal.classList.add('hidden');

    if (roomData.mode) this.gameMode = roomData.mode;
    this.enemyRate = isHost ? (roomData.guest?.rate || 100) : (roomData.host?.rate || 100);
    this._pvpRemoteDeck = isHost ? (roomData.guest?.deck || null) : (roomData.host?.deck || null);
    this._pvpCoreSeeds = roomData.coreSeeds || null;

    // Replace waiting-room onDisconnect with per-player presence onDisconnect
    roomRef.onDisconnect().cancel().catch(() => {});
    const myConnRef = roomRef.child(`${this._rtdbRole}/connected`);
    myConnRef.set(true);
    myConnRef.onDisconnect().set(false);

    const oppRole = isHost ? 'guest' : 'host';
    this._rtdbOppConnRef = roomRef.child(`${oppRole}/connected`);
    this._rtdbOppConnRef.on('value', (snap) => {
      if (snap.val() === false && this.isPvP && !this.isGameOver) {
        this.isPvP = false;
        this.badgePvp.textContent = '対戦相手が切断';
        this.badgePvp.style.color = '#f87171';
        if (this.actionTextEl) {
          this.actionTextEl.textContent = '⚠️ 対戦相手が切断しました。';
          this.actionTextEl.style.color = '#f87171';
        }
        alert('対戦相手が切断しました。');
      }
    });

    this._rtdbActionsRef = roomRef.child('actions');
    this._rtdbActionsRef.on('child_added', (snap) => {
      const key = snap.key;
      const val = snap.val();
      if (!val || this._rtdbSeenKeys.has(key)) return;
      this._rtdbSeenKeys.add(key);
      if (val.sender === this._rtdbRole) return;
      if (val.payload) this.handleP2PData(val.payload);
    });

    this.applyGameModeSettings();
    this.startNewGame(false);
  }

  applyGameModeSettings() {
    const stageId = this.getCtbStageId();
    if (stageId === 'ARENA_5V5') this.badgeMode.textContent = 'CTB 5v5';
    else if (stageId === 'GRAND_8V8') this.badgeMode.textContent = 'CTB 8v8';
    else this.badgeMode.textContent = 'CTB 3v3';

    this.cameraPanOffset.set(0, 0);
    this.cameraRadius = this.getDefaultCameraRadius();
    this.initCanvas();
    this.updateCameraPosition();
  }

  sendP2P(data) {
    if (!this.isPvP || !this._rtdbRoomRef || !this._rtdbRole) return;
    this._rtdbLocalSeq += 1;
    this._rtdbRoomRef.child('actions').push({
      seq: this._rtdbLocalSeq,
      sender: this._rtdbRole,
      payload: data
    }).catch(() => {});
  }

  handleP2PData(data) {
    switch (data.type) {
      case 'HANDSHAKE_GUEST':
        this.enemyRate = data.rate || 100;
        this.enemyCards = data.cards || [];
        if (Array.isArray(data.guestDeck) && data.guestDeck.length === 3 && this.isCtbMode() && this.ctbEngine) {
          this.ctbEngine.cardsByTeam.enemy = data.guestDeck.map((id) => {
            const def = CTB_CARDS_DB.find((c) => c.id === id) || CTB_CARDS_DB[0];
            return { ...def, instanceId: `ctb_enemy_${def.id}`, used: false };
          });
          this.ctbUpdateHud();
        } else {
          this.updateEnemyCardsUI();
        }
        break;
      case 'HANDSHAKE':
        this.startModal.classList.add('hidden'); // Double ensure startModal is closed on guest!
        if (data.draftTimer !== undefined) {
          this.draftTimeLimit = data.draftTimer;
        }
        this._pvpRemoteDeck = Array.isArray(data.hostDeck) ? data.hostDeck : null;
        this._pvpCoreSeeds = data.coreSeeds || null;
        if (data.mode) {
          this.gameMode = data.mode;
          this.applyGameModeSettings();
          this.startNewGame(false);
        }
        this.enemyRate = data.rate || 100;
        this.enemyCards = data.cards || [];
        this.updateEnemyCardsUI();
        break;
      case 'DRAFT_READY':
        this.enemyDraftReady = true;
        if (data.draftedUnits && Array.isArray(data.draftedUnits)) {
          this.enemyDraftUnitIds = data.draftedUnits;
        }
        if (this.myDraftReady) {
          if (this.draftTimerInterval) clearInterval(this.draftTimerInterval);
          this.startCountdownSequence(true);
        } else {
          if (this.draftTimerBadge) {
            this.draftTimerBadge.textContent = '⏱️ 相手準備完了！(決定で即開始)';
            this.draftTimerBadge.style.color = '#34d399';
          }
        }
        break;
      case 'START_BATTLE':
        this.startCountdownSequence(false);
        break;
      case 'DEPLOY':
        this.spawnUnit(data.q, data.r, data.unitId, data.owner, data.dir);
        break;
      case 'MOVE':
        const unit = this.units.get(data.unitKey);
        if (unit) this.executeUnitMove(unit, data.targetKey, false);
        break;
      case 'ROTATE':
        const rUnit = this.units.get(data.unitKey);
        if (rUnit) {
          rUnit.direction = data.newDir;
          this.checkReversals(rUnit);
          sounds.playDeploy();
        }
        break;
      case 'CARD_USE':
        this.notifyCardUsedByEnemy(data.card);
        this.applyEnemyCardEffect(data.card, data.targetKey);
        break;
      case 'DAMAGE_CORE':
        this.applyDamageToCore(data.target, data.amount, false);
        break;
      case 'DAMAGE_UNIT':
        const dmgUnit = this.units.get(data.unitKey);
        if (dmgUnit) {
          const attacker = data.attackerKey ? this.units.get(data.attackerKey) : null;
          this.applyDamageToUnit(dmgUnit, data.amount, attacker, false);
        }
        break;
      case 'DESTROY_UNIT':
        const destUnit = this.units.get(data.unitKey);
        if (destUnit) {
          this.destroyUnit(destUnit, false);
        }
        break;
      case 'CTB_ACTION':
        this.ctbApplyRemoteAction(data);
        break;
    }
  }

  notifyCardUsedByEnemy(card) {
    sounds.playAlert();
    this.cardAlertBannerEl.textContent = `相手が【${card.name}】を発動！`;
    this.cardAlertBannerEl.classList.remove('hidden');
    this.cardAlertBannerEl.style.animation = 'none';
    this.cardAlertBannerEl.offsetHeight;
    this.cardAlertBannerEl.style.animation = null;
  }

  applyEnemyCardEffect(card, targetKey) {
    if (card.id === 'STEALTH') {
      this.enemyStealthTimer = 10;
    } else if (card.id === 'INVINCIBLE') {
      const u = this.units.get(targetKey);
      if (u) u.invincibleTimer = 10;
    } else if (card.id === 'MIND_DISRUPT') {
      this.reshuffleMyUnspentCards();
    } else if (card.id === 'SCAFFOLD') {
      const cell = this.grid.get(targetKey);
      if (cell) {
        cell.terrain = TERRAIN.HIGH_GROUND;
        this.build3DGrid();
      }
    } else if (card.id === 'ENERGY_SURGE') {
      const u = this.units.get(targetKey);
      if (u) {
        const oldMax = u.maxHp;
        u.maxHp = Math.max(oldMax + 1, Math.round(u.maxHp * 1.3));
        const hpGain = u.maxHp - oldMax;
        u.hp = Math.min(u.maxHp, u.hp + hpGain);
        const group = this.unit3DMeshes.get(u.key);
        if (group) this.refreshBillboardBadge(group, u);
      }
    } else if (card.id === 'OVERCHARGE') {
      const u = this.units.get(targetKey);
      if (u) u.range += 2;
    } else if (card.id === 'ANTIHACK') {
      const u = this.units.get(targetKey);
      if (u) u.shield = (u.shield || 0) + 1;
    }
  }



































  // ================= Map Generation =================
  generateSymmetricalMap() {
    this.grid.clear();
    this.units.clear();
    this.selectedBoardUnitKey = null;
    this.validMoveHexes = [];

    if (this.isCtbMode()) {
      const stageId = this.getCtbStageId();
      const stage = CTB_STAGES[stageId] || (this.ctbEngine ? this.ctbEngine.stage : CTB_STAGES.STANDARD_3V3);
      if (this.ctbEngine) this.ctbEngine.stage = stage;
      const qBound = stage.qBound || 3;
      const rBound = stage.rBound || 4;
      for (let q = -qBound; q <= qBound; q++) {
        for (let r = -rBound; r <= rBound; r++) {
          const s = -q - r;
          const key = `${q},${r}`;
          let terrain = TERRAIN.EMPTY;
          if (q === stage.allyCore.q && r === stage.allyCore.r) terrain = TERRAIN.CORE_BOTTOM;
          else if (q === stage.enemyCore.q && r === stage.enemyCore.r) terrain = TERRAIN.CORE_TOP;
          this.grid.set(key, { q, r, s, terrain, gimmick: null, owner: null, topY: 0.5 });
        }
      }
      (stage.highGrounds || []).forEach(c => {
        const cell = this.grid.get(`${c.q},${c.r}`);
        if (cell && cell.terrain === TERRAIN.EMPTY) {
          cell.terrain = TERRAIN.HIGH_GROUND;
          cell.gimmick = 'HIGH_GROUND';
        }
      });
      (stage.obstacles || []).forEach(c => {
        const cell = this.grid.get(`${c.q},${c.r}`);
        if (cell && cell.terrain === TERRAIN.EMPTY) {
          cell.terrain = TERRAIN.OBSTACLE;
          cell.gimmick = 'OBSTACLE';
        }
      });
      (stage.boostPads || []).forEach(c => {
        const cell = this.grid.get(`${c.q},${c.r}`);
        if (cell && cell.terrain === TERRAIN.EMPTY) {
          cell.gimmick = 'BOOST_PAD';
        }
      });
      this.build3DGrid();
      return;
    }

    const isTactical = (this.gameMode === 'TACTICAL');
    const qBound = isTactical ? 4 : 3;
    const rBound = isTactical ? 7 : 5;

    for (let q = -qBound; q <= qBound; q++) {
      for (let r = -rBound; r <= rBound; r++) {
        const s = -q - r;
        const key = `${q},${r}`;
        let terrain = TERRAIN.EMPTY;

        if (q === 0 && r === rBound) terrain = TERRAIN.CORE_BOTTOM;
        else if (q === 0 && r === -rBound) terrain = TERRAIN.CORE_TOP;

        this.grid.set(key, { q, r, s, terrain, owner: null, topY: 0.5 });
      }
    }

    // High Grounds (CLIFF: Towers high above the field)
    const highGroundCoords = [
      { q: 0, r: 0 },
      { q: -2, r: -2 }, { q: 2, r: 2 },
      { q: 2, r: -2 }, { q: -2, r: 2 }
    ];
    if (isTactical) {
      highGroundCoords.push({ q: -1, r: -4 }, { q: 1, r: 4 });
      highGroundCoords.push({ q: 1, r: -4 }, { q: -1, r: 4 });
    }
    highGroundCoords.forEach(coord => {
      const cell = this.grid.get(cubeKey(coord));
      if (cell && cell.terrain === TERRAIN.EMPTY) cell.terrain = TERRAIN.HIGH_GROUND;
    });

    // Obstacles (Keep center columns q=0 open for frontline clashes)
    const obstacleCoords = [
      { q: -1, r: 0 }, { q: 1, r: 0 }
    ];
    if (isTactical) {
      obstacleCoords.push({ q: -3, r: -3 }, { q: 3, r: 3 });
      obstacleCoords.push({ q: 3, r: -3 }, { q: -3, r: 3 });
    }
    obstacleCoords.forEach(coord => {
      const cell = this.grid.get(cubeKey(coord));
      if (cell && cell.terrain === TERRAIN.EMPTY) cell.terrain = TERRAIN.OBSTACLE;
    });

    // ================= PATTERN A: EXACTLY 2 FIXED INITIAL UNITS =================
    const botTeam = this.isHost ? 'blue' : 'red';
    const topTeam = this.isHost ? 'red' : 'blue';

    // Vanguard Tank at front (r=2), Arrow support directly behind (r=3) - tightly connected formation
    this.spawnUnit(0, 2, 'TANK', botTeam, 0, false);
    this.spawnUnit(0, 3, 'ARROW', botTeam, 0, false);

    this.spawnUnit(0, -2, 'TANK', topTeam, 3, false);
    this.spawnUnit(0, -3, 'ARROW', topTeam, 3, false);

    this.updateUnitCountUI();
    this.build3DGrid();
  }

  // ================= DRAFT DEPLOYMENT =================
  getDraftNeedCount() {
    return this.gameMode === 'TACTICAL' ? 6 : 3;
  }

  deployDraftedUnits() {
    if (this.draftDeployed) return;
    this.draftDeployed = true;

    const botTeam = this.isHost ? 'blue' : 'red';
    const topTeam = this.isHost ? 'red' : 'blue';
    const maxTarget = this.getMaxUnits();
    const allUnitKeys = Object.keys(UNIT_TYPES);

    const needCount = this.getDraftNeedCount();
    while (this.selectedDraftUnitIds.length < needCount) {
      const pick = allUnitKeys[Math.floor(Math.random() * allUnitKeys.length)];
      this.selectedDraftUnitIds.push(pick);
    }

    // Formation Priority: Keep entire army cohesive in front/mid ranks (r=2, 3, then 4)
    // Avoid spawning in the distant backfield (r >= 5) so front-line units are never isolated!
    const getFormationPriority = (cell, isBot) => {
      const r = isBot ? cell.r : -cell.r;
      // Tier 1: Row 2 and Row 3 (front battle line & direct wing support)
      if (r === 2 || r === 3) return 1;
      // Tier 2: Row 4 (close reserve guard)
      if (r === 4) return 2;
      // Tier 3: Row 1 (forward vanguard edge)
      if (r === 1) return 3;
      // Tier 4: Backfield near core (fallback only if front rows full)
      return 10 + r;
    };

    const ownEligibleHexes = [];
    this.grid.forEach(cell => {
      if (cell.r > 0 && cell.terrain !== TERRAIN.OBSTACLE && cell.terrain !== TERRAIN.CORE_BOTTOM) {
        if (!this.units.has(`${cell.q},${cell.r}`)) {
          ownEligibleHexes.push(cell);
        }
      }
    });
    ownEligibleHexes.sort((a, b) => {
      const pA = getFormationPriority(a, true);
      const pB = getFormationPriority(b, true);
      if (pA !== pB) return pA - pB;
      return 0.5 - Math.random();
    });

    for (let i = 0; i < needCount; i++) {
      const uid = this.selectedDraftUnitIds[i];
      if (ownEligibleHexes[i]) {
        this.spawnUnit(ownEligibleHexes[i].q, ownEligibleHexes[i].r, uid, botTeam, 0, false);
      }
    }

    const enemyDraftIds = [];
    for (let i = 0; i < needCount; i++) {
      enemyDraftIds.push(allUnitKeys[Math.floor(Math.random() * allUnitKeys.length)]);
    }

    const enemyEligibleHexes = [];
    this.grid.forEach(cell => {
      if (cell.r < 0 && cell.terrain !== TERRAIN.OBSTACLE && cell.terrain !== TERRAIN.CORE_TOP) {
        if (!this.units.has(`${cell.q},${cell.r}`)) {
          enemyEligibleHexes.push(cell);
        }
      }
    });
    enemyEligibleHexes.sort((a, b) => {
      const pA = getFormationPriority(a, false);
      const pB = getFormationPriority(b, false);
      if (pA !== pB) return pA - pB;
      return 0.5 - Math.random();
    });

    for (let i = 0; i < needCount; i++) {
      const uid = enemyDraftIds[i];
      if (enemyEligibleHexes[i]) {
        this.spawnUnit(enemyEligibleHexes[i].q, enemyEligibleHexes[i].r, uid, topTeam, 3, false);
      }
    }

    // Safety fallback
    let pCount = this.getUnitCount(botTeam);
    let pIndex = 0;
    while (pCount < maxTarget && pIndex < ownEligibleHexes.length) {
      const cell = ownEligibleHexes[pIndex++];
      if (cell && !this.units.has(`${cell.q},${cell.r}`)) {
        const uid = allUnitKeys[Math.floor(Math.random() * allUnitKeys.length)];
        this.spawnUnit(cell.q, cell.r, uid, botTeam, 0, false);
        pCount++;
      }
    }

    let eCount = this.getUnitCount(topTeam);
    let eIndex = 0;
    while (eCount < maxTarget && eIndex < enemyEligibleHexes.length) {
      const cell = enemyEligibleHexes[eIndex++];
      if (cell && !this.units.has(`${cell.q},${cell.r}`)) {
        const uid = allUnitKeys[Math.floor(Math.random() * allUnitKeys.length)];
        this.spawnUnit(cell.q, cell.r, uid, topTeam, 3, false);
        eCount++;
      }
    }

    this.updateUnitCountUI();
    this.updateUnitInspector();
  }

  getUnitCount(team) {
    let count = 0;
    this.units.forEach(u => {
      if (u.owner === team) count++;
    });
    return count;
  }

  updateUnitCountUI() {
    const max = this.getMaxUnits();
    const pCount = this.getUnitCount(this.myTeam);
    const eCount = this.getUnitCount(this.enemyTeam);
    this.playerUnitCountEl.textContent = `${pCount}/${max}`;
    this.enemyUnitCountEl.textContent = `${eCount}/${max}`;
  }

  // ================= Unit Spawning =================
  spawnUnit(q, r, unitId, owner, dirIndex = null, checkReversal = true) {
    const key = `${q},${r}`;
    const cell = this.grid.get(key);
    if (!cell || cell.terrain === TERRAIN.OBSTACLE) return false;
    if (this.units.has(key)) return false;

    const data = UNIT_TYPES[unitId];
    if (!data) return false;

    const defaultDir = (owner === (this.isHost ? 'blue' : 'red')) ? 0 : 3;
    const direction = dirIndex !== null ? dirIndex : defaultDir;

    const isHighGround = cell.terrain === TERRAIN.HIGH_GROUND;
    const bonusRange = isHighGround ? 1 : 0;
    const pos = this.hexToPixel(q, r);
    const mult = this.getRecastMultiplier();

    const unit = {
      q, r, s: -q - r,
      key,
      id: unitId,
      name: data.name,
      emoji: data.emoji,
      owner,
      direction,
      range: data.range + bonusRange,
      hp: data.hp,
      maxHp: data.hp,
      shield: data.shield || 0,
      invincibleTimer: 0,
      fireCooldown: 0.5 * mult,
      fireRate: data.fireRate * mult,
      moveCooldown: 1.0 * mult,
      moveCooldownMax: data.moveCooldown * mult,
      isHighGround,
      antiHack: isHighGround,
      highGroundFatigueTimer: 0,
      isMoving: false,
      renderPos: { x: pos.x, y: pos.y },
      targetPos: { x: pos.x, y: pos.y },
      moveProgress: 1.0
    };

    this.units.set(key, unit);
    cell.owner = owner;

    if (checkReversal) {
      this.checkReversals(unit);
    }

    sounds.playDeploy();
    this.createDeployParticles(pos, owner === this.myTeam ? '#00e5ff' : '#ff3366');
    this.updateUnitCountUI();

    if (this.isPvP && owner === this.myTeam) {
      this.sendP2P({ type: 'DEPLOY', q, r, unitId, owner, dir: direction });
    }
    return true;
  }



































  // ================= 3D HEX PILLARS GENERATION (TRUE ELEVATION) =================
  build3DGrid() {
    if (!this.scene || !window.THREE) return;

    this.hexPillarMeshes.forEach(mesh => {
      this.scene.remove(mesh);
      if (mesh.geometry) mesh.geometry.dispose();
    });
    this.hexPillarMeshes.clear();
    this.hexPillarInteractiveList = [];

    if (this.crystalCores.blue) {
      this.scene.remove(this.crystalCores.blue);
      this.crystalCores.blue = null;
    }
    if (this.crystalCores.red) {
      this.scene.remove(this.crystalCores.red);
      this.crystalCores.red = null;
    }
    if (this.coreRipples && this.coreRipples.length > 0) {
      this.coreRipples.forEach(rp => {
        this.scene.remove(rp.mesh);
        if (rp.mesh.geometry) rp.mesh.geometry.dispose();
        if (rp.mesh.material) rp.mesh.material.dispose();
      });
      this.coreRipples = [];
    }

    const hexR = this.getHexRadius3D();

    this.grid.forEach(cell => {
      const { x, z } = this.hexToWorld3D(cell.q, cell.r);
      let topY = 0.3;      // Normal ground top level
      let height = 0.6;
      let topColor = cell.r >= 2 ? 0x0c1f3d : (cell.r <= -2 ? 0x1d1128 : 0x111c36);
      let emissiveColor = cell.r >= 2 ? 0x00264d : (cell.r <= -2 ? 0x2a0818 : 0x001b36);
      let edgeColor = cell.r >= 2 ? 0x1d4ed8 : (cell.r <= -2 ? 0x881337 : 0x2563eb);
      if (cell.gimmick === 'BOOST_PAD') {
        edgeColor = 0xc084fc;
      }
      let isInteractive = true;

      if (cell.terrain === TERRAIN.HIGH_GROUND) {
        topY = 0.85;        // Elevated High Ground: +0.55 higher than ground, clear step without blocking view
        height = 1.15;
        topColor = 0x0b3b60;
        emissiveColor = 0x0369a1;
        edgeColor = 0xfbbf24;
      } else if (cell.terrain === TERRAIN.OBSTACLE) {
        topY = 1.25;        // Compact Barrier Monolith: +0.95 higher, clearly distinct obstacle without obscuring behind
        height = 1.55;
        topColor = 0x221338;
        emissiveColor = 0x4a044e;
        edgeColor = 0xa855f7;
        isInteractive = false;
      } else if (cell.terrain === TERRAIN.CORE_BOTTOM) {
        topY = 0.45;
        height = 0.75;
        topColor = 0x023059;
        emissiveColor = 0x00e5ff;
        edgeColor = 0x00e5ff;
      } else if (cell.terrain === TERRAIN.CORE_TOP) {
        topY = 0.45;
        height = 0.75;
        topColor = 0x4a0a1a;
        emissiveColor = 0xff3366;
        edgeColor = 0xff3366;
      }

      cell.topY = topY;

      // Hex cylinder geometry (edges perfectly aligned with neighbor directions for seamless edge-to-edge contact)
      const geom = new THREE.CylinderGeometry(hexR * 0.96, hexR * 0.94, height, 6);

      const mat = new THREE.MeshStandardMaterial({
        color: topColor,
        emissive: emissiveColor,
        emissiveIntensity: 0.4,
        metalness: 0.85,
        roughness: 0.25,
        flatShading: true
      });

      const mesh = new THREE.Mesh(geom, mat);
      // Correct mathematical positioning: mesh center Y = topY - height/2
      const baseCenterY = topY - (height / 2);
      mesh.position.set(x, baseCenterY, z);
      mesh.receiveShadow = true;
      mesh.castShadow = false;

      // Glowing cyber edges
      const edgeGeom = new THREE.EdgesGeometry(geom);
      const edgeMat = new THREE.LineBasicMaterial({ color: edgeColor, linewidth: 2 });
      const edgeLine = new THREE.LineSegments(edgeGeom, edgeMat);
      mesh.add(edgeLine);

      // High Ground Extra Visual: Tiered step indicator rings on sides
      if (cell.terrain === TERRAIN.HIGH_GROUND) {
        const stepGeom = new THREE.RingGeometry(hexR * 0.85, hexR * 0.98, 6);
        stepGeom.rotateX(-Math.PI / 2);
        stepGeom.rotateY(Math.PI / 6);
        const stepMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide });
        const stepMesh = new THREE.Mesh(stepGeom, stepMat);
        stepMesh.position.y = (height / 2) - 0.02;
        mesh.add(stepMesh);
      }

      // Boost Pad Extra Visual: Glowing Purple/Cyan Accelerator Ring
      if (cell.gimmick === 'BOOST_PAD') {
        const boostGeom = new THREE.RingGeometry(hexR * 0.55, hexR * 0.82, 6);
        boostGeom.rotateX(-Math.PI / 2);
        boostGeom.rotateY(Math.PI / 6);
        const boostMat = new THREE.MeshBasicMaterial({ color: 0xc084fc, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
        const boostMesh = new THREE.Mesh(boostGeom, boostMat);
        boostMesh.position.y = (height / 2) + 0.015;
        mesh.add(boostMesh);
      }

      mesh.userData = {
        q: cell.q,
        r: cell.r,
        key: `${cell.q},${cell.r}`,
        baseCenterY,
        topY,
        height,
        terrain: cell.terrain,
        gimmick: cell.gimmick || null,
        defaultEmissive: emissiveColor,
        defaultEdgeColor: edgeColor,
        defaultColor: topColor,
        edgeMat
      };

      this.scene.add(mesh);
      this.hexPillarMeshes.set(mesh.userData.key, mesh);
      if (isInteractive) {
        this.hexPillarInteractiveList.push(mesh);
      }

      // Grand Tiered Core Tower on Base
      if (cell.terrain === TERRAIN.CORE_BOTTOM) {
        this.crystalCores.blue = this._buildCoreTower3D(0x00e5ff, x, topY, z);
      } else if (cell.terrain === TERRAIN.CORE_TOP) {
        this.crystalCores.red = this._buildCoreTower3D(0xff3366, x, topY, z);
      }
    });

    // Territory line indicator in 3D: A glowing horizontal divider beam across middle (z = 0)
    if (this.dividerBeam) this.scene.remove(this.dividerBeam);
    const divGeom = new THREE.BoxGeometry(hexR * 8.8, 0.08, 0.12);
    const divMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.6 });
    this.dividerBeam = new THREE.Mesh(divGeom, divMat);
    this.dividerBeam.position.set(0, 0.35, 0);
    this.scene.add(this.dividerBeam);
  }

  // ================= 3D PIECE GENERATION (DISTINCTIVE CHESS FIGURES + HEAD BILLBOARD) =================
  drawBillboardContent(badge, unit, isPlayer) {
    const { ctx, canvas } = badge;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background capsule badge
    ctx.fillStyle = isPlayer ? 'rgba(6, 16, 38, 0.94)' : 'rgba(38, 6, 16, 0.94)';
    ctx.strokeStyle = isPlayer ? '#00e5ff' : '#ff3366';
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(6, 6, 268, 88, 16);
    else ctx.rect(6, 6, 268, 88);
    ctx.fill();
    ctx.stroke();

    // Icon Emoji
    ctx.font = '36px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(unit.emoji || '●', 42, 50);

    // Full Unit Name
    ctx.font = 'bold 20px "Meiryo", "Orbitron", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(unit.name, 78, 30);

    // HP Bar
    const maxHp = unit.maxHp || UNIT_TYPES[unit.id]?.hp || 4;
    const curHp = Math.max(0, unit.hp !== undefined ? unit.hp : maxHp);
    const hpRatio = Math.max(0, Math.min(1, curHp / maxHp));
    const barX = 78;
    const barY = 40;
    const barW = 115;
    const barH = 14;

    // HP background track
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(barX, barY, barW, barH, 4);
    else ctx.rect(barX, barY, barW, barH);
    ctx.fill();
    ctx.stroke();

    // HP filled bar (green -> yellow -> red)
    let barColor = '#22c55e';
    if (hpRatio <= 0.3) barColor = '#ef4444';
    else if (hpRatio <= 0.6) barColor = '#eab308';
    ctx.fillStyle = barColor;
    const fillW = Math.max(0, barW * hpRatio);
    if (fillW > 0) {
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(barX, barY, fillW, barH, 4);
      else ctx.rect(barX, barY, fillW, barH);
      ctx.fill();
    }

    // HP Text
    ctx.font = 'bold 12px "Orbitron", monospace';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.fillText(`HP ${curHp}/${maxHp}`, 200, 52);

    // Subtitle: Status badges (Card buffs / Sealed / Stance / Reversed) or Role & Range
    ctx.font = 'bold 12px "Meiryo", sans-serif';
    const statusParts = [];
    if (unit.invincibleHits > 0) statusParts.push(`🦍無敵${unit.invincibleHits}`);
    if (unit.snipeRangeTurns > 0) statusParts.push(`🦅+2(${unit.snipeRangeTurns})`);
    if (unit.stealthed) statusParts.push('🦎隠密');
    if (unit.fortressTurns > 0) statusParts.push(`🐢${unit.fortressTurns}`);
    if (unit.speedBuffTurns > 0) statusParts.push(`⚡${unit.speedBuffTurns}`);
    if (unit.coreBuffs?.guard) statusParts.push('🛡️守');
    if (unit.coreBuffs?.offense) statusParts.push('⚔️攻');
    if (unit.coreBuffs?.mobility) statusParts.push('💨移');
    if (unit.sealed) statusParts.push('🔇封印');
    if (unit.stanceActive) statusParts.push('🛡️反射');
    if (unit.reversedOnce) statusParts.push('🔄反転済');
    if (statusParts.length === 0 && unit.skillUsed) statusParts.push('✨済');

    if (statusParts.length > 0) {
      ctx.fillStyle = unit.sealed ? '#f87171' : (unit.stanceActive ? '#c084fc' : '#fbbf24');
      ctx.fillText(statusParts.join(' '), 78, 77);
    } else if (unit.highGroundFatigueTimer > 0) {
      ctx.fillStyle = '#f59e0b';
      ctx.fillText(`⚠️ 疲労鈍足 (${unit.highGroundFatigueTimer.toFixed(0)}s)`, 78, 77);
    } else {
      const uData = UNIT_TYPES[unit.id];
      const roleText = uData ? `[${uData.role} 射程${unit.range}]` : '';
      ctx.fillStyle = isPlayer ? '#38bdf8' : '#fb7185';
      ctx.fillText(roleText, 78, 77);
    }

    if (badge.texture) badge.texture.needsUpdate = true;
  }

  createBillboardBadge(unit, isPlayer) {
    const canvas = document.createElement('canvas');
    canvas.width = 280;
    canvas.height = 100;
    const ctx = canvas.getContext('2d');
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(spriteMat);
    const lScale = UNIT_VISUAL_CONFIG.label.scale;
    sprite.scale.set(lScale[0], lScale[1], lScale[2]);

    const badge = { sprite, texture, canvas, ctx };
    sprite.userData = { isBadge: true, unitKey: unit.key };
    this.drawBillboardContent(badge, unit, isPlayer);
    return badge;
  }

  refreshBillboardBadge(group, unit) {
    if (!group || !group.userData || !group.userData.badgeObj) return;
    const isPlayer = (unit.owner === this.myTeam);
    this.drawBillboardContent(group.userData.badgeObj, unit, isPlayer);
  }

  getUnitVisualPalette(unitId, isPlayer) {
    const side = isPlayer ? 'ally' : 'enemy';
    const teamPal = UNIT_VISUAL_CONFIG.teamPalettes[side];
    const charPal = (UNIT_VISUAL_CONFIG.characterPalettes && UNIT_VISUAL_CONFIG.characterPalettes[unitId])
      ? UNIT_VISUAL_CONFIG.characterPalettes[unitId]
      : UNIT_VISUAL_CONFIG.characterPalettes.ARROW;
    return Object.assign({}, teamPal, charPal);
  }

  updateUnitMeshColor(group, newOwner) {
    if (!group || !group.userData) return;
    const isPlayer = (newOwner === this.myTeam);
    const pal = this.getUnitVisualPalette(group.userData.unitId || 'ARROW', isPlayer);

    if (group.userData.rimMat) {
      group.userData.rimMat.color.setHex(pal.rimColor);
    }
    if (group.userData.ringMat) {
      group.userData.ringMat.color.setHex(pal.seamGlow);
    }
    if (group.userData.arrowMat) {
      group.userData.arrowMat.color.setHex(pal.seamGlow);
    }
    group.userData.baseRimColor = pal.rimColor;
    group.userData.baseRingColor = pal.seamGlow;
    group.userData.isPlayer = isPlayer;

    const unit = this.units.get(group.userData.unitKey);
    if (unit && group.userData.badgeObj) {
      this.drawBillboardContent(group.userData.badgeObj, unit, isPlayer);
    }
  }

  createUnitMesh3D(unit) {
    const group = new THREE.Group();
    const isPlayer = (unit.owner === this.myTeam);
    const pal = this.getUnitVisualPalette(unit.id, isPlayer);
    const visualPreset = UNIT_VISUAL_CONFIG.units[unit.id] || UNIT_VISUAL_CONFIG.units.ARROW;
    const teamColor = pal.emissiveTint;
    const glowColor = pal.seamGlow; // Team color (Blue vs Red) for base ring & direction markers
    const detailGlowColor = pal.detailGlow || pal.accent; // Character accent glow inside body

    // 4-step matte-satin character armor shading + per-character accent (shared across ally & enemy)
    const armorDarkMat = new THREE.MeshStandardMaterial({
      color: pal.armorDark,
      emissive: pal.emissiveTint,
      emissiveIntensity: 0.08,
      metalness: 0.2,
      roughness: 0.84
    });
    const armorHeavyMat = new THREE.MeshStandardMaterial({
      color: pal.armorHeavy || pal.armorDark,
      emissive: pal.emissiveTint,
      emissiveIntensity: 0.1,
      metalness: 0.22,
      roughness: 0.8
    });
    const armorMidMat = new THREE.MeshStandardMaterial({
      color: pal.armorMid,
      emissive: pal.emissiveTint,
      emissiveIntensity: 0.12,
      metalness: 0.2,
      roughness: 0.76
    });
    const armorLightMat = new THREE.MeshStandardMaterial({
      color: pal.armorLight,
      emissive: pal.emissiveTint,
      emissiveIntensity: 0.14,
      metalness: 0.18,
      roughness: 0.72
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: pal.accent || pal.armorLight,
      emissive: pal.accent || pal.emissiveTint,
      emissiveIntensity: 0.22,
      metalness: 0.25,
      roughness: 0.52
    });
    const baseMat = armorDarkMat;

    const glowMat = new THREE.MeshStandardMaterial({
      color: detailGlowColor,
      emissive: detailGlowColor,
      emissiveIntensity: 0.55,
      metalness: 0.2,
      roughness: 0.38
    });

    // Crisp team-colored contour edge line (Blue for ally, Red for enemy)
    const rimMat = new THREE.LineBasicMaterial({ color: pal.rimColor, transparent: true, opacity: 1.0 });

    // 1. Ground Drop Shadow + Glowing Float Pedestal + Neon Ring
    const shadowGeom = new THREE.CircleGeometry(1.02, 24);
    shadowGeom.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.65, depthWrite: false });
    const shadowMesh = new THREE.Mesh(shadowGeom, shadowMat);
    shadowMesh.position.y = 0.02;
    group.add(shadowMesh);

    const addPart = (mesh, addRim = true) => {
      group.add(mesh);
      if (addRim) {
        const edges = new THREE.EdgesGeometry(mesh.geometry, 25);
        const line = new THREE.LineSegments(edges, rimMat);
        line.position.copy(mesh.position);
        line.rotation.copy(mesh.rotation);
        line.scale.copy(mesh.scale);
        group.add(line);
      }
      return mesh;
    };

    const baseGeom = new THREE.CylinderGeometry(0.76, 0.86, 0.16, 6);
    const baseMesh = new THREE.Mesh(baseGeom, armorDarkMat);
    baseMesh.position.y = 0.14;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    addPart(baseMesh, true);

    // Bright Glowing Team Ring around Base (fits cleanly inside hex bounds)
    const ringGeom = new THREE.RingGeometry(0.76, 0.94, 6);
    ringGeom.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: glowColor, side: THREE.DoubleSide, transparent: true, opacity: 0.95 });
    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    ringMesh.position.y = 0.05;
    group.add(ringMesh);

    // Dynamic 3D Recast/Cooldown Gauge Disc (Bright White Arc on unit base)
    const cdCanvas = document.createElement('canvas');
    cdCanvas.width = 128;
    cdCanvas.height = 128;
    const cdCtx = cdCanvas.getContext('2d');
    const cdTexture = new THREE.CanvasTexture(cdCanvas);
    cdTexture.minFilter = THREE.LinearFilter;
    const cdGeom = new THREE.PlaneGeometry(1.9, 1.9);
    cdGeom.rotateX(-Math.PI / 2);
    const cdMat = new THREE.MeshBasicMaterial({
      map: cdTexture,
      transparent: true,
      depthWrite: false
    });
    const cdMesh = new THREE.Mesh(cdGeom, cdMat);
    cdMesh.position.y = 0.055;
    group.add(cdMesh);

    group.userData.cooldownCanvas = cdCanvas;
    group.userData.cooldownCtx = cdCtx;
    group.userData.cooldownTexture = cdTexture;

    // Unmistakable High-Contrast Direction Markers:
    // (A) Large Protruding Front Prow Arrow (-Z) with dark backing for crisp contrast
    const arrowShape = new THREE.Shape();
    arrowShape.moveTo(0, 1.58);
    arrowShape.lineTo(-0.62, 0.52);
    arrowShape.lineTo(-0.22, 0.52);
    arrowShape.lineTo(-0.22, -0.18);
    arrowShape.lineTo(0.22, -0.18);
    arrowShape.lineTo(0.22, 0.52);
    arrowShape.lineTo(0.62, 0.52);
    arrowShape.closePath();
    const arrowGeom = new THREE.ShapeGeometry(arrowShape);
    arrowGeom.rotateX(-Math.PI / 2);

    const arrowBackMat = new THREE.MeshBasicMaterial({ color: 0x020617, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
    const dirArrowBack = new THREE.Mesh(arrowGeom, arrowBackMat);
    dirArrowBack.scale.set(1.16, 1, 1.12);
    dirArrowBack.position.set(0, 0.08, -0.48);
    group.add(dirArrowBack);

    const arrowMat = new THREE.MeshBasicMaterial({ color: glowColor, side: THREE.DoubleSide, transparent: true, opacity: 0.98 });
    const dirArrowMesh = new THREE.Mesh(arrowGeom, arrowMat);
    dirArrowMesh.position.set(0, 0.09, -0.48);
    group.add(dirArrowMesh);

    const innerArrowGeom = new THREE.ShapeGeometry(arrowShape);
    innerArrowGeom.rotateX(-Math.PI / 2);
    const innerArrowMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.95 });
    const dirArrowInner = new THREE.Mesh(innerArrowGeom, innerArrowMat);
    dirArrowInner.scale.set(0.56, 1, 0.65);
    dirArrowInner.position.set(0, 0.1, -0.52);
    group.add(dirArrowInner);

    // (B) Large Twin Side Flank Chevrons on Left/Right edges of base ring (always visible on ally units facing North!)
    const flankShape = new THREE.Shape();
    flankShape.moveTo(0, 0.66);
    flankShape.lineTo(-0.3, -0.18);
    flankShape.lineTo(0, 0.04);
    flankShape.lineTo(0.3, -0.18);
    flankShape.closePath();
    const flankGeom = new THREE.ShapeGeometry(flankShape);
    flankGeom.rotateX(-Math.PI / 2);
    [-1.02, 1.02].forEach(xSide => {
      const fBack = new THREE.Mesh(flankGeom, arrowBackMat);
      fBack.scale.set(1.18, 1, 1.18);
      fBack.position.set(xSide, 0.095, -0.18);
      group.add(fBack);

      const fMesh = new THREE.Mesh(flankGeom, arrowMat);
      fMesh.position.set(xSide, 0.105, -0.18);
      group.add(fMesh);

      const fCore = new THREE.Mesh(flankGeom, innerArrowMat);
      fCore.scale.set(0.55, 1, 0.55);
      fCore.position.set(xSide, 0.115, -0.16);
      group.add(fCore);
    });

    // (C) Distinct Rear Stabilizer Fin (+Z) so front vs back is never confused
    const rearFin = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.28), armorDarkMat);
    rearFin.position.set(0, 0.22, 0.72);
    addPart(rearFin, true);

    let headHeight = visualPreset.headHeight || 1.9;
    let gyroRing1 = null;
    let gyroRing2 = null;
    const armorMat = armorMidMat;

    // 2. Unit-Specific Characterful Cyber Silhouettes (3-Shade Facets + Bright Rim + Head/Torso/Weapon)
    switch (unit.id) {
      case 'ARROW': {
        // Low, Sleek Streamlined Glider with Wide Swept Arrowhead Fins (H=1.35)
        headHeight = 1.35;
        const fuselage = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.38, 6), armorMidMat);
        fuselage.rotation.x = -Math.PI / 2;
        fuselage.position.set(0, 0.52, -0.06);
        fuselage.castShadow = true;
        addPart(fuselage, true);

        const canopy = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.68), armorLightMat);
        canopy.position.set(0, 0.68, 0.04);
        addPart(canopy, true);

        const visor = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.14), glowMat);
        visor.position.set(0, 0.68, -0.32);
        group.add(visor);

        // Wide Swept Arrowhead Fins (Sky-blue face + Dark-navy outer edge trim)
        [-1, 1].forEach(side => {
          const finBody = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.09, 0.34), accentMat);
          finBody.position.set(side * 0.48, 0.48, 0.16);
          finBody.rotation.y = side * 0.52;
          finBody.castShadow = true;
          addPart(finBody, true);

          const finEdge = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.11, 0.08), armorDarkMat);
          finEdge.position.set(side * 0.5, 0.48, 0.31);
          finEdge.rotation.y = side * 0.52;
          addPart(finEdge, true);
        });

        // Sleek Forward Nose Spear
        const spear = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.65, 6), glowMat);
        spear.rotation.x = Math.PI / 2;
        spear.position.set(0, 0.52, -0.82);
        group.add(spear);
        break;
      }
      case 'TANK': {
        // Widest, Squat, Low Center of Gravity Defending Fortress Tank (W=1.68, H=1.48)
        // Heavy Wide Treads Base
        const treadMesh = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.32, 1.05), armorDarkMat);
        treadMesh.position.set(0, 0.34, 0.04);
        addPart(treadMesh, true);

        // Broad Squat Dreadnought Chest
        const coreMesh = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.62, 0.84), armorMidMat);
        coreMesh.position.set(0, 0.72, 0.08);
        coreMesh.castShadow = true;
        addPart(coreMesh, true);

        // Glowing Armor Seam Belt
        const beltMesh = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.1, 0.88), glowMat);
        beltMesh.position.set(0, 0.64, 0.08);
        group.add(beltMesh);

        // Massive Broad Shoulder Pauldrons (Heavy dark armor + accent trim)
        [-1, 1].forEach(side => {
          const pMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.76), armorHeavyMat);
          pMesh.position.set(side * 0.74, 0.86, 0.06);
          addPart(pMesh, true);

          const pTrim = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.1, 0.79), accentMat);
          pTrim.position.set(side * 0.74, 1.02, 0.06);
          group.add(pTrim);
        });

        // Low-set Knight Helm tucked behind Shield + T-Visor
        const helmMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.34, 6), armorLightMat);
        helmMesh.position.set(0, 1.18, 0.04);
        addPart(helmMesh, true);

        const tVisor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.1, 0.24), glowMat);
        tVisor.position.set(0, 1.16, -0.15);
        group.add(tVisor);

        // Giant Wide Front Bulwark Riot Shield (Deep heavy navy/bordeaux armor!)
        const shieldMain = new THREE.Mesh(new THREE.BoxGeometry(1.56, 1.06, 0.22), armorHeavyMat);
        shieldMain.position.set(0, 0.72, -0.52);
        shieldMain.castShadow = true;
        addPart(shieldMain, true);

        // Angled Side Shield Wings with distinctive accent hue
        [-1, 1].forEach(side => {
          const wingShield = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.96, 0.2), accentMat);
          wingShield.position.set(side * 0.82, 0.7, -0.38);
          wingShield.rotation.y = side * 0.55;
          addPart(wingShield, true);
        });

        // Bold Glowing Shield Crest (Cross) on Front Face
        const crestV = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.78, 0.12), glowMat);
        crestV.position.set(0, 0.72, -0.64);
        group.add(crestV);
        const crestH = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 0.12), glowMat);
        crestH.position.set(0, 0.82, -0.64);
        group.add(crestH);
        break;
      }
      case 'SNIPER': {
        // Tall Dark Navy Box Tower with Twin Parallel Top Rails (H=2.25, top-down: long rectangle + 2 lines)
        headHeight = 2.25;
        const towerBase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.32, 1.04), armorDarkMat);
        towerBase.position.set(0, 0.38, 0.04);
        addPart(towerBase, true);

        const towerBody = new THREE.Mesh(new THREE.BoxGeometry(0.66, 1.18, 0.92), armorHeavyMat);
        towerBody.position.set(0, 1.12, 0.04);
        towerBody.castShadow = true;
        addPart(towerBody, true);

        const towerCap = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.22, 1.02), armorMidMat);
        towerCap.position.set(0, 1.82, 0.02);
        addPart(towerCap, true);

        // Twin Parallel Rails running front-to-back on top (glow coils restricted to rails only)
        [-0.22, 0.22].forEach(xOff => {
          const railBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 1.72), accentMat);
          railBar.position.set(xOff, 2.0, -0.2);
          railBar.castShadow = true;
          addPart(railBar, true);

          [-0.55, -0.1, 0.35].forEach(zCoil => {
            const coil = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.14), glowMat);
            coil.position.set(xOff, 2.1, zCoil - 0.15);
            group.add(coil);
          });
        });
        break;
      }
      case 'SPREAD': {
        // 3-Barrel Fan Artillery Turret (-28°, 0°, +28°) with 3-shade matte armor & rim edges
        headHeight = 1.58;
        const hullBase = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.66, 0.34, 6), armorDarkMat);
        hullBase.position.y = 0.36;
        addPart(hullBase, true);

        const turretBody = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.42, 0.82), armorMidMat);
        turretBody.position.set(0, 0.68, 0.06);
        turretBody.castShadow = true;
        addPart(turretBody, true);

        const topHatch = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.2, 6), accentMat);
        topHatch.position.set(0, 0.98, 0.12);
        addPart(topHatch, true);

        const sensorVisor = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.1, 0.16), glowMat);
        sensorVisor.position.set(0, 0.96, -0.08);
        group.add(sensorVisor);

        // 3 Fan-Spread Armored Barrels (Deep teal/crimson heavy barrels + Glowing Muzzle Rings)
        [-0.48, 0, 0.48].forEach((ang, idx) => {
          const barrelLen = idx === 1 ? 1.08 : 0.92;
          const bGeom = new THREE.BoxGeometry(0.22, 0.2, barrelLen);
          const bMesh = new THREE.Mesh(bGeom, idx === 1 ? accentMat : armorHeavyMat);
          bMesh.rotation.y = ang;
          bMesh.position.set(Math.sin(ang) * 0.46, 0.68, -Math.cos(ang) * 0.48);
          bMesh.castShadow = true;
          addPart(bMesh, true);

          const muzzleGeom = new THREE.CylinderGeometry(0.11, 0.11, 0.16, 6);
          muzzleGeom.rotateX(Math.PI / 2);
          const muzzle = new THREE.Mesh(muzzleGeom, glowMat);
          muzzle.rotation.y = ang;
          muzzle.position.set(Math.sin(ang) * 0.72, 0.68, -Math.cos(ang) * 0.88);
          group.add(muzzle);
        });
        break;
      }
      case 'REFLECTOR': {
        // Wide Flat Silver Triangle Prism / Shield Plate with Single Dark-Gray Diagonal Reflection Line (H=1.45)
        headHeight = 1.45;
        const triBase = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.86, 0.22, 3), armorMidMat);
        triBase.rotation.y = Math.PI;
        triBase.position.set(0, 0.34, 0.06);
        triBase.castShadow = true;
        addPart(triBase, true);

        // Large Bright Silver Triangular Prism / Shield Plate
        const triPrism = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.94, 0.62, 3), accentMat);
        triPrism.rotation.y = Math.PI;
        triPrism.position.set(0, 0.76, 0.02);
        triPrism.castShadow = true;
        addPart(triPrism, true);

        // Single Dark-Gray Diagonal Reflection Stripe across Shield Face
        const stripeMat = new THREE.MeshStandardMaterial({
          color: pal.stripeColor || 0x334155,
          metalness: 0.2,
          roughness: 0.8
        });
        const diagStripe = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.11, 0.12), stripeMat);
        diagStripe.position.set(0, 0.84, -0.18);
        diagStripe.rotation.z = 0.42;
        group.add(diagStripe);
        break;
      }
      case 'DISRUPTOR': {
        // Floating Octahedron Core + Dual Counter-Rotating Gyro Rings + Forward Emitter Prongs
        headHeight = 1.88;
        const pylonBase = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.54, 0.42, 6), armorHeavyMat);
        pylonBase.position.y = 0.38;
        addPart(pylonBase, true);

        const emitterStem = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.46, 6), armorMidMat);
        emitterStem.position.set(0, 0.72, 0.08);
        addPart(emitterStem, true);

        // Forward Twin Disruption Prongs (-Z)
        [-0.24, 0.24].forEach(xOff => {
          const prong = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.76), armorHeavyMat);
          prong.position.set(xOff, 0.62, -0.34);
          addPart(prong, true);

          const tip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.18), glowMat);
          tip.position.set(xOff, 0.62, -0.74);
          group.add(tip);
        });

        // Floating Core & Dual Gyro Rings (Distinctive Indigo / Purple outer ring)
        const coreSph = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), glowMat);
        coreSph.position.y = 1.24;
        group.add(coreSph);

        const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.055, 6, 18), glowMat);
        ring1.position.y = 1.24;
        group.add(ring1);

        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.065, 6, 18), accentMat);
        ring2.position.y = 1.24;
        ring2.rotation.x = Math.PI / 3;
        addPart(ring2, true);

        gyroRing1 = ring1;
        gyroRing2 = ring2;
        break;
      }
      default: {
        const dGeom = new THREE.CylinderGeometry(0.35, 0.45, 0.9, 6);
        const dMesh = new THREE.Mesh(dGeom, glowMat);
        dMesh.position.y = 0.55;
        group.add(dMesh);
      }
    }

    // 3. Floating 3D Billboard Head Badge (Added to scene separately in syncUnits3D so it sits front-lower-right without covering unit body!)
    const badgeObj = this.createBillboardBadge(unit, isPlayer);

    // 4. Transparent 3D Unit Hitbox Collider (generous within hex bounds without protruding into neighbor tiles)
    const hitBoxGeom = new THREE.CylinderGeometry(0.72, 0.72, headHeight + 0.15, 8);
    const hitBoxMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
    const hitBoxMesh = new THREE.Mesh(hitBoxGeom, hitBoxMat);
    hitBoxMesh.position.y = (headHeight + 0.1) / 2;
    hitBoxMesh.userData = { isUnitHitBox: true, unitKey: unit.key };
    group.add(hitBoxMesh);

    const uScale = visualPreset.scale || 1.0;
    group.scale.set(uScale, uScale, uScale);

    group.userData = {
      unitKey: unit.key,
      unitId: unit.id,
      glowMat,
      baseMat,
      armorDarkMat,
      armorHeavyMat,
      armorMidMat,
      armorLightMat,
      accentMat,
      rimMat,
      baseRimColor: pal.rimColor,
      baseRingColor: glowColor,
      ringMat,
      ringMesh,
      arrowMat,
      hitBoxMesh,
      teamColor,
      glowColor,
      isPlayer,
      headHeight,
      badgeObj,
      gyroRing1,
      gyroRing2
    };

    return group;
  }

  // ================= 3D UPDATES & ANIMATIONS =================
  syncUnits3D(dt) {
    if (!this.scene) return;
    const activeKeys = new Set();

    this.units.forEach(unit => {
      activeKeys.add(unit.key);
      let group = this.unit3DMeshes.get(unit.key);

      if (!group) {
        group = this.createUnitMesh3D(unit);
        this.unit3DMeshes.set(unit.key, group);
        this.scene.add(group);
        if (group.userData.badgeObj && group.userData.badgeObj.sprite) {
          this.scene.add(group.userData.badgeObj.sprite);
        }
      }

      const cell = this.grid.get(unit.key);
      const targetBaseY = cell ? (cell.topY || 0.3) : 0.3;

      // Handle Flip Animation (Epic Reversal Flip!)
      if (unit.flipAnim) {
        unit.flipAnim.progress += dt;
        const dur = unit.flipAnim.duration || 0.65;
        const t = Math.min(1.0, unit.flipAnim.progress / dur);

        // Parabolic jump arc
        const jumpY = targetBaseY + Math.sin(t * Math.PI) * 2.4;
        group.position.y = jumpY;
        group.rotation.x = t * Math.PI;

        if (t >= 1.0) {
          unit.flipAnim = null;
          group.rotation.x = 0;
          group.position.y = targetBaseY;
        }
      } else if (unit.isMoving) {
        const targetWorld = this.hexToWorld3D(unit.q, unit.r);
        group.position.x += (targetWorld.x - group.position.x) * 0.35;
        group.position.z += (targetWorld.z - group.position.z) * 0.35;
        group.position.y = targetBaseY + Math.sin(unit.moveProgress * Math.PI) * 0.4;
      } else {
        const worldPos = this.hexToWorld3D(unit.q, unit.r);
        const nowSec = performance.now() / 1000;
        const activeId = (this.isCtbMode() && this.ctbEngine) ? this.ctbEngine.activeUnitId : null;
        const isActive = !!(activeId && unit.ctbId === activeId);
        const bobAmp = isActive ? 0.075 : 0.032;
        const bob = Math.sin(nowSec * (isActive ? 3.8 : 2.3) + unit.q * 0.8 + unit.r * 1.1) * bobAmp;
        group.position.x = worldPos.x;
        group.position.z = worldPos.z;
        group.position.y = targetBaseY + Math.max(0, bob);
      }

      // Stage 2: Knockback & Hit Flash animation
      const hitKey = unit.ctbId || unit.key;
      const hitAnim = this.unitHitAnims ? this.unitHitAnims.get(hitKey) : null;
      if (hitAnim) {
        if (hitAnim.kbTimer > 0) {
          hitAnim.kbTimer = Math.max(0, hitAnim.kbTimer - dt);
          const kbFactor = Math.sin((hitAnim.kbTimer / 0.22) * Math.PI);
          group.position.x += hitAnim.kbX * kbFactor;
          group.position.z += hitAnim.kbZ * kbFactor;
        }
        if (hitAnim.flashTimer > 0) {
          hitAnim.flashTimer = Math.max(0, hitAnim.flashTimer - dt);
          group.visible = (Math.floor(hitAnim.flashTimer * 28) % 2 === 0);
        } else {
          group.visible = true;
        }
        if (hitAnim.kbTimer <= 0 && hitAnim.flashTimer <= 0) {
          this.unitHitAnims.delete(hitKey);
        }
      } else {
        group.visible = true;
      }

      // Direction Rotation with shortest angular arc (aligned with 3D hex grid)
      const baseAngle = Math.PI / 6 - (unit.direction * Math.PI / 3);
      const targetAngle = this.isFlipped ? (baseAngle + Math.PI) : baseAngle;
      let diff = (targetAngle - group.rotation.y) % (Math.PI * 2);
      if (diff > Math.PI) diff -= Math.PI * 2;
      if (diff < -Math.PI) diff += Math.PI * 2;
      group.rotation.y += diff * 0.35;

      if (group.userData.gyroRing1) {
        group.userData.gyroRing1.rotation.x += dt * 3.5;
        group.userData.gyroRing1.rotation.y += dt * 2.8;
      }
      if (group.userData.gyroRing2) {
        group.userData.gyroRing2.rotation.x -= dt * 2.5;
        group.userData.gyroRing2.rotation.z += dt * 3.2;
      }

      // Update Cooldown / Recast Gauge Disc (White arc for attack recast, green arc for move recast)
      if (group.userData.cooldownCtx) {
        const cCtx = group.userData.cooldownCtx;
        cCtx.clearRect(0, 0, 128, 128);

        // Faint background guide circle
        cCtx.beginPath();
        cCtx.arc(64, 64, 48, 0, Math.PI * 2);
        cCtx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        cCtx.lineWidth = 3;
        cCtx.stroke();

        // 1. Attack Cooldown Arc (Bright White Line)
        if (unit.fireCooldown > 0) {
          const progress = Math.max(0, Math.min(1, 1 - (unit.fireCooldown / unit.fireRate)));
          cCtx.beginPath();
          cCtx.arc(64, 64, 48, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * progress));
          cCtx.strokeStyle = '#ffffff';
          cCtx.shadowColor = '#ffffff';
          cCtx.shadowBlur = 10;
          cCtx.lineWidth = 6;
          cCtx.stroke();
          cCtx.shadowBlur = 0;
        } else {
          // Ready State: Solid bright white glow with gentle breathing pulse
          const pulse = 0.65 + 0.35 * Math.sin(performance.now() * 0.007);
          cCtx.beginPath();
          cCtx.arc(64, 64, 48, 0, Math.PI * 2);
          cCtx.strokeStyle = `rgba(255, 255, 255, ${pulse})`;
          cCtx.shadowColor = '#ffffff';
          cCtx.shadowBlur = 12;
          cCtx.lineWidth = 5;
          cCtx.stroke();
          cCtx.shadowBlur = 0;
        }

        // 2. Move Cooldown Arc (Emerald Green Line on outer radius)
        if (unit.moveCooldown > 0) {
          const mProgress = Math.max(0, Math.min(1, 1 - (unit.moveCooldown / unit.moveCooldownMax)));
          cCtx.beginPath();
          cCtx.arc(64, 64, 57, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * mProgress));
          cCtx.strokeStyle = '#34d399';
          cCtx.shadowColor = '#34d399';
          cCtx.shadowBlur = 8;
          cCtx.lineWidth = 4;
          cCtx.stroke();
          cCtx.shadowBlur = 0;
        }

        group.userData.cooldownTexture.needsUpdate = true;
      }

      const activeU = (this.isCtbMode() && this.ctbEngine) ? this.ctbEngine.getActiveUnit() : null;
      const activeUnitKey = (activeU && activeU.alive) ? `${activeU.q},${activeU.r}` : null;
      const isActiveTurnUnit = (activeUnitKey === unit.key);
      const isInspectedOnly = (this.selectedBoardUnitKey === unit.key && !isActiveTurnUnit);
      const isHoveredUnit = (this.hoverHexKey === unit.key && !isActiveTurnUnit);
      const selCfg = UNIT_VISUAL_CONFIG.selectionHighlight;
      const blink = 0.5 + 0.5 * Math.sin(performance.now() * 0.01);

      if (group.userData.glowMat) {
        group.userData.glowMat.emissiveIntensity = isActiveTurnUnit
          ? (0.75 + 0.15 * blink)
          : (isInspectedOnly ? 0.68 : 0.55);
      }
      if (group.userData.rimMat && group.userData.baseRimColor !== undefined) {
        if (isActiveTurnUnit) {
          group.userData.rimMat.color.setHex(selCfg.activeEdge);
        } else if (isInspectedOnly || isHoveredUnit) {
          group.userData.rimMat.color.setHex(selCfg.inspectedEdge);
        } else {
          group.userData.rimMat.color.setHex(group.userData.baseRimColor);
        }
      }
      if (group.userData.ringMat && group.userData.baseRingColor !== undefined) {
        group.userData.ringMat.color.setHex(isActiveTurnUnit ? selCfg.activeGold : group.userData.baseRingColor);
      }
      if (group.userData.ringMesh) {
        const ringScale = isActiveTurnUnit ? (1.06 + 0.06 * blink) : 1.0;
        group.userData.ringMesh.scale.set(ringScale, ringScale, 1);
      }

      const isEnemy = (unit.owner === this.enemyTeam);
      const isStealth = (isEnemy && this.enemyStealthTimer > 0) || (!isEnemy && this.stealthTimer > 0);
      group.visible = !isStealth;

      // Position decoupled Name Label: avoid vertical-adjacent unit collisions and bottom-edge clipping
      if (group.userData.badgeObj && group.userData.badgeObj.sprite) {
        const sp = group.userData.badgeObj.sprite;
        const lbl = UNIT_VISUAL_CONFIG.label;
        sp.visible = !isStealth && (this.showUnitLabels !== false);

        // Check if another unit sits directly below (r+1 or q-1,r+1) or unit is near bottom edge
        const rBound = (this.ctbEngine && this.ctbEngine.stage && this.ctbEngine.stage.rBound) ? this.ctbEngine.stage.rBound : 4;
        const maxWorldZ = this.hexToWorld3D(0, rBound).z + 0.9;
        const hasUnitBelow = this.units.has(`${unit.q},${unit.r + 1}`) || this.units.has(`${unit.q - 1},${unit.r + 1}`);
        const isBottomEdge = this.isFlipped ? (unit.r <= -rBound) : (unit.r >= rBound);
        let lx = group.position.x + lbl.offsetX;
        let lz = group.position.z + lbl.offsetZ;

        if (hasUnitBelow || isBottomEdge) {
          lx = group.position.x + (unit.q >= 0 ? 1.25 : -1.25);
          lz = Math.min(group.position.z + 0.55, maxWorldZ);
        } else {
          lz = Math.min(lz, maxWorldZ);
        }
        sp.position.set(lx, targetBaseY + lbl.offsetY, lz);
      }
    });

    // Clean up dead unit meshes & decoupled label sprites
    this.unit3DMeshes.forEach((mesh, key) => {
      if (!activeKeys.has(key)) {
        if (mesh.userData && mesh.userData.badgeObj && mesh.userData.badgeObj.sprite) {
          this.scene.remove(mesh.userData.badgeObj.sprite);
        }
        this.scene.remove(mesh);
        this.unit3DMeshes.delete(key);
      }
    });

    // Rebuild active unit interactive targets for Raycaster (only physical figurine hitboxes, never wide billboard badges)
    this.unitInteractiveList = [];
    this.unit3DMeshes.forEach((meshGroup) => {
      if (meshGroup.visible && meshGroup.userData?.hitBoxMesh) {
        this.unitInteractiveList.push(meshGroup.userData.hitBoxMesh);
      }
    });

    // Gold Hex Ring + Overhead Gold Triangle Marker ONLY for the currently active CTB unit
    const selCfg = UNIT_VISUAL_CONFIG.selectionHighlight;
    const activeU = (this.isCtbMode() && this.ctbEngine) ? this.ctbEngine.getActiveUnit() : null;
    const activeKey = (activeU && activeU.alive) ? `${activeU.q},${activeU.r}` : (this.selectedBoardUnitKey || null);
    if (activeKey && this.units.has(activeKey)) {
      const actUnit = this.units.get(activeKey);
      const wPos = this.hexToWorld3D(actUnit.q, actUnit.r);
      const cell = this.grid.get(activeKey);
      const sBaseY = cell ? (cell.topY || 0.3) : 0.3;

      if (!this.selectedUnitRing3D) {
        const ringGroup = new THREE.Group();
        const borderG = new THREE.RingGeometry(0.83, 1.07, 6);
        borderG.rotateX(-Math.PI / 2);
        const borderM = new THREE.MeshBasicMaterial({
          color: selCfg.activeRingBorder || 0x451a03,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.92
        });
        ringGroup.add(new THREE.Mesh(borderG, borderM));

        const ringG = new THREE.RingGeometry(0.86, 1.04, 6);
        ringG.rotateX(-Math.PI / 2);
        const ringM = new THREE.MeshBasicMaterial({
          color: selCfg.activeGold,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 1.0
        });
        const goldRing = new THREE.Mesh(ringG, ringM);
        goldRing.position.y = 0.01;
        ringGroup.add(goldRing);

        ringGroup.rotation.y = Math.PI / 6;
        this.selectedUnitRing3D = ringGroup;
        this.scene.add(this.selectedUnitRing3D);
      }
      this.selectedUnitRing3D.visible = true;
      this.selectedUnitRing3D.position.set(wPos.x, sBaseY + 0.14, wPos.z);
      const pulse = 1.0 + Math.sin(performance.now() * 0.008) * 0.03;
      this.selectedUnitRing3D.scale.set(pulse, 1, pulse);

      // Overhead prominent gold downward triangle marker with dark contrast outline
      if (!this.activeTurnMarker3D) {
        const markerGroup = new THREE.Group();
        const mGeom = new THREE.ConeGeometry(0.38, 0.56, 4);
        mGeom.rotateX(Math.PI); // Point downward
        const mMat = new THREE.MeshBasicMaterial({ color: selCfg.activeGold });
        const cone = new THREE.Mesh(mGeom, mMat);
        markerGroup.add(cone);

        const mEdges = new THREE.EdgesGeometry(mGeom, 15);
        const mEdgeMat = new THREE.LineBasicMaterial({ color: 0x1c1917 });
        markerGroup.add(new THREE.LineSegments(mEdges, mEdgeMat));

        this.activeTurnMarker3D = markerGroup;
        this.scene.add(this.activeTurnMarker3D);
      }
      const actGroup = this.unit3DMeshes.get(activeKey);
      const hOffset = (actGroup && actGroup.userData?.headHeight) ? actGroup.userData.headHeight : 1.6;
      const bob = Math.sin(performance.now() * 0.008) * 0.12;
      this.activeTurnMarker3D.visible = true;
      this.activeTurnMarker3D.position.set(wPos.x, sBaseY + hOffset + 0.72 + bob, wPos.z);
      this.activeTurnMarker3D.rotation.y += dt * 2.2;
    } else {
      if (this.selectedUnitRing3D) this.selectedUnitRing3D.visible = false;
      if (this.activeTurnMarker3D) this.activeTurnMarker3D.visible = false;
    }
  }

  _buildCoreTower3D(colorHex, x, topY, z) {
    const group = new THREE.Group();
    group.position.set(x, topY, z);

    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: colorHex,
      emissiveIntensity: 0.25,
      metalness: 0.85,
      roughness: 0.25
    });
    const baseHex = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.2, 0.22, 6), baseMat);
    baseHex.position.y = 0.11;
    group.add(baseHex);

    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      emissive: colorHex,
      emissiveIntensity: 0.35,
      metalness: 0.9,
      roughness: 0.2
    });
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.95, 6), pillarMat);
      p.position.set(Math.cos(ang) * 0.82, 0.52, Math.sin(ang) * 0.82);
      p.rotation.z = Math.cos(ang) * 0.16;
      p.rotation.x = -Math.sin(ang) * 0.16;
      group.add(p);
    }

    const crystalMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.7,
      roughness: 0.1,
      metalness: 0.9
    });
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), crystalMat);
    crystal.position.y = 0.88;
    crystal.castShadow = true;
    group.add(crystal);

    const ringMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.65,
      roughness: 0.15,
      metalness: 0.9
    });
    const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.055, 8, 24), ringMat);
    orbitRing.position.y = 0.82;
    orbitRing.rotation.x = Math.PI / 2.6;
    group.add(orbitRing);

    const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.04, 8, 20), ringMat);
    crownRing.position.y = 1.48;
    crownRing.rotation.x = Math.PI / 2;
    group.add(crownRing);

    group.userData = { crystal, orbitRing, crownRing, crystalMat, ringMat, pillarMat, baseTopY: topY };
    this.scene.add(group);
    return group;
  }

  spawnCoreRipple(team, colorHex = '#38bdf8') {
    if (!this.scene || !this.ctbEngine?.cores?.[team]) return;
    const core = this.ctbEngine.cores[team];
    const w = this.hexToWorld3D(core.q, core.r);
    const col = new THREE.Color(colorHex);
    for (let i = 0; i < 2; i++) {
      const geom = new THREE.RingGeometry(0.9, 1.35, 32);
      geom.rotateX(-Math.PI / 2);
      const mat = new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(w.x, 0.48 + i * 0.05, w.z);
      this.scene.add(mesh);
      this.coreRipples.push({ mesh, age: -i * 0.16, duration: 1.1 });
    }
  }

  update3DCores(dt) {
    const time = performance.now() / 1000;
    const myCtbTeam = this.getMyCtbTeam();
    const enemyCtbTeam = this.getEnemyCtbTeam();
    const allyCharge = (this.isCtbMode() && this.ctbEngine?.coreSupport?.[myCtbTeam])
      ? (this.ctbEngine.coreSupport[myCtbTeam].count / CTB_CORE_SUPPORT_CONFIG.chargeInterval)
      : 0;
    const enemyCharge = (this.isCtbMode() && this.ctbEngine?.coreSupport?.[enemyCtbTeam])
      ? (this.ctbEngine.coreSupport[enemyCtbTeam].count / CTB_CORE_SUPPORT_CONFIG.chargeInterval)
      : 0;

    const animateCore = (coreGroup, chargeRatio, sign, shakeT, collapseT) => {
      if (!coreGroup || !coreGroup.userData) return;
      const { crystal, orbitRing, crownRing, crystalMat, ringMat, pillarMat } = coreGroup.userData;
      const stepCharge = Math.floor(chargeRatio * 5) / 5; // 5 clear stepped levels as charge fills
      if (collapseT > 0) {
        const s = Math.max(0.05, 1 - collapseT);
        coreGroup.scale.set(s, s * 0.6, s);
        coreGroup.rotation.y += dt * 12 * sign;
        coreGroup.rotation.x = collapseT * 0.7;
        return;
      }
      coreGroup.scale.set(1, 1, 1);
      coreGroup.rotation.x = 0;
      if (shakeT > 0) {
        coreGroup.rotation.z = Math.sin(time * 55) * 0.08 * Math.min(1, shakeT * 2.5);
      } else {
        coreGroup.rotation.z = 0;
      }
      if (crystal) {
        crystal.rotation.y += dt * (1.1 + stepCharge * 1.6) * sign;
        crystal.position.y = 0.88 + Math.sin(time * 2.4) * 0.1;
      }
      if (orbitRing) {
        orbitRing.rotation.z += dt * (1.4 + stepCharge * 2.2) * sign;
        orbitRing.rotation.y += dt * 0.8 * sign;
      }
      if (crownRing) {
        crownRing.position.y = 1.48 + Math.cos(time * 2.4) * 0.06;
        crownRing.scale.setScalar(1 + stepCharge * 0.18 + Math.sin(time * 4) * 0.03);
      }
      if (crystalMat) crystalMat.emissiveIntensity = 0.65 + stepCharge * 1.45;
      if (ringMat) ringMat.emissiveIntensity = 0.55 + stepCharge * 1.35;
      if (pillarMat) pillarMat.emissiveIntensity = 0.3 + stepCharge * 0.7;
    };

    if (this.coreShakeTimer.blue > 0) this.coreShakeTimer.blue = Math.max(0, this.coreShakeTimer.blue - dt);
    if (this.coreShakeTimer.red > 0) this.coreShakeTimer.red = Math.max(0, this.coreShakeTimer.red - dt);
    if (this.coreCollapse.blue > 0 && this.coreCollapse.blue < 1) this.coreCollapse.blue = Math.min(1, this.coreCollapse.blue + dt * 1.3);
    if (this.coreCollapse.red > 0 && this.coreCollapse.red < 1) this.coreCollapse.red = Math.min(1, this.coreCollapse.red + dt * 1.3);
    animateCore(this.crystalCores.blue, allyCharge, 1, this.coreShakeTimer.blue, this.coreCollapse.blue);
    animateCore(this.crystalCores.red, enemyCharge, -1, this.coreShakeTimer.red, this.coreCollapse.red);

    if (this.coreRipples && this.coreRipples.length > 0) {
      for (let i = this.coreRipples.length - 1; i >= 0; i--) {
        const rp = this.coreRipples[i];
        rp.age += dt;
        if (rp.age < 0) continue;
        const p = rp.age / rp.duration;
        if (p >= 1) {
          this.scene.remove(rp.mesh);
          if (rp.mesh.geometry) rp.mesh.geometry.dispose();
          if (rp.mesh.material) rp.mesh.material.dispose();
          this.coreRipples.splice(i, 1);
          continue;
        }
        const scale = 1 + p * 8.5;
        rp.mesh.scale.set(scale, 1, scale);
        rp.mesh.material.opacity = 0.85 * (1 - p);
      }
    }
  }

  update3DPillarsHighlight() {
    const time = performance.now() / 1000;
    const activeU = (this.isCtbMode() && this.ctbEngine) ? this.ctbEngine.getActiveUnit() : null;
    const activeUnitKey = (activeU && activeU.alive) ? `${activeU.q},${activeU.r}` : null;
    const selCfg = UNIT_VISUAL_CONFIG.selectionHighlight;
    const blink = 0.5 + 0.5 * Math.sin(time * 8.0);

    this.hexPillarMeshes.forEach(mesh => {
      const key = mesh.userData.key;
      const isHover = (this.hoverHexKey === key);
      const unitOnCell = this.units.get(key);
      const isActiveCell = (activeUnitKey === key && !!unitOnCell);
      const isInspectedCell = (this.selectedBoardUnitKey === key && !!unitOnCell && !isActiveCell);
      const isMoveTarget = this.validMoveHexes.includes(key);
      const isSkillTarget = (this.isCtbMode() && this.ctbSkillZoneKeys && this.ctbSkillZoneKeys.includes(key));
      const isAttackTarget = (this.isCtbMode() && this.ctbAttackZoneKeys && this.ctbAttackZoneKeys.includes(key));
      const isBoostPad = (mesh.userData.gimmick === 'BOOST_PAD');
      const isDeployTarget = (this.selectedDeckIndex !== null && mesh.userData.terrain !== TERRAIN.OBSTACLE && (this.isFlipped ? mesh.userData.r < 0 : mesh.userData.r > 0));

      let targetLift = 0.0;
      let targetEmissive = mesh.userData.defaultEmissive;
      let targetIntensity = 0.4;
      let targetEdgeColor = mesh.userData.defaultEdgeColor || 0x1e3a8a;

      if (isSkillTarget) {
        targetLift = isHover ? 0.25 : (0.14 + Math.sin(time * 7.0) * 0.05);
        targetEmissive = isHover ? 0xc084fc : 0x9333ea;
        targetIntensity = isHover ? 1.1 : 0.82;
        targetEdgeColor = isHover ? selCfg.inspectedEdge : 0xe879f9;
      } else if (isAttackTarget) {
        targetLift = isHover ? 0.24 : (0.14 + Math.sin(time * 7.0) * 0.06);
        targetEmissive = isHover ? 0xf87171 : 0xef4444;
        targetIntensity = isHover ? 1.1 : 0.82;
        targetEdgeColor = isHover ? selCfg.inspectedEdge : 0xf97316;
      } else if (isActiveCell) {
        // Gold floor ONLY for currently active turn unit
        targetLift = 0.26 + 0.04 * blink;
        targetEmissive = selCfg.activeFloor;
        targetIntensity = 0.95 + 0.35 * blink;
        targetEdgeColor = selCfg.activeEdge;
      } else if (isInspectedCell) {
        // Inspected (clicked non-active) unit keeps team floor color + crisp white border (never gold!)
        const isAllyUnit = (unitOnCell.owner === this.myTeam);
        const tPal = UNIT_VISUAL_CONFIG.teamPalettes[isAllyUnit ? 'ally' : 'enemy'];
        targetLift = 0.18;
        targetEmissive = tPal.floorEmissive;
        targetIntensity = 0.72;
        targetEdgeColor = selCfg.inspectedEdge;
      } else if (isHover) {
        targetLift = 0.18;
        if (isMoveTarget) {
          targetEmissive = 0x22c55e;
          targetIntensity = 0.88;
          targetEdgeColor = 0x86efac;
        } else if (unitOnCell) {
          const isAllyUnit = (unitOnCell.owner === this.myTeam);
          const tPal = UNIT_VISUAL_CONFIG.teamPalettes[isAllyUnit ? 'ally' : 'enemy'];
          targetEmissive = tPal.floorEmissive;
          targetIntensity = 0.75;
          targetEdgeColor = selCfg.inspectedEdge;
        } else {
          targetEmissive = 0x0284c7;
          targetIntensity = 0.65;
          targetEdgeColor = 0x38bdf8;
        }
      } else if (isMoveTarget) {
        targetLift = 0.12 + Math.sin(time * 5.0) * 0.04;
        targetEmissive = 0x16a34a;
        targetIntensity = 0.65;
        targetEdgeColor = 0x4ade80;
      } else if (unitOnCell) {
        // Show team ownership clearly on the floor tile beneath every unit (Blue vs Red)
        const isAllyUnit = (unitOnCell.owner === this.myTeam);
        const tPal = UNIT_VISUAL_CONFIG.teamPalettes[isAllyUnit ? 'ally' : 'enemy'];
        targetEmissive = tPal.floorEmissive;
        targetIntensity = 0.6;
        targetEdgeColor = tPal.floorEdge;
      } else if (isBoostPad) {
        targetEmissive = 0x7e22ce;
        targetIntensity = 0.55 + Math.sin(time * 4.0) * 0.15;
        targetEdgeColor = 0xc084fc;
      } else if (isDeployTarget) {
        targetEmissive = 0x0284c7;
        targetIntensity = 0.6;
      }

      mesh.position.y += (mesh.userData.baseCenterY + targetLift - mesh.position.y) * 0.3;
      if (mesh.material && mesh.material.emissive) {
        mesh.material.emissive.setHex(targetEmissive);
        mesh.material.emissiveIntensity = targetIntensity;
      }
      if (mesh.userData.edgeMat && mesh.userData.edgeMat.color) {
        mesh.userData.edgeMat.color.setHex(targetEdgeColor);
      }
    });
  }

  createLaser3D(fromWorld, toWorld, owner, customColor = null) {
    if (!this.scene || !window.THREE) return;
    const isPlayer = (owner === this.myTeam);
    const color = customColor !== null ? customColor : (isPlayer ? 0x00e5ff : 0xff3366);

    const dx = toWorld.x - fromWorld.x;
    const dz = toWorld.z - fromWorld.z;
    const dist = Math.sqrt(dx * dx + dz * dz);
    if (dist < 0.1) return;

    const geom = new THREE.CylinderGeometry(0.1, 0.1, dist, 6);
    geom.rotateX(Math.PI / 2);

    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.95
    });

    const mesh = new THREE.Mesh(geom, mat);
    const midX = (fromWorld.x + toWorld.x) / 2;
    const midZ = (fromWorld.z + toWorld.z) / 2;
    mesh.position.set(midX, 1.2, midZ);
    mesh.lookAt(toWorld.x, 1.2, toWorld.z);

    this.scene.add(mesh);
    this.laserBeams3D.push({ mesh, timer: 0.2, maxTimer: 0.2 });
  }

  update3DLaserBeams(dt) {
    for (let i = this.laserBeams3D.length - 1; i >= 0; i--) {
      const beam = this.laserBeams3D[i];
      beam.timer -= dt;
      if (beam.timer <= 0) {
        this.scene.remove(beam.mesh);
        if (beam.mesh.geometry) beam.mesh.geometry.dispose();
        this.laserBeams3D.splice(i, 1);
      } else {
        beam.mesh.material.opacity = beam.timer / beam.maxTimer;
      }
    }
  }



































  // ================= Movement & Rotation =================
  rotateUnit(unit, delta) {
    if (!unit) return;
    // delta: +1 for clockwise (順回転), -1 for counter-clockwise (逆回転)
    unit.direction = (unit.direction + delta + 6) % 6;
    this.checkReversals(unit);
    sounds.playDeploy();

    const label = (delta > 0) ? "↻ 順回転" : "↺ 逆回転";
    this.showFloatingText(label, this.getUnitScreenPos(unit), '#00e5ff');
    this.validMoveHexes = this.getValidMovesForUnit(unit);
    this.updateActionStatus();
    this.updateUnitInspector();

    if (this.isPvP) {
      this.sendP2P({ type: 'ROTATE', unitKey: unit.key, newDir: unit.direction });
    }
  }

  selectUnitForMovement(unitKey) {
    const unit = this.units.get(unitKey);
    if (!unit || unit.owner !== this.myTeam) {
      this.selectedBoardUnitKey = null;
      this.validMoveHexes = [];
      this.updateActionStatus();
      this.updateUnitInspector();
      return;
    }

    this.selectedBoardUnitKey = unitKey;
    this.selectedDeckIndex = null;
    this.selectedBuffCard = null;
    this.updateDeckSelectionStyles();
    this.updateBuffCardStyles();

    this.validMoveHexes = this.getValidMovesForUnit(unit);
    this.updateActionStatus();
    this.updateUnitInspector();
  }

  getValidMovesForUnit(unit) {
    const valid = [];
    const uData = UNIT_TYPES[unit.id];
    const maxDist = this.hyperBoostCharges > 0 ? 2 : 1;

    for (let d = 0; d < 6; d++) {
      if (uData.moveType === 'FORWARD_ONLY') {
        const relDir = (d - unit.direction + 6) % 6;
        if (relDir !== 0 && relDir !== 1 && relDir !== 5) continue;
      }

      const dirVec = HEX_DIRECTIONS[d];
      for (let dist = 1; dist <= maxDist; dist++) {
        const targetCoord = {
          q: unit.q + dirVec.q * dist,
          r: unit.r + dirVec.r * dist,
          s: unit.s + dirVec.s * dist
        };
        const k = cubeKey(targetCoord);
        const cell = this.grid.get(k);

        if (cell && cell.terrain !== TERRAIN.OBSTACLE && cell.terrain !== TERRAIN.CORE_BOTTOM && cell.terrain !== TERRAIN.CORE_TOP) {
          if (!this.units.has(k)) {
            valid.push(k);
          }
        }
      }
    }
    return valid;
  }

  executeUnitMove(unit, targetKey, isLocalAction = true) {
    if (unit.moveCooldown > 0 || unit.isMoving) {
      this.showFloatingText("COOLDOWN", this.getUnitScreenPos(unit), '#94a3b8');
      return;
    }

    const targetCell = this.grid.get(targetKey);
    if (!targetCell) return;

    if (isLocalAction) {
      if (this.hyperBoostCharges > 0) this.hyperBoostCharges--;
      if (this.quickStepCharges > 0) this.quickStepCharges--;
    }

    const newDir = getDirIndexBetween(unit, targetCell);
    if (newDir !== null) unit.direction = newDir;

    const oldKey = unit.key;
    const oldPos = this.hexToPixel(unit.q, unit.r);
    const newPos = this.hexToPixel(targetCell.q, targetCell.r);

    this.units.delete(oldKey);
    const oldCell = this.grid.get(oldKey);
    if (oldCell) oldCell.owner = null;

    unit.q = targetCell.q;
    unit.r = targetCell.r;
    unit.s = targetCell.s;
    unit.key = targetKey;
    this.units.set(targetKey, unit);
    targetCell.owner = unit.owner;

    const wasHighGround = unit.isHighGround;
    unit.isHighGround = (targetCell.terrain === TERRAIN.HIGH_GROUND);
    unit.antiHack = unit.isHighGround;
    unit.range = UNIT_TYPES[unit.id].range + (unit.isHighGround ? 1 : 0);

    // High Ground Descent Penalty: Moving down from high ground causes 10 seconds fatigue (2x move CD)
    if (wasHighGround && !unit.isHighGround) {
      unit.highGroundFatigueTimer = 10.0;
      this.showFloatingText("⚠️ 高台疲労 (10s 鈍足)", newPos, '#f59e0b');
    }

    unit.isMoving = true;
    unit.renderPos = { x: oldPos.x, y: oldPos.y };
    unit.targetPos = { x: newPos.x, y: newPos.y };
    unit.moveProgress = 0.0;

    this.selectedBoardUnitKey = null;
    this.validMoveHexes = [];
    this.updateActionStatus();

    sounds.playStep();
    this.createDeployParticles(newPos, unit.owner === this.myTeam ? '#00e5ff' : '#ff3366');

    if (this.isPvP && isLocalAction) {
      this.sendP2P({ type: 'MOVE', unitKey: oldKey, targetKey, newDir: unit.direction });
    }
  }

  onMoveComplete(unit) {
    unit.isMoving = false;
    unit.moveProgress = 1.0;
    unit.renderPos = { ...unit.targetPos };

    let cooldownMultiplier = (unit.owner === this.myTeam && this.quickStepCharges > 0) ? 0.5 : 1.0;
    // High ground penalty: 2x move cooldown while on high ground (harder to move/descend)
    if (unit.isHighGround) {
      cooldownMultiplier *= 2.0;
    }
    // Descent fatigue penalty: 2x move cooldown for 10s after descending
    if (unit.highGroundFatigueTimer > 0) {
      cooldownMultiplier *= 2.0;
    }
    unit.moveCooldown = unit.moveCooldownMax * cooldownMultiplier;

    const group = this.unit3DMeshes.get(unit.key);
    if (group) {
      this.refreshBillboardBadge(group, unit);
    }

    this.checkReversals(unit);
    this.fireUnitWeapon(unit);
    unit.fireCooldown = unit.fireRate;

    const screenPos = this.getUnitScreenPos(unit);
    this.showFloatingText("ENGAGED!", screenPos, unit.owner === this.myTeam ? '#00e5ff' : '#ff3366');
  }

  // ================= Reversals =================
  checkReversals(originUnit) {
    let anyReversed = false;
    const originOwner = originUnit.owner;

    for (let d = 0; d < 6; d++) {
      const dir = HEX_DIRECTIONS[d];
      let cur = { q: originUnit.q, r: originUnit.r, s: -originUnit.q - originUnit.r };
      const enemyUnitsInLine = [];
      let lineFlanked = false;

      for (let step = 1; step <= 8; step++) {
        cur = cubeAdd(cur, dir);
        const k = cubeKey(cur);
        const cell = this.grid.get(k);

        if (!cell || cell.terrain === TERRAIN.OBSTACLE) break;

        const target = this.units.get(k);
        if (!target) break;

        if (target.owner !== originOwner) {
          enemyUnitsInLine.push(target);
        } else {
          if (enemyUnitsInLine.length > 0) lineFlanked = true;
          break;
        }
      }

      if (lineFlanked && enemyUnitsInLine.length > 0) {
        enemyUnitsInLine.forEach(target => {
          if (target.invincibleTimer > 0) {
            this.showFloatingText("INVINCIBLE!", this.hexToPixel(target.q, target.r), "#f59e0b");
            return;
          }

          if (target.isHighGround && !originUnit.isHighGround) {
            this.showFloatingText("GUARDED!", this.hexToPixel(target.q, target.r), "#fbbf24");
            return;
          }

          if (target.shield > 0) {
            target.shield--;
            this.showFloatingText("SHIELD BROKE!", this.hexToPixel(target.q, target.r), "#38bdf8");
            sounds.playHit();
            return;
          }

          target.owner = originOwner;
          target.direction = (originOwner === (this.isHost ? 'blue' : 'red')) ? 0 : 3;
          target.flipAnim = { progress: 0.0, duration: 0.65 };

          const c = this.grid.get(target.key);
          if (c) c.owner = originOwner;

          // Instant color and billboard update at frame 0 of reversal
          const targetMesh = this.unit3DMeshes.get(target.key);
          if (targetMesh) {
            this.updateUnitMeshColor(targetMesh, originOwner);
          }

          anyReversed = true;
          if (originOwner === this.myTeam) this.stats.reversals++;

          const pos = this.getUnitScreenPos(target);
          this.createReversalParticles(pos, originOwner === this.myTeam ? '#00e5ff' : '#ff3366');
          this.showFloatingText("REVERSAL!", pos, originOwner === this.myTeam ? '#00e5ff' : '#ff3366');
        });
      }
    }

    if (anyReversed) {
      sounds.playReversal();
      this.triggerBanner("TACTICAL REVERSAL!");
      this.updateUnitCountUI();
    }
  }

  // ================= Combat =================
  updateUnits(dt) {
    if (this.stealthTimer > 0) this.stealthTimer -= dt;
    if (this.enemyStealthTimer > 0) this.enemyStealthTimer -= dt;

    const unitList = Array.from(this.units.values());
    unitList.forEach(unit => {
      if (!this.units.has(unit.key)) return;

      if (unit.invincibleTimer > 0) unit.invincibleTimer -= dt;

      // High Ground Fatigue countdown (after descending from high ground)
      if (unit.highGroundFatigueTimer > 0) {
        const prevSec = Math.ceil(unit.highGroundFatigueTimer);
        unit.highGroundFatigueTimer = Math.max(0, unit.highGroundFatigueTimer - dt);
        if (Math.ceil(unit.highGroundFatigueTimer) !== prevSec) {
          const group = this.unit3DMeshes.get(unit.key);
          if (group) this.refreshBillboardBadge(group, unit);
        }
      }

      if (unit.isMoving) {
        unit.moveProgress += dt * 4.0;
        if (unit.moveProgress >= 1.0) {
          this.onMoveComplete(unit);
        } else {
          unit.renderPos.x += (unit.targetPos.x - unit.renderPos.x) * 0.35;
          unit.renderPos.y += (unit.targetPos.y - unit.renderPos.y) * 0.35;
        }
      } else {
        unit.renderPos = this.hexToPixel(unit.q, unit.r);
      }

      if (unit.fireCooldown > 0) unit.fireCooldown -= dt;
      if (unit.moveCooldown > 0) unit.moveCooldown -= dt;

      if (!unit.isMoving && unit.fireCooldown <= 0 && unit.range > 0) {
        this.fireUnitWeapon(unit);
        unit.fireCooldown = unit.fireRate;
      }
    });
  }

  fireUnitWeapon(unit) {
    const uData = UNIT_TYPES[unit.id];
    if (!uData || uData.range <= 0) return;

    const fromPixel = this.hexToPixel(unit.q, unit.r);

    uData.dirs.forEach(relDir => {
      const actualDirIdx = (unit.direction + relDir) % 6;
      const dirVec = HEX_DIRECTIONS[actualDirIdx];

      let cur = { q: unit.q, r: unit.r, s: -unit.q - unit.r };
      let lastPixel = fromPixel;

      for (let dist = 1; dist <= unit.range; dist++) {
        cur = cubeAdd(cur, dirVec);
        const k = cubeKey(cur);
        const cell = this.grid.get(k);

        if (!cell) break;

        const curPixel = this.hexToPixel(cur.q, cur.r);
        lastPixel = curPixel;

        if (cell.terrain === TERRAIN.OBSTACLE && !unit.isHighGround) {
          this.createLaserBeam(fromPixel, curPixel, unit.owner);
          break;
        }

        if (unit.owner === this.myTeam && cell.terrain === TERRAIN.CORE_TOP) {
          this.damageCore('enemy', 1);
          this.createLaserBeam(fromPixel, curPixel, unit.owner);
          this.createHitSparks(curPixel, '#ff3366');
          break;
        } else if (unit.owner === this.enemyTeam && cell.terrain === TERRAIN.CORE_BOTTOM) {
          this.damageCore('player', 1);
          this.createLaserBeam(fromPixel, curPixel, unit.owner);
          this.createHitSparks(curPixel, '#00e5ff');
          break;
        }

        const targetUnit = this.units.get(k);
        if (targetUnit) {
          if (targetUnit.id === 'REFLECTOR' && targetUnit.owner === unit.owner) {
            this.createLaserBeam(fromPixel, curPixel, unit.owner);
            const reflectedDir = (actualDirIdx + 1) % 6;
            this.fireReflectedBeam(cur, reflectedDir, unit.owner, unit.range - dist);
            break;
          }

          if (targetUnit.owner !== unit.owner) {
            this.createLaserBeam(fromPixel, curPixel, unit.owner);
            this.createHitSparks(curPixel, unit.owner === this.myTeam ? '#00e5ff' : '#ff3366');

            // High Ground Combat Dynamics:
            // 1. Firing down from high ground grants +1 damage bonus!
            // 2. Firing up from low ground against high ground reduces damage by 1 (minimum 1).
            let dmg = uData.power || 1;
            if (unit.isHighGround && !targetUnit.isHighGround) {
              dmg += 1; // High ground firepower bonus!
            } else if (!unit.isHighGround && targetUnit.isHighGround) {
              dmg = Math.max(1, dmg - 1); // Fortified high ground resistance
            }

            this.applyDamageToUnit(targetUnit, dmg, unit, true);

            if (unit.id === 'DISRUPTOR' && targetUnit.hp > 0 && targetUnit.invincibleTimer <= 0) {
              targetUnit.direction = (targetUnit.direction + Math.floor(Math.random() * 4) + 1) % 6;
              const screenPos = this.getUnitScreenPos(targetUnit);
              this.showFloatingText("DISRUPTED!", screenPos, "#a855f7");
            }
            break;
          }
        }
      }

      this.createLaserBeam(fromPixel, lastPixel, unit.owner);
    });

    sounds.playLaser();
  }

  fireReflectedBeam(originCoord, dirIdx, owner, remainingRange) {
    const dirVec = HEX_DIRECTIONS[dirIdx];
    let cur = { ...originCoord };
    const fromPixel = this.hexToPixel(originCoord.q, originCoord.r);
    let lastPixel = fromPixel;

    for (let dist = 1; dist <= remainingRange; dist++) {
      cur = cubeAdd(cur, dirVec);
      const k = cubeKey(cur);
      const cell = this.grid.get(k);
      if (!cell || cell.terrain === TERRAIN.OBSTACLE) break;

      const curPixel = this.hexToPixel(cur.q, cur.r);
      lastPixel = curPixel;

      if (owner === this.myTeam && cell.terrain === TERRAIN.CORE_TOP) {
        this.damageCore('enemy', 1);
        break;
      } else if (owner === this.enemyTeam && cell.terrain === TERRAIN.CORE_BOTTOM) {
        this.damageCore('player', 1);
        break;
      }

      const targetUnit = this.units.get(k);
      if (targetUnit && targetUnit.owner !== owner) {
        this.applyDamageToUnit(targetUnit, 1, null, true);
        break;
      }
    }
    this.createLaserBeam(fromPixel, lastPixel, owner);
  }

  createLaserBeam(from, to, owner) {
    this.laserBeams.push({
      from, to,
      color: owner === this.myTeam ? '#00e5ff' : '#ff3366',
      timer: 0.15,
      maxTimer: 0.15
    });

    const h1 = this.pixelToHex(from.x, from.y);
    const h2 = this.pixelToHex(to.x, to.y);
    const wFrom = this.hexToWorld3D(h1.q, h1.r);
    const wTo = this.hexToWorld3D(h2.q, h2.r);
    this.createLaser3D(wFrom, wTo, owner);
  }

  damageCore(target, amount) {
    this.applyDamageToCore(target, amount, true);
  }

  applyDamageToCore(target, amount, broadcast = true) {
    sounds.playHit();
    if (target === 'enemy') {
      this.enemyHp = Math.max(0, this.enemyHp - amount);
      this.stats.damageDealt += amount;
      this.enemyHpEl.textContent = this.enemyHp;
      this.enemyHpBar.style.width = `${(this.enemyHp / this.maxHp) * 100}%`;
      if (this.enemyHp <= 0) this.resolveMatchVictory(true);
    } else {
      this.playerHp = Math.max(0, this.playerHp - amount);
      this.playerHpEl.textContent = this.playerHp;
      this.playerHpBar.style.width = `${(this.playerHp / this.maxHp) * 100}%`;
      if (this.playerHp <= 0) this.resolveMatchVictory(false);
    }

    if (this.isPvP && broadcast) {
      this.sendP2P({ type: 'DAMAGE_CORE', target, amount });
    }
  }

  // ================= UNIT DAMAGE & DESTRUCTION SYSTEM =================
  applyDamageToUnit(targetUnit, amount, attackerUnit = null, broadcast = true) {
    if (!targetUnit || targetUnit.hp <= 0) return;

    if (targetUnit.invincibleTimer > 0) {
      const pos = this.getUnitScreenPos(targetUnit);
      this.showFloatingText("INVINCIBLE!", pos, "#f59e0b");
      return;
    }

    sounds.playHit();
    targetUnit.hp = Math.max(0, targetUnit.hp - amount);

    const pos = this.getUnitScreenPos(targetUnit);
    this.createHitSparks(pos, targetUnit.owner === this.myTeam ? '#ff3366' : '#00e5ff');
    this.showFloatingText(`-${amount} HP`, pos, '#ef4444');

    // Refresh billboard badge to show real-time remaining HP
    const group = this.unit3DMeshes.get(targetUnit.key);
    if (group) {
      this.refreshBillboardBadge(group, targetUnit);
    }

    if (this.isPvP && broadcast) {
      this.sendP2P({
        type: 'DAMAGE_UNIT',
        unitKey: targetUnit.key,
        amount: amount,
        attackerKey: attackerUnit ? attackerUnit.key : null
      });
    }

    // Unit destroyed if HP reaches 0: removed from board
    if (targetUnit.hp <= 0) {
      this.destroyUnit(targetUnit, broadcast);
    }
  }

  destroyUnit(unit, broadcast = true) {
    const key = unit.key;
    if (!this.units.has(key)) return;

    sounds.playHit();
    const pos = this.getUnitScreenPos(unit);
    this.createReversalParticles(pos, '#ef4444');
    this.showFloatingText("💥 DESTROYED!", pos, '#ef4444');

    // Remove 3D Mesh
    const group = this.unit3DMeshes.get(key);
    if (group) {
      this.scene.remove(group);
      this.unit3DMeshes.delete(key);
    }

    // Clear board occupancy
    const cell = this.grid.get(key);
    if (cell) {
      cell.owner = null;
    }

    // Remove from unit registry
    this.units.delete(key);
    this.updateUnitCountUI();

    if (this.selectedBoardUnitKey === key) {
      this.selectedBoardUnitKey = null;
      this.validMoveHexes = [];
      this.updateActionStatus();
    }

    if (this.isPvP && broadcast) {
      this.sendP2P({
        type: 'DESTROY_UNIT',
        unitKey: key
      });
    }
  }

  // ================= Rating System =================
  resolveMatchVictory(isPlayerWin) {
    if (this.isGameOver) return;
    this.isGameOver = true;
    let oldRate = this.myRate;
    let diff = 0;

    if (isPlayerWin) {
      diff = Math.max(1, Math.round(this.enemyRate * 0.25));
      this.myRate += diff;
    } else {
      const rawDiff = -Math.max(1, Math.round(this.myRate * 0.10));
      this.myRate = Math.max(100, this.myRate + rawDiff);
      diff = this.myRate - oldRate;
    }

    localStorage.setItem('hex_bastion_rate', this.myRate.toString());
    this.playerRateEl.textContent = this.myRate;

    // Stage 4: Defeated Core Collapse & Victory/Defeat Presentation
    const defeatedSide = isPlayerWin ? 'red' : 'blue';
    this.coreCollapse[defeatedSide] = 0.01;
    this.cameraShake = { timer: 0.45, intensity: 0.35 };
    const defeatedTeam = isPlayerWin ? this.getEnemyCtbTeam() : this.getMyCtbTeam();
    const defCore = this.isCtbMode() && this.ctbEngine?.cores?.[defeatedTeam];
    if (defCore) {
      const cPos = this.getHexScreenPos(defCore.q, defCore.r);
      this.createKillBurst(cPos, isPlayerWin ? '#00e5ff' : '#ff3366');
      this.spawnFxAnim({ type: 'ring_wave', x: cPos.x, y: cPos.y, rStart: 12, rEnd: 140, color: isPlayerWin ? '#38bdf8' : '#ef4444', lineWidth: 6, duration: 0.75 });
      this.spawnCoreRipple(defeatedTeam, isPlayerWin ? '#38bdf8' : '#ff3366');
    }
    this.triggerBanner(isPlayerWin ? '🏆 ENEMY CORE SHATTERED!' : '💥 CORE BREACHED...');

    const modal = document.getElementById('gameover-modal');
    const card = modal?.querySelector('.modal-card');
    const title = document.getElementById('gameover-title');
    const descEl = document.getElementById('gameover-desc');
    const rateDisplay = document.getElementById('rate-change-display');

    if (card) {
      card.classList.toggle('victory-theme', isPlayerWin);
      card.classList.toggle('defeat-theme', !isPlayerWin);
    }
    title.textContent = isPlayerWin ? '🏆 VICTORY!' : '💥 DEFEAT...';
    title.className = isPlayerWin ? 'win-title' : 'lose-title';
    descEl.textContent = isPlayerWin ? '敵の本拠地コアを完全撃破！防衛戦を制しました！' : '自軍コアが崩壊しました... 再編してリベンジしましょう。';

    const sign = diff > 0 ? `+${diff}` : (diff === 0 ? '±0 / 下限100' : `${diff}`);
    rateDisplay.textContent = `${oldRate} ➔ ${this.myRate} (${sign})`;
    rateDisplay.style.color = isPlayerWin ? '#34d399' : (diff === 0 ? '#94a3b8' : '#ff3366');

    document.getElementById('stat-reversals').textContent = this.stats.reversals;
    document.getElementById('stat-damage').textContent = this.stats.damageDealt;
    if (this._rtdbRoomRef) {
      const refToClean = this._rtdbRoomRef;
      refToClean.child('status').set('ended').catch(() => {});
      setTimeout(() => {
        if (this._rtdbRole === 'host') refToClean.remove().catch(() => {});
        this._cleanupP2P(false);
      }, 3000);
    }
    setTimeout(() => {
      if (this.isGameOver && modal) modal.classList.remove('hidden');
    }, 850);
  }

  // ================= Buff Cards =================
  useBuffCard(card, targetHexKey = null) {
    if (card.used || !this.isBattleActive || this.isGameOver) return;
    const cardCost = card.cost || 2;
    if (this.playerEnergy < cardCost) {
      this.showFloatingText(`ENERGY不足! (必要: ${cardCost})`, { x: this.centerX, y: Math.max(80, this.centerY - 40) }, '#ff3366');
      sounds.playAlert();
      return;
    }

    let success = false;
    const centerToastPos = { x: this.centerX, y: Math.max(80, this.centerY - 40) };

    switch (card.id) {
      case 'STEALTH':
        this.stealthTimer = 10;
        this.showFloatingText("🦎 STEALTH ACTIVE (10s)!", centerToastPos, '#a855f7');
        sounds.playBuff();
        success = true;
        break;

      case 'INVINCIBLE':
        if (!targetHexKey) return;
        const targetUnit = this.units.get(targetHexKey);
        if (targetUnit && targetUnit.owner === this.myTeam) {
          targetUnit.invincibleTimer = 10;
          sounds.playBuff();
          this.showFloatingText("🦍 INVINCIBLE (10s)!", this.getUnitScreenPos(targetUnit), '#f59e0b');
          success = true;
        }
        break;

      case 'HYPER_BOOST':
        this.hyperBoostCharges = 3;
        if (this.selectedBoardUnitKey && this.units.has(this.selectedBoardUnitKey)) {
          this.validMoveHexes = this.getValidMovesForUnit(this.units.get(this.selectedBoardUnitKey));
        }
        this.showFloatingText("🐆 HYPER BOOST (2マス跳躍×3)!", centerToastPos, '#38bdf8');
        sounds.playBuff();
        success = true;
        break;

      case 'QUICK_STEP':
        this.quickStepCharges = 5;
        this.showFloatingText("🐇 QUICK STEP (移動CD半減×5)!", centerToastPos, '#34d399');
        sounds.playBuff();
        success = true;
        break;

      case 'MIND_DISRUPT':
        if (!this.isPvP && this.enemyCards) {
          const available = BUFF_CARDS_DB.filter(c => !this.enemyCards.some(ec => ec.id === c.id && ec.used));
          this.enemyCards = this.enemyCards.map(c => {
            if (c.used) return c;
            const pool = available.length > 0 ? available : BUFF_CARDS_DB;
            const pick = pool[Math.floor(Math.random() * pool.length)];
            return { ...pick, used: false };
          });
          this.updateEnemyCardsUI();
        }
        sounds.playBuff();
        this.showFloatingText("🦊 MIND SHUFFLE!", centerToastPos, '#ec4899');
        success = true;
        break;

      case 'SPY_SATELLITE':
        this.spySatelliteActive = true;
        this.updateEnemyCardsUI();
        this.showFloatingText("🦉 SPY SATELLITE ONLINE!", centerToastPos, '#fbbf24');
        sounds.playBuff();
        success = true;
        break;

      case 'ENERGY_SURGE':
        if (!targetHexKey) return;
        const targetUnitEle = this.units.get(targetHexKey);
        if (targetUnitEle && targetUnitEle.owner === this.myTeam) {
          const oldMax = targetUnitEle.maxHp;
          targetUnitEle.maxHp = Math.max(oldMax + 1, Math.round(targetUnitEle.maxHp * 1.3));
          const hpGain = targetUnitEle.maxHp - oldMax;
          targetUnitEle.hp = Math.min(targetUnitEle.maxHp, targetUnitEle.hp + hpGain);

          const group = this.unit3DMeshes.get(targetUnitEle.key);
          if (group) {
            this.refreshBillboardBadge(group, targetUnitEle);
          }

          sounds.playBuff();
          const screenPos = this.getUnitScreenPos(targetUnitEle);
          this.showFloatingText(`🐘 HP x1.3! (${targetUnitEle.hp}/${targetUnitEle.maxHp})`, screenPos, '#22c55e');
          success = true;
        }
        break;

      case 'SCAFFOLD':
        if (!targetHexKey) return;
        const cell = this.grid.get(targetHexKey);
        if (cell && cell.terrain === TERRAIN.EMPTY) {
          cell.terrain = TERRAIN.HIGH_GROUND;
          this.build3DGrid();
          sounds.playBuff();
          this.showFloatingText("🐢 HIGH GROUND ERECTED!", this.getHexScreenPos(cell.q, cell.r), '#fbbf24');
          success = true;
        }
        break;

      case 'OVERCHARGE':
        if (!targetHexKey) return;
        const u = this.units.get(targetHexKey);
        if (u && u.owner === this.myTeam) {
          u.range += 2;
          sounds.playBuff();
          this.showFloatingText("🦅 RANGE +2!", this.getUnitScreenPos(u), '#00e5ff');
          success = true;
        }
        break;

      case 'ANTIHACK':
        if (!targetHexKey) return;
        const u2 = this.units.get(targetHexKey);
        if (u2 && u2.owner === this.myTeam) {
          u2.shield = (u2.shield || 0) + 1;
          sounds.playBuff();
          this.showFloatingText("🦏 SHIELD +1!", this.getUnitScreenPos(u2), '#38bdf8');
          success = true;
        }
        break;
    }

    if (success) {
      this.playerEnergy = Math.max(0, this.playerEnergy - cardCost);
      if (this.energyValEl) this.energyValEl.textContent = `${Math.floor(this.playerEnergy)} / ${this.maxEnergy}`;
      if (this.energyMeterEl) this.energyMeterEl.style.width = `${(this.playerEnergy / this.maxEnergy) * 100}%`;

      card.used = true;
      this.selectedBuffCard = null;
      this.updateBuffCardStyles();
      this.updateActionStatus();
      this.updateUnitInspector();

      if (this.isPvP) {
        this.sendP2P({ type: 'CARD_USE', card: { id: card.id, name: card.name }, targetKey: targetHexKey });
      }
    }
  }

  reshuffleMyUnspentCards() {
    let unspentCount = 0;
    this.myCards.forEach(c => { if (!c.used) unspentCount++; });

    if (unspentCount > 0) {
      const unusedIds = this.myCards.map(c => c.id);
      const available = BUFF_CARDS_DB.filter(c => !unusedIds.includes(c.id));
      const newShuffled = [...available].sort(() => 0.5 - Math.random());

      let replaceIdx = 0;
      this.myCards.forEach(c => {
        if (!c.used && newShuffled[replaceIdx]) {
          Object.assign(c, newShuffled[replaceIdx]);
          replaceIdx++;
        }
      });

      this.setupBuffCardsDOM();
      this.showFloatingText("CARDS SHUFFLED!", { x: this.centerX, y: this.centerY + 140 }, '#ec4899');
    }
  }



































  // ================= AI =================
  updateAI(dt) {
    if (this.isGameOver || this.isPvP) return;

    if (this.aiEnergy < this.maxEnergy) {
      this.aiEnergy = Math.min(this.maxEnergy, this.aiEnergy + dt * 0.75);
    }

    const now = performance.now() / 1000;
    let baseActionDelay = 2.4; // NORMAL: was 1.6s
    if (this.cpuDifficulty === 'EASY') baseActionDelay = 3.6; // was 3.0s
    else if (this.cpuDifficulty === 'HARD') baseActionDelay = 1.2; // was 0.9s

    const actionDelay = baseActionDelay * this.getRecastMultiplier();
    if (now - this.aiLastActionTime < actionDelay) return;

    // AI Card Usage: tuned probability + minimum 10s cooldown so cards aren't spammed
    const cardUseProb = (this.cpuDifficulty === 'HARD') ? 0.22 : (this.cpuDifficulty === 'EASY' ? 0.05 : 0.10);
    const unspentAiCards = this.enemyCards.filter(c => !c.used);
    if (unspentAiCards.length > 0 && (now - this.aiLastCardTime >= 10.0) && Math.random() < cardUseProb) {
      const cardToUse = unspentAiCards[0];
      cardToUse.used = true;
      this.notifyCardUsedByEnemy(cardToUse);
      this.applyEnemyCardEffect(cardToUse, null);
      this.updateEnemyCardsUI();
      this.aiLastActionTime = now;
      this.aiLastCardTime = now;
      return;
    }

    const aiUnits = Array.from(this.units.values()).filter(u => u.owner === this.enemyTeam && !u.isMoving && u.moveCooldown <= 0);

    // AI Move: relaxed move probabilities so CPU doesn't feel like a relentless machine
    const moveProb = (this.cpuDifficulty === 'HARD') ? 0.75 : (this.cpuDifficulty === 'EASY' ? 0.35 : 0.50);
    if (aiUnits.length > 0 && Math.random() < moveProb) {
      const unitToMove = aiUnits[Math.floor(Math.random() * aiUnits.length)];
      const validMoves = this.getValidMovesForUnit(unitToMove);

      if (validMoves.length > 0) {
        let chosenKey = validMoves[0];

        const isRelaxedMove = (this.cpuDifficulty === 'EASY' && Math.random() < 0.50) ||
                              (this.cpuDifficulty === 'NORMAL' && Math.random() < 0.25);

        if (isRelaxedMove) {
          // Relaxed/random lateral move: gives the player opportunities to exploit!
          chosenKey = validMoves[Math.floor(Math.random() * validMoves.length)];
        } else {
          // Tactical scoring
          const scoredMoves = validMoves.map(k => {
            const c = this.grid.get(k);
            let score = (c.r - unitToMove.r) * 4;
            if (c.terrain === TERRAIN.HIGH_GROUND) score += (this.cpuDifficulty === 'HARD' ? 10 : 5);
            // On HARD, bonus for moving closer to player core
            if (this.cpuDifficulty === 'HARD') {
              score += (c.r) * 2;
            }
            return { key: k, score };
          });

          scoredMoves.sort((a, b) => b.score - a.score);
          chosenKey = scoredMoves[0].key;
        }

        this.executeUnitMove(unitToMove, chosenKey, false);
        this.aiLastActionTime = now;
        return;
      }
    }

    // Policy B: No mid-battle deployment. Players fight purely with fielded units.
  }



































  // ================= UI Setup =================
  setupDeckDOM() {
    const container = document.getElementById('unit-deck-container');
    container.innerHTML = '';
    this.deckCardElements = [];

    this.deckSlots.forEach((slot, index) => {
      const data = UNIT_TYPES[slot.unitId];
      const card = document.createElement('div');
      card.className = 'unit-card';

      card.innerHTML = `
        <span class="cost-badge">${data.cost}</span>
        <canvas class="unit-icon-canvas" width="36" height="36"></canvas>
        <div class="unit-name">${data.name}</div>
        <div class="recast-overlay hidden">
          <span class="recast-time">0.0s</span>
        </div>
      `;

      const iconCanvas = card.querySelector('.unit-icon-canvas');
      this.drawUnitIcon(iconCanvas.getContext('2d'), slot.unitId, 18, 18, '#00e5ff');

      card.addEventListener('mouseenter', (e) => {
        this.showTooltip(e, data.name, `コスト: ${data.cost} | 射程: ${data.range} | 移動CD: ${(data.moveCooldown * this.getRecastMultiplier()).toFixed(1)}s`, data.desc);
      });
      card.addEventListener('mouseleave', () => this.hideTooltip());

      card.addEventListener('click', (e) => {
        e.stopPropagation();
        sounds.init();

        const now = performance.now() / 1000;
        if (slot.readyAt > now) return;

        if (this.getUnitCount(this.myTeam) >= this.getMaxUnits()) {
          this.showFloatingText(`駒数上限（${this.getMaxUnits()}体）です！`, this.mouseCanvasPos, '#fbbf24');
          return;
        }

        if (this.selectedDeckIndex === index) {
          this.selectedDeckIndex = null;
        } else {
          this.selectedDeckIndex = index;
          this.selectedBuffCard = null;
          this.selectedBoardUnitKey = null;
          this.validMoveHexes = [];
        }
        this.updateDeckSelectionStyles();
        this.updateBuffCardStyles();
        this.updateActionStatus();
        this.updateUnitInspector();
      });

      container.appendChild(card);
      this.deckCardElements.push(card);
    });
  }

  setupBuffCardsDOM() {
    const container = document.getElementById('buff-cards-container');
    container.innerHTML = '';
    this.buffCardElements = [];

    this.myCards.forEach((card) => {
      const el = document.createElement('div');
      el.className = 'tactical-card';
      el.innerHTML = `
        <span class="card-cost-badge">⚡${card.cost || 2}</span>
        <span class="card-icon">${card.icon}</span>
        <div class="card-name">${card.name}</div>
        <div style="display: flex; gap: 3px; justify-content: center; align-items: center; margin-top: 2px;">
          <span class="card-tag">${card.tag}</span>
          ${card.scopeLabel ? `<span class="card-scope-badge">${card.scopeLabel}</span>` : ''}
        </div>
      `;

      el.addEventListener('mouseenter', (e) => {
        this.showTooltip(e, card.name, `⚡コスト:${card.cost || 2} | ${card.tag} (${card.duration || ''}) ${card.scopeLabel ? '[' + card.scopeLabel + ']' : ''}`, card.desc);
      });
      el.addEventListener('mouseleave', () => this.hideTooltip());

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        sounds.init();
        if (card.used) return;

        if (['STEALTH', 'HYPER_BOOST', 'QUICK_STEP', 'MIND_DISRUPT', 'SPY_SATELLITE'].includes(card.id)) {
          this.useBuffCard(card);
          return;
        }

        if (this.selectedBuffCard === card) {
          this.selectedBuffCard = null;
        } else {
          this.selectedBuffCard = card;
          this.selectedDeckIndex = null;
          this.selectedBoardUnitKey = null;
          this.validMoveHexes = [];
        }
        this.updateBuffCardStyles();
        this.updateDeckSelectionStyles();
        this.updateActionStatus();
      });

      container.appendChild(el);
      this.buffCardElements.push(el);
    });
  }

  setupBriefingCardsDOM() {
    this.briefingCardsContainer.innerHTML = '';
    this.myCards.forEach(card => {
      const item = document.createElement('div');
      item.className = 'briefing-card-item';
      item.innerHTML = `
        <span class="briefing-card-icon">${card.icon}</span>
        <div class="briefing-card-name">${card.name}</div>
        <div style="display: flex; gap: 6px; justify-content: center; align-items: center; margin-top: 4px; margin-bottom: 4px;">
          <span class="briefing-card-tag">${card.tag}</span>
          ${card.scopeLabel ? `<span class="briefing-card-scope-badge">${card.scopeLabel}</span>` : ''}
        </div>
        <div class="briefing-card-desc">${card.desc}</div>
      `;
      this.briefingCardsContainer.appendChild(item);
    });
  }

  // ================= ALL 10 CARDS ARCHIVE DOM =================
  setupCardArchiveDOM() {
    const grid = document.getElementById('all-cards-archive-grid');
    if (!grid) return;
    grid.innerHTML = '';

    BUFF_CARDS_DB.forEach(card => {
      const item = document.createElement('div');
      item.className = 'archive-card-item';
      item.innerHTML = `
        <span class="archive-card-icon">${card.icon}</span>
        <div class="archive-card-name">${card.name}</div>
        <div style="display: flex; gap: 6px; justify-content: center; align-items: center; margin-top: 4px; margin-bottom: 4px;">
          <span class="archive-card-tag">${card.tag}</span>
          ${card.scopeLabel ? `<span class="archive-card-scope-badge">${card.scopeLabel}</span>` : ''}
        </div>
        <div class="archive-card-desc">${card.desc}</div>
      `;
      grid.appendChild(item);
    });
  }

  // ================= UNIT DRAFT SELECTOR UI =================
  setupDraftUnitsDOM() {
    this.draftUnitsContainer.innerHTML = '';
    this.selectedDraftUnitIds = [];
    this.updateDraftNeedCounter();

    Object.values(UNIT_TYPES).forEach(u => {
      const item = document.createElement('div');
      item.className = 'draft-unit-item';
      item.innerHTML = `
        <span class="check-badge">✓</span>
        <canvas class="unit-icon-canvas" width="32" height="32"></canvas>
        <div class="draft-unit-name">${u.name}</div>
        <div class="draft-unit-role">${u.role}</div>
      `;

      const iconCanvas = item.querySelector('.unit-icon-canvas');
      this.drawUnitIcon(iconCanvas.getContext('2d'), u.id, 16, 16, '#00e5ff');

      item.addEventListener('click', () => {
        sounds.init();
        const maxPick = this.getDraftNeedCount();
        const existingIdx = this.selectedDraftUnitIds.indexOf(u.id);

        if (existingIdx >= 0) {
          this.selectedDraftUnitIds.splice(existingIdx, 1);
          item.classList.remove('selected');
        } else {
          if (this.selectedDraftUnitIds.length < maxPick) {
            this.selectedDraftUnitIds.push(u.id);
            item.classList.add('selected');
          } else {
            this.showFloatingText(`最大${maxPick}体まで選択可能です`, { x: this.centerX, y: this.centerY }, '#fbbf24');
          }
        }
        this.updateDraftNeedCounter();
      });

      this.draftUnitsContainer.appendChild(item);
    });
  }

  updateDraftNeedCounter() {
    const need = this.getDraftNeedCount();
    const remain = Math.max(0, need - this.selectedDraftUnitIds.length);
    this.draftNeedCountEl.textContent = remain;
  }

  startDraftCountdown() {
    if (this.draftTimerInterval) clearInterval(this.draftTimerInterval);
    // CPU match or draftTimeLimit <= 0: completely abolish timer (100% unlimited time)
    if (!this.isPvP || this.draftTimeLimit <= 0) {
      if (this.draftTimerBadge) {
        this.draftTimerBadge.textContent = '⏱️ ドラフト時間: 無制限（作戦決定で出撃）';
      }
      return;
    }
    this.draftTimerSeconds = this.draftTimeLimit;
    this.draftTimerBadge.textContent = `作戦決定まで: ${this.draftTimerSeconds}s`;

    this.draftTimerInterval = setInterval(() => {
      this.draftTimerSeconds--;
      this.draftTimerBadge.textContent = `作戦決定まで: ${this.draftTimerSeconds}s`;

      if (this.draftTimerSeconds <= 0) {
        clearInterval(this.draftTimerInterval);
        this.startCountdownSequence(true);
      }
    }, 1000);
  }

  updateEnemyCardsUI() {
    this.enemyCardsContainer.innerHTML = '';
    const isOpen = (!this.isPvP) || this.spySatelliteActive;

    this.enemyCards.forEach(card => {
      const el = document.createElement('div');
      if (isOpen) {
        el.className = `enemy-mini-card revealed ${card.used ? 'used' : ''}`;
        el.innerHTML = `
          <span>${card.icon}</span>
          <span class="enemy-card-name">${card.name}</span>
        `;
        el.addEventListener('mouseenter', (e) => this.showTooltip(e, `[敵手札] ${card.name}`, `${card.tag} (${card.duration || ''})`, card.desc));
        el.addEventListener('mouseleave', () => this.hideTooltip());
      } else {
        el.className = `enemy-mini-card hidden-card ${card.used ? 'used' : ''}`;
        el.innerHTML = `<span>?</span>`;
      }
      this.enemyCardsContainer.appendChild(el);
    });
  }

  updateDeckSelectionStyles() {
    this.deckCardElements.forEach((el, idx) => {
      if (this.selectedDeckIndex === idx) el.classList.add('selected');
      else el.classList.remove('selected');
    });
  }

  updateBuffCardStyles() {
    this.buffCardElements.forEach((el, idx) => {
      const card = this.myCards[idx];
      if (card.used) {
        el.classList.add('used');
        el.classList.remove('selected');
      } else if (this.selectedBuffCard === card) {
        el.classList.add('selected');
      } else {
        el.classList.remove('selected');
      }
    });
  }

  updateDeckCooldowns() {
    const now = performance.now() / 1000;
    this.deckSlots.forEach((slot, index) => {
      const el = this.deckCardElements[index];
      if (!el) return;

      const remaining = Math.max(0, slot.readyAt - now);
      const overlay = el.querySelector('.recast-overlay');
      const timeSpan = el.querySelector('.recast-time');

      if (remaining > 0) {
        el.classList.add('on-cooldown');
        overlay.classList.remove('hidden');
        timeSpan.textContent = `${remaining.toFixed(1)}s`;
      } else {
        el.classList.remove('on-cooldown');
        overlay.classList.add('hidden');
      }
    });
  }

  updateActionStatus() {
    if (this.selectedBoardUnitKey) {
      const unit = this.units.get(this.selectedBoardUnitKey);
      this.actionTextEl.textContent = `【${unit.name}】緑マスで移動 / 駒自身をクリックで回転`;
      this.actionTextEl.style.color = '#34d399';
    } else if (this.selectedBuffCard !== null) {
      this.actionTextEl.textContent = `【${this.selectedBuffCard.name}】対象マス/ユニットをクリック`;
      this.actionTextEl.style.color = '#fbbf24';
    } else {
      this.actionTextEl.textContent = '味方駒クリックで選択・移動 / 右クリックで逆回転・解除 / WASDでカメラ移動 / ホイールでズーム';
      this.actionTextEl.style.color = '#94a3b8';
    }
  }

  startCountdownSequence(broadcast = true) {
    if (this.isCountingDown) return;
    this.isCountingDown = true;
    if (this.draftTimerInterval) clearInterval(this.draftTimerInterval);

    this.deployDraftedUnits();

    this.briefingModal.classList.add('hidden');
    this.countdownOverlay.classList.remove('hidden');

    if (this.isPvP && broadcast) {
      this.sendP2P({ type: 'START_BATTLE' });
    }

    let count = 3;
    this.countdownText.textContent = count;
    sounds.playCountdown();

    if (this.countdownInterval) clearInterval(this.countdownInterval);
    this.countdownInterval = setInterval(() => {
      count--;
      if (count > 0) {
        this.countdownText.textContent = count;
        sounds.playCountdown();
      } else if (count === 0) {
        this.countdownText.textContent = 'ENGAGE!';
        sounds.playStartHorn();
      } else {
        clearInterval(this.countdownInterval);
        this.countdownInterval = null;
        this.countdownOverlay.classList.add('hidden');
        this.isBattleActive = true;
        this.isCountingDown = false;
        this.lastTime = performance.now();
        const startSec = performance.now() / 1000;
        this.aiLastActionTime = startSec + 2.0; // Grace period for player opening move
        this.aiLastCardTime = startSec + 6.0;   // Grace period before CPU uses cards
        this.updateUnitInspector();
      }
    }, 850);
  }



































  // ================= Rendering Loop =================
  render(currentTime) {
    const dt = (currentTime - this.lastTime) / 1000 || 0;
    this.lastTime = currentTime;

    // Throttle 3D background rendering when full-screen modal overlays are active to eliminate UI stutter on low-spec laptops
    const isModalActive = (this.startModal && !this.startModal.classList.contains('hidden')) ||
      (this.briefingModal && !this.briefingModal.classList.contains('hidden')) ||
      (this.helpModal && !this.helpModal.classList.contains('hidden')) ||
      (this.cardArchiveModal && !this.cardArchiveModal.classList.contains('hidden'));

    if (isModalActive) {
      this.modalFrameCount = (this.modalFrameCount || 0) + 1;
      if (this.modalFrameCount % 4 !== 0) {
        requestAnimationFrame((t) => this.render(t));
        return;
      }
    }

    // WASD Camera Pan Movement (+ Shift for 1.5x Sprint Speed)
    if (this.keysDown.w || this.keysDown.s || this.keysDown.a || this.keysDown.d) {
      const speedMult = this.keysDown.shift ? 1.5 : 1.0;
      const speed = 12.0 * dt * speedMult;
      if (this.keysDown.w) this.cameraPanOffset.y += speed;
      if (this.keysDown.s) this.cameraPanOffset.y -= speed;
      if (this.keysDown.a) this.cameraPanOffset.x -= speed;
      if (this.keysDown.d) this.cameraPanOffset.x += speed;

      // Safe bounds within arena
      this.cameraPanOffset.x = Math.max(-14, Math.min(14, this.cameraPanOffset.x));
      this.cameraPanOffset.y = Math.max(-16, Math.min(16, this.cameraPanOffset.y));
      this.updateCameraPosition();
    }

    const isOverlayPaused = !this.isPvP && (
      (this.helpModal && !this.helpModal.classList.contains('hidden')) ||
      (this.cardArchiveModal && !this.cardArchiveModal.classList.contains('hidden'))
    );

    if (this.isBattleActive && !this.isGameOver && !isOverlayPaused) {
      if (this.isCtbMode()) {
        if (this.gameTimerEl && this.ctbEngine) {
          this.gameTimerEl.textContent = `T${this.ctbEngine.turnCount}`;
        }
      } else {
        if (this.playerEnergy < this.maxEnergy) {
          this.playerEnergy = Math.min(this.maxEnergy, this.playerEnergy + dt * 0.8);
          if (this.energyValEl) this.energyValEl.textContent = `${Math.floor(this.playerEnergy)} / ${this.maxEnergy}`;
          if (this.energyMeterEl) this.energyMeterEl.style.width = `${(this.playerEnergy / this.maxEnergy) * 100}%`;
          if (!this.selectedBoardUnitKey && this.inspectStatRange) {
            this.inspectStatRange.textContent = `エネルギー: ${Math.floor(this.playerEnergy)}/${this.maxEnergy}`;
          }
        }

        if (this.gameMode === 'TACTICAL') {
          this.gameTimerEl.textContent = '∞';
        } else {
          this.matchTime = Math.max(0, this.matchTime - dt);
          const mins = Math.floor(this.matchTime / 60);
          const secs = Math.floor(this.matchTime % 60);
          this.gameTimerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
          if (this.matchTime <= 0) {
            this.resolveMatchVictory(this.playerHp >= this.enemyHp);
          }
        }

        this.updateUnits(dt);
        this.updateAI(dt);
        this.updateDeckCooldowns();
      }

      // Realtime recast pill countdown in inspector (disabled in CTB mode so skill/CT tags stay visible)
      if (!this.isCtbMode() && this.selectedBoardUnitKey && this.units.has(this.selectedBoardUnitKey) && this.inspectStatRecast) {
        const u = this.units.get(this.selectedBoardUnitKey);
        if (u.fireCooldown > 0) {
          this.inspectStatRecast.textContent = `⚔️ 攻撃CD: ${u.fireCooldown.toFixed(1)}s`;
          this.inspectStatRecast.style.color = '#f59e0b';
        } else {
          this.inspectStatRecast.textContent = `⚔️ 攻撃CD: READY`;
          this.inspectStatRecast.style.color = '#34d399';
        }
      }
    }

    // ================= 3D Scene Update & Rendering =================
    if (this.renderer3D && this.scene && this.camera) {
      this.syncUnits3D(dt);
      this.update3DCores(dt);
      this.update3DPillarsHighlight();
      this.update3DLaserBeams(dt);
      let camSavedX = 0, camSavedY = 0;
      const shaking = this.cameraShake && this.cameraShake.timer > 0;
      if (shaking) {
        this.cameraShake.timer = Math.max(0, this.cameraShake.timer - dt);
        const amp = this.cameraShake.intensity * (this.cameraShake.timer / 0.25);
        camSavedX = this.camera.position.x;
        camSavedY = this.camera.position.y;
        this.camera.position.x += (Math.random() - 0.5) * amp;
        this.camera.position.y += (Math.random() - 0.5) * amp;
      }
      this.renderer3D.render(this.scene, this.camera);
      if (shaking) {
        this.camera.position.x = camSavedX;
        this.camera.position.y = camSavedY;
      }
      if (this._perfOverlayEl && dt > 0 && dt < 0.25) {
        const fps = 1 / dt;
        this._perfSamples.push(fps);
        if (this._perfSamples.length > 120) this._perfSamples.shift();
        if (this._perfSamples.length % 15 === 0) {
          const avg = this._perfSamples.reduce((a, b) => a + b, 0) / this._perfSamples.length;
          const min = Math.min(...this._perfSamples);
          const ri = this.renderer3D.info;
          const nav = performance.getEntriesByType('navigation')[0];
          const dcl = nav ? Math.round(nav.domContentLoadedEventEnd) : 0;
          const load = nav ? Math.round(nav.loadEventEnd) : 0;
          const resSummary = performance.getEntriesByType('resource')
            .filter(r => /game\.js|style\.css|three|peerjs|fonts\.googleapis|icon\.jpg|bg_3d/.test(r.name))
            .map(r => `${r.name.split('/').pop().split('?')[0]}:${Math.round(r.transferSize || r.encodedBodySize || 0)}B/${Math.round(r.duration)}ms`)
            .join(' | ');
          this._perfOverlayEl.textContent =
            `FPS avg:${avg.toFixed(1)} min:${min.toFixed(1)} | calls:${ri.render.calls} tris:${ri.render.triangles} geom:${ri.memory.geometries} tex:${ri.memory.textures} | DCL:${dcl}ms Load:${load}ms\n${resSummary}`;
        }
      }
    }

    // ================= 2D HUD & Effects Overlay =================
    this.ctx.clearRect(0, 0, this.displayWidth, this.displayHeight);

    // 2D Valid Move Hex Indicators (Glowing Green Ring + 👣 Footprint)
    this.drawValidMoveIndicators();
    this.drawFxAnims(dt);

    // 2D Unit Cooldown Gauges (Prominent white circular line arc around unit)
    this.drawUnitCooldownGauges();

    // 2D Laser beam sparks & effects
    this.drawLaserBeams(dt);

    // Particles and Floating Combat Texts
    this.drawParticles(dt);
    this.drawFloatingTexts(dt);

    requestAnimationFrame((t) => this.render(t));
  }

  // Project any hex coordinate (q, r) from 3D world space to 2D canvas screen coordinates
  getHexScreenPos(q, r) {
    if (this.camera && this.renderer3D && window.THREE) {
      const { x, z } = this.hexToWorld3D(q, r);
      const cell = this.grid.get(`${q},${r}`);
      const topY = cell ? (cell.topY || 0.3) : 0.3;
      const v = new THREE.Vector3(x, topY + 0.15, z);
      v.project(this.camera);
      return {
        x: (v.x * 0.5 + 0.5) * this.displayWidth,
        y: (-v.y * 0.5 + 0.5) * this.displayHeight
      };
    }
    return this.hexToPixel(q, r);
  }

  drawValidMoveIndicators() {
    if (!this.isBattleActive) return;
    const pulse = 0.7 + 0.3 * Math.sin(performance.now() * 0.008);

    // Draw Boost Pad ⚡ icons in CTB mode
    if (this.isCtbMode() && this.grid) {
      this.grid.forEach(cell => {
        if (cell.gimmick === 'BOOST_PAD' && (!this.ctbEngine || !this.ctbEngine.boostPadCooldowns.has(`${cell.q},${cell.r}`))) {
          const pos = this.getHexScreenPos(cell.q, cell.r);
          this.ctx.save();
          this.ctx.font = '13px sans-serif';
          this.ctx.textAlign = 'center';
          this.ctx.textBaseline = 'middle';
          this.ctx.fillText('⚡', pos.x, pos.y + 10);
          this.ctx.restore();
        }
      });
    }

    if (this.validMoveHexes && this.validMoveHexes.length > 0) {
      this.validMoveHexes.forEach(key => {
        const cell = this.grid.get(key);
        if (!cell) return;
        const pos = this.getHexScreenPos(cell.q, cell.r);

        this.ctx.save();
        this.ctx.font = '11px sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('👣', pos.x, pos.y);
        this.ctx.restore();
      });
    }

    if (this.isCtbMode() && this.ctbSkillZoneKeys && this.ctbSkillZoneKeys.length > 0) {
      this.ctbSkillZoneKeys.forEach(key => {
        const cell = this.grid.get(key);
        if (!cell) return;
        const pos = this.getHexScreenPos(cell.q, cell.r);

        this.ctx.save();
        this.ctx.font = '12px sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('✨', pos.x, pos.y);
        this.ctx.restore();
      });
    }

    if (this.isCtbMode() && this.ctbAttackZoneKeys && this.ctbAttackZoneKeys.length > 0) {
      this.ctbAttackZoneKeys.forEach(key => {
        const cell = this.grid.get(key);
        if (!cell) return;
        const pos = this.getHexScreenPos(cell.q, cell.r);

        this.ctx.save();
        this.ctx.font = '12px sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('🎯', pos.x, pos.y);
        this.ctx.restore();
      });
    }

    if (this.ctbCardTargetKeys && this.ctbCardTargetKeys.length > 0 && this.isCtbMode()) {
      this.ctbCardTargetKeys.forEach(key => {
        const cell = this.grid.get(key);
        if (!cell) return;
        const pos = this.getHexScreenPos(cell.q, cell.r);

        this.ctx.save();
        this.ctx.beginPath();
        this.ctx.arc(pos.x, pos.y, 16, 0, Math.PI * 2);
        this.ctx.strokeStyle = '#38bdf8';
        this.ctx.lineWidth = 2.5;
        this.ctx.stroke();
        this.ctx.font = '14px sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('🃏', pos.x, pos.y - 14);
        this.ctx.restore();
      });
    }

    // Phase 4: Attack / Skill HP & Lethal Preview Overlay
    if (this.isCtbMode() && this.ctbEngine && (this.ctbMode === 'attack' || this.ctbMode === 'skill')) {
      const activeU = this.ctbEngine.getActiveUnit();
      const myCtbTeam = this.getMyCtbTeam();
      if (activeU && activeU.team === myCtbTeam) {
        let hoverHex = null;
        if (this.hoverHexKey && (this.ctbAttackZoneKeys.includes(this.hoverHexKey) || this.ctbSkillZoneKeys.includes(this.hoverHexKey))) {
          const [hq, hr] = this.hoverHexKey.split(',').map(Number);
          hoverHex = { q: hq, r: hr };
        }
        const previews = this.ctbMode === 'attack'
          ? this.ctbEngine.previewAttackOutcome(activeU, hoverHex)
          : this.ctbEngine.previewSkillOutcome(activeU, hoverHex);
        previews.forEach((p) => {
          const pos = this.getHexScreenPos(p.q, p.r);
          this._drawCtbHpPreviewPill(pos, p);
        });
      }
    }

    // Phase 4: Rotate Mode Direction Arrow + Attack Range Preview
    if (this.isCtbMode() && this.ctbEngine && this.ctbMode === 'rotate') {
      const activeU = this.ctbEngine.getActiveUnit();
      const myCtbTeam = this.getMyCtbTeam();
      if (activeU && activeU.team === myCtbTeam) {
        let previewDir = this.ctbPreviewRotateDir;
        if (this.hoverHexKey && this.hoverHexKey !== `${activeU.q},${activeU.r}`) {
          const [hq, hr] = this.hoverHexKey.split(',').map(Number);
          previewDir = ctbClosestDir(activeU, { q: hq, r: hr }, (q, r) => this.hexToWorld3D(q, r));
        }
        if (previewDir === null || previewDir === undefined) previewDir = (activeU.dir + 1) % 6;

        const zone = this.ctbEngine.getAttackZoneForUnit(activeU, previewDir);
        zone.forEach((h) => {
          const pos = this.getHexScreenPos(h.q, h.r);
          this.ctx.save();
          this.ctx.beginPath();
          this.ctx.arc(pos.x, pos.y, 14, 0, Math.PI * 2);
          this.ctx.fillStyle = 'rgba(251, 191, 36, 0.22)';
          this.ctx.fill();
          this.ctx.strokeStyle = '#fbbf24';
          this.ctx.lineWidth = 2;
          this.ctx.stroke();
          this.ctx.restore();
        });

        const dirVec = HEX_DIRECTIONS[((previewDir % 6) + 6) % 6];
        const pFrom = this.getHexScreenPos(activeU.q, activeU.r);
        const pTo = this.getHexScreenPos(activeU.q + dirVec.q, activeU.r + dirVec.r);
        const ang = Math.atan2(pTo.y - pFrom.y, pTo.x - pFrom.x);
        this.ctx.save();
        this.ctx.strokeStyle = '#38bdf8';
        this.ctx.fillStyle = '#38bdf8';
        this.ctx.lineWidth = 4;
        this.ctx.beginPath();
        this.ctx.moveTo(pFrom.x, pFrom.y);
        this.ctx.lineTo(pTo.x, pTo.y);
        this.ctx.stroke();
        this.ctx.translate(pTo.x, pTo.y);
        this.ctx.rotate(ang);
        this.ctx.beginPath();
        this.ctx.moveTo(8, 0);
        this.ctx.lineTo(-7, -6);
        this.ctx.lineTo(-7, 6);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.restore();
      }
    }
  }

  // Project 3D unit mesh position directly onto screen canvas so gauges track WASD/orbit flawlessly
  getUnitScreenPos(unit) {
    if (this.camera && this.renderer3D) {
      const group = this.unit3DMeshes ? this.unit3DMeshes.get(unit.key) : null;
      if (group) {
        const v = new THREE.Vector3();
        group.getWorldPosition(v);
        v.project(this.camera);
        if (v.z <= 1) {
          return {
            x: (v.x * 0.5 + 0.5) * this.displayWidth,
            y: (-v.y * 0.5 + 0.5) * this.displayHeight
          };
        }
      }
    }
    return unit.renderPos || this.hexToPixel(unit.q, unit.r);
  }

  // Draw white circular line arc around units to clearly visualize recast progress (tracks 3D mesh via WASD)
  drawUnitCooldownGauges() {
    if (this.isCtbMode()) return; // CTB uses turn-order & gold active markers rather than real-time white CD circles
    this.units.forEach(unit => {
      const isEnemy = (unit.owner === this.enemyTeam);
      const isStealth = (isEnemy && this.enemyStealthTimer > 0) || (!isEnemy && this.stealthTimer > 0);
      if (isStealth) return;

      const pos = this.getUnitScreenPos(unit);
      if (!pos) return;
      const px = pos.x;
      const py = pos.y;

      // Base faint track
      this.ctx.beginPath();
      this.ctx.arc(px, py, 18, 0, Math.PI * 2);
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      this.ctx.lineWidth = 2;
      this.ctx.stroke();

      // Attack Recast (Bright White Line Arc, as remembered from original version)
      if (unit.fireCooldown > 0) {
        const progress = Math.max(0, Math.min(1, 1 - (unit.fireCooldown / unit.fireRate)));
        this.ctx.beginPath();
        this.ctx.arc(px, py, 18, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * progress));
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.shadowColor = '#ffffff';
        this.ctx.shadowBlur = 8;
        this.ctx.lineWidth = 3;
        this.ctx.stroke();
        this.ctx.shadowBlur = 0;
      } else {
        // Ready pulse
        const pulse = 0.5 + 0.4 * Math.sin(performance.now() * 0.007);
        this.ctx.beginPath();
        this.ctx.arc(px, py, 18, 0, Math.PI * 2);
        this.ctx.strokeStyle = `rgba(255, 255, 255, ${pulse})`;
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
      }

      // Move Recast (Emerald Green Line on slightly larger circle, or Amber if fatigued)
      if (unit.moveCooldown > 0) {
        const mProgress = Math.max(0, Math.min(1, 1 - (unit.moveCooldown / unit.moveCooldownMax)));
        const moveColor = unit.highGroundFatigueTimer > 0 ? '#f59e0b' : '#34d399';
        this.ctx.beginPath();
        this.ctx.arc(px, py, 23, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * mProgress));
        this.ctx.strokeStyle = moveColor;
        this.ctx.shadowColor = moveColor;
        this.ctx.shadowBlur = 6;
        this.ctx.lineWidth = 2.5;
        this.ctx.stroke();
        this.ctx.shadowBlur = 0;
      }
    });
  }

  // ================= Drawing Coordinates & Flip =================
  hexToPixel(q, r) {
    const tq = this.isFlipped ? -q : q;
    const tr = this.isFlipped ? -r : r;
    const size = this.hexRadius;
    const x = this.centerX + size * (Math.sqrt(3) * tq + Math.sqrt(3) / 2 * tr);
    const y = this.centerY + size * (3 / 2 * tr);
    return { x, y };
  }

  pixelToHex(px, py) {
    const size = this.hexRadius;
    const x = px - this.centerX;
    const y = py - this.centerY;
    let q = (Math.sqrt(3) / 3 * x - 1 / 3 * y) / size;
    let r = (2 / 3 * y) / size;
    const rounded = this.hexRound(q, r, -q - r);
    if (this.isFlipped) {
      rounded.q = -rounded.q;
      rounded.r = -rounded.r;
      rounded.s = -rounded.s;
    }
    return rounded;
  }

  hexRound(q, r, s) {
    let rq = Math.round(q);
    let rr = Math.round(r);
    let rs = Math.round(s);
    const qDiff = Math.abs(rq - q);
    const rDiff = Math.abs(rr - r);
    const sDiff = Math.abs(rs - s);
    if (qDiff > rDiff && qDiff > sDiff) rq = -rr - rs;
    else if (rDiff > sDiff) rr = -rq - rs;
    else rs = -rq - rr;
    return { q: rq, r: rr, s: rs };
  }

  drawUnitIcon(ctx, unitId, cx, cy, color) {
    ctx.clearRect(0, 0, 36, 36);
    const u = UNIT_TYPES[unitId];
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '16px sans-serif';
    ctx.fillText(u ? u.emoji : '●', cx, cy);
  }

  // ================= Particles =================
  drawLaserBeams(dt) {
    for (let i = this.laserBeams.length - 1; i >= 0; i--) {
      const beam = this.laserBeams[i];
      beam.timer -= dt;

      if (beam.timer <= 0) {
        this.laserBeams.splice(i, 1);
        continue;
      }

      const alpha = beam.timer / beam.maxTimer;
      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.moveTo(beam.from.x, beam.from.y);
      this.ctx.lineTo(beam.to.x, beam.to.y);
      this.ctx.strokeStyle = beam.color;
      this.ctx.lineWidth = 3 * alpha;
      this.ctx.shadowColor = beam.color;
      this.ctx.shadowBlur = 12;
      this.ctx.stroke();
      this.ctx.restore();
    }
  }

  createHitSparks(pos, color, count = 8) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 80 + 30;
      this.particles.push({
        x: pos.x, y: pos.y,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        color, life: 0.35, maxLife: 0.35, size: 3
      });
    }
  }

  createKillBurst(pos, color) {
    for (let i = 0; i < 22; i++) {
      const angle = (Math.PI * 2 / 22) * i + Math.random() * 0.2;
      const speed = Math.random() * 130 + 55;
      this.particles.push({
        x: pos.x, y: pos.y,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        color: i % 3 === 0 ? '#fef08a' : color,
        life: 0.55, maxLife: 0.55, size: 4.5
      });
    }
    this.spawnFxAnim({ type: 'ring_wave', x: pos.x, y: pos.y, rStart: 8, rEnd: 62, color: '#fef08a', lineWidth: 5, duration: 0.42 });
    this.spawnFxAnim({ type: 'ring_wave', x: pos.x, y: pos.y, rStart: 12, rEnd: 48, color, lineWidth: 4, duration: 0.35 });
  }

  createDeployParticles(pos, color) {
    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 / 12) * i;
      this.particles.push({
        x: pos.x, y: pos.y,
        vx: Math.cos(angle) * 50, vy: Math.sin(angle) * 50,
        color, life: 0.4, maxLife: 0.4, size: 3
      });
    }
  }

  createReversalParticles(pos, color) {
    for (let i = 0; i < 16; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 100 + 40;
      this.particles.push({
        x: pos.x, y: pos.y,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        color, life: 0.6, maxLife: 0.6, size: 4
      });
    }
  }

  drawParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const alpha = p.life / p.maxLife;

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = alpha;
      this.ctx.fill();
      this.ctx.restore();
    }
  }

  _drawCtbHpPreviewPill(pos, p) {
    const label = p.isInvincible
      ? `HP ${p.currentHp}→${p.currentHp} (🛡️無敵0)`
      : (p.isLethal
        ? `HP ${p.currentHp}→0 (-${p.expectedDmg}) 💀致死!`
        : (p.wouldReverse
          ? `HP ${p.currentHp}→${p.afterHp} 🔄反転!`
          : `HP ${p.currentHp}→${p.afterHp} (-${p.expectedDmg})`));

    this.ctx.save();
    this.ctx.font = 'bold 12px "Meiryo", "Orbitron", sans-serif';
    const w = Math.max(108, this.ctx.measureText(label).width + 16);
    const h = 24;
    const x = pos.x - w / 2;
    const y = pos.y - 44;

    this.ctx.fillStyle = p.isLethal ? 'rgba(127, 29, 29, 0.94)' : 'rgba(15, 23, 42, 0.92)';
    this.ctx.strokeStyle = p.isLethal ? '#facc15' : (p.isInvincible ? '#f59e0b' : '#fb7185');
    this.ctx.lineWidth = p.isLethal ? 2.5 : 1.8;
    this.ctx.beginPath();
    if (this.ctx.roundRect) this.ctx.roundRect(x, y, w, h, 7);
    else this.ctx.rect(x, y, w, h);
    this.ctx.fill();
    this.ctx.stroke();

    this.ctx.fillStyle = p.isLethal ? '#fef08a' : '#ffffff';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(label, pos.x, y + h / 2);
    this.ctx.restore();
  }

  showFloatingText(text, pos, color, options = {}) {
    const large = !!options.large;
    const life = large ? 1.4 : 1.05;
    this.floatingTexts.push({
      text,
      x: pos.x,
      y: pos.y - (large ? 22 : 12),
      color,
      life,
      maxLife: life,
      large
    });
  }

  drawFloatingTexts(dt) {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      if (ft.life <= 0) {
        this.floatingTexts.splice(i, 1);
        continue;
      }
      ft.y -= (ft.large ? 28 : 24) * dt;
      const alpha = Math.min(1, (ft.life / ft.maxLife) * 1.25);

      this.ctx.save();
      this.ctx.font = ft.large ? '900 21px "Meiryo", "Orbitron", sans-serif' : 'bold 14px "Meiryo", "Orbitron", sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.globalAlpha = alpha;
      this.ctx.lineWidth = ft.large ? 5 : 3.5;
      this.ctx.strokeStyle = 'rgba(2, 6, 23, 0.92)';
      this.ctx.strokeText(ft.text, ft.x, ft.y);
      this.ctx.fillStyle = ft.color;
      this.ctx.shadowColor = ft.color;
      this.ctx.shadowBlur = ft.large ? 10 : 6;
      this.ctx.fillText(ft.text, ft.x, ft.y);
      this.ctx.restore();
    }
  }

  triggerBanner(text) {
    this.combatBannerEl.textContent = text;
    this.combatBannerEl.classList.remove('hidden');
    this.combatBannerEl.style.animation = 'none';
    this.combatBannerEl.offsetHeight;
    this.combatBannerEl.style.animation = null;
    if (this.combatBannerTimer) clearTimeout(this.combatBannerTimer);
    this.combatBannerTimer = setTimeout(() => {
      this.combatBannerEl.classList.add('hidden');
    }, 1300);
  }



































  // ================= Event Listeners =================
  initEventListeners() {
    window.addEventListener('resize', () => this.initCanvas());

    // Prevent default right-click context menu on arena canvas so right-drag orbit works cleanly
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    // WASD Keyboard Pan Navigation + Shift Sprint (1.5x) + Space Reset
    window.addEventListener('keydown', (e) => {
      const key = e.key.toLowerCase();
      if (key === 'w' || e.code === 'KeyW') this.keysDown.w = true;
      if (key === 'a' || e.code === 'KeyA') this.keysDown.a = true;
      if (key === 's' || e.code === 'KeyS') this.keysDown.s = true;
      if (key === 'd' || e.code === 'KeyD') this.keysDown.d = true;
      if (e.shiftKey || e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.keysDown.shift = true;
      if (e.code === 'Space') {
        this.cameraPanOffset.set(0, 0);
        this.updateCameraPosition();
      }
    });

    window.addEventListener('keyup', (e) => {
      const key = e.key.toLowerCase();
      if (key === 'w' || e.code === 'KeyW') this.keysDown.w = false;
      if (key === 'a' || e.code === 'KeyA') this.keysDown.a = false;
      if (key === 's' || e.code === 'KeyS') this.keysDown.s = false;
      if (key === 'd' || e.code === 'KeyD') this.keysDown.d = false;
      if (!e.shiftKey) this.keysDown.shift = false;
    });

    const updateMousePos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;
      this.mouseCanvasPos = { x: clientX, y: clientY };

      let foundKey = null;

      // 1. Precise 3D Raycast
      if (this.raycaster && this.camera) {
        this.mouseNDC.x = (clientX / rect.width) * 2 - 1;
        this.mouseNDC.y = -(clientY / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.mouseNDC, this.camera);

        const floorHits = (this.hexPillarInteractiveList && this.hexPillarInteractiveList.length > 0)
          ? this.raycaster.intersectObjects(this.hexPillarInteractiveList, false)
          : [];
        const unitHits = (this.unitInteractiveList && this.unitInteractiveList.length > 0)
          ? this.raycaster.intersectObjects(this.unitInteractiveList, false)
          : [];

        // Ground plane math intersection fallback (for edge slits & high-ground elevation compensation)
        const getPlaneHexKey = () => {
          const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.3);
          const hitPoint = new THREE.Vector3();
          if (this.raycaster.ray.intersectPlane(groundPlane, hitPoint)) {
            let key = this.worldToHex3D(hitPoint.x, hitPoint.z);
            const cell = this.grid.get(key);
            if (cell && cell.terrain === TERRAIN.HIGH_GROUND) {
              const hgPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(cell.topY || 0.85));
              const hgHit = new THREE.Vector3();
              if (this.raycaster.ray.intersectPlane(hgPlane, hgHit)) {
                const hgKey = this.worldToHex3D(hgHit.x, hgHit.z);
                if (this.grid.has(hgKey)) key = hgKey;
              }
            }
            if (this.grid.has(key)) return key;
          }
          return null;
        };

        const firstUnitHit = (unitHits.length > 0 && unitHits[0].object.userData?.unitKey) ? unitHits[0] : null;
        const firstFloorHit = (floorHits.length > 0 && floorHits[0].object.userData?.key) ? floorHits[0] : null;
        const selectedUnitHit = this.selectedBoardUnitKey
          ? unitHits.find(h => h.object.userData?.unitKey === this.selectedBoardUnitKey)
          : null;
        const isFirstFloorValidMove = !!(firstFloorHit && this.validMoveHexes && this.validMoveHexes.includes(firstFloorHit.object.userData?.key));

        // Priority 1: Clicking directly on the selected unit's figurine or its own hex tile -> keep selected so left-click rotates!
        if (this.selectedBoardUnitKey && (
            (selectedUnitHit && (!firstFloorHit || !isFirstFloorValidMove || selectedUnitHit.distance <= firstFloorHit.distance + 0.8)) ||
            (firstFloorHit && firstFloorHit.object.userData?.key === this.selectedBoardUnitKey)
          )) {
          foundKey = this.selectedBoardUnitKey;
        }
        // Priority 2: Move Targeting - clicking on a highlighted valid move hex takes precedence over adjacent unit hitboxes
        else if (this.selectedBoardUnitKey && this.validMoveHexes && this.validMoveHexes.length > 0) {
          if (isFirstFloorValidMove) {
            foundKey = firstFloorHit.object.userData.key;
          } else {
            const moveFloorHit = floorHits.find(h => this.validMoveHexes.includes(h.object.userData?.key));
            if (moveFloorHit && (!firstFloorHit || moveFloorHit.distance <= firstFloorHit.distance + 0.4)) {
              foundKey = moveFloorHit.object.userData.key;
            } else {
              const planeKey = getPlaneHexKey();
              if (planeKey && this.validMoveHexes.includes(planeKey)) {
                foundKey = planeKey;
              }
            }
          }
        }

        // Priority 3: Standard Unified Raycasting (Figurines vs Board Floor by Camera Distance)
        if (!foundKey) {
          if (firstUnitHit && firstFloorHit) {
            if (firstUnitHit.distance < firstFloorHit.distance) {
              foundKey = firstUnitHit.object.userData.unitKey;
            } else {
              foundKey = firstFloorHit.object.userData.key;
            }
          } else if (firstUnitHit) {
            foundKey = firstUnitHit.object.userData.unitKey;
          } else if (firstFloorHit) {
            foundKey = firstFloorHit.object.userData.key;
          } else {
            foundKey = getPlaneHexKey();
          }
        }

        // Priority 4: Forgiving 2D screen-space edge snap for green valid move hexes (prevents accidental deselection on hex borders)
        if (this.selectedBoardUnitKey && this.validMoveHexes && this.validMoveHexes.length > 0) {
          const isAlreadyValidTarget = (foundKey === this.selectedBoardUnitKey) ||
            this.validMoveHexes.includes(foundKey) ||
            (foundKey && this.units.get(foundKey)?.owner === this.myTeam);

          if (!isAlreadyValidTarget) {
            let bestMoveKey = null;
            let bestDist = 28; // px tolerance around green hex center
            this.validMoveHexes.forEach(mk => {
              const cell = this.grid.get(mk);
              if (!cell) return;
              const sp = this.getHexScreenPos(cell.q, cell.r);
              const d = Math.hypot(clientX - sp.x, clientY - sp.y);
              if (d < bestDist) {
                bestDist = d;
                bestMoveKey = mk;
              }
            });
            if (bestMoveKey) {
              foundKey = bestMoveKey;
            }
          }
        }
      }

      this.hoverHexKey = foundKey;

      // Dynamic cursor feedback for intuitive clicks
      if (foundKey) {
        const hasUnit = this.units.has(foundKey);
        const isMove = this.validMoveHexes.includes(foundKey);
        const isBuff = !!this.selectedBuffCard;
        this.canvas.style.cursor = (hasUnit || isMove || isBuff) ? 'pointer' : 'default';
      } else {
        this.canvas.style.cursor = 'default';
      }
    };

    // Mouse Move (Hover detection) & Leave cleanup
    this.canvas.addEventListener('mousemove', (e) => {
      updateMousePos(e);
    });
    this.canvas.addEventListener('mouseleave', () => {
      this.hoverHexKey = null;
    });

    // Mouse Wheel for Camera Zoom (Gentle Zoom)
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoomSpeed = 0.02;
      const minRadius = 14;
      const maxRadius = 60;
      this.cameraRadius = Math.max(minRadius, Math.min(maxRadius, this.cameraRadius + e.deltaY * zoomSpeed));
      this.updateCameraPosition();
    }, { passive: false });

    // Camera Zoom / Fit Buttons
    if (this.camZoomInBtn) {
      this.camZoomInBtn.addEventListener('click', () => {
        this.cameraRadius = Math.max(14, this.cameraRadius - 3.5);
        this.updateCameraPosition();
      });
    }
    if (this.camZoomOutBtn) {
      this.camZoomOutBtn.addEventListener('click', () => {
        this.cameraRadius = Math.min(60, this.cameraRadius + 3.5);
        this.updateCameraPosition();
      });
    }
    if (this.camFitBtn) {
      this.camFitBtn.addEventListener('click', () => {
        this.cameraPanOffset.set(0, 0);
        this.cameraRadius = this.getDefaultCameraRadius();
        this.updateCameraPosition();
        sounds.playStep();
      });
    }

    // Pointer Drag Pan for wider 5v5 / 8v8 boards (distinguishes drag from click)
    let isPointerDown = false;
    let isDraggingPan = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let panStartX = 0;
    let panStartY = 0;

    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      isPointerDown = true;
      isDraggingPan = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      panStartX = this.cameraPanOffset.x;
      panStartY = this.cameraPanOffset.y;
    });

    window.addEventListener('pointermove', (e) => {
      if (!isPointerDown) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (!isDraggingPan && Math.hypot(dx, dy) > 8) {
        isDraggingPan = true;
      }
      if (isDraggingPan) {
        const panScale = 0.032 * (this.cameraRadius / 25);
        this.cameraPanOffset.x = Math.max(-14, Math.min(14, panStartX - dx * panScale));
        this.cameraPanOffset.y = Math.max(-14, Math.min(14, panStartY + dy * panScale));
        this.updateCameraPosition();
      }
    });

    window.addEventListener('pointerup', () => {
      if (isDraggingPan) {
        this._suppressNextClick = true;
        setTimeout(() => { this._suppressNextClick = false; }, 60);
      }
      isPointerDown = false;
      isDraggingPan = false;
    });

    // Right-Click for Reverse Unit Rotation (逆回転) & Deselection
    this.canvas.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      updateMousePos(e);
      sounds.init();

      if (!this.hoverHexKey || this.isGameOver || !this.isBattleActive) return;

      // 1. If clicking a friendly piece: rotate counter-clockwise (逆回転)
      const clickedUnit = this.units.get(this.hoverHexKey);
      if (clickedUnit && clickedUnit.owner === this.myTeam) {
        if (this.selectedBoardUnitKey !== clickedUnit.key) {
          this.selectUnitForMovement(clickedUnit.key);
        }
        this.rotateUnit(clickedUnit, -1);
        return;
      }

      // 2. If clicking elsewhere: cancel selection
      if (this.selectedBoardUnitKey || this.selectedDeckIndex !== null || this.selectedBuffCard) {
        this.selectedBoardUnitKey = null;
        this.selectedDeckIndex = null;
        this.selectedBuffCard = null;
        this.validMoveHexes = [];
        this.updateDeckSelectionStyles();
        this.updateBuffCardStyles();
        this.updateActionStatus();
        this.updateUnitInspector();
        sounds.playStep();
      }
    });

    // Left Click for Gameplay Actions
    this.canvas.addEventListener('click', (e) => {
      if (e.button !== 0 || this._suppressNextClick) return;
      updateMousePos(e);
      sounds.init();

      if (!this.hoverHexKey || this.isGameOver || !this.isBattleActive) return;

      if (this.isCtbMode()) {
        this.ctbHandleCanvasClick(this.hoverHexKey);
        return;
      }

      const cell = this.grid.get(this.hoverHexKey);
      if (!cell) return;

      // 1. Buff Card
      if (this.selectedBuffCard) {
        this.useBuffCard(this.selectedBuffCard, this.hoverHexKey);
        return;
      }

      // 2. Move Piece
      if (this.selectedBoardUnitKey) {
        const unit = this.units.get(this.selectedBoardUnitKey);
        if (unit) {
          if (this.validMoveHexes.includes(this.hoverHexKey)) {
            this.executeUnitMove(unit, this.hoverHexKey, true);
            return;
          }

          // Rotate in place (Left Click: Clockwise / 順回転)
          if (this.hoverHexKey === this.selectedBoardUnitKey) {
            this.rotateUnit(unit, 1);
            return;
          }
        }
      }

      // 4. Select friendly piece
      const clickedUnit = this.units.get(this.hoverHexKey);
      if (clickedUnit && clickedUnit.owner === this.myTeam) {
        this.selectUnitForMovement(this.hoverHexKey);
        sounds.playStep();
        return;
      }

      this.selectedBoardUnitKey = null;
      this.validMoveHexes = [];
      this.updateActionStatus();
      this.updateUnitInspector();
    });

    // Top Controls
    document.getElementById('help-btn').addEventListener('click', () => {
      this.helpModal.classList.remove('hidden');
    });
    document.getElementById('close-help-btn').addEventListener('click', () => {
      this.helpModal.classList.add('hidden');
    });
    document.getElementById('card-archive-btn').addEventListener('click', () => {
      this.cardArchiveModal.classList.remove('hidden');
    });
    document.getElementById('close-card-archive-btn').addEventListener('click', () => {
      this.cardArchiveModal.classList.add('hidden');
    });
    document.getElementById('camera-reset-btn').addEventListener('click', () => {
      this.resetCamera();
    });

    document.getElementById('pvp-connect-btn').addEventListener('click', () => {
      this.startModal.classList.remove('hidden');
      this.modeOptPvp.click();
    });

    document.getElementById('sound-btn').addEventListener('click', () => {
      this.toggleMute();
    });

    document.getElementById('restart-btn').addEventListener('click', () => {
      this.startModal.classList.remove('hidden');
      this.briefingModal.classList.add('hidden');
      this.countdownOverlay.classList.add('hidden');
      if (this.combatBannerEl) this.combatBannerEl.classList.add('hidden');
      if (this.cardAlertBannerEl) this.cardAlertBannerEl.classList.add('hidden');
      this.isBattleActive = false;
      this.isCountingDown = false;
      if (this.draftTimerInterval) clearInterval(this.draftTimerInterval);
      if (this.countdownInterval) clearInterval(this.countdownInterval);
    });

    document.getElementById('play-again-btn').addEventListener('click', () => {
      document.getElementById('gameover-modal').classList.add('hidden');
      this.startModal.classList.remove('hidden');
      this.briefingModal.classList.add('hidden');
      this.countdownOverlay.classList.add('hidden');
      if (this.combatBannerEl) this.combatBannerEl.classList.add('hidden');
      if (this.cardAlertBannerEl) this.cardAlertBannerEl.classList.add('hidden');
      this.isBattleActive = false;
      this.isCountingDown = false;
      if (this.draftTimerInterval) clearInterval(this.draftTimerInterval);
      if (this.countdownInterval) clearInterval(this.countdownInterval);
    });

    // CTB 3v3 Command Listeners & Timeline Preview Hover
    if (this.ctbBtnMove) {
      this.ctbBtnMove.addEventListener('click', () => this.ctbSelectMode('move'));
      this.ctbBtnMove.addEventListener('mouseenter', () => this.ctbSetPreview(CTB_ACTION_COSTS.move, false));
      this.ctbBtnMove.addEventListener('mouseleave', () => this.ctbSetPreview(undefined, false));
    }
    if (this.ctbBtnAttack) {
      this.ctbBtnAttack.addEventListener('click', () => this.ctbSelectMode('attack'));
      this.ctbBtnAttack.addEventListener('mouseenter', () => {
        const u = this.ctbEngine.getActiveUnit();
        if (u) {
          const base = CTB_UNIT_CONFIGS[u.kind].attackCost;
          this.ctbSetPreview(base + (this.ctbEngine.hasMovedThisTurn ? CTB_ACTION_COSTS.move : 0), false);
        }
      });
      this.ctbBtnAttack.addEventListener('mouseleave', () => this.ctbSetPreview(undefined, false));
    }
    if (this.ctbBtnSkill) {
      this.ctbBtnSkill.addEventListener('click', () => this.ctbSelectMode('skill'));
      this.ctbBtnSkill.addEventListener('mouseenter', (e) => {
        const u = this.ctbEngine.getActiveUnit();
        if (u) {
          const cfg = CTB_UNIT_CONFIGS[u.kind];
          if (cfg && cfg.skill) {
            const catLabel = cfg.skill.category === 'support' ? '支援(行動消費なし)' : '攻撃(通常攻撃置換え)';
            this.showTooltip(e, `${cfg.skill.icon} ${cfg.skill.nameJa}`, catLabel, cfg.skill.descJa);
            if (cfg.skill.category === 'attack') {
              const base = u.overdriveActive ? CTB_ACTION_COSTS.overdrive_attack : cfg.attackCost;
              this.ctbSetPreview(base + (this.ctbEngine.hasMovedThisTurn ? CTB_ACTION_COSTS.move : 0), false);
            }
          }
        }
      });
      this.ctbBtnSkill.addEventListener('mouseleave', () => {
        this.hideTooltip();
        this.ctbSetPreview(undefined, false);
      });
    }
    if (this.ctbBtnRotate) {
      this.ctbBtnRotate.addEventListener('click', () => this.ctbSelectMode('rotate'));
      this.ctbBtnRotate.addEventListener('mouseenter', () => this.ctbSetPreview(CTB_ACTION_COSTS.rotate, false));
      this.ctbBtnRotate.addEventListener('mouseleave', () => this.ctbSetPreview(undefined, false));
    }
    if (this.ctbBtnWait) {
      this.ctbBtnWait.addEventListener('click', () => this.ctbHandleWait());
      this.ctbBtnWait.addEventListener('mouseenter', () => this.ctbSetPreview(CTB_ACTION_COSTS.wait, false));
      this.ctbBtnWait.addEventListener('mouseleave', () => this.ctbSetPreview(undefined, false));
    }
    if (this.ctbBtnFinishMove) {
      this.ctbBtnFinishMove.addEventListener('click', () => this.ctbHandleFinishMove());
      this.ctbBtnFinishMove.addEventListener('mouseenter', () => this.ctbSetPreview(CTB_ACTION_COSTS.move, false));
      this.ctbBtnFinishMove.addEventListener('mouseleave', () => this.ctbSetPreview(undefined, false));
    }
    if (this.ctbBtnCancelCard) {
      this.ctbBtnCancelCard.addEventListener('click', () => {
        if (this.ctbMode === 'card_target' && !this.ctbEngine.spyPendingSwap) {
          this.ctbPendingCardId = null;
          this.ctbCardTargetKeys = [];
          sounds.playStep();
          this.ctbSelectMode('idle');
          this.ctbUpdateHud();
          return;
        }
        const cancelled = this.ctbEngine.cancelArmedCard(this.getMyCtbTeam());
        if (cancelled) {
          sounds.playStep();
          this.ctbSelectMode('idle');
          this.ctbUpdateHud();
        }
      });
    }

    document.querySelectorAll('.ctb-dir-btn').forEach((btn) => {
      const dirVal = Number(btn.getAttribute('data-dir'));
      btn.addEventListener('mouseenter', () => {
        if (this.ctbMode === 'rotate') {
          this.ctbPreviewRotateDir = dirVal;
          this.ctbUpdateHud();
        }
      });
      btn.addEventListener('click', () => {
        if (this.ctbMode !== 'rotate') return;
        sounds.init();
        if (this.ctbPreviewRotateDir === dirVal) {
          this.ctbConfirmRotate(dirVal);
        } else {
          this.ctbPreviewRotateDir = dirVal;
          sounds.playStep();
          this.ctbUpdateHud();
        }
      });
    });
    if (this.ctbRotateConfirmBtn) {
      this.ctbRotateConfirmBtn.addEventListener('click', () => {
        if (this.ctbMode === 'rotate' && this.ctbPreviewRotateDir !== null) {
          this.ctbConfirmRotate(this.ctbPreviewRotateDir);
        }
      });
    }

    // Performance Mode Toggles
    if (this.perfToggleBtn) {
      this.perfToggleBtn.addEventListener('click', () => this.togglePerfMode());
    }
    if (this.startPerfBtn) {
      this.startPerfBtn.addEventListener('click', () => this.togglePerfMode());
    }

    // Briefing Back Controls (Return from briefing draft to start selection)
    const briefingBackBtn = document.getElementById('briefing-back-btn');
    if (briefingBackBtn) {
      briefingBackBtn.addEventListener('click', () => this.handleBriefingBack());
    }
    const briefingBackFooterBtn = document.getElementById('briefing-back-footer-btn');
    if (briefingBackFooterBtn) {
      briefingBackFooterBtn.addEventListener('click', () => this.handleBriefingBack());
    }

    // Briefing Controls
    document.getElementById('start-battle-btn').addEventListener('click', () => {
      sounds.init();
      if (this.isPvP) {
        if (this.myDraftReady) return;
        this.myDraftReady = true;
        if (this.startBattleBtn) {
          this.startBattleBtn.disabled = true;
          this.startBattleBtn.textContent = '準備完了（相手待機中...）';
        }
        if (this.briefingReadyStatus) {
          this.briefingReadyStatus.classList.remove('hidden');
        }
        this.sendP2P({ type: 'DRAFT_READY', draftedUnits: this.selectedDraftUnitIds });
        if (this.enemyDraftReady) {
          if (this.draftTimerInterval) clearInterval(this.draftTimerInterval);
          this.startCountdownSequence(true);
        }
      } else {
        this.startCountdownSequence(true);
      }
    });

    window.addEventListener('beforeunload', () => {
      if (this.probePeer) { try { this.probePeer.destroy(); } catch(e){} }
      if (this.peer) { try { this.peer.destroy(); } catch(e){} }
      if (this.conn) { try { this.conn.close(); } catch(e){} }
    });
  }

  handleBriefingBack() {
    if (this.draftTimerInterval) {
      clearInterval(this.draftTimerInterval);
      this.draftTimerInterval = null;
    }
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
      this.countdownInterval = null;
    }
    this.briefingModal.classList.add('hidden');
    this.countdownOverlay.classList.add('hidden');
    this.startModal.classList.remove('hidden');
    this.isBattleActive = false;
    this.isCountingDown = false;
    this.myDraftReady = false;
    this.enemyDraftReady = false;
    if (this.startBattleBtn) {
      this.startBattleBtn.disabled = false;
      this.startBattleBtn.textContent = '作戦決定・出撃準備完了 (ENGAGE)';
    }
    if (this.briefingReadyStatus) {
      this.briefingReadyStatus.classList.add('hidden');
    }
    sounds.playStep();
  }

  showTooltip(e, title, stats, desc) {
    this.tooltipEl.innerHTML = `
      <h4>${title}</h4>
      <div class="tt-stats">${stats}</div>
      <div>${desc}</div>
    `;
    this.tooltipEl.classList.remove('hidden');
    const x = Math.min(window.innerWidth - 260, e.clientX + 15);
    const y = Math.max(10, e.clientY - 80);
    this.tooltipEl.style.left = `${x}px`;
    this.tooltipEl.style.top = `${y}px`;
  }

  hideTooltip() {
    this.tooltipEl.classList.add('hidden');
  }

  // ================= Game Initialization =================
  startNewGame(showBriefing = true) {
    this.isGameOver = false;
    this.isBattleActive = !showBriefing;
    this.isCountingDown = false;
    this.draftDeployed = false;
    this.myDraftReady = false;
    this.enemyDraftReady = false;
    if (this.startBattleBtn) {
      this.startBattleBtn.disabled = false;
      this.startBattleBtn.textContent = '作戦決定・出撃準備完了 (ENGAGE)';
    }
    if (this.briefingReadyStatus) {
      this.briefingReadyStatus.classList.add('hidden');
    }
    if (this.draftTimerBadge) {
      this.draftTimerBadge.style.color = '#fbbf24';
    }
    const stageId = this.getCtbStageId();
    const stage = CTB_STAGES[stageId] || CTB_STAGES.STANDARD_3V3;
    this.maxHp = stage.coreHp || 120;
    this.playerHp = this.maxHp;
    this.enemyHp = this.maxHp;
    this.matchTime = Infinity;
    this.playerEnergy = 6;
    this.aiEnergy = 5;
    if (this.energyValEl) this.energyValEl.textContent = `${Math.floor(this.playerEnergy)} / ${this.maxEnergy}`;
    if (this.energyMeterEl) this.energyMeterEl.style.width = `${(this.playerEnergy / this.maxEnergy) * 100}%`;
    if (this.combatBannerEl) this.combatBannerEl.classList.add('hidden');
    if (this.cardAlertBannerEl) this.cardAlertBannerEl.classList.add('hidden');
    if (this.tooltipEl) this.tooltipEl.classList.add('hidden');
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
      this.countdownInterval = null;
    }
    this.stats = { reversals: 0, damageDealt: 0 };
    this.selectedDeckIndex = null;
    this.selectedBuffCard = null;
    this.selectedBoardUnitKey = null;
    this.validMoveHexes = [];

    this.stealthTimer = 0;
    this.enemyStealthTimer = 0;
    this.hyperBoostCharges = 0;
    this.quickStepCharges = 0;
    this.spySatelliteActive = false;

    this.playerHpEl.textContent = this.playerHp;
    this.enemyHpEl.textContent = this.enemyHp;
    if (this.playerMaxHpEl) this.playerMaxHpEl.textContent = this.maxHp;
    if (this.enemyMaxHpEl) this.enemyMaxHpEl.textContent = this.maxHp;
    this.playerHpBar.style.width = '100%';
    this.enemyHpBar.style.width = '100%';

    const shuffled = [...BUFF_CARDS_DB].sort(() => 0.5 - Math.random());
    this.myCards = shuffled.slice(0, 3).map(c => ({ ...c, used: false }));

    if (!this.isPvP) {
      const cpuShuffled = [...BUFF_CARDS_DB].sort(() => 0.5 - Math.random());
      this.enemyCards = cpuShuffled.slice(0, 3).map(c => ({ ...c, used: false }));
    }

    const now = performance.now() / 1000;
    this.deckSlots.forEach(s => s.readyAt = now);

    this.initCanvas();
    this.generateSymmetricalMap();

    const isCtb = this.isCtbMode();
    const tacticalPanel = document.getElementById('tactical-panel');
    const enemyHandPanel = document.getElementById('enemy-hand-panel');
    const unitDeckPanel = document.getElementById('unit-deck-panel');
    const energyPanel = document.getElementById('energy-panel');
    if (this.ctbTimelinePanel) this.ctbTimelinePanel.classList.toggle('hidden', !isCtb);
    if (this.ctbCommandPanel) this.ctbCommandPanel.classList.toggle('hidden', !isCtb);
    if (tacticalPanel) tacticalPanel.classList.toggle('hidden', isCtb);
    if (enemyHandPanel) enemyHandPanel.classList.remove('hidden');
    if (unitDeckPanel) unitDeckPanel.classList.toggle('hidden', isCtb);
    if (energyPanel) energyPanel.classList.toggle('hidden', isCtb);

    if (isCtb) {
      this.ctbMode = 'idle';
      this.ctbAttackZoneKeys = [];
      this.ctbSkillZoneKeys = [];
      this.ctbCardTargetKeys = [];
      this.ctbPendingCardId = null;
      this._pendingFlipKeys = new Set();
      this.ctbAnimating = false;
      this.ctbPreviewCost = undefined;
      this.ctbPreviewHyperBoost = false;
      this.ctbPreviewWeight = 0;
      this.coreCollapse = { blue: 0, red: 0 };
      const myCtbTeam = this.getMyCtbTeam();
      const decks = myCtbTeam === 'ally'
        ? { ally: this.selectedCtbDeck, enemy: this._pvpRemoteDeck || undefined }
        : { ally: this._pvpRemoteDeck || undefined, enemy: this.selectedCtbDeck };
      this.ctbEngine.reset(this.grid, (q, r) => this.hexToWorld3D(q, r), this.getCtbStageId(), decks, this._pvpCoreSeeds || null);
      this.ctbSyncUnitsFromEngine();
      this.ctbRenderCards();
      this.ctbUpdateHud();
      if (this.gameTimerEl) this.gameTimerEl.textContent = `T${this.ctbEngine.turnCount}`;
      this.ctbRunEnemyTurnIfNeeded();
    } else {
      this.setupBuffCardsDOM();
      this.setupBriefingCardsDOM();
      this.setupDraftUnitsDOM();
      this.updateEnemyCardsUI();
      this.updateDeckSelectionStyles();
      this.updateActionStatus();
    }

    if (showBriefing && !isCtb) {
      this.briefingModal.classList.remove('hidden');
      this.countdownOverlay.classList.add('hidden');
      this.startDraftCountdown();
    }

    this.lastTime = performance.now();
    if (!this.loopStarted) {
      this.loopStarted = true;
      requestAnimationFrame((t) => this.render(t));
    }
  }

  // ================= CTB Tactics Controller =================
  ctbSyncUnitsFromEngine() {
    this.units.clear();
    this.grid.forEach(cell => { cell.owner = null; });
    const myCtbTeam = this.getMyCtbTeam();
    const enemyCtbTeam = this.getEnemyCtbTeam();

    this.ctbEngine.units.forEach(u => {
      if (!u.alive) return;
      const key = `${u.q},${u.r}`;
      const owner = (u.team === myCtbTeam) ? this.myTeam : this.enemyTeam;
      const cell = this.grid.get(key);
      if (cell) cell.owner = owner;
      const isHg = !!(cell && cell.terrain === TERRAIN.HIGH_GROUND);
      const pos = this.hexToPixel(u.q, u.r);
      const unitObj = {
        q: u.q,
        r: u.r,
        s: -u.q - u.r,
        key,
        id: u.legacyType,
        ctbId: u.id,
        ctbKind: u.kind,
        name: u.nameJa,
        emoji: u.emoji,
        owner,
        direction: u.dir,
        range: this.ctbEngine.getEffectiveRange(u),
        hp: u.hp,
        maxHp: u.maxHp,
        shield: 0,
        invincibleTimer: 0,
        fireCooldown: 0,
        fireRate: 1,
        moveCooldown: 0,
        moveCooldownMax: 1,
        isHighGround: isHg,
        antiHack: isHg,
        skillUsed: !!u.skillUsed,
        stanceActive: !!u.stanceActive,
        sealed: !!u.sealed,
        reversedOnce: !!u.reversedOnce,
        snipeRangeTurns: u.snipeRangeTurns || 0,
        invincibleHits: u.invincibleHits || 0,
        stealthed: !!u.stealthed,
        speedBuffTurns: u.speedBuffTurns || 0,
        fortressTurns: ((this.ctbEngine.fortressBuffs || []).find(f => f.unitId === u.id)?.remainingGlobalTurns) || 0,
        coreBuffs: { ...(u.coreBuffs || { guard: false, offense: false, mobility: false }) },
        flipAnim: (this._pendingFlipKeys && this._pendingFlipKeys.has(key)) ? { progress: 0.0, duration: 0.65 } : null,
        isMoving: false,
        renderPos: { x: pos.x, y: pos.y },
        targetPos: { x: pos.x, y: pos.y },
        moveProgress: 1.0
      };
      this.units.set(key, unitObj);
      const group = this.unit3DMeshes.get(key);
      if (group) {
        if (group.userData.isPlayer !== (owner === this.myTeam)) {
          this.updateUnitMeshColor(group, owner);
        }
        this.refreshBillboardBadge(group, unitObj);
      }
    });
    if (this._pendingFlipKeys) this._pendingFlipKeys.clear();

    const activeU = this.ctbEngine.getActiveUnit();
    if (activeU && activeU.alive) {
      this.selectedBoardUnitKey = `${activeU.q},${activeU.r}`;
    } else {
      this.selectedBoardUnitKey = null;
    }
    this.hoverHexKey = null;

    // Update Core HP HUD
    this.playerHp = this.ctbEngine.cores[myCtbTeam].hp;
    this.enemyHp = this.ctbEngine.cores[enemyCtbTeam].hp;
    this.playerHpEl.textContent = this.playerHp;
    this.enemyHpEl.textContent = this.enemyHp;
    if (this.playerMaxHpEl) this.playerMaxHpEl.textContent = this.maxHp;
    if (this.enemyMaxHpEl) this.enemyMaxHpEl.textContent = this.maxHp;
    this.playerHpBar.style.width = `${Math.max(0, (this.playerHp / this.maxHp) * 100)}%`;
    this.enemyHpBar.style.width = `${Math.max(0, (this.enemyHp / this.maxHp) * 100)}%`;
    const totalPerTeam = (this.ctbEngine.stage && this.ctbEngine.stage.allySpawns) ? this.ctbEngine.stage.allySpawns.length : 3;
    const allyCount = this.ctbEngine.units.filter(u => u.alive && u.team === myCtbTeam).length;
    const enemyCount = this.ctbEngine.units.filter(u => u.alive && u.team === enemyCtbTeam).length;
    this.playerUnitCountEl.textContent = `${allyCount}/${totalPerTeam}`;
    this.enemyUnitCountEl.textContent = `${enemyCount}/${totalPerTeam}`;
    this.updateUnitInspector();
  }

  ctbSetPreview(ctCost, hyperBoost = false, previewWeight = 0) {
    this.ctbPreviewCost = ctCost;
    this.ctbPreviewHyperBoost = hyperBoost;
    this.ctbPreviewWeight = previewWeight;
    this.ctbRenderTimeline();
  }

  ctbRenderTimeline() {
    if (!this.ctbTimelineList || !this.ctbEngine) return;
    if (this.ctbTurnBadge) this.ctbTurnBadge.textContent = `T${this.ctbEngine.turnCount}`;
    const aliveCount = this.ctbEngine.units.filter(u => u.alive).length;
    const slotCount = Math.min(16, Math.max(8, aliveCount + 2));
    const myCtbTeam = this.getMyCtbTeam();
    const selectedUnitObj = this.selectedBoardUnitKey ? this.units.get(this.selectedBoardUnitKey) : null;
    const inspectedCtbId = selectedUnitObj ? selectedUnitObj.ctbId : null;
    const timeline = this.ctbEngine.getCtbTimeline(slotCount, this.ctbPreviewCost, this.ctbPreviewHyperBoost, this.ctbPreviewWeight);
    this.ctbTimelineList.innerHTML = '';
    timeline.forEach((entry, idx) => {
      const sideClass = (entry.team === myCtbTeam) ? 'ally' : 'enemy';
      const isInspectedSlot = inspectedCtbId && entry.unitId === inspectedCtbId;
      const div = document.createElement('div');
      div.className = `ctb-slot ${sideClass}${entry.isCurrent ? ' current' : ''}${isInspectedSlot ? ' inspected selected-inspect' : ''}${entry.isPreview ? ' preview' : ''}`;
      div.innerHTML = `
        <span>${idx === 0 ? '▶ ' : ''}${entry.emoji} ${entry.nameJa}</span>
        <span class="ctb-slot-ct">${entry.isCurrent ? '行動中' : `+${entry.ct}`}</span>
      `;
      div.addEventListener('click', () => {
        const targetUnit = this.ctbEngine.getUnit(entry.unitId);
        if (!targetUnit || !targetUnit.alive) return;
        sounds.init();
        sounds.playStep();
        this.selectedBoardUnitKey = `${targetUnit.q},${targetUnit.r}`;
        this.updateUnitInspector();
        this.update3DPillarsHighlight();
        this.ctbRenderTimeline();
      });
      this.ctbTimelineList.appendChild(div);
    });
  }

  ctbRenderEnemyDeck() {
    const container = document.getElementById('enemy-cards-container');
    const label = document.getElementById('enemy-hand-label');
    if (!container || !this.ctbEngine) return;
    const myCtbTeam = this.getMyCtbTeam();
    const enemyCtbTeam = this.getEnemyCtbTeam();
    const revealed = !!(this.ctbEngine.spyRevealed && this.ctbEngine.spyRevealed[myCtbTeam]);
    const enemyCards = this.ctbEngine.getCardsForTeam(enemyCtbTeam) || [];
    if (label) {
      label.textContent = revealed ? 'ENEMY DECK (偵察済)' : 'ENEMY DECK (非公開)';
    }
    container.innerHTML = '';
    enemyCards.forEach((c) => {
      const div = document.createElement('div');
      div.className = `enemy-card-pill${c.used ? ' used' : ''}`;
      if (revealed) {
        div.innerHTML = `${c.icon} ${c.nameJa}${c.used ? ' (済)' : ''}`;
        div.title = `${c.nameJa} (${c.weightLabel}): ${c.descJa}`;
      } else {
        div.innerHTML = '🃏 ???';
        div.title = 'スパイ衛星発動まで非公開';
      }
      container.appendChild(div);
    });
  }

  ctbRenderCards() {
    if (!this.ctbCardsRow || !this.ctbEngine) return;
    this.ctbCardsRow.innerHTML = '';
    const activeU = this.ctbEngine.getActiveUnit();
    const myCtbTeam = this.getMyCtbTeam();
    const isAllyTurn = !!(activeU && activeU.team === myCtbTeam && !this.ctbAnimating && !this.isGameOver);
    const cards = this.ctbEngine.getCardsForTeam(myCtbTeam);

    cards.forEach(card => {
      const btn = document.createElement('button');
      btn.className = 'ctb-card-btn';
      const isPending = this.ctbMode === 'card_target' && this.ctbPendingCardId === card.id;
      const armed = activeU && (
        (card.id === 'quick_step' && activeU.quickStepActive) ||
        (card.id === 'overdrive' && activeU.overdriveActive) ||
        isPending
      );
      if (armed) btn.classList.add('armed');
      const canUse = isAllyTurn && this.ctbEngine.canUseCard(card.id, myCtbTeam);
      btn.disabled = card.used || (!canUse && !isPending);

      const durStr = card.durationLabel ? `<span class="ctb-card-dur">${card.durationLabel}</span>` : '';
      btn.innerHTML = `
        <span>${card.icon} <b>${card.nameJa}</b></span>
        <span>${durStr} <span class="ctb-weight-tag ${card.weightClass}">${card.used ? '済' : card.weightLabel}</span></span>
      `;
      btn.addEventListener('mouseenter', (e) => {
        this.showTooltip(e, `${card.icon} ${card.nameJa}`, `重さ: ${card.weightLabel} (+${card.weight}CT)${card.durationLabel ? ` / 効果: ${card.durationLabel}` : ''}`, card.descJa);
        this.ctbSetPreview(undefined, card.id === 'hyper_boost', card.weight || 0);
      });
      btn.addEventListener('mouseleave', () => {
        this.hideTooltip();
        this.ctbSetPreview(undefined, false, 0);
      });
      btn.addEventListener('click', () => this.ctbHandleCardClick(card.id));
      this.ctbCardsRow.appendChild(btn);
    });
    this.ctbRenderEnemyDeck();
  }

  ctbUpdateHud() {
    this.ctbRenderTimeline();
    this.ctbRenderCards();

    const activeU = this.ctbEngine.getActiveUnit();
    const myCtbTeam = this.getMyCtbTeam();
    const isAllyTurn = !!(activeU && activeU.team === myCtbTeam && !this.ctbAnimating && !this.isGameOver);
    const hasMoved = this.ctbEngine.hasMovedThisTurn;

    if (this.ctbGlobalEffectsEl && this.ctbEngine) {
      const fxParts = [];
      const allyStealth = this.ctbEngine.teamStealthTurns?.[myCtbTeam] || 0;
      if (allyStealth > 0) fxParts.push(`🦎自軍隠密:残${allyStealth}手番`);
      const enemyStealth = this.ctbEngine.teamStealthTurns?.[this.getEnemyCtbTeam()] || 0;
      if (enemyStealth > 0) fxParts.push(`🦎敵隠密:残${enemyStealth}手番`);
      if (this.ctbEngine.spyState?.[myCtbTeam]?.active && !this.ctbEngine.spyState.cancelled) {
        fxParts.push(this.ctbEngine.spyState[myCtbTeam].consumedCopy ? '🦉偵察中' : '🦉コピー待機中');
      }
      if (this.ctbEngine.spyState?.cancelled) fxParts.push('🦉相殺済');
      if (fxParts.length > 0) {
        this.ctbGlobalEffectsEl.textContent = fxParts.join(' | ');
        this.ctbGlobalEffectsEl.classList.remove('hidden');
      } else {
        this.ctbGlobalEffectsEl.classList.add('hidden');
      }
    }

    // If Spy Satellite forced a position_swap on player's turn, auto-enter card_target mode
    if (isAllyTurn && this.ctbEngine.spyPendingSwap && this.ctbEngine.spyPendingSwap.team === myCtbTeam) {
      if (this.ctbMode !== 'card_target') {
        this.ctbMode = 'card_target';
        this.ctbPendingCardId = 'position_swap';
        this.ctbCardTargetKeys = this.ctbEngine.getValidCardTargets('position_swap', myCtbTeam).map(h => `${h.q},${h.r}`);
      }
    }

    // Core Support HUD (Charge Count & Next Buff Preview for both teams)
    if (this.ctbEngine?.coreSupport && typeof CTB_CORE_SUPPORT_CONFIG !== 'undefined') {
      const interval = CTB_CORE_SUPPORT_CONFIG.chargeInterval;
      const allyCs = this.ctbEngine.coreSupport[myCtbTeam];
      const enemyCs = this.ctbEngine.coreSupport[this.getEnemyCtbTeam()];
      const allyNext = allyCs ? this.ctbEngine.getCoreBuffDef(allyCs.nextBuffId) : null;
      const enemyNext = enemyCs ? this.ctbEngine.getCoreBuffDef(enemyCs.nextBuffId) : null;

      if (this.playerCoreSupportEl && allyCs && allyNext) {
        this.playerCoreSupportEl.textContent = `⚡ ${allyCs.count}/${interval} | 次: ${allyNext.icon}${allyNext.nameJa}`;
        this.playerCoreSupportEl.classList.remove('hidden');
      }
      if (this.enemyCoreSupportEl && enemyCs && enemyNext) {
        this.enemyCoreSupportEl.textContent = `⚡ ${enemyCs.count}/${interval} | 次: ${enemyNext.icon}${enemyNext.nameJa}`;
        this.enemyCoreSupportEl.classList.remove('hidden');
      }
      if (this.ctbMobileCoreBarEl && allyCs && enemyCs && allyNext && enemyNext) {
        this.ctbMobileCoreBarEl.textContent = `🔷${allyCs.count}/${interval}${allyNext.icon}${allyNext.nameJa} | 🔶${enemyCs.count}/${interval}${enemyNext.icon}${enemyNext.nameJa}`;
        this.ctbMobileCoreBarEl.classList.remove('hidden');
      }
    }

    if (this.ctbActiveBadge) {
      if (!activeU) this.ctbActiveBadge.textContent = '決着';
      else if (activeU.team === myCtbTeam) {
        this.ctbActiveBadge.textContent = hasMoved ? `${activeU.emoji} ${activeU.nameJa} (移動後: 攻撃/終了)` : `${activeU.emoji} ${activeU.nameJa} の番`;
        this.ctbActiveBadge.style.color = '#fbbf24';
      } else {
        this.ctbActiveBadge.textContent = this.isPvP ? `相手: ${activeU.emoji} ${activeU.nameJa} 思考中...` : `敵: ${activeU.emoji} ${activeU.nameJa} 思考中...`;
        this.ctbActiveBadge.style.color = '#fb7185';
      }
    }

    if (activeU) {
      const cfg = CTB_UNIT_CONFIGS[activeU.kind];
      if (this.ctbAtkLabel) this.ctbAtkLabel.textContent = cfg.attackLabelJa;
      if (this.ctbAtkWeight) this.ctbAtkWeight.textContent = activeU.overdriveActive ? '超重' : cfg.attackWeightLabel;
      if (this.ctbBtnSkill && cfg.skill) {
        if (this.ctbSkillLabel) this.ctbSkillLabel.textContent = `${cfg.skill.icon}${cfg.skill.nameJa}`;
        if (this.ctbSkillType) {
          if (activeU.sealed) this.ctbSkillType.textContent = '🔇封印';
          else if (activeU.skillUsed) this.ctbSkillType.textContent = '済';
          else this.ctbSkillType.textContent = cfg.skill.category === 'support' ? '支援' : '攻撃';
        }
        this.ctbBtnSkill.disabled = !isAllyTurn || !this.ctbEngine.canUseSkill(activeU);
        this.ctbBtnSkill.classList.toggle('active', this.ctbMode === 'skill');
      }
    }

    if (this.ctbRotateBarEl) {
      const showRot = isAllyTurn && this.ctbMode === 'rotate' && !!activeU;
      this.ctbRotateBarEl.classList.toggle('hidden', !showRot);
      if (showRot) {
        const dirNames = ['北 ⬆️', '北東 ↗️', '南東 ↘️', '南 ⬇️', '南西 ↙️', '北西 ↖️'];
        if (this.ctbRotateCurEl) {
          const previewTxt = this.ctbPreviewRotateDir !== null ? ` → ${dirNames[this.ctbPreviewRotateDir]}` : '';
          this.ctbRotateCurEl.textContent = `現在: ${dirNames[activeU.dir] || ''}${previewTxt}`;
        }
        document.querySelectorAll('.ctb-dir-btn').forEach((btn) => {
          const d = Number(btn.getAttribute('data-dir'));
          btn.classList.toggle('current', d === activeU.dir);
          btn.classList.toggle('preview', d === this.ctbPreviewRotateDir);
        });
        if (this.ctbRotateConfirmBtn) {
          this.ctbRotateConfirmBtn.disabled = (this.ctbPreviewRotateDir === null);
        }
      }
    }

    if (this.ctbBtnMove) {
      this.ctbBtnMove.disabled = !isAllyTurn || hasMoved;
      this.ctbBtnMove.classList.toggle('active', this.ctbMode === 'move');
    }
    if (this.ctbBtnAttack) {
      const canAttack = isAllyTurn && activeU && this.ctbEngine.getValidAttackTargets(activeU).length > 0;
      this.ctbBtnAttack.disabled = !canAttack;
      this.ctbBtnAttack.classList.toggle('active', this.ctbMode === 'attack');
    }
    if (this.ctbBtnRotate) {
      this.ctbBtnRotate.disabled = !isAllyTurn;
      this.ctbBtnRotate.classList.toggle('active', this.ctbMode === 'rotate');
    }
    if (this.ctbBtnWait) {
      this.ctbBtnWait.disabled = !isAllyTurn || hasMoved;
    }
    if (this.ctbBtnFinishMove) {
      this.ctbBtnFinishMove.classList.toggle('hidden', !(isAllyTurn && hasMoved));
    }
    if (this.ctbBtnCancelCard) {
      const canCancelTarget = (this.ctbMode === 'card_target' && !this.ctbEngine.spyPendingSwap);
      this.ctbBtnCancelCard.classList.toggle('hidden', !(isAllyTurn && canCancelTarget));
    }

    if (this.actionTextEl) {
      if (!isAllyTurn) {
        this.actionTextEl.textContent = '敵ユニットの行動中...';
        this.actionTextEl.style.color = '#fb7185';
      } else if (this.ctbMode === 'card_target') {
        const prefix = this.ctbEngine.spyPendingSwap ? '🦉 スパイ衛星コピー発動！' : '🃏 カード対象選択：';
        this.actionTextEl.textContent = `${prefix} 🃏マークの自軍駒をクリックしてください`;
        this.actionTextEl.style.color = '#38bdf8';
      } else if (this.ctbMode === 'move') {
        this.actionTextEl.textContent = '緑マス👣をクリックして移動（移動後に攻撃または終了を選択できます）';
        this.actionTextEl.style.color = '#34d399';
      } else if (this.ctbMode === 'attack') {
        this.actionTextEl.textContent = '赤マス🎯（敵駒または敵コア）をクリックして攻撃！';
        this.actionTextEl.style.color = '#f87171';
      } else if (this.ctbMode === 'rotate') {
        this.actionTextEl.textContent = '向きたい方向のマスをクリック（または駒をクリックで順回転）';
        this.actionTextEl.style.color = '#38bdf8';
      } else if (hasMoved) {
        this.actionTextEl.textContent = '移動完了！[⚔️ 攻撃] [↻ 回転] または [✅ 行動終了] を選択してください';
        this.actionTextEl.style.color = '#fbbf24';
      } else {
        this.actionTextEl.textContent = 'コマンド選択：[👣 移動] [⚔️ 攻撃] [↻ 回転] [⏳ 待機] または戦術カード';
        this.actionTextEl.style.color = '#00e5ff';
      }
    }
  }

  ctbSelectMode(mode) {
    const activeU = this.ctbEngine.getActiveUnit();
    if (!activeU || activeU.team !== this.getMyCtbTeam() || this.ctbAnimating || this.isGameOver) return;
    sounds.init();

    if (mode === 'skill') {
      if (!this.ctbEngine.canUseSkill(activeU)) return;
      const cfg = CTB_UNIT_CONFIGS[activeU.kind];
      if (cfg && cfg.skill && cfg.skill.category === 'support') {
        const skRes = this.ctbEngine.executeSkill(null);
        if (skRes.ok) {
          if (this.isPvP) this.sendP2P({ type: 'CTB_ACTION', action: 'skill' });
          this.ctbMode = 'idle';
          this.validMoveHexes = [];
          this.ctbAttackZoneKeys = [];
          this.ctbSkillZoneKeys = [];
          this.ctbPlaySkillFX(activeU, skRes);
          this.ctbSyncUnitsFromEngine();
          this.ctbUpdateHud();
        }
        return;
      }
    }

    if (this.ctbMode === mode && mode !== 'idle') {
      mode = 'idle';
    }
    this.ctbMode = mode;
    this.validMoveHexes = [];
    this.ctbAttackZoneKeys = [];
    this.ctbSkillZoneKeys = [];
    if (mode !== 'card_target') {
      this.ctbCardTargetKeys = [];
      this.ctbPendingCardId = null;
    }
    if (mode === 'rotate' && activeU) {
      this.ctbPreviewRotateDir = (activeU.dir + 1) % 6;
    } else {
      this.ctbPreviewRotateDir = null;
    }

    if (mode === 'move' && !this.ctbEngine.hasMovedThisTurn) {
      const reach = this.ctbEngine.getReachableForActive();
      reach.forEach((_, k) => this.validMoveHexes.push(k));
    } else if (mode === 'attack') {
      const zone = this.ctbEngine.getAttackZoneForUnit(activeU);
      zone.forEach(h => this.ctbAttackZoneKeys.push(`${h.q},${h.r}`));
    } else if (mode === 'skill') {
      const targets = this.ctbEngine.getValidSkillTargets(activeU);
      targets.forEach(h => this.ctbSkillZoneKeys.push(`${h.q},${h.r}`));
    }
    sounds.playStep();
    this.ctbUpdateHud();
  }

  ctbHandleCanvasClick(hexKey) {
    const activeU = this.ctbEngine.getActiveUnit();
    const myCtbTeam = this.getMyCtbTeam();
    const isMyTurn = !!(activeU && activeU.team === myCtbTeam && !this.ctbAnimating && !this.isGameOver);

    // Allow inspecting any ally or enemy unit on idle click (even when waiting for opponent)
    if (!isMyTurn || this.ctbMode === 'idle') {
      const clickedUnit = this.units.get(hexKey);
      if (clickedUnit) {
        if (isMyTurn && clickedUnit.ctbId === activeU.id) {
          if (!this.ctbEngine.hasMovedThisTurn) {
            this.ctbSelectMode('move');
          } else {
            this.ctbSelectMode('rotate');
          }
        } else {
          this.selectedBoardUnitKey = hexKey;
          this.updateUnitInspector();
          this.ctbRenderTimeline();
          sounds.playStep();
        }
      }
      return;
    }

    const parts = hexKey.split(',').map(Number);
    const q = parts[0];
    const r = parts[1];

    if (this.ctbMode === 'card_target' && this.ctbCardTargetKeys.includes(hexKey)) {
      if (this.ctbEngine.spyPendingSwap) {
        const swapRes = this.ctbEngine.resolveSpyPendingSwap({ q, r });
        if (swapRes.ok) {
          if (this.isPvP) this.sendP2P({ type: 'CTB_ACTION', action: 'spy_swap', q, r });
          this.ctbMode = 'idle';
          this.ctbCardTargetKeys = [];
          this.ctbPendingCardId = null;
          this._ctbShowCardFX(swapRes.card, swapRes);
          this.ctbSyncUnitsFromEngine();
          this.ctbUpdateHud();
        }
        return;
      }
      if (this.ctbPendingCardId) {
        const cardId = this.ctbPendingCardId;
        const res = this.ctbEngine.useCard(cardId, myCtbTeam, { q, r });
        if (res.ok) {
          if (this.isPvP) this.sendP2P({ type: 'CTB_ACTION', action: 'card', cardId, q, r });
          this.ctbMode = 'idle';
          this.ctbCardTargetKeys = [];
          this.ctbPendingCardId = null;
          this._ctbShowCardFX(res.card, res);
          this.ctbSyncUnitsFromEngine();
          this.ctbUpdateHud();
        }
      }
      return;
    }

    if (this.ctbMode === 'move' && this.validMoveHexes.includes(hexKey)) {
      const res = this.ctbEngine.executeMove({ q, r }, false);
      if (res.ok) {
        if (this.isPvP) this.sendP2P({ type: 'CTB_ACTION', action: 'move', q, r });
        sounds.playStep();
        this.validMoveHexes = [];
        this.ctbAttackZoneKeys = [];
        this.ctbSyncUnitsFromEngine();
        if (res.boostTriggered) {
          this.showFloatingText('⚡ 加速パネル! CT-25%', this.getHexScreenPos(q, r), '#c084fc');
        }
        const postTargets = this.ctbEngine.getValidAttackTargets(res.unit);
        if (postTargets.length > 0) {
          this.ctbSelectMode('attack');
        } else {
          this.ctbMode = 'idle';
          this.ctbUpdateHud();
        }
      }
      return;
    }

    if (this.ctbMode === 'skill' && this.ctbSkillZoneKeys.includes(hexKey)) {
      const skRes = this.ctbEngine.executeSkill({ q, r });
      if (skRes.ok) {
        if (this.isPvP) this.sendP2P({ type: 'CTB_ACTION', action: 'skill', q, r, coreNextBuffs: { ally: this.ctbEngine.coreSupport.ally.nextBuffId, enemy: this.ctbEngine.coreSupport.enemy.nextBuffId } });
        this.ctbMode = 'idle';
        this.validMoveHexes = [];
        this.ctbAttackZoneKeys = [];
        this.ctbSkillZoneKeys = [];
        this.ctbPlaySkillFX(activeU, skRes);
        this._ctbCheckCoreSupportTrigger();
        this.ctbSyncUnitsFromEngine();
        this.ctbUpdateHud();
        if (!this.ctbCheckWinner()) {
          this.ctbRunEnemyTurnIfNeeded();
        }
      }
      return;
    }

    if (this.ctbMode === 'attack' && this.ctbAttackZoneKeys.includes(hexKey)) {
      const atkRes = this.ctbEngine.executeAttack({ q, r });
      if (atkRes) {
        if (this.isPvP) this.sendP2P({ type: 'CTB_ACTION', action: 'attack', q, r, coreNextBuffs: { ally: this.ctbEngine.coreSupport.ally.nextBuffId, enemy: this.ctbEngine.coreSupport.enemy.nextBuffId } });
        this.ctbMode = 'idle';
        this.validMoveHexes = [];
        this.ctbAttackZoneKeys = [];
        this.ctbPlayAttackFX(activeU, atkRes);
        this._ctbCheckCoreSupportTrigger();
        this.ctbSyncUnitsFromEngine();
        this.ctbUpdateHud();
        if (!this.ctbCheckWinner()) {
          this.ctbRunEnemyTurnIfNeeded();
        }
      }
      return;
    }

    if (this.ctbMode === 'rotate') {
      const activeKey = `${activeU.q},${activeU.r}`;
      let newDir;
      if (hexKey === activeKey) {
        newDir = (activeU.dir + 1) % 6;
      } else {
        newDir = ctbClosestDir(activeU, { q, r }, (hq, hr) => this.hexToWorld3D(hq, hr));
      }
      this.ctbConfirmRotate(newDir);
      return;
    }

    // Idle mode: clicking a unit (figurine or hex) inspects it; clicking active unit cycles move/rotate
    const clickedUnit = this.units.get(hexKey);
    if (clickedUnit) {
      if (clickedUnit.ctbId === activeU.id) {
        if (!this.ctbEngine.hasMovedThisTurn) {
          this.ctbSelectMode('move');
        } else {
          this.ctbSelectMode('rotate');
        }
      } else {
        this.selectedBoardUnitKey = hexKey;
        this.updateUnitInspector();
      }
    }
  }

  ctbConfirmRotate(newDir) {
    const activeU = this.ctbEngine.getActiveUnit();
    if (!activeU || activeU.team !== this.getMyCtbTeam() || this.ctbAnimating || this.isGameOver) return;
    this.ctbEngine.executeRotate(newDir);
    if (this.isPvP) this.sendP2P({ type: 'CTB_ACTION', action: 'rotate', newDir, coreNextBuffs: { ally: this.ctbEngine.coreSupport.ally.nextBuffId, enemy: this.ctbEngine.coreSupport.enemy.nextBuffId } });
    sounds.playDeploy();
    this.ctbMode = 'idle';
    this.ctbPreviewRotateDir = null;
    this.validMoveHexes = [];
    this.ctbAttackZoneKeys = [];
    this.ctbSkillZoneKeys = [];
    this._ctbCheckCoreSupportTrigger();
    this.ctbSyncUnitsFromEngine();
    this.ctbUpdateHud();
    if (!this.ctbCheckWinner()) this.ctbRunEnemyTurnIfNeeded();
  }

  ctbHandleFinishMove() {
    if (this.ctbAnimating || this.isGameOver) return;
    const activeU = this.ctbEngine.getActiveUnit();
    if (!activeU || activeU.team !== this.getMyCtbTeam()) return;
    this.ctbEngine.executePostMoveWait();
    if (this.isPvP) this.sendP2P({ type: 'CTB_ACTION', action: 'post_move_wait', coreNextBuffs: { ally: this.ctbEngine.coreSupport.ally.nextBuffId, enemy: this.ctbEngine.coreSupport.enemy.nextBuffId } });
    sounds.playStep();
    this.ctbMode = 'idle';
    this.validMoveHexes = [];
    this.ctbAttackZoneKeys = [];
    this._ctbCheckCoreSupportTrigger();
    this.ctbSyncUnitsFromEngine();
    this.ctbUpdateHud();
    if (!this.ctbCheckWinner()) this.ctbRunEnemyTurnIfNeeded();
  }

  ctbHandleWait() {
    const activeU = this.ctbEngine.getActiveUnit();
    if (!activeU || activeU.team !== this.getMyCtbTeam() || this.ctbAnimating || this.isGameOver) return;
    this.ctbEngine.executeWait();
    if (this.isPvP) this.sendP2P({ type: 'CTB_ACTION', action: 'wait', coreNextBuffs: { ally: this.ctbEngine.coreSupport.ally.nextBuffId, enemy: this.ctbEngine.coreSupport.enemy.nextBuffId } });
    sounds.playStep();
    this.ctbMode = 'idle';
    this.validMoveHexes = [];
    this.ctbAttackZoneKeys = [];
    this._ctbCheckCoreSupportTrigger();
    this.ctbSyncUnitsFromEngine();
    this.ctbUpdateHud();
    if (!this.ctbCheckWinner()) this.ctbRunEnemyTurnIfNeeded();
  }

  spawnFxAnim(fx) {
    this.fxAnims.push({ age: 0, duration: 0.35, ...fx });
  }

  drawFxAnims(dt) {
    if (!this.fxAnims || this.fxAnims.length === 0) return;
    const ctx = this.ctx;
    for (let i = this.fxAnims.length - 1; i >= 0; i--) {
      const f = this.fxAnims[i];
      f.age += dt;
      const p = f.age / f.duration;
      if (p >= 1) {
        this.fxAnims.splice(i, 1);
        continue;
      }
      const alpha = Math.max(0, 1 - p);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (f.type === 'ring_wave') {
        const r = (f.rStart || 10) + ((f.rEnd || 85) - (f.rStart || 10)) * p;
        ctx.strokeStyle = f.color || '#38bdf8';
        ctx.lineWidth = (f.lineWidth || 4) * (1 - p * 0.5);
        ctx.beginPath();
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.stroke();
      } else if (f.type === 'meteor_strike') {
        if (p < 0.45) {
          const mp = p / 0.45;
          const curY = (f.y - 160) + 160 * mp;
          ctx.strokeStyle = '#fb923c';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(f.x + 25 * (1 - mp), curY - 40);
          ctx.lineTo(f.x, curY);
          ctx.stroke();
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(f.x, curY, 9, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const ep = (p - 0.45) / 0.55;
          ctx.strokeStyle = '#ef4444';
          ctx.fillStyle = 'rgba(251, 146, 60, 0.35)';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(f.x, f.y, 14 + 58 * ep, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else if (f.type === 'bolt_burst') {
        for (let b = 0; b < (f.count || 3); b++) {
          const off = (b - 1) * 0.08;
          const bp = Math.max(0, Math.min(1, (p - off) / 0.65));
          const bx = f.x1 + (f.x2 - f.x1) * bp;
          const by = f.y1 + (f.y2 - f.y1) * bp;
          ctx.strokeStyle = f.color || '#38bdf8';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(bx - (f.x2 - f.x1) * 0.14, by - (f.y2 - f.y1) * 0.14);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }
      } else if (f.type === 'heavy_slam') {
        ctx.strokeStyle = f.color || '#fbbf24';
        ctx.lineWidth = 5 * (1 - p);
        ctx.beginPath();
        ctx.arc(f.x, f.y, 10 + 36 * p, -Math.PI * 0.7, Math.PI * 0.7);
        ctx.stroke();
      } else if (f.type === 'drain_stream') {
        const bx = f.x1 + (f.x2 - f.x1) * p;
        const by = f.y1 + (f.y2 - f.y1) * p - Math.sin(p * Math.PI) * 24;
        ctx.fillStyle = '#34d399';
        ctx.shadowColor = '#34d399';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(bx, by, 7 * (1 - p * 0.4), 0, Math.PI * 2);
        ctx.fill();
      } else if (f.type === 'seal_glyph') {
        const r = 34 * (1 - p * 0.5);
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🔇', f.x, f.y);
      }
      ctx.restore();
    }
  }

  _ctbShowCardFX(card, res, isRemote = false) {
    sounds.playBuff();
    const caster = res?.caster || res?.unit;
    const pos = caster ? this.getHexScreenPos(caster.q, caster.r) : { x: this.centerX, y: this.centerY };
    const prefix = isRemote ? '相手が ' : '';
    const map = {
      hyper_boost: [`${prefix}🐆 HYPER BOOST! (+70)`, '#38bdf8'],
      quick_step: [`${prefix}🐇 移動+2! (+35)`, '#fbbf24'],
      overdrive: [`${prefix}🔥 火力+40%! (+50)`, '#f97316'],
      stealth: [`${prefix}🦎 ステルス5手番! (+50)`, '#a855f7'],
      invincible: [`${prefix}🦍 無敵バリア2回! (+45)`, '#f59e0b'],
      snipe_range: [`${prefix}🦅 射程+2 (3回)! (+30)`, '#00e5ff'],
      position_swap: [`${prefix}🔄 位置入替! (+50)`, '#38bdf8'],
      turn_shuffle: [`${prefix}🔀 ターンシャッフル! (+35)`, '#ec4899'],
      spy_satellite: [`${prefix}🦉 スパイ衛星起動! (+20)`, '#fbbf24'],
      fortress: [`${prefix}🐢 フォートレス HP+25%! (+35)`, '#22c55e']
    };
    const [msg, col] = map[card.id] || [`${card.icon} ${card.nameJa}!`, '#38bdf8'];
    const tPos = res?.targetUnit ? this.getHexScreenPos(res.targetUnit.q, res.targetUnit.r) : pos;
    this.showFloatingText(msg, tPos, col, { large: true });
    this.triggerBanner(`${card.icon} ${card.nameJa}!`);

    // Card-specific visual FX (client-side only, 0 extra draw calls)
    if (card.id === 'invincible') {
      this.spawnFxAnim({ type: 'ring_wave', x: tPos.x, y: tPos.y, rStart: 10, rEnd: 48, color: '#f59e0b', duration: 0.42 });
    } else if (card.id === 'stealth') {
      this.spawnFxAnim({ type: 'ring_wave', x: pos.x, y: pos.y, rStart: 16, rEnd: 90, color: '#a855f7', duration: 0.45 });
    } else if (card.id === 'position_swap' && res?.targetUnit) {
      this.spawnFxAnim({ type: 'ring_wave', x: pos.x, y: pos.y, rStart: 32, rEnd: 6, color: '#38bdf8', duration: 0.35 });
      this.spawnFxAnim({ type: 'ring_wave', x: tPos.x, y: tPos.y, rStart: 6, rEnd: 36, color: '#38bdf8', duration: 0.35 });
    } else if (card.id === 'turn_shuffle' && this.ctbTimelineList) {
      this.ctbTimelineList.classList.remove('ctb-timeline-shake');
      void this.ctbTimelineList.offsetWidth;
      this.ctbTimelineList.classList.add('ctb-timeline-shake');
    } else if (card.id === 'spy_satellite') {
      this.spawnFxAnim({ type: 'ring_wave', x: pos.x, y: pos.y, rStart: 8, rEnd: 110, color: '#fbbf24', duration: 0.5 });
    } else if (card.id === 'fortress') {
      this.spawnFxAnim({ type: 'ring_wave', x: tPos.x, y: tPos.y, rStart: 8, rEnd: 44, color: '#22c55e', duration: 0.4 });
    }
  }

  _ctbCheckCoreSupportTrigger() {
    const trig = this.ctbEngine?.lastCoreSupportTrigger;
    if (!trig) return;
    this.ctbEngine.lastCoreSupportTrigger = null;
    const isAlly = trig.team === this.getMyCtbTeam();
    const sideLabel = isAlly ? '🔷 自軍コア支援' : '🔶 敵コア支援';
    this.spawnCoreRipple(trig.team, trig.buff.color);
    sounds.playBuff();
    this.triggerBanner(`${sideLabel}: ${trig.buff.icon} ${trig.buff.nameJa}発動!`);
    const core = this.ctbEngine.cores?.[trig.team];
    if (core) {
      this.showFloatingText(`${trig.buff.icon} コア支援: ${trig.buff.nameJa}!`, this.getHexScreenPos(core.q, core.r), trig.buff.color, { large: true });
    }
    (trig.targetIds || []).forEach((uid) => {
      const u = this.ctbEngine.getUnit(uid);
      if (u && u.alive) {
        this.showFloatingText(`${trig.buff.icon} ${trig.buff.nameJa}!`, this.getHexScreenPos(u.q, u.r), trig.buff.color);
      }
    });
  }

  _ctbCheckSpyBanner() {
    const trig = this.ctbEngine?.lastSpyForcedTrigger;
    if (trig && trig.triggered && trig.card) {
      this.triggerBanner(`🦉 スパイコピー発動: ${trig.card.nameJa}!`);
      if (trig.unit) {
        this.showFloatingText(`🦉 コピー: ${trig.card.nameJa}`, this.getHexScreenPos(trig.unit.q, trig.unit.r), '#fbbf24', { large: true });
      }
      this.ctbEngine.lastSpyForcedTrigger = null;
    }
  }

  ctbHandleCardClick(cardId) {
    const myCtbTeam = this.getMyCtbTeam();
    if (!this.ctbEngine.canUseCard(cardId, myCtbTeam)) return;
    const targets = this.ctbEngine.getValidCardTargets(cardId, myCtbTeam);
    if (targets.length > 0) {
      // Enter target selection mode (or toggle off if same card clicked again)
      if (this.ctbMode === 'card_target' && this.ctbPendingCardId === cardId && !this.ctbEngine.spyPendingSwap) {
        this.ctbMode = 'idle';
        this.ctbPendingCardId = null;
        this.ctbCardTargetKeys = [];
      } else {
        this.ctbMode = 'card_target';
        this.ctbPendingCardId = cardId;
        this.validMoveHexes = [];
        this.ctbAttackZoneKeys = [];
        this.ctbSkillZoneKeys = [];
        this.ctbCardTargetKeys = targets.map(h => `${h.q},${h.r}`);
      }
      sounds.playStep();
      this.ctbUpdateHud();
      return;
    }

    const res = this.ctbEngine.useCard(cardId, myCtbTeam);
    if (!res.ok) return;
    if (this.isPvP) this.sendP2P({ type: 'CTB_ACTION', action: 'card', cardId });
    this._ctbShowCardFX(res.card, res);
    this.ctbSyncUnitsFromEngine();
    if (cardId === 'quick_step' && !this.ctbEngine.hasMovedThisTurn) {
      this.ctbSelectMode('move');
    } else if (cardId === 'overdrive' && this.ctbEngine.getValidAttackTargets(res.caster).length > 0) {
      this.ctbSelectMode('attack');
    } else {
      this.ctbUpdateHud();
    }
  }

  ctbApplyRemoteAction(data) {
    const activeU = this.ctbEngine.getActiveUnit();
    if (!activeU) return;
    const remoteTeam = this.getEnemyCtbTeam();
    if (activeU.team !== remoteTeam) return;

    if (data.action === 'move') {
      const mv = this.ctbEngine.executeMove({ q: data.q, r: data.r }, false);
      if (mv.ok) {
        sounds.playStep();
        if (mv.boostTriggered) {
          this.showFloatingText('⚡ 加速パネル! CT-25%', this.getHexScreenPos(data.q, data.r), '#c084fc');
        }
      }
    } else if (data.action === 'post_move_wait') {
      this.ctbEngine.executePostMoveWait();
      sounds.playStep();
    } else if (data.action === 'attack') {
      const atkRes = this.ctbEngine.executeAttack({ q: data.q, r: data.r });
      if (atkRes) this.ctbPlayAttackFX(activeU, atkRes);
    } else if (data.action === 'rotate') {
      this.ctbEngine.executeRotate(data.newDir);
      sounds.playDeploy();
    } else if (data.action === 'wait') {
      this.ctbEngine.executeWait();
      sounds.playStep();
    } else if (data.action === 'card') {
      const targetHex = (data.q !== undefined && data.r !== undefined) ? { q: data.q, r: data.r } : null;
      const res = this.ctbEngine.useCard(data.cardId, remoteTeam, targetHex);
      if (res.ok) {
        this._ctbShowCardFX(res.card, res, true);
      }
    } else if (data.action === 'spy_swap') {
      const swapRes = this.ctbEngine.resolveSpyPendingSwap({ q: data.q, r: data.r });
      if (swapRes.ok) this._ctbShowCardFX(swapRes.card, swapRes, true);
    } else if (data.action === 'skill') {
      const targetHex = (data.q !== undefined && data.r !== undefined) ? { q: data.q, r: data.r } : null;
      const skRes = this.ctbEngine.executeSkill(targetHex);
      if (skRes.ok) this.ctbPlaySkillFX(activeU, skRes);
    }

    if (data.coreNextBuffs && this.ctbEngine?.coreSupport) {
      if (data.coreNextBuffs.ally) this.ctbEngine.coreSupport.ally.nextBuffId = data.coreNextBuffs.ally;
      if (data.coreNextBuffs.enemy) this.ctbEngine.coreSupport.enemy.nextBuffId = data.coreNextBuffs.enemy;
    }

    this._ctbCheckCoreSupportTrigger();
    this._ctbCheckSpyBanner();
    this.ctbSyncUnitsFromEngine();
    this.ctbUpdateHud();
    this.ctbCheckWinner();
  }

  ctbPlayAttackFX(attacker, atkRes) {
    sounds.playLaser();
    const wFrom = this.hexToWorld3D(attacker.q, attacker.r);
    const wTo = this.hexToWorld3D(atkRes.beamEndQ, atkRes.beamEndR);
    const myCtbTeam = this.getMyCtbTeam();
    const kindColorMap = {
      arrow: 0x38bdf8,
      spread: 0x10b981,
      railgun: 0x60a5fa,
      ironclad: 0xfbbf24,
      reflector: 0xe2e8f0,
      disruptor: 0xc084fc
    };
    const isAlly = attacker.team === myCtbTeam;
    const beamCol = isAlly ? (kindColorMap[attacker.kind] || 0x00e5ff) : 0xff3366;
    this.createLaser3D(wFrom, wTo, isAlly ? this.myTeam : this.enemyTeam, beamCol);

    const pFrom = this.getHexScreenPos(attacker.q, attacker.r);
    const pTo = this.getHexScreenPos(atkRes.beamEndQ, atkRes.beamEndR);
    const hexCol = '#' + beamCol.toString(16).padStart(6, '0');
    if (attacker.kind === 'arrow') {
      this.spawnFxAnim({ type: 'bolt_burst', x1: pFrom.x, y1: pFrom.y, x2: pTo.x, y2: pTo.y, count: 3, color: hexCol, duration: 0.28 });
    } else if (attacker.kind === 'ironclad') {
      this.spawnFxAnim({ type: 'heavy_slam', x: pTo.x, y: pTo.y, color: hexCol, duration: 0.3 });
    } else if (attacker.kind === 'railgun') {
      this.spawnFxAnim({ type: 'ring_wave', x: pTo.x, y: pTo.y, rStart: 6, rEnd: 46, color: hexCol, duration: 0.32 });
    } else if (attacker.kind === 'spread') {
      this.spawnFxAnim({ type: 'ring_wave', x: pFrom.x, y: pFrom.y, rStart: 12, rEnd: 65, color: hexCol, duration: 0.3 });
    } else {
      this.spawnFxAnim({ type: 'ring_wave', x: pTo.x, y: pTo.y, rStart: 6, rEnd: 34, color: hexCol, duration: 0.26 });
    }
    this._ctbApplyHitFX(attacker, atkRes.hits);
  }

  ctbPlaySkillFX(caster, skRes) {
    const pos = this.getHexScreenPos(caster.q, caster.r);
    if (skRes.category === 'support') {
      sounds.playBuff();
      if (skRes.skillId === 'arrow_recall') {
        this.showFloatingText('↩️ 帰還!', pos, '#38bdf8', { large: true });
        this.spawnFxAnim({ type: 'ring_wave', x: pos.x, y: pos.y, rStart: 36, rEnd: 8, color: '#38bdf8', duration: 0.38 });
      } else if (skRes.skillId === 'reflector_stance') {
        this.showFloatingText('🪞 反射姿勢!', pos, '#e2e8f0', { large: true });
        this.spawnFxAnim({ type: 'ring_wave', x: pos.x, y: pos.y, rStart: 10, rEnd: 44, color: '#e2e8f0', duration: 0.4 });
      } else if (skRes.skillId === 'disruptor_seal' && skRes.sealedTarget) {
        const tPos = this.getHexScreenPos(skRes.sealedTarget.q, skRes.sealedTarget.r);
        this.showFloatingText('🔇 封印!', tPos, '#c084fc', { large: true });
        this.spawnFxAnim({ type: 'seal_glyph', x: tPos.x, y: tPos.y, duration: 0.45 });
      }
      return;
    }

    sounds.playLaser();
    if (skRes.skillId === 'spread_nova') {
      this.spawnFxAnim({ type: 'ring_wave', x: pos.x, y: pos.y, rStart: 14, rEnd: 110, color: '#10b981', lineWidth: 5, duration: 0.42 });
    } else if (skRes.skillId === 'railgun_meteor' && skRes.targetHex) {
      const mPos = this.getHexScreenPos(skRes.targetHex.q, skRes.targetHex.r);
      this.spawnFxAnim({ type: 'meteor_strike', x: mPos.x, y: mPos.y, duration: 0.48 });
    } else if (skRes.skillId === 'ironclad_drain' && skRes.targetHex) {
      const dPos = this.getHexScreenPos(skRes.targetHex.q, skRes.targetHex.r);
      this.spawnFxAnim({ type: 'drain_stream', x1: dPos.x, y1: dPos.y, x2: pos.x, y2: pos.y, duration: 0.4 });
    } else if (skRes.targetHex) {
      const wFrom = this.hexToWorld3D(caster.q, caster.r);
      const wTo = this.hexToWorld3D(skRes.targetHex.q, skRes.targetHex.r);
      const myCtbTeam = this.getMyCtbTeam();
      this.createLaser3D(wFrom, wTo, caster.team === myCtbTeam ? this.myTeam : this.enemyTeam);
    }
    if (skRes.healAmount > 0) {
      this.showFloatingText(`+${skRes.healAmount} HP`, pos, '#34d399', { large: true });
    }
    this._ctbApplyHitFX(caster, skRes.hits || []);
  }

  _ctbApplyHitFX(attacker, hits) {
    let anyReversed = false;
    hits.forEach(h => {
      const pos = this.getHexScreenPos(h.q, h.r);
      this.createHitSparks(pos, h.invincibleBlocked ? '#f59e0b' : (h.targetType === 'core' ? '#fbbf24' : '#ef4444'));
      if (h.targetType === 'core') {
        const coreSide = h.targetId === this.getMyCtbTeam() ? 'blue' : 'red';
        this.coreShakeTimer[coreSide] = 0.45;
        this.createHitSparks(pos, '#fbbf24');
        this.spawnFxAnim({ type: 'ring_wave', x: pos.x, y: pos.y, rStart: 10, rEnd: 64, color: '#fbbf24', lineWidth: 5, duration: 0.4 });
      }
      if (h.invincibleBlocked) {
        this.showFloatingText('0 (🦍無敵!)', pos, '#f59e0b', { large: true });
      } else {
        const guardTxt = h.guarded ? ' (守護!)' : (h.coreGuarded ? ' (コア守り!)' : (h.highGroundBonus ? ' (高台!)' : ''));
        const hpTrail = (h.beforeHp !== undefined && h.afterHp !== undefined) ? ` [${h.beforeHp}→${h.afterHp}]` : '';
        this.showFloatingText(`-${h.damage}${guardTxt}${hpTrail}`, pos, '#ff4d4f', { large: true });
      }
      if (h.targetType === 'unit' && h.damage > 0) {
        const wAtt = this.hexToWorld3D(attacker.q, attacker.r);
        const wVic = this.hexToWorld3D(h.q, h.r);
        const dx = wVic.x - wAtt.x;
        const dz = wVic.z - wAtt.z;
        const len = Math.hypot(dx, dz) || 1;
        this.unitHitAnims.set(h.targetId, {
          flashTimer: h.killed ? 0.35 : 0.24,
          kbTimer: 0.22,
          kbX: (dx / len) * 0.45,
          kbZ: (dz / len) * 0.45
        });
        this.cameraShake = {
          timer: h.killed ? 0.24 : 0.14,
          intensity: h.killed ? 0.26 : 0.1
        };
      }
      if (h.killed && h.targetType === 'unit') {
        this.createKillBurst(pos, '#ef4444');
      }
      if (h.reversed) {
        anyReversed = true;
        if (!this._pendingFlipKeys) this._pendingFlipKeys = new Set();
        this._pendingFlipKeys.add(`${h.q},${h.r}`);
        this.createReversalParticles(pos, '#facc15');
        this.spawnFxAnim({ type: 'ring_wave', x: pos.x, y: pos.y, rStart: 8, rEnd: 58, color: '#facc15', lineWidth: 5, duration: 0.45 });
        this.spawnFxAnim({ type: 'ring_wave', x: pos.x, y: pos.y, rStart: 14, rEnd: 46, color: '#38bdf8', lineWidth: 4, duration: 0.38 });
        this.showFloatingText('🔄 反転!!', { x: pos.x, y: pos.y - 26 }, '#facc15', { large: true });
      }
      if (h.reflectedRotateDir !== null && h.reflectedRotateDir !== undefined) {
        const aPos = this.getHexScreenPos(attacker.q, attacker.r);
        this.showFloatingText('🪞 反射回転60°!', { x: aPos.x, y: aPos.y - 26 }, '#38bdf8', { large: true });
      }
    });
    if (anyReversed) {
      sounds.playBuff();
      this.triggerBanner('🔄 REVERSAL!');
    }
  }

  ctbRunEnemyTurnIfNeeded() {
    if (this.isGameOver || !this.isCtbMode() || this.isPvP) return;
    const activeU = this.ctbEngine.getActiveUnit();
    if (!activeU || activeU.team !== 'enemy') return;

    this.ctbAnimating = true;
    this.ctbUpdateHud();

    setTimeout(() => {
      if (this.isGameOver || !this.isCtbMode() || this.isPvP) {
        this.ctbAnimating = false;
        return;
      }
      const cpuDiff = this.cpuDifficulty || 'NORMAL';
      let decision = this.ctbEngine.decideEnemyAction(cpuDiff);
      if (decision.action === 'spy_swap' && decision.targetHex) {
        const swapRes = this.ctbEngine.resolveSpyPendingSwap(decision.targetHex);
        if (swapRes.ok) {
          this._ctbShowCardFX(swapRes.card, swapRes, true);
          this.ctbSyncUnitsFromEngine();
        }
        decision = this.ctbEngine.decideEnemyAction(cpuDiff);
      }
      if (decision.action === 'use_card' && decision.cardId) {
        const cRes = this.ctbEngine.useCard(decision.cardId, 'enemy', decision.targetHex || null);
        if (cRes.ok) {
          this._ctbShowCardFX(cRes.card, cRes, true);
          this.ctbSyncUnitsFromEngine();
        }
        decision = this.ctbEngine.decideEnemyAction(cpuDiff);
      }
      if (decision.action === 'support_skill') {
        const skRes = this.ctbEngine.executeSkill(null);
        if (skRes.ok) {
          this.ctbPlaySkillFX(activeU, skRes);
          this.ctbSyncUnitsFromEngine();
        }
        decision = this.ctbEngine.decideEnemyAction(cpuDiff);
      }

      if (decision.action === 'attack_skill' && decision.targetHex) {
        const skRes = this.ctbEngine.executeSkill(decision.targetHex);
        if (skRes.ok) this.ctbPlaySkillFX(activeU, skRes);
      } else if (decision.action === 'attack' && decision.targetHex) {
        const atkRes = this.ctbEngine.executeAttack(decision.targetHex);
        if (atkRes) this.ctbPlayAttackFX(activeU, atkRes);
      } else if (decision.action === 'rotate' && decision.newDir !== undefined) {
        this.ctbEngine.executeRotate(decision.newDir);
        sounds.playStep();
      } else if (decision.action === 'move' && decision.targetHex) {
        const mv = this.ctbEngine.executeMove(decision.targetHex, false);
        if (mv.ok) {
          sounds.playStep();
          const postTargets = this.ctbEngine.getValidAttackTargets(activeU);
          if (postTargets.length > 0) {
            const atkRes = this.ctbEngine.executeAttack(postTargets[0]);
            if (atkRes) this.ctbPlayAttackFX(activeU, atkRes);
          } else {
            this.ctbEngine.executePostMoveWait();
          }
        }
      } else {
        this.ctbEngine.executeWait();
      }

      this.ctbAnimating = false;
      this._ctbCheckCoreSupportTrigger();
      this._ctbCheckSpyBanner();
      this.ctbSyncUnitsFromEngine();
      this.ctbUpdateHud();
      if (!this.ctbCheckWinner()) {
        this.ctbRunEnemyTurnIfNeeded();
      }
    }, 650);
  }

  ctbCheckWinner() {
    if (!this.ctbEngine.winner) return false;
    this.stats.damageDealt = this.ctbEngine.totalDamageDealt;
    this.resolveMatchVictory(this.ctbEngine.winner === this.getMyCtbTeam());
    return true;
  }
}

// Start Game
window.addEventListener('DOMContentLoaded', () => {
  new HexBastionGame();
});


































