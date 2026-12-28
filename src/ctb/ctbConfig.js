/**
 * HEX BASTION - Extensible CTB (Conditional Turn-Based) Configuration
 * Data-driven registries for units, cards, gimmicks, stages, and action weights.
 * Add new units, cards, gimmicks, or stages here without modifying core engine logic.
 */

export const CTB_ACTION_COSTS = {
  move: 55,
  rotate: 50,
  wait: 50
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

export const DEFAULT_CTB_DECK = ['hyper_boost', 'quick_step', 'overdrive'];

export const CTB_AI_DIFFICULTY_PROFILES = {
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

export const CTB_CORE_SUPPORT_CONFIG = {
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

export const CTB_CARDS_DB = [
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
