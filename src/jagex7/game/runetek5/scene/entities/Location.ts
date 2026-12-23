// 858 bootstrap.ct (module 374)
import { LocationSound } from '../../audio/LocationSound';
import type { AssetBuilder2 } from '../../assetbuilder/AssetBuilder2';
import type { DrawableQueueManager } from '../../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../../assetbuilder/AssetBuilder';
import type { LightSource } from './LightSource';
import type { AnimationWrapper } from '../../animation/AnimationWrapper';
import type { SequencePlayback } from '../../animation/SequencePlayback';
import type { Animation } from '../../../../graphics/runetek7/animation/Animation';
import type { World } from '../World';
import type { ViewTransforms } from '../../../../graphics/view/ViewTransforms';
import type { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import type { Model } from '../../../../graphics/runetek5/model/Model';
import type { LocType, LocModel } from '../../config/loctype/LocType';
import type { LocTypeCustomisation } from '../../config/loctype/LocTypeCustomisation';
import type { AnimationBlender } from '../../animation/AnimationBlender';
import type { ChangeLocationRequest } from '../ChangeLocationRequest';
import type { WaterPatch } from '../../../../graphics/runetek7/water/WaterPatch';
import { CoordFine } from '../../../shared/movement/CoordFine';
import { mat3 } from '../../../../glMatrix/mat3';
import { Entity } from '../Entity';
import type { LocationContainer } from './LocationContainer';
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

const placement = { offsetX: 0, offsetZ: 0, rotation: 0 };
const d = 0;
const b = 1;
const g = 2;
const coordFine = new CoordFine();

export class Location extends Entity<LocationContainer> {
    readonly type: number;

    baseConfig: LocType | null | undefined = null;
    config: LocType | null | undefined = null;

    readonly customisation: LocTypeCustomisation | undefined;

    centreHeight: number = -1;

    readonly wallWidth: number = -1;
    readonly offsetDiagonal: boolean = false;

    hidden: boolean = false;
    member4121: boolean = false;
    member4346: number | undefined;
    member4347: undefined;
    activeTypeId: number = -1;
    changeRequest: ChangeLocationRequest | undefined;

    readonly member1611: Float32Array;

    waterPatch: WaterPatch | undefined;
    member4350: Float32Array | undefined;
    member4351: Float32Array | undefined;

    readonly member4181: number = 0;

    member1612: Float32Array | undefined;
    member2603: Model | null | undefined = null;
    model: ModelRT7 | null | undefined = null;
    buildJob: BuildSingleLocationMain | undefined;
    member4354: boolean = false;
    member4179: boolean = false;
    locationLod: number = -1;
    animatedModel: AnimatedModel | undefined;
    animationBlender: AnimationBlender | null | undefined;
    animationSeq: number | undefined;
    animationDelay: number = 0;
    lightSources: PointLightList | undefined;
    member4183: boolean = false;

    private readonly soundManagedByContainer: boolean;

    private locationSound?: LocationSound;

    readonly underwater: boolean;

    readonly shape: number;
    readonly angle: number;
    readonly mirror: boolean;
    readonly coord: CoordGrid;
    readonly localTileX: number;
    readonly localTileZ: number;

    locModel: LocModel | null | undefined;
    flatFootprint: boolean;
    member4365: number | undefined;

    constructor(
        node: GraphNode,
        parent: LocationContainer,
        world: World,
        level: number,
        typeId: number,
        shape: number,
        angle: number,
        mirror: boolean,
        underwater: boolean,
        tileX: number,
        tileZ: number,
        localTileX: number,
        localTileZ: number,
        roofRemovalLevel: number | undefined,
        lights: LightSource[] | undefined,
        wallWidth: number | undefined,
        offsetDiagonal?: boolean,
        model?: ModelRT7,
        changeRequest?: ChangeLocationRequest,
        customisation?: LocTypeCustomisation
    ) {
        super();
        this.member1611 = mat3.create();
        this.member1612 = new Float32Array(4);
        this.initEntity(node, parent, world, EntityType.LOCATION, level);
        this.type = this.activeTypeId = typeId;
        this.soundManagedByContainer = model !== undefined;
        this.underwater = underwater;
        this.roofRemovalLevel = roofRemovalLevel;
        this.shape = shape;
        this.angle = angle;
        this.mirror = mirror;
        if (lights !== undefined) {
            this.lightSources = new PointLightList(lights);
        }
        this.coord = new CoordGrid(level, tileX, tileZ);
        this.localTileX = localTileX;
        this.localTileZ = localTileZ;
        if (wallWidth !== undefined) {
            this.wallWidth = wallWidth;
        }
        if (shape === LocShape.WALLDECOR_DIAGONAL_BOTH && offsetDiagonal !== undefined) {
            this.offsetDiagonal = offsetDiagonal;
        }
        if (model !== undefined) {
            this.model = model;
            this.model.uploadState();
            this.model.incRefCount();
            if (this.config !== null && this.config.getClickbox() !== null) {
                this.setAABB(AABB.acquire(this.config.getClickbox()));
            } else {
                this.setAABB(AABB.acquire(this.model.getAABB()));
            }
            this.member4181 = Date.now();
            this.member1612[3] = -1;
            this.member4346 = d;
        } else {
            if (changeRequest !== undefined) {
                this.changeRequest = changeRequest;
            }
            if (customisation !== undefined) {
                this.customisation = customisation;
            }
            this.member4346 = b;
        }
    }

    getID() {
        return this.type;
    }

    getConfig() {
        return this.config;
    }

    getBaseConfig() {
        return this.baseConfig;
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

    isDynamic(): this is Location {
        return true;
    }

    isHidden() {
        return this.hidden;
    }

    member4131() {
        return this.member4121;
    }

    setLocationLOD(lod: number) {
        this.locationLod = lod;
    }

    getLocationLOD() {
        return this.locationLod;
    }

    member4364() {
        if (this.model === null || this.changeRequest !== undefined) {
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
        this.buildJob = undefined;
        this.locModel.renderModel.decRefCount();
        this.locModel = undefined;
    }

    setAnimation(seq: number, delay: number) {
        this.animationSeq = seq;
        this.animationDelay = delay;
        this.invalidateLOD(1);
    }

    member4367() {
        if (
            this.config.randomAnimId() !== -1 &&
            (!this.config.highDetailAnimation || this.world.getOptions().animDetail.getValue() === AnimationDetailOption.HIGH)
        ) {
            return true;
        }
        if (this.animationSeq !== undefined) {
            return true;
        }
        if (this.model.getParticleEmitter() !== undefined) {
            return true;
        }
        if (this.animatedModel !== undefined && this.animatedModel.member2662()) {
            return true;
        }
        return false;
    }

    build(F: typeof RT7Core, C: typeof Js5ResourceProvider, m: typeof ConfigProvider, H: typeof AssetBuilder, G: AssetBuilder2, y: number) {
        if (this.baseConfig === null) {
            this.baseConfig = m.getConfigType(Js5ConfigGroup.LOCTYPE.groupId, this.type);
            if (this.baseConfig === null) {
                return;
            }
            if (this.baseConfig.hasMultiLoc()) {
                this.config = this.baseConfig.getMultiLoc();
                if (this.config === null) {
                    this.baseConfig = null;
                    return;
                }
            } else {
                this.config = this.baseConfig;
            }
            if (this.baseConfig.getActive() || this.baseConfig.hasMultiLoc()) {
                this.member4067(
                    new Capsule({
                        empty: true
                    })
                );
            }
            if (!this.baseConfig.getActive()) {
                this.member4065(true);
            }
        }
        if (this.config === undefined) {
            this.setBuiltLOD(this.getLOD());
            return;
        }
        const t = this.coord.x * MapConstants.FINE_PER_TILE,
            o = this.coord.z * MapConstants.FINE_PER_TILE;
        const r = this.baseConfig.getLocWidth(this.angle) * MapConstants.FINE_PER_TILE;
        const j = this.baseConfig.getLocLength(this.angle) * MapConstants.FINE_PER_TILE;
        if (this.centreHeight === -1) {
            this.centreHeight = this.baseConfig.getCentreHeight(
                this.baseConfig,
                this.getWorld().getHeightMap(),
                this.member4081(t, o),
                this.coord.x,
                this.coord.z,
                this.angle,
                !this.underwater
            );
            if (this.centreHeight !== -1) {
                const node = this.getNode();
                const z = this.config.getOffset();
                LocShape.getPlacement(this.shape, this.angle, this.wallWidth, this.offsetDiagonal, placement);
                const x = this.localTileX * MapConstants.FINE_PER_TILE + r / 2 + (z === null ? 0 : z[0]) + placement.offsetX;
                const s = this.localTileZ * MapConstants.FINE_PER_TILE + j / 2 + (z === null ? 0 : z[2]) + placement.offsetZ;
                node.setRotationAngle(placement.rotation);
                node.setPositionXYZ(x, this.centreHeight + (z === null ? 0 : z[1]), s);
            }
        }
        if (this.centreHeight === -1) {
            return;
        }
        if (this.roofRemovalLevel === undefined) {
            this.roofRemovalLevel = this.config.getRoofRemovalLevel(
                this.getWorld().getLinkMap(),
                this.getLevel(),
                this.coord.x,
                this.coord.z,
                this.angle
            );
        }
        if (this.lightSources === undefined) {
            coordFine.level = this.level;
            const n = t + r / 2;
            const k = o + j / 2;
            coordFine.position[0] = n;
            coordFine.position[1] = this.centreHeight;
            coordFine.position[2] = k;
            const lights = new Array<LightSource>(PointLightConstants.MAX_MODEL_POINTLIGHTS);
            const count = this.getWorld().collectPointLights(coordFine, lights, false);
            if (count === -1) {
                return;
            }
            lights.length = count;
            this.lightSources = new PointLightList(lights);
        }
        if (this.model === null || this.member4354) {
            if (this.config.getModels() !== null) {
                if (this.buildJob === undefined) {
                    this.locModel = this.config.getModel(
                        G,
                        AssetPriority.member4283,
                        this.shape,
                        this.angle,
                        this.mirror,
                        this.customisation,
                        true
                    );
                    if (this.locModel === null) {
                        return;
                    }
                    if (this.locModel !== undefined) {
                        this.locModel.renderModel.incRefCount();
                        this.member2603 = this.locModel.member2603;
                        const hillChangeMode = this.config.getHillChangeMode();
                        if (
                            hillChangeMode === HillChange.FLOOR_SKEW ||
                            hillChangeMode === HillChange.TREE_SKEW ||
                            hillChangeMode === HillChange.ROTATE$1
                        ) {
                            this.flatFootprint = this.config.hasFlatFootprint(
                                this.baseConfig,
                                this.centreHeight,
                                this.getWorld().getHeightMap(),
                                this.member4081(t, o),
                                this.coord.x,
                                this.coord.z,
                                this.angle,
                                !this.underwater
                            );
                        } else {
                            this.flatFootprint = false;
                        }
                        let v = null;
                        if (this.flatFootprint === false && hillChangeMode !== HillChange.member1852) {
                            v = this.config.getContourHeights(
                                this.baseConfig,
                                this.getWorld().getHeightMap(),
                                this.member4081(t, o),
                                this.coord.x,
                                this.coord.z,
                                this.angle,
                                !this.underwater
                            );
                            if (v === undefined) {
                                v = null;
                            }
                        }
                        this.buildJob = new BuildSingleLocationMain(
                            AssetPriority.member4283,
                            this.config,
                            this.baseConfig,
                            this.locModel.renderModel,
                            this.angle,
                            this.centreHeight,
                            v
                        );
                        if (!H.member2913(this.buildJob)) {
                            this.member4366();
                            return;
                        }
                    } else {
                        this.model = undefined;
                    }
                }
                if (this.buildJob !== undefined) {
                    const status = this.buildJob.getStatus();
                    if (!status.completed) {
                        return;
                    } else if (!status.successful) {
                        this.member4366();
                        return;
                    }
                    const E = this.buildJob.getResult();
                    if (E.member4379 !== undefined) {
                        this.member4350 = new Float32Array(E.member4379);
                    }
                    if (this.member4354 && this.model !== null) {
                        this.destroy();
                    }
                    this.member4354 = false;
                    this.model = new ModelRT7(undefined, undefined, F, undefined, undefined, undefined, E.member2375);
                    this.model.incRefCount();
                    this.model.uploadState();
                    if (this.config.getClickbox() !== null) {
                        this.setAABB(AABB.acquire(this.config.getClickbox()));
                    } else {
                        this.setAABB(AABB.acquire(this.model.getAABB()));
                    }
                    this.member4366();
                }
            } else {
                this.model = undefined;
            }
        }
        let A = true;
        if (this.model !== undefined) {
            if (this.waterPatch === undefined && this.getNode().hasParent()) {
                this.waterPatch = this.getParent().getWaterPatchAt(this.getNode().getWorldTranslation());
            }
            if (this.member4367()) {
                if (this.animatedModel === undefined) {
                    if (this.member2603 === null) {
                        const B = this.config.getModel(
                            G,
                            AssetPriority.member104,
                            this.shape,
                            this.angle,
                            this.mirror,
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
                        this.animatedModel = new AnimatedModel(
                            m,
                            H,
                            false,
                            AnimationConstants.member369,
                            this.member4274,
                            this,
                            this.config.randomAnimFrame
                        );
                        if (
                            !this.config.highDetailAnimation ||
                            this.world.getOptions().animDetail.getValue() === AnimationDetailOption.HIGH
                        ) {
                            this.animatedModel.member4328(this.config.randomAnimId());
                        }
                    }
                }
                if (this.animatedModel !== undefined) {
                    if (this.animationSeq !== undefined) {
                        this.animatedModel.setAnimation(this.animationSeq, this.animationDelay);
                        this.animationSeq = undefined;
                    }
                    this.animatedModel.build(y, F, this.model, this.member2603, 0);
                    A = !this.animatedModel.member4320() && !this.animatedModel.member4316();
                }
            } else {
                this.animatedModel = undefined;
            }
        }
        if (this.changeRequest !== undefined) {
            this.getParent().applyRemoveLocation(this.changeRequest, this);
            this.changeRequest = undefined;
        }
        if (this.hidden === true || this.member4125(this.member4346)) {
            this.member4365 = this.member4346;
            this.member4346 = d;
        } else {
            A = false;
        }
        if (A) {
            this.setBuiltLOD(this.getLOD());
        }
    }

    destroy() {
        this.member4125(g);
        if (this.model !== null && this.model !== undefined) {
            this.model.decRefCount();
            this.model = null;
        }
        this.member2603 = null;
        if (this.animatedModel !== undefined) {
            this.animatedModel.destroy();
            this.animatedModel = undefined;
        }
        this.animationBlender = undefined;
        this.member4094();
    }

    gatherDrawCommands(h: DrawableQueueManager, m: ViewTransforms, u: Float32Array, t: number, s: number) {
        const effects = EffectManager.getEffectState();
        const k = effects.isActive(EffectId.SUNLIGHT_SHADOWS);
        const effect = effects.getEffect(EffectId.POINTLIGHT);
        if (this.member4183) {
            effect.member990(this.lightSources);
        }
        if (this.waterPatch !== undefined) {
            effects.enableEffect(EffectId.member504);
            const q = effects.getEffect(EffectId.member504);
            q.member912(this.waterPatch.material.waterColour);
            q.member913(
                this.waterPatch.origin[1] - this.waterPatch.material.colourEndDistance,
                this.waterPatch.origin[1] - this.waterPatch.material.colourStartDistance
            );
        }
        const o = this.config.castsShadow(this.shape);
        h.setDrawGathering(RenderPassType.member96, o);
        h.setDrawGathering(RenderPassType.member416, o);
        const r = this.getWorld().getFocusLevel();
        const j = (!this.config.getActive() && this.getLevel() >= r) || this.getLevel() > r;
        this.model.gatherDrawCommands(
            h,
            t,
            m,
            this.member4351 !== undefined ? this.member4351 : u,
            this.member1611,
            this.animationBlender,
            false,
            s,
            this.member1612,
            j
        );
        if (this.waterPatch !== undefined) {
            effects.disableEffect(EffectId.member504);
        }
        if (this.animatedModel !== undefined && !k && !effects.isActive(EffectId.member96) && (s === undefined || s === AlphaMode.BLENDED)) {
            this.animatedModel.member4339(h, m);
        }
        h.decreaseDrawCount(RenderPassType.member416);
        h.decreaseDrawCount(RenderPassType.member96);
        if (this.member4183) {
            effect.member991();
        }
    }

    member4201(n: ViewTransforms, m: Float32Array, k: number, i: number) {
        if (this.model === undefined) {
            return;
        }
        if (this.underwater || this.hidden) {
            return;
        }
        if (this.config === undefined) {
            return;
        }
        if (this.model === null || this.config === null) {
            return;
        }
        if (this.config.isHidden()) {
            return;
        }

        const h = true;
        const o = false;
        this.model.member1630(
            0,
            n,
            this.member4351 !== undefined ? this.member4351 : m,
            this.member1611,
            this.animationBlender,
            h,
            i,
            undefined,
            o
        );
    }

    mainDraw(k: ViewTransforms, s: Float32Array, r: number, q: number) {
        const effects = EffectManager.getEffectState();
        const j = effects.isActive(EffectId.SUNLIGHT_SHADOWS);
        const effect = effects.getEffect(EffectId.POINTLIGHT);
        if (this.member4183) {
            effect.member990(this.lightSources);
        }
        if (this.waterPatch !== undefined) {
            effects.enableEffect(EffectId.member504);
            const n = effects.getEffect(EffectId.member504);
            n.member912(this.waterPatch.material.waterColour);
            n.member913(
                this.waterPatch.origin[1] - this.waterPatch.material.colourEndDistance,
                this.waterPatch.origin[1] - this.waterPatch.material.colourStartDistance
            );
        }
        const o = this.getWorld().getFocusLevel();
        const i = (!this.config.getActive() && this.getLevel() >= o) || this.getLevel() > o;
        this.model.member1630(
            r,
            k,
            this.member4351 !== undefined ? this.member4351 : s,
            this.member1611,
            this.animationBlender,
            false,
            q,
            this.member1612,
            i
        );
        if (this.waterPatch !== undefined) {
            effects.disableEffect(EffectId.member504);
        }
        if (this.animatedModel !== undefined && !j && !effects.isActive(EffectId.member96) && (q === undefined || q === AlphaMode.BLENDED)) {
            this.animatedModel.member4338(k);
        }
        if (this.member4183) {
            effect.member991();
        }
    }

    member4193(i: number, k: Float32Array, m: Float32Array, n: Float32Array, j: number, _level?: number) {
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
        if (this.animatedModel !== undefined) {
            this.animationBlender = this.animatedModel.member4334(j, 0);
        } else {
            this.animationBlender = undefined;
        }
    }

    member3408(n: number, u: Float32Array, viewMatrix: Float32Array, projectionMatrix: Float32Array, t: number) {
        if (this.member4074(n)) {
            if (this.baseConfig === null || this.hidden) {
                this.member4076(false);
                return;
            }
            const config = this.baseConfig.getMultiLoc();
            if (this.baseConfig.hasMultiLoc()) {
                if (config === undefined) {
                    this.destroy();
                    this.config = config;
                    this.activeTypeId = -1;
                } else if (
                    config !== null &&
                    ((this.model === null && config.getModels() !== null) || this.activeTypeId !== config.getID())
                ) {
                    this.member4354 = true;
                    this.config = config;
                    this.activeTypeId = config.getID();
                    this.invalidateLOD(1);
                }
            }
            if (this.config === null || this.config === undefined || this.model === null || this.model === undefined) {
                this.member4076(false);
                return;
            }
            if (this.animatedModel === undefined && this.model.member2106() === 0) {
                this.member4076(false);
                return;
            }
            if (this.config.isHidden()) {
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
            if (this.animatedModel !== undefined) {
                this.animationBlender = this.animatedModel.member4334(t, 0);
                this.animatedModel.member4337(s);
            } else {
                this.animationBlender = undefined;
            }
            const x = this.member4066();
            if (x !== undefined && config !== null && config.getActive()) {
                const m = this.getWorld().getViewportSize();
                const v = this.getNode().getWorldBoundingBox().testVisibility(projectionMatrix, viewMatrix, m.width, m.height, x);
                this.member4069(v);
                if (v) {
                    this.getWorld().registerPickableEntity(this);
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
            if (this.underwater || this.shape === LocShape.GROUNDDECOR) {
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
        const o = effects.isActive(EffectId.SUNLIGHT_SHADOWS);
        if (o) {
            if (!this.config.castsShadow(this.shape)) {
                this.member4078(false);
                return;
            }
            const effect = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
            if (effect.member972() < effect.member970) {
                this.member4078(false);
                return;
            }
        }
        const r = effects.isActive(EffectId.member96);
        if (r) {
            if (!this.config.castsShadow(this.shape)) {
                this.member4078(false);
                return;
            }
        }
        const z = effects.isActive(EffectId.member416);
        if (z) {
            if (!this.config.castsShadow(this.shape)) {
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

    member4125(h: number) {
        if (h === d) {
            return true;
        }
        if (this.config === null || this.model === null) {
            return false;
        }
        if (!this.config.raisesObjects(this.shape, this.underwater) || !this.baseConfig.raisesObjects(this.shape, this.underwater)) {
            return true;
        }
        const heightMap = this.getWorld().getHeightMap();
        const i = h === b ? heightMap.member4133 : h === g ? heightMap.member4134 : undefined;
        const j = this.config.getGroundDecorHeight(this.shape);
        i.call(
            heightMap,
            this.member4081(),
            this.coord.x,
            this.coord.z,
            this.config.getLocWidth(this.angle),
            this.config.getLocLength(this.angle),
            j === 0 && this.model !== undefined ? this.model.getAABB().getMaxPoint()[1] : j
        );
        return true;
    }

    member4073() {
        if (this.member1612 !== undefined && this.member1612[3] < 0) {
            this.member4072(DrawableSortFlags.member4143);
            return;
        }
        let h = 0;
        if (this.animatedModel !== undefined) {
            if (this.animatedModel.isModifiesAlpha()) {
                this.member4072(DrawableSortFlags.member4143);
                return;
            }
            if (this.animatedModel.getParticleSystem() !== null) {
                h |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
        }
        if (this.model !== null && this.model !== undefined) {
            if (this.model.member2121()) {
                h |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (this.model.member2122()) {
                h |= DrawableSortFlags.FLAG_OPAQUE;
            }
        }
        if (h !== 0) {
            this.member4072(h);
        }
    }

    member4093(): void {
        if (this.locationSound && this.locationSound.config !== this.config) {
            this.member4094();
            this.locationSound = undefined;
        }
        this.member4096();
        if (this.soundManagedByContainer || !this.config) {
            return;
        }
        if (!this.locationSound && LocationSound.hasSound(this.config)) {
            this.locationSound = new LocationSound(this.config, this.getWorldPosition(), this.getLevel());
        }
        this.locationSound?.update(this, 0, performance.now());
    }

    member4274(r: number, i: number, m: number, k: number, s: number, j: AnimationWrapper, h: Animation, q: SequencePlayback, o: number) {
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
