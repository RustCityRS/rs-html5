// 858 bootstrap.ct (module 374)
import { CoordFine } from '../../../shared/movement/CoordFine';
import { mat3 } from '../../../../glMatrix/mat3';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { PointLightList } from '../../../../graphics/runetek7/lighting/PointLightList';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { LocShape } from '../../config/loctype/LocShape';
import { AABB } from '../../../../math/primitives/AABB';
import { AnimationDetailOption } from '../../clientoptions/options/AnimationDetailOption';
import { Js5ConfigGroup } from '../../config/Js5ConfigGroup';
import { Capsule } from '../../../../math/primitives/Capsule';
import { MapConstants } from '../../../../constants/MapConstants';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { BuildSingleLocationMain } from '../../assetbuilder/jobs/buildsinglelocation/BuildSingleLocationMain';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { AnimatedModel } from '../../animation/AnimatedModel';
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { RenderPassType } from '../../../../graphics/runetek7/constants/RenderPassType';
import { AlphaMode } from '../../../../graphics/runetek7/constants/AlphaMode';
import { mat4 } from '../../../../glMatrix/mat4';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';
import { SoundSystem } from '../../audio/SoundSystem';
import { SoundType } from '../../audio/SoundType';
import { SubBussType } from '../../audio/SubBussType';
import { SoundShape } from '../../audio/SoundShape';
const e = {} as Record<string, any>;
const d = 0;
const b = 1;
const g = 2;
const coordFine = new CoordFine();
export class Location extends Entity {
    declare type: number;
    declare member4342: any;
    declare config: any;
    declare customisation: any;
    declare member2370: number;
    declare member2519: number;
    declare member2520: boolean;
    declare hidden: boolean;
    declare member4121: boolean;
    declare member4346: any;
    declare member4347: any;
    declare member4348: number;
    declare member4349: any;
    declare member1611: any;
    declare member2286: any;
    declare member4350: Float32Array;
    declare member4351: any;
    declare member4181: number;
    declare member1612: Float32Array;
    declare member2603: any;
    declare member2375: ModelRT7;
    declare member4352: BuildSingleLocationMain;
    declare member4354: boolean;
    declare member4179: boolean;
    declare member2517: number;
    declare member4355: AnimatedModel;
    declare member1728: any;
    declare animationSeq: any;
    declare animationDelay: number;
    declare lightSources: PointLightList;
    declare member4183: boolean;
    declare member4358: number;
    declare member2510: any;
    declare member2511: any;
    declare shape: any;
    declare angle: any;
    declare member2515: any;
    declare coord: CoordGrid;
    declare member4345: any;
    declare member4344: any;
    declare member4353: any;
    declare member2518: boolean;
    declare member4365: any;
    constructor(node, parent, world, r, s, shape, angle, u, h, D, C, B, A, q, v, x, k, y?: any, m?: any, customisation?: any) {
        super();
        this.type = -1;
        this.member4342 = null;
        this.config = null;
        this.customisation = undefined;
        this.member2370 = -1;
        this.member2519 = -1;
        this.member2520 = false;
        this.hidden = false;
        this.member4121 = false;
        this.member4346 = undefined;
        this.member4347 = undefined;
        this.member4348 = -1;
        this.member4349 = undefined;
        this.member1611 = mat3.create();
        this.member2286 = undefined;
        this.member4350 = undefined;
        this.member4351 = undefined;
        this.member4181 = 0;
        this.member1612 = new Float32Array(4);
        this.member2603 = null;
        this.member2375 = null;
        this.member4352 = undefined;
        this.member4354 = false;
        this.member4179 = false;
        this.member2517 = -1;
        this.member4355 = undefined;
        this.member1728 = undefined;
        this.animationSeq = undefined;
        this.animationDelay = 0;
        this.lightSources = undefined;
        this.member4183 = false;
        this.member4358 = 0;
        if (
            node !== undefined &&
            parent !== undefined &&
            world !== undefined &&
            r !== undefined &&
            shape !== undefined &&
            angle !== undefined &&
            u !== undefined &&
            h !== undefined &&
            s !== undefined &&
            y !== undefined &&
            D !== undefined &&
            C !== undefined &&
            B !== undefined &&
            A !== undefined
        ) {
            this.initEntity(node, parent, world, EntityType.LOCATION, r);
            this.type = this.member4348 = s;
            this.member2510 = h;
            this.member2511 = q;
            this.shape = shape;
            this.angle = angle;
            this.member2515 = u;
            if (v !== undefined) {
                this.lightSources = new PointLightList(v);
            }
            this.coord = new CoordGrid(r, D, C);
            this.member4345 = B;
            this.member4344 = A;
            if (x !== undefined) {
                this.member2519 = x;
            }
            if (shape === LocShape.WALLDECOR_DIAGONAL_BOTH && k !== undefined) {
                this.member2520 = k;
            }
            this.member2375 = y;
            this.member2375.uploadState();
            this.member2375.incRefCount();
            if (this.config !== null && this.config.getClickbox() !== null) {
                this.setAABB(AABB(this.config.getClickbox()));
            } else {
                this.setAABB(AABB(this.member2375.getAABB()));
            }
            this.member4181 = Date.now();
            this.member1612[3] = -1;
            this.member4346 = d;
        } else if (
            node !== undefined &&
            parent !== undefined &&
            world !== undefined &&
            r !== undefined &&
            shape !== undefined &&
            angle !== undefined &&
            u !== undefined &&
            h !== undefined &&
            s !== undefined &&
            D !== undefined &&
            C !== undefined &&
            B !== undefined &&
            A !== undefined
        ) {
            this.initEntity(node, parent, world, EntityType.LOCATION, r);
            this.type = this.member4348 = s;
            this.member2510 = h;
            this.member2511 = q;
            this.shape = shape;
            this.angle = angle;
            this.member2515 = u;
            if (v !== undefined) {
                this.lightSources = new PointLightList(v);
            }
            this.coord = new CoordGrid(r, D, C);
            this.member4345 = B;
            this.member4344 = A;
            if (m !== undefined) {
                this.member4349 = m;
            }
            if (customisation !== undefined) {
                this.customisation = customisation;
            }
            if (x !== undefined) {
                this.member2519 = x;
            }
            if (shape === LocShape.WALLDECOR_DIAGONAL_BOTH && k !== undefined) {
                this.member2520 = k;
            }
            this.member4346 = b;
        } else {
            throw new Error('1051 ');
        }
    }
    getID() {
        return this.type;
    }
    getConfig() {
        return this.config;
    }
    member4123() {
        return this.member4342;
    }
    getAngle() {
        return this.angle;
    }
    getName() {
        return this.config.getName();
    }
    getShape() {
        return this.shape;
    }
    getCoord() {
        return this.coord;
    }
    isDynamic() {
        return true;
    }
    isHidden() {
        return this.hidden;
    }
    member4131() {
        return this.member4121;
    }
    member4362(h) {
        this.member2517 = h;
    }
    member4363() {
        return this.member2517;
    }
    member4364() {
        if (this.member2375 === null || this.member4349 !== undefined) {
            return true;
        }
        return false;
    }
    hide() {
        this.hidden = true;
        if (this.member4365 !== d) {
            this.member4125(g);
        }
    }
    unhide() {
        this.hidden = false;
        if (this.member4365 !== d) {
            this.member4125(b);
        }
    }
    member4127() {
        this.member4121 = true;
        if (this.member4365 !== d) {
            this.member4125(g);
        }
    }
    member4128() {
        this.member4121 = false;
        if (this.member4365 !== d) {
            this.member4125(b);
        }
    }
    member4366() {
        this.member4352 = undefined;
        this.member4353.member2375.decRefCount();
        this.member4353 = undefined;
    }
    setAnimation(seq, delay) {
        this.animationSeq = seq;
        this.animationDelay = delay;
        this.member4063(1);
    }
    member4367() {
        if (
            this.config.member2142() !== -1 &&
            (!this.config.member4368 || this.world.getOptions().animDetail.getValue() === AnimationDetailOption.HIGH)
        ) {
            return true;
        }
        if (this.animationSeq !== undefined) {
            return true;
        }
        if (this.member2375.member2101() !== undefined) {
            return true;
        }
        if (this.member4355 !== undefined && this.member4355.member2662()) {
            return true;
        }
        return false;
    }
    build(F, C, m, H, G, y) {
        if (this.member4342 === null) {
            this.member4342 = m.getConfigType(Js5ConfigGroup.LOCTYPE.groupId, this.type);
            if (this.member4342 === null) {
                return;
            }
            if (this.member4342.member4370()) {
                this.config = this.member4342.member4371();
                if (this.config === null) {
                    this.member4342 = null;
                    return;
                }
            } else {
                this.config = this.member4342;
            }
            if (this.member4342.getActive() || this.member4342.member4370()) {
                this.member4067(
                    new Capsule({
                        empty: true
                    })
                );
            }
            if (!this.member4342.getActive()) {
                this.member4065(true);
            }
        }
        if (this.config === undefined) {
            this.member4059(this.getLOD());
            return;
        }
        const t = this.coord.x * MapConstants.FINE_PER_TILE,
            o = this.coord.z * MapConstants.FINE_PER_TILE;
        const r = this.member4342.getLocWidth(this.angle) * MapConstants.FINE_PER_TILE;
        const j = this.member4342.getLocLength(this.angle) * MapConstants.FINE_PER_TILE;
        if (this.member2370 === -1) {
            this.member2370 = this.member4342.member4372(
                this.member4342,
                this.getWorld().getHeightMap(),
                this.member4081(t, o),
                this.coord.x,
                this.coord.z,
                this.angle,
                !this.member2510
            );
            if (this.member2370 !== -1) {
                const node = this.getNode();
                const z = this.config.getOffset();
                LocShape.member2362(this.shape, this.angle, this.member2519, this.member2520, e);
                const x = this.member4345 * MapConstants.FINE_PER_TILE + r / 2 + (z === null ? 0 : z[0]) + e.member2364;
                const s = this.member4344 * MapConstants.FINE_PER_TILE + j / 2 + (z === null ? 0 : z[2]) + e.member2365;
                node.setRotationAngle(e.member2363);
                node.setPositionXYZ(x, this.member2370 + (z === null ? 0 : z[1]), s);
            }
        }
        if (this.member2370 === -1) {
            return;
        }
        if (this.member2511 === undefined) {
            this.member2511 = this.config.member4373(this.getWorld().member4082(), this.getLevel(), this.coord.x, this.coord.z, this.angle);
        }
        if (this.lightSources === undefined) {
            const u = this.getWorld();
            coordFine.level = this.level;
            const n = t + r / 2;
            const k = o + j / 2;
            coordFine.position[0] = n;
            coordFine.position[1] = this.member2370;
            coordFine.position[2] = k;
            const h = new Array(PointLightConstants.MAX_MODEL_POINTLIGHTS);
            const q = this.getWorld().member4374(coordFine, h, false);
            if (q === -1) {
                return;
            }
            h.length = q;
            this.lightSources = new PointLightList(h);
        }
        if (this.member2375 === null || this.member4354) {
            if (this.config.getModels$0() !== null) {
                if (this.member4352 === undefined) {
                    this.member4353 = this.config.member4376(
                        G,
                        AssetPriority.member4283,
                        this.shape,
                        this.angle,
                        this.member2515,
                        this.customisation,
                        true
                    );
                    if (this.member4353 === null) {
                        return;
                    }
                    if (this.member4353 !== undefined) {
                        this.member4353.member2375.incRefCount();
                        this.member2603 = this.member4353.member2603;
                        const hillChangeMode = this.config.getHillChangeMode();
                        if (
                            hillChangeMode === HillChange.FLOOR_SKEW ||
                            hillChangeMode === HillChange.TREE_SKEW ||
                            hillChangeMode === HillChange.ROTATE$1
                        ) {
                            this.member2518 = this.config.member4377(
                                this.member4342,
                                this.member2370,
                                this.getWorld().getHeightMap(),
                                this.member4081(t, o),
                                this.coord.x,
                                this.coord.z,
                                this.angle,
                                !this.member2510
                            );
                        } else {
                            this.member2518 = false;
                        }
                        let v = null;
                        if (this.member2518 === false && hillChangeMode !== HillChange.member1852) {
                            v = this.config.member4378(
                                this.member4342,
                                this.getWorld().getHeightMap(),
                                this.member4081(t, o),
                                this.coord.x,
                                this.coord.z,
                                this.angle,
                                !this.member2510
                            );
                            if (v === undefined) {
                                v = null;
                            }
                        }
                        this.member4352 = new BuildSingleLocationMain(
                            AssetPriority.member4283,
                            this.config,
                            this.member4342,
                            this.member4353.member2375,
                            this.angle,
                            this.member2370,
                            v
                        );
                        if (!H.member2913(this.member4352)) {
                            this.member4366();
                            return;
                        }
                    } else {
                        this.member2375 = undefined;
                    }
                }
                if (this.member4352 !== undefined) {
                    const status = this.member4352.getStatus();
                    if (!status.member2834) {
                        return;
                    } else if (!status.member2838) {
                        this.member4366();
                        return;
                    }
                    const E = this.member4352.member2868();
                    if (E.member4379 !== undefined) {
                        this.member4350 = new Float32Array(E.member4379);
                    }
                    if (this.member4354 && this.member2375 !== null) {
                        this.destroy();
                    }
                    this.member4354 = false;
                    this.member2375 = new ModelRT7(undefined, undefined, F, undefined, undefined, undefined, E.member2375);
                    this.member2375.incRefCount();
                    this.member2375.uploadState();
                    if (this.config.getClickbox() !== null) {
                        this.setAABB(AABB(this.config.getClickbox()));
                    } else {
                        this.setAABB(AABB(this.member2375.getAABB()));
                    }
                    this.member4366();
                }
            } else {
                this.member2375 = undefined;
            }
        }
        let A = true;
        if (this.member2375 !== undefined) {
            if (this.member2286 === undefined && this.getNode().hasParent()) {
                this.member2286 = this.getParent().member4380(this.getNode().getWorldTranslation());
            }
            if (this.member4367()) {
                if (this.member4355 === undefined) {
                    if (this.member2603 === null) {
                        const B = this.config.member4376(
                            G,
                            AssetPriority.member104,
                            this.shape,
                            this.angle,
                            this.member2515,
                            this.customisation,
                            true
                        );
                        if (B !== null) {
                            this.member2603 = B.member2603;
                        } else {
                            A = false;
                        }
                    }
                    if (this.member2603 !== null) {
                        this.member4355 = new AnimatedModel(
                            m,
                            H,
                            false,
                            AnimationConstants.member369,
                            this.member4274,
                            this,
                            this.config.randomanimframe
                        );
                        if (!this.config.member4368 || this.world.getOptions().animDetail.getValue() === AnimationDetailOption.HIGH) {
                            this.member4355.member4328(this.config.member2142());
                        }
                    }
                }
                if (this.member4355 !== undefined) {
                    if (this.animationSeq !== undefined) {
                        this.member4355.setAnimation(this.animationSeq, this.animationDelay);
                        this.animationSeq = undefined;
                    }
                    this.member4355.build(y, F, this.member2375, this.member2603, 0);
                    A = !this.member4355.member4320() && !this.member4355.member4316();
                }
            } else {
                this.member4355 = undefined;
            }
        }
        if (this.member4349 !== undefined) {
            this.getParent().applyRemoveLocation(this.member4349, this);
            this.member4349 = undefined;
        }
        if (this.hidden === true || this.member4125(this.member4346)) {
            this.member4365 = this.member4346;
            this.member4346 = d;
        } else {
            A = false;
        }
        if (A) {
            this.member4059(this.getLOD());
        }
    }
    destroy() {
        this.member4125(g);
        if (this.member2375 !== null && this.member2375 !== undefined) {
            this.member2375.decRefCount();
            this.member2375 = null;
        }
        this.member2603 = null;
        if (this.member4355 !== undefined) {
            this.member4355.destroy();
            this.member4355 = undefined;
        }
        this.member1728 = undefined;
        this.member4094();
    }
    gatherDrawCommands(h, m, u, t, s) {
        const effects = EffectManager.getEffectState();
        const k = effects.member522(EffectId.SUNLIGHT_SHADOWS);
        const effect = effects.getEffect(EffectId.POINTLIGHT);
        if (this.member4183) {
            effect.member990(this.lightSources);
        }
        if (this.member2286 !== undefined) {
            effects.enableEffect(EffectId.member504);
            const q = effects.getEffect(EffectId.member504);
            q.member912(this.member2286.waterColour);
            q.member913(this.member2286.origin[1] - this.member2286.member1673, this.member2286.origin[1] - this.member2286.member1674);
        }
        const o = this.config.member4383(this.shape);
        h.setDrawGathering(RenderPassType.member96, o);
        h.setDrawGathering(RenderPassType.member416, o);
        const r = this.getWorld().member4198();
        const j = (!this.config.getActive() && this.getLevel() >= r) || this.getLevel() > r;
        this.member2375.gatherDrawCommands(
            h,
            t,
            m,
            this.member4351 !== undefined ? this.member4351 : u,
            this.member1611,
            this.member1728,
            false,
            s,
            this.member1612,
            j
        );
        if (this.member2286 !== undefined) {
            effects.disableEffect(EffectId.member504);
        }
        if (this.member4355 !== undefined && !k && !effects.member522(EffectId.member96) && (s === undefined || s === AlphaMode.BLENDED)) {
            this.member4355.member4339(h, m);
        }
        h.decreaseDrawCount(RenderPassType.member416);
        h.decreaseDrawCount(RenderPassType.member96);
        if (this.member4183) {
            effect.member991();
        }
    }
    member4201(n, m, k, i) {
        if (this.member2375 === undefined) {
            return;
        }
        if (this.member2510 || this.hidden) {
            return;
        }
        if (this.config === undefined) {
            return;
        }
        if (this.member2375 === null || this.config === null) {
            return;
        }
        if (this.config.member4384()) {
            return;
        }
        const j = false;
        const h = true;
        const o = false;
        this.member2375.member1630(
            0,
            n,
            this.member4351 !== undefined ? this.member4351 : m,
            this.member1611,
            this.member1728,
            h,
            i,
            undefined,
            o
        );
    }
    mainDraw(k, s, r, q) {
        const effects = EffectManager.getEffectState();
        const j = effects.member522(EffectId.SUNLIGHT_SHADOWS);
        const effect = effects.getEffect(EffectId.POINTLIGHT);
        if (this.member4183) {
            effect.member990(this.lightSources);
        }
        if (this.member2286 !== undefined) {
            effects.enableEffect(EffectId.member504);
            const n = effects.getEffect(EffectId.member504);
            n.member912(this.member2286.waterColour);
            n.member913(this.member2286.origin[1] - this.member2286.member1673, this.member2286.origin[1] - this.member2286.member1674);
        }
        const o = this.getWorld().member4198();
        const i = (!this.config.getActive() && this.getLevel() >= o) || this.getLevel() > o;
        this.member2375.member1630(
            r,
            k,
            this.member4351 !== undefined ? this.member4351 : s,
            this.member1611,
            this.member1728,
            false,
            q,
            this.member1612,
            i
        );
        if (this.member2286 !== undefined) {
            effects.disableEffect(EffectId.member504);
        }
        if (this.member4355 !== undefined && !j && !effects.member522(EffectId.member96) && (q === undefined || q === AlphaMode.BLENDED)) {
            this.member4355.member4338(k);
        }
        if (this.member4183) {
            effect.member991();
        }
    }
    member4193(i, k, m, n, j) {
        if (this.member4350 !== undefined) {
            if (this.member4351 === undefined) {
                this.member4351 = mat4.create();
            }
            mat4.multiply(k, this.member4350, this.member4351);
        } else {
            this.member4351 = undefined;
        }
        const h = this.member4351 !== undefined ? this.member4351 : k;
        mat4.member334(h, this.member1611);
        if (this.member4355 !== undefined) {
            this.member1728 = this.member4355.member4334(j, 0);
        } else {
            this.member1728 = undefined;
        }
    }
    member3408(n, u, viewMatrix, projectionMatrix, t) {
        if (this.member4074(n)) {
            if (this.member4342 === null || this.hidden) {
                this.member4076(false);
                return;
            }
            const config = this.member4342.member4371();
            if (this.member4342.member4370()) {
                if (config === undefined) {
                    this.destroy();
                    this.config = config;
                    this.member4348 = -1;
                } else if (
                    config !== null &&
                    ((this.member2375 === null && config.getModels$0() !== null) || this.member4348 !== config.member682())
                ) {
                    this.member4354 = true;
                    this.config = config;
                    this.member4348 = config.member682();
                    this.member4063(1);
                }
            }
            if (this.config === null || this.config === undefined || this.member2375 === null || this.member2375 === undefined) {
                this.member4076(false);
                return;
            }
            if (this.member4355 === undefined && this.member2375.member2106() === 0) {
                this.member4076(false);
                return;
            }
            if (this.config.member4384()) {
                this.member4076(false);
                return;
            }
            if (this.member4350 !== undefined) {
                if (this.member4351 === undefined) {
                    this.member4351 = mat4.create();
                }
                mat4.multiply(u, this.member4350, this.member4351);
            } else {
                this.member4351 = undefined;
            }
            const s = this.member4351 !== undefined ? this.member4351 : u;
            mat4.member334(s, this.member1611);
            if (this.member4355 !== undefined) {
                this.member1728 = this.member4355.member4334(t, 0);
                this.member4355.member4337(s);
            } else {
                this.member1728 = undefined;
            }
            const x = this.member4066();
            if (x !== undefined && config !== null && config.getActive()) {
                const m = this.getWorld().member4137();
                const v = this.getNode().getWorldBoundingBox().testVisibility(projectionMatrix, viewMatrix, m.width, m.height, x);
                this.member4069(v);
                if (v) {
                    this.getWorld().member4139(this);
                }
            }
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
            if (this.member2510 || this.shape === LocShape.GROUNDDECOR) {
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
        const o = effects.member522(EffectId.SUNLIGHT_SHADOWS);
        if (o) {
            if (!this.config.member4383(this.shape)) {
                this.member4078(false);
                return;
            }
            const effect = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
            if (effect.member972() < effect.member970) {
                this.member4078(false);
                return;
            }
        }
        const r = effects.member522(EffectId.member96);
        if (r) {
            if (!this.config.member4383(this.shape)) {
                this.member4078(false);
                return;
            }
        }
        const z = effects.member522(EffectId.member416);
        if (z) {
            if (!this.config.member4383(this.shape)) {
                this.member4078(false);
                return;
            }
        }
        const h = effects.getEffect(EffectId.POINTLIGHT);
        this.member4183 = this.lightSources !== undefined && h.isEnabled() && !o;
        if (this.member4183) {
            const recents = this.lightSources.getRecents();
            for (let j = 0; j < recents.length; j++) {
                recents[j].update(t, false);
            }
        }
        this.member4078(true);
    }
    member4125(h) {
        if (h === d) {
            return true;
        }
        if (this.config === null || this.member2375 === null) {
            return false;
        }
        if (!this.config.member4132(this.shape, this.member2510) || !this.member4342.member4132(this.shape, this.member2510)) {
            return true;
        }
        let i = undefined;
        if (h === b) {
            i = this.getWorld().getHeightMap().member4133;
        } else if (h === g) {
            i = this.getWorld().getHeightMap().member4134;
        }
        const j = this.config.member4385(this.shape);
        i(
            this.member4081(),
            this.coord.x,
            this.coord.z,
            this.config.getLocWidth(this.angle),
            this.config.getLocLength(this.angle),
            j === 0 && this.member2375 !== undefined ? this.member2375.getAABB().getMaxPoint()[1] : j
        );
        return true;
    }
    member4073() {
        if (this.member1612 !== undefined && this.member1612[3] < 0) {
            this.member4072(DrawableSortFlags.member4143);
            return;
        }
        let h = 0;
        if (this.member4355 !== undefined) {
            if (this.member4355.isModifiesAlpha()) {
                this.member4072(DrawableSortFlags.member4143);
                return;
            }
            if (this.member4355.member4322() !== null) {
                h |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
        }
        if (this.member2375 !== null && this.member2375 !== undefined) {
            if (this.member2375.member2121()) {
                h |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (this.member2375.member2122()) {
                h |= DrawableSortFlags.FLAG_OPAQUE;
            }
        }
        if (h !== 0) {
            this.member4072(h);
        }
    }
    member4093() {
        --this.member4358;
        this.member4096();
        if (this.config === null || this.config === undefined) {
            return;
        }
        const backgroundSound = this.config.getBackgroundSound();
        const r = this.config.member4387();
        if (backgroundSound >= 0 && !this.member4097(backgroundSound)) {
            var m = SoundSystem.createSound(
                SoundType.member3753,
                backgroundSound,
                -1,
                this.config.getBackgroundSoundVolume(),
                SubBussType.LOCATION_GENERIC_SUB,
                this,
                r,
                {
                    member3985: 0,
                    maxDistance: this.config.getBackgroundSoundRange() + this.config.getBackgroundSoundSize()
                },
                this.getWorldPosition(),
                this.getLevel()
            );
            if (m !== undefined) {
                m.member3307(this.config.member4391(), this.config.member4392(), this.config.member4393(), this.config.member4394());
                m.start();
                this.member4099(m, backgroundSound);
            }
        }
        const backgroundSoundRandom = this.config.getBackgroundSoundRandom();
        if (this.member4358 <= 0 && backgroundSoundRandom !== undefined && backgroundSoundRandom.length > 0) {
            let n = true;
            for (let k = 0; k < backgroundSoundRandom.length; k++) {
                if (this.member4097(backgroundSoundRandom[k])) {
                    n = false;
                    break;
                }
            }
            if (n) {
                const i = backgroundSoundRandom[Math.floor(Math.random() * backgroundSoundRandom.length)];
                const o = this.config.member4396();
                if (i >= 0) {
                    var m = SoundSystem.createSound(
                        SoundType.member3754,
                        i,
                        0,
                        this.config.getBackgroundSoundVolume(),
                        SubBussType.LOCATION_RANDOM_SUB,
                        this,
                        o,
                        {
                            member3985: 0,
                            maxDistance: this.config.getBackgroundSoundRange() + this.config.getBackgroundSoundSize()
                        },
                        this.getWorldPosition(),
                        this.getLevel()
                    );
                    if (m !== undefined) {
                        m.member3307(
                            this.config.member4397(),
                            this.config.member4398(),
                            this.config.member4399(),
                            this.config.member4400()
                        );
                        m.start();
                        this.member4099(m, i);
                        const backgroundSoundMinDelay = this.config.getBackgroundSoundMinDelay();
                        const backgroundSoundMaxDelay = this.config.getBackgroundSoundMaxDelay();
                        this.member4358 = Math.floor(
                            backgroundSoundMinDelay + Math.random() * (backgroundSoundMaxDelay - backgroundSoundMinDelay)
                        );
                    }
                }
            }
        }
    }
    member4274(r, i, m, k, s, j, h, q, o) {
        if (this.config === null || this.config === undefined) {
            return;
        }
        const n = SoundSystem.createSound(
            SoundType.member3756,
            r,
            i,
            k != -1 ? (m * k) / 100 : m,
            SubBussType.LOCATION_ANIMATION_SUB,
            this,
            SoundShape.member3889,
            {
                member3985: 0,
                maxDistance: s
            },
            this.getNode().getWorldTranslation(),
            this.getLevel(),
            o
        );
        if (n !== undefined) {
            n.start();
            this.member4099(n);
        }
    }
}
