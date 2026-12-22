// 858 bootstrap.bhv (module 363)
import { vec3 } from '../../../../glMatrix/vec3';
import { AABB } from '../../../../math/primitives/AABB';
import { quat4 } from '../../../../glMatrix/quat4';
import { mat4 } from '../../../../glMatrix/mat4';
import { mat3 } from '../../../../glMatrix/mat3';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { PointLightList } from '../../../../graphics/runetek7/lighting/PointLightList';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { CombinedLocationSection } from './CombinedLocationSection';
import { ParticleSystem } from '../../../../graphics/runetek7/particles/ParticleSystem';
import { MapConstants } from '../../../../constants/MapConstants';
import { LinkMapConstants } from '../LinkMapConstants';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { LODLevel } from '../../lod/LODLevel';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';
import { RenderPassType } from '../../../../graphics/runetek7/constants/RenderPassType';
import { AlphaMode } from '../../../../graphics/runetek7/constants/AlphaMode';
import { SoundSystem } from '../../audio/SoundSystem';
import { SoundType } from '../../audio/SoundType';
import { SubBussType } from '../../audio/SubBussType';
const g = vec3.create();
const a = AABB(new Float32Array(3), new Float32Array(3));
const e = quat4.create();
const d = [0, 1, 0];
const c = mat4.create();
const b = 1;
const i = 2;
const j = 4;
export class CombinedLocation extends Entity {
    declare member1611: any;
    declare member2286: any;
    declare member4174: any;
    declare member4175: any;
    declare member4176: boolean;
    declare member4177: boolean;
    declare member4178: boolean;
    declare member4179: boolean;
    declare member2375: any;
    declare member4181: number;
    declare member1612: Float32Array;
    declare member3405: ParticleSystem;
    declare lightSources: PointLightList;
    declare member4183: boolean;
    declare member4184: any;
    declare member2551: any;
    declare member2552: any;
    declare hardShadows$0: any;
    declare member2510: any;
    declare member2549: any;
    declare member2550: any;
    declare member4180: any[];
    constructor(rt7Core, node, parent, q, v, A, o, n, z, m, k, x, t, u) {
        super();
        this.member1611 = mat3.create();
        this.member2286 = undefined;
        this.member4174 = undefined;
        this.member4175 = {};
        this.member4176 = false;
        this.member4177 = false;
        this.member4178 = false;
        this.member4179 = false;
        this.member2375 = null;
        this.member4181 = 0;
        this.member1612 = new Float32Array(4);
        this.member3405 = undefined;
        this.lightSources = undefined;
        this.member4183 = false;
        this.member4184 = undefined;
        if (
            rt7Core !== undefined &&
            node !== undefined &&
            parent !== undefined &&
            q !== undefined &&
            v !== undefined &&
            A !== undefined &&
            o !== undefined &&
            n !== undefined &&
            z !== undefined &&
            m !== undefined
        ) {
            this.initEntity(node, parent, q, EntityType.COMBINEDLOCATION, -1);
            this.member2551 = v;
            this.member2552 = A;
            this.hardShadows$0 = o;
            this.member2510 = n;
            if (x !== undefined) {
                this.lightSources = new PointLightList(x);
            }
            this.member2375 = z;
            this.member2375.uploadState();
            this.member2375.incRefCount();
            this.member2286 = t;
            this.member4174 = u;
            this.member2549 = m;
            this.member2550 = k;
            this.member4180 = new Array(k.length);
            for (var D = 0; D < this.member4180.length; D++) {
                this.member4180[D] = 0;
            }
            for (var D = 0; D < this.member4174.length; D++) {
                const C = this.member4174[D];
                this.member4175[C.member2079] = 0;
                if (!C.active) {
                    C.aabb.translate(this.getNode().getWorldTranslation());
                    continue;
                }
                vec3.set(C.member2565, g);
                vec3.negate(g);
                C.aabb.translate(g);
                quat4.fromAngleAxis(d, (-C.angle * Math.PI) / 2, e);
                quat4.toMat4(e, c);
                C.aabb.transform(c);
                const childNode = new GraphNode();
                node.addChild(childNode);
                const combinedLocationSection = new CombinedLocationSection(
                    childNode,
                    this,
                    q,
                    C.level,
                    C.tileX$0,
                    C.tileZ$0,
                    C.config,
                    C.shape,
                    C.angle,
                    C.member2510,
                    C.member2507,
                    C.aabb
                );
                C.entity = combinedLocationSection;
                childNode.setRotationAngle((C.angle * Math.PI) / 2);
                childNode.setPosition(C.member2565);
                childNode.setEntity(combinedLocationSection);
            }
            this.setAABB(AABB(this.member2375.getAABB()));
            this.member4065(true);
            if (this.member2375.member2101() !== undefined) {
                if (this.member3405 === undefined) {
                    this.member3405 = new ParticleSystem({
                        rt7Core: rt7Core
                    });
                }
            } else if (this.member3405 !== undefined) {
                this.member3405.destroy();
                this.member3405 = undefined;
            }
            this.member4181 = Date.now();
            this.member1612[3] = -1;
        } else {
            throw new Error('1188 ');
        }
    }
    destroy() {
        this.member2375.decRefCount();
        this.member2375 = null;
        this.member4094();
        if (this.member3405 !== undefined) {
            this.member3405.destroy();
            this.member3405 = undefined;
        }
    }
    member4185(m, k) {
        if ((this.member4175[m.member2079] & k) === 0) {
            this.member4175[m.member2079] |= k;
            if (m.entity !== undefined) {
                if ((k & j) !== 0) {
                    m.entity.member4127();
                } else if ((k & ~j) !== 0) {
                    m.entity.hide();
                }
            }
        }
    }
    member4186(m, k) {
        if ((this.member4175[m.member2079] & k) !== 0) {
            this.member4175[m.member2079] &= ~k;
            if (m.entity !== undefined) {
                if ((k & j) !== 0) {
                    m.entity.member4128();
                } else if ((k & ~j) !== 0) {
                    m.entity.unhide();
                }
            }
        }
    }
    member4187(r, s, q, o, n) {
        for (let k = 0; k < this.member4174.length; k++) {
            const m = this.member4174[k];
            if (!m.active) {
                continue;
            }
            if (
                !m.entity.isHidden() &&
                (r === -1 || m.type === r) &&
                m.level === s &&
                m.tileX$0 === q &&
                m.tileZ$0 === o &&
                m.shape === n
            ) {
                this.member4185(m, b);
                this.member4176 = true;
                return true;
            }
        }
        return false;
    }
    member4188(s, t, r, o, n) {
        this.member4176 = false;
        let q = undefined;
        for (let k = 0; k < this.member4174.length; k++) {
            const m = this.member4174[k];
            if (!m.active) {
                continue;
            }
            if (m.entity.isHidden() && (s === -1 || m.type === s) && m.level === t && m.tileX$0 === r && m.tileZ$0 === o && m.shape === n) {
                if ((this.member4175[m.member2079] & b) === b) {
                    this.member4186(m, b);
                    q = m.entity;
                }
            } else if ((this.member4175[m.member2079] & b) === b) {
                this.member4176 = true;
            }
        }
        return q;
    }
    member4189(n, o) {
        this.member4176 = false;
        for (let k = 0; k < this.member4174.length; k++) {
            const m = this.member4174[k];
            if (!m.active) {
                continue;
            }
            m.entity.getNode().getTranslation(g);
            if (g[0] >= n.position[0] && g[0] <= o.position[0] && g[2] >= n.position[2] && g[2] <= o.position[2] && m.level === n.level) {
                this.member4186(m, b);
            } else if ((this.member4175[m.member2079] & b) === b) {
                this.member4176 = true;
            }
        }
    }
    member4190(r, q, o, n) {
        for (let k = 0; k < this.member4174.length; k++) {
            const m = this.member4174[k];
            if (!m.active) {
                continue;
            }
            if (m.level === r && m.tileX$0 === q && m.tileZ$0 === o && m.shape === n) {
                return m.entity;
            }
        }
        return undefined;
    }
    member4191() {
        for (let k = 0; k < this.member4174.length; k++) {
            if (this.member4174[k].member2566) {
                this.member4185(this.member4174[k], i);
            }
        }
        this.member4177 = true;
    }
    member4192() {
        for (let k = 0; k < this.member4174.length; k++) {
            if (this.member4174[k].member2566) {
                this.member4186(this.member4174[k], i);
            }
        }
        this.member4177 = false;
    }
    member4193(n, q, r, t, o, m) {
        mat4.member334(q, this.member1611);
        const s = m;
        if (s !== MapConstants.LEVELS || this.member4178) {
            for (let k = 0; k < this.member4174.length; k++) {
                if (this.member4174[k].member2511 !== undefined) {
                    if (LinkMapConstants.member1178(this.member4174[k].member2496, this.member4174[k].member2511, s)) {
                        this.member4185(this.member4174[k], j);
                        this.member4178 = true;
                    } else {
                        this.member4186(this.member4174[k], j);
                    }
                }
            }
            if (s === MapConstants.LEVELS) {
                this.member4178 = false;
            }
        }
        this.member4184 = undefined;
        if (this.member4176 || this.member4177 || this.member4178) {
            this.member4184 = this.member4175;
        }
    }
    member3408(q, B, x, k, A) {
        if (this.member4074(q)) {
            for (var v = 0; v < this.member2550.length; v++) {
                --this.member4180[v];
            }
            mat4.member334(B, this.member1611);
            if (this.member1612 !== undefined && this.member1612[3] < 0) {
                this.member1612[3] = (Date.now() - this.member4181) / 1000 - 1;
                if (this.member1612[3] >= 0) {
                    this.member1612 = undefined;
                }
            }
            this.member4073();
            this.member4076(true);
        } else if (!this.member4075()) {
            return;
        }
        if (ReflectionManager.member1194()) {
            if (this.member2510) {
                this.member4078(false);
                return;
            }
            if (!this.member4179) {
                this.member4179 = this.getWorld().member4194(this);
            }
            if (!this.member4079()) {
                this.member4078(false);
                return;
            }
        }
        const effects = EffectManager.getEffectState();
        const s = effects.member522(EffectId.SUNLIGHT_SHADOWS);
        if (s) {
            const effect = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
            if (!this.hardShadows$0 || this.member4058() > LODLevel.MEDIUM || effect.member972() < effect.member970) {
                this.member4078(false);
                return;
            }
        }
        const n = effects.member522(EffectId.member96);
        if (n) {
            if (!this.hardShadows$0) {
                this.member4078(false);
                return;
            }
        }
        const z = effects.member522(EffectId.member416);
        if (z) {
            if (!this.hardShadows$0) {
                this.member4078(false);
                return;
            }
        }
        const u = effects.getEffect(EffectId.POINTLIGHT);
        this.member4183 = this.lightSources !== undefined && u.isEnabled() && !s;
        if (this.member4183) {
            const recents = this.lightSources.getRecents();
            for (let t = 0; t < recents.length; t++) {
                recents[t].update(A, false);
            }
        }
        let m = MapConstants.LEVELS;
        if (!s && !ReflectionManager.member1194()) {
            m = this.getWorld().member4196();
        }
        if (m !== MapConstants.LEVELS || this.member4178) {
            for (var v = 0; v < this.member4174.length; v++) {
                if (this.member4174[v].member2511 !== undefined) {
                    if (LinkMapConstants.member1178(this.member4174[v].member2496, this.member4174[v].member2511, m)) {
                        this.member4185(this.member4174[v], j);
                        this.member4178 = true;
                    } else {
                        this.member4186(this.member4174[v], j);
                    }
                }
            }
            if (m === MapConstants.LEVELS) {
                this.member4178 = false;
            }
        }
        this.member4184 = undefined;
        if (this.member4176 || this.member4177 || this.member4178) {
            this.member4184 = this.member4175;
        }
        this.member4078(true);
    }
    member4073() {
        if (this.member1612 !== undefined && this.member1612[3] < 0) {
            this.member4072(DrawableSortFlags.member4143);
            return;
        }
        let k = 0;
        if (this.member2552) {
            k |= DrawableSortFlags.FLAG_ALPHA_LAST;
        }
        if (this.member2551) {
            k |= DrawableSortFlags.FLAG_OPAQUE;
        }
        if (this.member3405 !== undefined) {
            k |= DrawableSortFlags.FLAG_ALPHA_LAST;
        }
        this.member4072(k);
    }
    intersectLine(p1, p2, s) {
        const n = s.member4197;
        let worldBoundingBox = this.getNode().getWorldBoundingBox();
        const r = worldBoundingBox.intersectLine(p1, p2);
        if (!r || n === undefined) {
            return r;
        }
        for (let k = 0; k < this.member4174.length; k++) {
            const m = this.member4174[k];
            if (m.member2511 === undefined || n > m.member2511) {
                continue;
            }
            if (m.entity !== undefined) {
                worldBoundingBox = m.entity.getNode().getWorldBoundingBox();
            } else {
                worldBoundingBox = m.aabb;
            }
            if (worldBoundingBox.intersectLine(p1, p2)) {
                return true;
            }
        }
        return false;
    }
    gatherDrawCommands(m, q, v, u, t) {
        const effectState = EffectManager.getEffectState();
        const o = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const s = this.getWorld().member4198();
        const k = this.member4058() >= LODLevel.MEDIUM;
        if (this.member4183) {
            effect.member990(this.lightSources);
        }
        m.setDrawGathering(RenderPassType.member96, this.hardShadows$0);
        m.setDrawGathering(RenderPassType.member416, this.hardShadows$0);
        this.member2375.gatherDrawCommands(m, u, q, v, this.member1611, null, k, t, this.member1612, this.getLevel() >= s, this.member4184);
        if (this.member3405 !== undefined && !o && !ReflectionManager.member1194() && (t === undefined || t === AlphaMode.BLENDED)) {
            this.member2375.member2128(this.member3405, v, undefined, this.member4184);
            this.member3405.gatherDrawCommands(m, q);
        }
        m.decreaseDrawCount(RenderPassType.member416);
        m.decreaseDrawCount(RenderPassType.member96);
        if (this.member4183) {
            effect.member991();
        }
    }
    member4201(s, r, q, n) {
        const m = true;
        const o = false;
        const k = false;
        this.member2375.member1630(q, s, r, this.member1611, null, m, n, undefined, k, this.member4184);
    }
    mainDraw(o, u, t, s) {
        const effectState = EffectManager.getEffectState();
        const n = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const r = this.getWorld().member4198();
        const k = this.member4058() >= LODLevel.MEDIUM;
        if (this.member4183) {
            effect.member990(this.lightSources);
        }
        this.member2375.member1630(t, o, u, this.member1611, null, k, s, this.member1612, this.getLevel() >= r, this.member4184);
        if (this.member3405 !== undefined && !n && !ReflectionManager.member1194() && (s === undefined || s === AlphaMode.BLENDED)) {
            this.member2375.member2128(this.member3405, u, undefined, this.member4184);
            this.member3405.mainDraw(o);
        }
        if (this.member4183) {
            effect.member991();
        }
    }
    member4093() {
        this.member4096();
        for (var q = 0; q < this.member2549.length; q++) {
            const v = this.member2549[q];
            if (this.member4097(v.member2557)) {
                continue;
            }
            var r = SoundSystem.createSound(
                SoundType.member3753,
                v.member2557,
                -1,
                v.member2526,
                SubBussType.LOCATION_GENERIC_SUB,
                this,
                v.member2559,
                {
                    member3985: 0,
                    maxDistance: v.member2527 + v.member2528
                },
                v.member2558,
                this.getLevel()
            );
            if (r !== undefined) {
                r.member3307(v.member2560, v.member2561, v.member2562, v.member2563);
                r.start();
                this.member4099(r, v.member2557);
            }
        }
        for (var q = 0; q < this.member2550.length; q++) {
            const u = this.member2550[q];
            if (u === undefined || this.member4180[q] > 0) {
                continue;
            }
            const o = this.member2550[q].bgsound_random;
            if (o !== undefined && o.length > 0) {
                let s = true;
                for (let n = 0; n < o.length; n++) {
                    if (this.member4097(o[n])) {
                        s = false;
                        break;
                    }
                }
                if (s) {
                    const m = o[Math.floor(Math.random() * o.length)];
                    if (m >= 0) {
                        var r = SoundSystem.createSound(
                            SoundType.member3754,
                            m,
                            0,
                            u.member2526,
                            SubBussType.LOCATION_RANDOM_SUB,
                            this,
                            u.member2559,
                            {
                                member3985: 0,
                                maxDistance: u.member2527 + u.member2528
                            },
                            u.member2558,
                            this.getLevel()
                        );
                        if (r !== undefined) {
                            r.member3307(u.member2560, u.member2561, u.member2562, u.member2563);
                            r.start();
                            this.member4099(r, m);
                            const k = u.bgsound_mindelay;
                            const t = u.bgsound_maxdelay;
                            this.member4180[q] = Math.floor(k + Math.random() * (t - k));
                        }
                    }
                }
            }
        }
    }
}
