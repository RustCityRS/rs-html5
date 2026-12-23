// 858 bootstrap.bhv (module 363)
import type { LightSource } from './LightSource';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { DrawableQueueManager } from '../../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { World } from '../World';
import type { ViewTransforms } from '../../../../graphics/view/ViewTransforms';
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { LocationContainer } from './LocationContainer';
import type { LocType } from '../../config/loctype/LocType';
import type { BuiltLocation } from '../../assetbuilder/jobs/buildcombinedlocation/BuildCombinedLocationMain';
import type { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import type { WaterPatch } from '../../../../graphics/runetek7/water/WaterPatch';
import { vec3 } from '../../../../glMatrix/vec3';
import { AABB } from '../../../../math/primitives/AABB';
import { quat4 } from '../../../../glMatrix/quat4';
import { mat4 } from '../../../../glMatrix/mat4';
import { mat3 } from '../../../../glMatrix/mat3';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { PointLightList } from '../../../../graphics/runetek7/lighting/PointLightList';
import { GraphNode, type IntersectionOptions } from '../../../../graphics/runetek7/scenegraph/GraphNode';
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

const g = vec3.create();
AABB.acquire(new Float32Array(3), new Float32Array(3));
const e = quat4.create();
const d = [0, 1, 0];
const c = mat4.create();
const b = 1;
const i = 2;
const j = 4;

type LocationSectionData = BuiltLocation & { config?: LocType; entity?: CombinedLocationSection };

export class CombinedLocation extends Entity {
    readonly member1611: Float32Array;
    readonly waterPatch: WaterPatch | undefined;
    readonly sections: LocationSectionData[] | undefined;
    readonly member4175: Record<number, number> = {};

    member4176: boolean = false;
    member4177: boolean = false;
    member4178: boolean = false;
    member4179: boolean = false;
    model: ModelRT7 | null;

    readonly member4181: number;

    member1612: Float32Array | undefined;
    particleSystem: ParticleSystem | undefined;

    readonly lightSources: PointLightList | undefined;

    member4183: boolean = false;
    member4184: Record<number, number> | undefined;

    readonly hasOpaque: boolean;
    readonly hasBlended: boolean;
    readonly castsShadow: boolean;
    readonly underwater: boolean;

    constructor(
        rt7Core: typeof RT7Core,
        node: GraphNode,
        parent: LocationContainer,
        world: World,
        hasOpaque: boolean,
        hasBlended: boolean,
        castsShadow: boolean,
        underwater: boolean,
        model: ModelRT7,
        lights: LightSource[] | undefined,
        waterPatch: WaterPatch | undefined,
        sections: LocationSectionData[]
    ) {
        super();
        this.member1611 = mat3.create();
        this.member1612 = new Float32Array(4);
        this.initEntity(node, parent, world, EntityType.COMBINEDLOCATION, -1);
        this.hasOpaque = hasOpaque;
        this.hasBlended = hasBlended;
        this.castsShadow = castsShadow;
        this.underwater = underwater;
        if (lights !== undefined) {
            this.lightSources = new PointLightList(lights);
        }
        this.model = model;
        this.model.uploadState();
        this.model.incRefCount();
        this.waterPatch = waterPatch;
        this.sections = sections;
        for (let index = 0; index < this.sections.length; index++) {
            const section = this.sections[index];
            this.member4175[section.member2079] = 0;
            if (!section.active) {
                section.aabb.translate(this.getNode().getWorldTranslation());
                continue;
            }
            vec3.set(section.translation, g);
            vec3.negate(g);
            section.aabb.translate(g);
            quat4.fromAngleAxis(d, (-section.angle * Math.PI) / 2, e);
            quat4.toMat4(e, c);
            section.aabb.transform(c);
            const childNode = new GraphNode();
            node.addChild(childNode);
            const combinedLocationSection = new CombinedLocationSection(
                childNode,
                this,
                world,
                section.level,
                section.tileX$0,
                section.tileZ$0,
                section.config,
                section.shape,
                section.angle,
                section.underwater,
                section.raiseHeight,
                section.aabb
            );
            section.entity = combinedLocationSection;
            childNode.setRotationAngle((section.angle * Math.PI) / 2);
            childNode.setPosition(section.translation);
            childNode.setEntity(combinedLocationSection);
        }
        this.setAABB(AABB.acquire(this.model.getAABB()));
        this.member4065(true);
        if (this.model.getParticleEmitter() !== undefined) {
            if (this.particleSystem === undefined) {
                this.particleSystem = new ParticleSystem({
                    rt7Core: rt7Core
                });
            }
        } else if (this.particleSystem !== undefined) {
            this.particleSystem.destroy();
            this.particleSystem = undefined;
        }
        this.member4181 = Date.now();
        this.member1612[3] = -1;
    }

    destroy() {
        this.model.decRefCount();
        this.model = null;
        this.member4094();
        if (this.particleSystem !== undefined) {
            this.particleSystem.destroy();
            this.particleSystem = undefined;
        }
    }

    member4185(m: LocationSectionData, k: number) {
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

    member4186(m: LocationSectionData, k: number) {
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

    member4187(r: number, s: number, q: number, o: number, n: number) {
        for (let k = 0; k < this.sections.length; k++) {
            const m = this.sections[k];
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

    member4188(s: number, t: number, r: number, o: number, n: number) {
        this.member4176 = false;
        let q = undefined;
        for (let k = 0; k < this.sections.length; k++) {
            const m = this.sections[k];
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

    member4189(n: CoordFine, o: CoordFine) {
        this.member4176 = false;
        for (let k = 0; k < this.sections.length; k++) {
            const m = this.sections[k];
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

    member4190(r: number, q: number, o: number, n: number) {
        for (let k = 0; k < this.sections.length; k++) {
            const m = this.sections[k];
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
        for (let k = 0; k < this.sections.length; k++) {
            if (this.sections[k].member2566) {
                this.member4185(this.sections[k], i);
            }
        }
        this.member4177 = true;
    }

    member4192() {
        for (let k = 0; k < this.sections.length; k++) {
            if (this.sections[k].member2566) {
                this.member4186(this.sections[k], i);
            }
        }
        this.member4177 = false;
    }

    member4193(n: number, q: Float32Array, r: Float32Array, t: Float32Array, o: number, m: number) {
        mat4.member334(q, this.member1611);
        const s = m;
        if (s !== MapConstants.LEVELS || this.member4178) {
            for (let k = 0; k < this.sections.length; k++) {
                if (this.sections[k].roofRemovalLevel !== undefined) {
                    if (LinkMapConstants.member1178(this.sections[k].heightLevel, this.sections[k].roofRemovalLevel, s)) {
                        this.member4185(this.sections[k], j);
                        this.member4178 = true;
                    } else {
                        this.member4186(this.sections[k], j);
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

    member3408(q: number, B: Float32Array, x: Float32Array, k: Float32Array, A: number) {
        if (this.member4074(q)) {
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
            if (this.underwater) {
                this.member4078(false);
                return;
            }
            if (!this.member4179) {
                this.member4179 = this.getWorld().updateReflectionVisibility(this);
            }
            if (!this.member4079()) {
                this.member4078(false);
                return;
            }
        }
        const effects = EffectManager.getEffectState();
        const s = effects.isActive(EffectId.SUNLIGHT_SHADOWS);
        if (s) {
            const effect = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
            if (!this.castsShadow || this.getBuiltLOD() > LODLevel.MEDIUM || effect.member972() < effect.member970) {
                this.member4078(false);
                return;
            }
        }
        const n = effects.isActive(EffectId.member96);
        if (n) {
            if (!this.castsShadow) {
                this.member4078(false);
                return;
            }
        }
        const z = effects.isActive(EffectId.member416);
        if (z) {
            if (!this.castsShadow) {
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
        let m: number = MapConstants.LEVELS;
        if (!s && !ReflectionManager.member1194()) {
            m = this.getWorld().getLevelCount();
        }
        if (m !== MapConstants.LEVELS || this.member4178) {
            for (let v = 0; v < this.sections.length; v++) {
                if (this.sections[v].roofRemovalLevel !== undefined) {
                    if (LinkMapConstants.member1178(this.sections[v].heightLevel, this.sections[v].roofRemovalLevel, m)) {
                        this.member4185(this.sections[v], j);
                        this.member4178 = true;
                    } else {
                        this.member4186(this.sections[v], j);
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
        if (this.hasBlended) {
            k |= DrawableSortFlags.FLAG_ALPHA_LAST;
        }
        if (this.hasOpaque) {
            k |= DrawableSortFlags.FLAG_OPAQUE;
        }
        if (this.particleSystem !== undefined) {
            k |= DrawableSortFlags.FLAG_ALPHA_LAST;
        }
        this.member4072(k);
    }

    intersectLine(p1: Float32Array, p2: Float32Array, s: IntersectionOptions) {
        const n = s.member4197;
        let worldBoundingBox = this.getNode().getWorldBoundingBox();
        const r = worldBoundingBox.intersectLine(p1, p2);
        if (!r || n === undefined) {
            return r;
        }
        for (let k = 0; k < this.sections.length; k++) {
            const m = this.sections[k];
            if (m.roofRemovalLevel === undefined || n > m.roofRemovalLevel) {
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

    gatherDrawCommands(m: DrawableQueueManager, q: ViewTransforms, v: Float32Array, u: number, t: number) {
        const effectState = EffectManager.getEffectState();
        const o = effectState.isActive(EffectId.SUNLIGHT_SHADOWS);
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const s = this.getWorld().getFocusLevel();
        const k = this.getBuiltLOD() >= LODLevel.MEDIUM;
        if (this.member4183) {
            effect.member990(this.lightSources);
        }
        m.setDrawGathering(RenderPassType.member96, this.castsShadow);
        m.setDrawGathering(RenderPassType.member416, this.castsShadow);
        this.model.gatherDrawCommands(m, u, q, v, this.member1611, null, k, t, this.member1612, this.getLevel() >= s, this.member4184);
        if (this.particleSystem !== undefined && !o && !ReflectionManager.member1194() && (t === undefined || t === AlphaMode.BLENDED)) {
            this.model.member2128(this.particleSystem, v, undefined, this.member4184);
            this.particleSystem.gatherDrawCommands(m, q);
        }
        m.decreaseDrawCount(RenderPassType.member416);
        m.decreaseDrawCount(RenderPassType.member96);
        if (this.member4183) {
            effect.member991();
        }
    }

    member4201(s: ViewTransforms, r: Float32Array, q: number, n: number) {
        const m = true;

        const k = false;
        this.model.member1630(q, s, r, this.member1611, null, m, n, undefined, k, this.member4184);
    }

    mainDraw(o: ViewTransforms, u: Float32Array, t: number, s: number) {
        const effectState = EffectManager.getEffectState();
        const n = effectState.isActive(EffectId.SUNLIGHT_SHADOWS);
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const r = this.getWorld().getFocusLevel();
        const k = this.getBuiltLOD() >= LODLevel.MEDIUM;
        if (this.member4183) {
            effect.member990(this.lightSources);
        }
        this.model.member1630(t, o, u, this.member1611, null, k, s, this.member1612, this.getLevel() >= r, this.member4184);
        if (this.particleSystem !== undefined && !n && !ReflectionManager.member1194() && (s === undefined || s === AlphaMode.BLENDED)) {
            this.model.member2128(this.particleSystem, u, undefined, this.member4184);
            this.particleSystem.mainDraw(o);
        }
        if (this.member4183) {
            effect.member991();
        }
    }
}
