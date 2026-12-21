/**
 * HEX BASTION - Game Constants & Database
 */

export const HEX_DIRECTIONS = [
  { q: 0,  r: -1, s: 1,  angle: -Math.PI / 2 },       // 0: North
  { q: 1,  r: -1, s: 0,  angle: -Math.PI / 6 },       // 1: North-East
  { q: 1,  r: 0,  s: -1, angle: Math.PI / 6 },        // 2: South-East
  { q: 0,  r: 1,  s: -1, angle: Math.PI / 2 },        // 3: South
  { q: -1, r: 1,  s: 0,  angle: 5 * Math.PI / 6 },    // 4: South-West
  { q: -1, r: 0,  s: 1,  angle: -5 * Math.PI / 6 }    // 5: North-West
];

export const TERRAIN = {
  EMPTY: 'EMPTY',
  HIGH_GROUND: 'HIGH_GROUND',
  OBSTACLE: 'OBSTACLE',
  CORE_BOTTOM: 'CORE_BOTTOM',
  CORE_TOP: 'CORE_TOP'
};

export const UNIT_TYPES = {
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
export const BUFF_CARDS_DB = [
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
export const UNIT_VISUAL_CONFIG = {
  teamPalettes: {
    ally: {
      armorDark: 0x09131f,   // Pedestal / shadow base
      armorMid: 0x11273d,    // Main body mid-tone cyan-slate
      armorHeavy: 0x0a1c2e,  // Heavy parts (shoulders / shield / barrel)
      armorLight: 0x1a3b59,  // Upper armor plate (matte, no white blow-out)
      accent: 0x0284c7,      // Default same-hue accent
      rimColor: 0x38bdf8,    // Brighter contour edge line
      seamGlow: 0x00e5ff,    // Emissive team seam / visor / ring
      emissiveTint: 0x051b2b // Subtle dark-cyan tint
    },
    enemy: {
      armorDark: 0x1a0b1e,   // Pedestal / shadow base
      armorMid: 0x341638,    // Main body mid-tone magenta-slate
      armorHeavy: 0x240c26,  // Heavy parts
      armorLight: 0x4b204d,  // Upper highlight armor plate
      accent: 0xdb2777,      // Default same-hue accent
      rimColor: 0xfb7185,    // Brighter contour edge line
      seamGlow: 0xff3366,    // Emissive team seam / visor / ring
      emissiveTint: 0x2b0718 // Subtle dark-magenta tint
    }
  },
  // Extensible per-unit multi-shade + same-hue accent color definitions
  unitPalettes: {
    ARROW: {
      ally:  { armorDark: 0x081520, armorMid: 0x113244, armorHeavy: 0x0b2230, armorLight: 0x184861, accent: 0x38bdf8, rimColor: 0x7dd3fc, seamGlow: 0x00e5ff },
      enemy: { armorDark: 0x1c0b1a, armorMid: 0x3b1530, armorHeavy: 0x260c20, armorLight: 0x541f46, accent: 0xf472b6, rimColor: 0xf9a8d4, seamGlow: 0xff3366 }
    },
    SNIPER: {
      ally:  { armorDark: 0x071022, armorMid: 0x132642, armorHeavy: 0x0a1936, armorLight: 0x1d3b66, accent: 0x2563eb, rimColor: 0x60a5fa, seamGlow: 0x00d8ff },
      enemy: { armorDark: 0x160924, armorMid: 0x2d143d, armorHeavy: 0x1b0b29, armorLight: 0x431e59, accent: 0xe11d48, rimColor: 0xfb7185, seamGlow: 0xff2a6d }
    },
    TANK: {
      ally:  { armorDark: 0x07171f, armorMid: 0x0f2d38, armorHeavy: 0x081b2c, armorLight: 0x16414f, accent: 0x0d5c63, rimColor: 0x2dd4bf, seamGlow: 0x00e5ff },
      enemy: { armorDark: 0x1c0811, armorMid: 0x381220, armorHeavy: 0x210913, armorLight: 0x521b30, accent: 0x881337, rimColor: 0xfda4af, seamGlow: 0xff3366 }
    },
    SPREAD: {
      ally:  { armorDark: 0x08191e, armorMid: 0x12343d, armorHeavy: 0x09262b, armorLight: 0x184b54, accent: 0x0e7490, rimColor: 0x22d3ee, seamGlow: 0x06b6d4 },
      enemy: { armorDark: 0x210912, armorMid: 0x3d1422, armorHeavy: 0x2b0a16, armorLight: 0x591e32, accent: 0xbe123c, rimColor: 0xfb7185, seamGlow: 0xf43f5e }
    },
    REFLECTOR: {
      ally:  { armorDark: 0x0b1629, armorMid: 0x18304d, armorHeavy: 0x0d1f38, armorLight: 0x234670, accent: 0x0284c7, rimColor: 0x7dd3fc, seamGlow: 0x38bdf8 },
      enemy: { armorDark: 0x1c0b24, armorMid: 0x3d1942, armorHeavy: 0x260e2e, armorLight: 0x582461, accent: 0xa21caf, rimColor: 0xf0abfc, seamGlow: 0xe879f9 }
    },
    DISRUPTOR: {
      ally:  { armorDark: 0x071224, armorMid: 0x0f2847, armorHeavy: 0x08162e, armorLight: 0x183c6b, accent: 0x1d4ed8, rimColor: 0x93c5fd, seamGlow: 0x00e5ff },
      enemy: { armorDark: 0x180924, armorMid: 0x33123b, armorHeavy: 0x1f0929, armorLight: 0x4b1b59, accent: 0x7e22ce, rimColor: 0xd8b4fe, seamGlow: 0xff3366 }
    }
  },
  selectionHighlight: {
    color: 0xfacc15,       // Bright Gold-Amber (distinct from green move hexes & cyan/magenta teams)
    edgeColor: 0xfef08a,   // Crisp bright yellow edge
    ringColor: 0xa3e635    // Vivid Lime-Gold outer ring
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
      silhouette: 'TALL_SLENDER_ARCHER',
      headHeight: 2.35,
      scale: 1.08,
      rimIntensity: 0.95
    },
    SNIPER: {
      silhouette: 'LOW_LONG_RAILGUN',
      headHeight: 1.15,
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
      silhouette: 'V_PRISM_MIRROR_BULWARK',
      headHeight: 1.72,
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
