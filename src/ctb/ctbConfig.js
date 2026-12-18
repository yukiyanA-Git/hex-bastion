/**
 * HEX BASTION - Extensible CTB (Conditional Turn-Based) Configuration
 * Data-driven registries for units, cards, gimmicks, stages, and action weights.
 * Add new units, cards, gimmicks, or stages here without modifying core engine logic.
 */

export const CTB_ACTION_COSTS = {
  move: 55,
  rotate: 50,
  wait: 50,
  hyper_boost: 185,
  quick_step_move: 110,
  overdrive_attack: 170
};

export const CTB_GIMMICKS = {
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

export const CTB_UNIT_CONFIGS = {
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
    desc: '高耐久の盾役。正面被ダメ25%軽減＆自軍コア隣接時にコア被ダメ35%軽減（守護）を発動。'
  }
};

export const CTB_CARDS_DB = [
  {
    id: 'hyper_boost',
    nameJa: 'ハイパーブースト',
    icon: '🐆',
    weightLabel: '超重',
    weightClass: 'ultra',
    ctCost: CTB_ACTION_COSTS.hyper_boost,
    descJa: '味方全員の素早さ+35%(2T)＆CT30%前進。使用者は大幅遅延。'
  },
  {
    id: 'quick_step',
    nameJa: 'クイックステップ',
    icon: '🐇',
    weightLabel: '重',
    weightClass: 'heavy',
    ctCost: CTB_ACTION_COSTS.quick_step_move,
    descJa: 'この番の移動範囲+2＆移動後に続けて攻撃可能（CT増）。'
  },
  {
    id: 'overdrive',
    nameJa: 'オーバードライブ',
    icon: '🔥',
    weightLabel: '超重',
    weightClass: 'ultra',
    ctCost: CTB_ACTION_COSTS.overdrive_attack,
    descJa: 'この番の攻撃力+40%で一撃（使用者は大幅遅延）。'
  }
];

export const CTB_STAGES = {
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
  }
};
