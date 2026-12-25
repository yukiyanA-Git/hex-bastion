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
  CTB_CARDS_DB,
  CTB_GIMMICKS,
  CTB_STAGES,
  CTB_UNIT_CONFIGS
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
  }

  reset(grid, hexToWorldFn, stageId = null) {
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
        quickStepActive: false,
        overdriveActive: false,
        skillUsed: false,
        stanceActive: false,
        sealed: false,
        reversedOnce: false
      };
    };

    this.units = [
      ...s.allySpawns.map((sp, i) => spawn(`ally_${sp.kind}_${i}`, 'ally', sp, 0)),
      ...s.enemySpawns.map((sp, i) => spawn(`enemy_${sp.kind}_${i}`, 'enemy', sp, 2))
    ];

    this.cardsByTeam = {
      ally: CTB_CARDS_DB.map((c) => ({ ...c, instanceId: `ctb_ally_${c.id}`, used: false })),
      enemy: CTB_CARDS_DB.map((c) => ({ ...c, instanceId: `ctb_enemy_${c.id}`, used: false }))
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
    return unit.moveRange + (unit.quickStepActive ? 2 : 0);
  }

  getEffectiveRange(unit) {
    return unit.attackRange + (this.isHighGround(unit.q, unit.r) ? CTB_GIMMICKS.HIGH_GROUND.rangeBonus : 0);
  }

  getEffectiveAtk(unit) {
    let atk = unit.atk;
    if (this.isHighGround(unit.q, unit.r)) {
      atk = Math.round(atk * CTB_GIMMICKS.HIGH_GROUND.atkMult);
    }
    if (unit.overdriveActive) {
      atk = Math.round(atk * 1.4);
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
    next.stanceActive = false; // Reflector stance lasts until its next turn begins
    return next;
  }

  getCtbTimeline(count = 8, previewCost = undefined, previewHyperBoost = false) {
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
      const wait = Math.max(15, Math.round((baseCost / activeNode.spd) * 10));
      activeNode.ct += wait;
      activeNode.isPreviewTarget = previewCost !== undefined;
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
    const zone = this.getAttackZoneForUnit(u, dirOverride);
    const enemyTeam = u.team === 'ally' ? 'enemy' : 'ally';
    const enemyCore = this.cores[enemyTeam];
    return zone.filter((hex) => {
      if (hex.q === enemyCore.q && hex.r === enemyCore.r && enemyCore.hp > 0) return true;
      return this.units.some((t) => t.alive && t.team === enemyTeam && t.q === hex.q && t.r === hex.r);
    });
  }

  finishUnitTurn(u, actionCost, boostPadTriggered = false) {
    let wait = this.computeWaitTicks(u, actionCost);
    if (boostPadTriggered) {
      wait = Math.max(15, Math.round(wait * (1 - CTB_GIMMICKS.BOOST_PAD.ctReductionRatio)));
    }
    u.ct += wait;
    if (u.speedBuffTurns > 0) u.speedBuffTurns -= 1;
    u.quickStepActive = false;
    u.overdriveActive = false;
    u.sealed = false; // Seal expires at the end of the sealed unit's turn
    this.hasMovedThisTurn = false;
    this.turnCount += 1;

    // Tick boost pad cooldowns
    this.boostPadCooldowns.forEach((val, key) => {
      if (val <= 1) this.boostPadCooldowns.delete(key);
      else this.boostPadCooldowns.set(key, val - 1);
    });

    this.checkWinCondition();
    if (!this.winner) {
      this.advanceToNextTurn();
    }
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

    let boostTriggered = false;
    if (this.isBoostPad(u.q, u.r) && !this.boostPadCooldowns.has(targetKey)) {
      boostTriggered = true;
      this.boostPadCooldowns.set(targetKey, 2);
    }
    u._boostTriggeredThisTurn = boostTriggered;

    const usedQuickStep = u.quickStepActive;
    if (usedQuickStep) {
      const qsCard = this.getCardsForTeam(u.team).find((c) => c.id === 'quick_step' && !c.used);
      if (qsCard) qsCard.used = true;
    }

    if (endTurnImmediately) {
      const cost = usedQuickStep ? CTB_ACTION_COSTS.quick_step_move : CTB_ACTION_COSTS.move;
      this.finishUnitTurn(u, cost, boostTriggered);
      u._boostTriggeredThisTurn = false;
    }

    return { ok: true, unit: u, from, usedQuickStep, boostTriggered, awaitingFollowup: !endTurnImmediately };
  }

  executePostMoveWait() {
    const u = this.getActiveUnit();
    if (!u || this.winner) return { ok: false };
    const cost = u.quickStepActive ? CTB_ACTION_COSTS.quick_step_move : CTB_ACTION_COSTS.move;
    const boost = !!u._boostTriggeredThisTurn;
    u._boostTriggeredThisTurn = false;
    this.finishUnitTurn(u, cost, boost);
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

  applyDamageToCtbUnit(victim, dmg, attacker, options = {}) {
    let killed = false;
    let reversed = false;
    let reflectedRotateDir = null;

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
      damage: dmg,
      killed,
      reversed,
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

    const lastHex = (cfg.piercing || cfg.aoeCone) ? zone[zone.length - 1] : targetHex;
    if (u.overdriveActive) {
      const odCard = this.getCardsForTeam(u.team).find((c) => c.id === 'overdrive' && !c.used);
      if (odCard) odCard.used = true;
    }

    let cost = u.overdriveActive ? CTB_ACTION_COSTS.overdrive_attack : cfg.attackCost;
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
      return enemies.filter((e) => ctbHexDist(u, e) === 1).map((e) => ({ q: e.q, r: e.r }));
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

    // Attack skills (replace normal attack; can be used after move; stack with Overdrive)
    const mult = u.overdriveActive ? 1.4 : 1.0;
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
    if (u.overdriveActive) {
      const odCard = this.getCardsForTeam(u.team).find((c) => c.id === 'overdrive' && !c.used);
      if (odCard) odCard.used = true;
    }

    let cost = u.overdriveActive ? CTB_ACTION_COSTS.overdrive_attack : cfg.attackCost;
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

  useCard(cardId, team = 'ally') {
    const u = this.getActiveUnit();
    if (!u || u.team !== team || u.sealed || this.winner) return { ok: false };
    const card = this.getCardsForTeam(team).find((c) => c.id === cardId && !c.used);
    if (!card) return { ok: false };

    if (cardId === 'hyper_boost') {
      u.quickStepActive = false;
      u.overdriveActive = false;
      card.used = true;
      for (const ally of this.units) {
        if (!ally.alive || ally.team !== team) continue;
        if (ally.id !== u.id) {
          ally.speedBuffTurns = 2;
          ally.ct = Math.max(5, Math.round(ally.ct * 0.7));
        }
      }
      const boost = !!u._boostTriggeredThisTurn;
      u._boostTriggeredThisTurn = false;
      this.finishUnitTurn(u, CTB_ACTION_COSTS.hyper_boost, boost);
      return { ok: true, card, caster: u };
    }

    if (cardId === 'quick_step') {
      u.overdriveActive = false;
      u.quickStepActive = true;
      return { ok: true, card, caster: u };
    }

    if (cardId === 'overdrive') {
      const hasAttack = this.getValidAttackTargets(u).length > 0;
      const cfg = CTB_UNIT_CONFIGS[u.kind];
      const hasAtkSkill = cfg.skill && cfg.skill.category === 'attack' && this.canUseSkill(u);
      if (!hasAttack && !hasAtkSkill) return { ok: false };
      u.quickStepActive = false;
      u.overdriveActive = true;
      return { ok: true, card, caster: u };
    }

    return { ok: false };
  }

  /**
   * Tactical AI with Core Defense & Move-then-Attack awareness:
   * 1. If target in range -> Attack (Core or lowest HP ally).
   * 2. If Enemy Core is threatened (ally unit within range 3 of Enemy Core) -> Ironclad defends Core or units intercept threat.
   * 3. If rotating brings target into range -> Rotate.
   * 4. Otherwise Move toward High Ground, Boost Pad, Core Defense, or optimal range (and attack after move if target enters range).
   */
  decideEnemyAction() {
    const u = this.getActiveUnit();
    if (!u || u.team !== 'enemy') return { action: 'wait' };

    const cfg = CTB_UNIT_CONFIGS[u.kind];
    const allyCore = this.cores.ally;
    const enemyCore = this.cores.enemy;
    const allies = this.units.filter((a) => a.alive && a.team === 'ally');

    // 0. CPU Skill Check (Support skills before moving/acting, Attack skills when condition met)
    if (this.canUseSkill(u) && cfg.skill) {
      const sk = cfg.skill;
      if (sk.category === 'support') {
        if (sk.id === 'reflector_stance' || sk.id === 'disruptor_seal') {
          return { action: 'support_skill' };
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
          if (hits.length >= 2) return { action: 'attack_skill', targetHex: { q: u.q, r: u.r } };
        } else if (sk.id === 'railgun_meteor') {
          let bestCell = null;
          let bestCount = 0;
          this.grid.forEach((cell) => {
            if (ctbHexDist(u, cell) > sk.castRange) return;
            const count = allies.filter((a) => ctbHexDist(cell, a) <= sk.splashRadius).length;
            if (count >= 2 && count > bestCount) {
              bestCount = count;
              bestCell = { q: cell.q, r: cell.r };
            }
          });
          if (bestCell) return { action: 'attack_skill', targetHex: bestCell };
        } else if (sk.id === 'ironclad_drain') {
          const adjAllies = allies.filter((a) => ctbHexDist(u, a) === 1);
          if (adjAllies.length > 0 && (u.hp < u.maxHp * 0.85 || adjAllies.some((a) => a.hp >= 40))) {
            adjAllies.sort((a, b) => b.hp - a.hp);
            return { action: 'attack_skill', targetHex: { q: adjAllies[0].q, r: adjAllies[0].r } };
          }
        }
      }
    }

    const currentTargets = this.getValidAttackTargets(u);

    if (currentTargets.length > 0) {
      if (cfg.piercing) return { action: 'attack', targetHex: currentTargets[0] };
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
      if (targets.some((h) => h.q === allyCore.q && h.r === allyCore.r)) score += 60;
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

      if (score > bestMoveScore) {
        bestMoveScore = score;
        bestMove = { q: cell.q, r: cell.r };
      }
    });

    if (bestMove) return { action: 'move', targetHex: bestMove };
    return { action: 'wait' };
  }
}
