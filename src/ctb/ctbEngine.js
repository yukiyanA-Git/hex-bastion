/**
 * HEX BASTION - CTB (Conditional Turn-Based) 3v3 Tactics Engine
 * Ported & enhanced from the Pillowfort CTB prototype with:
 * - Wider 63-hex arena to suppress first-turn advantage
 * - Board gimmicks (High Ground, Boost Pads, Obstacles)
 * - Move-then-Attack / Post-move facing & action flexibility
 * - Core defense mechanics (Long-range Core Armor + Ironclad Core Guard + AI defense)
 */

import { HEX_DIRECTIONS, TERRAIN } from '../core/constants.js';
import {
  CTB_ACTION_COSTS,
  CTB_AI_DIFFICULTY_PROFILES,
  CTB_CARDS_DB,
  CTB_CORE_SUPPORT_CONFIG,
  CTB_GIMMICKS,
  CTB_STAGES,
  CTB_UNIT_CONFIGS,
  DEFAULT_CTB_DECK
} from './ctbConfig.js';

export function ctbHexDist(a, b) {
  const dq = a.q - b.q;
  const dr = a.r - b.r;
  const ds = -a.q - a.r - (-b.q - b.r);
  return Math.max(Math.abs(dq), Math.abs(dr), Math.abs(ds));
}

export function ctbClosestDir(from, to, hexToWorldFn) {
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

export class CtbTacticsEngine {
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
