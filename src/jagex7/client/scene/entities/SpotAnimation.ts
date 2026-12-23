// 858 bootstrap.vv (module 510)
import type { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { Client } from '../../../../Client';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { World } from '../../../game/runetek5/scene/World';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { EffectAnimType } from '../../../game/runetek5/config/effectanimtype/EffectAnimType';
import type { AnimationDependencies } from '../../../game/runetek5/scene/entities/AnimationDependencies';
import type { PathingEntity } from './PathingEntity';
import type { Animation } from '../../../graphics/runetek7/animation/Animation';
import type { SequencePlayback } from '../../../game/runetek5/animation/SequencePlayback';

import { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import { mat3 } from '../../../glMatrix/mat3';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { AnimationWrapper } from '../../../game/runetek5/animation/AnimationWrapper';
import { AssetPriority } from '../../../game/runetek5/assetbuilder/AssetPriority';
import { mat4 } from '../../../glMatrix/mat4';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { RenderPassType } from '../../../graphics/runetek7/constants/RenderPassType';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { quat4 } from '../../../glMatrix/quat4';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';

export interface SpotAnimationRequest {
    member6315: number;
    member6322: number;
    member6331: number;
    member6323: number;
    member6332: boolean;
    level: number;
    member1788: number;
    member4234: number;
    entity: PathingEntity | null;
    slotID?: number;
    member4259?: AnimationDependencies;
}
interface SpotAnimationOptions extends SpotAnimationRequest {
    client: typeof Client;
    parent: PathingEntity | null;
    node: GraphNode;
    world: World | null;
}

export class SpotAnimation extends Entity {
    private readonly client: typeof Client;
    private readonly spotId: number;
    private readonly x: number;
    private readonly height: number;
    private readonly z: number;
    private readonly terrainLevel: number;
    private readonly angle: number;

    private playbackMode: number | undefined;

    private readonly startCycle: number;

    private configType: EffectAnimType | null = null;
    private model: ModelRT7 | null = null;
    private particleSystem: ParticleSystem | null = null;
    private animationWrapper: AnimationWrapper | null = null;
    private animationBlender: AnimationBlender | null = new AnimationBlender();
    private built = false;

    private readonly dependencies: AnimationDependencies | undefined;
    private readonly standalone: boolean = true;
    private readonly localPlayer: boolean = false;

    private finished = false;

    private readonly normalMatrix = mat3.create();

    constructor(options: SpotAnimationOptions) {
        super();
        this.initEntity(options.node, options.parent, options.world, EntityType.SPOTANIM, options.level);
        this.client = options.client;
        this.spotId = options.member6315;
        this.x = options.member6322;
        this.height = options.member6331;
        this.z = options.member6323;
        this.terrainLevel = options.level;
        this.angle = options.member1788;
        this.startCycle = options.member4234;
        if (options.member6332) {
            this.playbackMode = AnimationConstants.member369;
        }
        if (options.entity !== null) {
            if (options.entity === this.client.getUserDetails().getPlayer()) {
                this.localPlayer = true;
            }
            this.standalone = false;
        }
        if (options.member4259 !== undefined) {
            this.dependencies = options.member4259;
        }
        this.setTransform();
    }

    member8345() {
        return this.spotId;
    }

    member8346() {
        return this.standalone;
    }

    member1999() {
        if (this.built && (this.animationWrapper === null || this.animationWrapper.member1999())) {
            this.finished = true;
        }
        const D =
            this.built &&
            this.animationWrapper !== null &&
            this.animationWrapper.member1999() &&
            (this.particleSystem === null || this.particleSystem.member2062() === 0);
        return this.finished && D;
    }

    build(H: number, F?: number) {
        if (this.configType === null) {
            this.configType = this.client.configProvider.getConfigType(Js5ConfigGroup.SPOTTYPE.groupId, this.spotId);
            if (this.configType === null) {
                return false;
            }
            if (this.playbackMode === undefined) {
                if (this.configType.member8347()) {
                    this.playbackMode = AnimationConstants.member368;
                } else {
                    this.playbackMode = AnimationConstants.member370;
                }
            }
        }
        if (this.model === null) {
            this.model = this.configType.getModelRT7(this.client.rt7Core);
            if (this.model === null) {
                return false;
            }
            this.model.incRefCount();
        }
        if (this.particleSystem === null && this.model.member2101() !== undefined) {
            this.particleSystem = new ParticleSystem({
                rt7Core: this.client.rt7Core
            });
        }
        if (this.animationWrapper === null) {
            const seq = this.configType.getSeq();
            if (seq === -1) {
                this.built = true;
                return true;
            }
            this.animationWrapper = new AnimationWrapper({
                id: seq,
                configProvider: this.client.configProvider,
                member4233: this.playbackMode,
                member4272: this.startCycle,
                member4274: this.member8348.bind(this),
                member4259: this.dependencies
            });
        }
        if (!this.animationWrapper.isLoaded()) {
            const G = this.configType.getModel();
            if (G === null) {
                return false;
            }
            this.animationWrapper.build(this.client.configProvider, this.client.assetBuilder, AssetPriority.member104, this.spotId, G, H);
        }
        if (this.animationWrapper.isLoaded()) {
            this.animationWrapper.member4267();
            this.built = true;
        }
        let E = F;
        if (!this.configType.member8347()) {
            E = 0;
        }
        this.animationWrapper.update(H, E);
        return this.built;
    }

    gatherDrawCommands(I: DrawableQueueManager, H: ViewTransforms, G: Float32Array, F: number, E: number) {
        if (!this.finished) {
            mat4.member334(G, this.normalMatrix);
            this.model.gatherDrawCommands(I, F, H, G, this.normalMatrix, this.animationBlender, false, E, undefined);
        }
        if (this.particleSystem !== null) {
            const effectState = EffectManager.getEffectState();
            I.setDrawGathering(RenderPassType.member96, false);
            if (!effectState.member522(EffectId.SUNLIGHT_SHADOWS)) {
                this.particleSystem.gatherDrawCommands(I, H);
            }
            I.decreaseDrawCount(RenderPassType.member96);
        }
    }

    mainDraw(H: ViewTransforms, G: Float32Array, F: number, E: number) {
        mat4.member334(G, this.normalMatrix);
        this.model.member1630(F, H, G, this.normalMatrix, this.animationBlender, false, E, undefined);
        if (this.particleSystem !== null) {
            const effectState = EffectManager.getEffectState();
            if (!effectState.member522(EffectId.SUNLIGHT_SHADOWS) && !effectState.member522(EffectId.member96)) {
                this.particleSystem.mainDraw(H);
            }
        }
    }

    member3408(D: number, H: Float32Array, _view: Float32Array, _projection: Float32Array, _gameCycle: number): void {
        if (this.member4074(D)) {
            if (!this.built || (this.animationWrapper !== null && this.animationWrapper.member4230() > 0)) {
                this.member4076(false);
                return;
            }
            if (this.animationWrapper !== null && this.animationWrapper.isLoaded()) {
                this.animationWrapper.member1998(this.animationBlender, false);
            } else {
                this.animationBlender = null;
            }
            if (this.configType !== null && this.configType.member8349()) {
                this.getWorld().getHeightMap().member8211(this.terrainLevel, this.model.getAABB(), H, true);
            }
            this.member4073();
            if (this.particleSystem !== null) {
                this.model.member2128(this.particleSystem, H, this.animationBlender, undefined, this.finished);
            }
            this.member4076(true);
            const effectState = EffectManager.getEffectState();
            const F = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
            if (F && this.configType !== null && !this.configType.castsShadow()) {
                this.member4078(false);
                return;
            }
        } else if (!this.member4075()) {
            return;
        }
        this.member4078(true);
    }

    member4073() {
        if (this.animationWrapper !== null && this.animationWrapper.isModifiesAlpha()) {
            this.member4072(DrawableSortFlags.member4143);
            return;
        }
        let D = 0;
        if (this.particleSystem !== null) {
            D |= DrawableSortFlags.FLAG_ALPHA_LAST;
        }
        if (this.model !== null) {
            if (this.model.member2121()) {
                D |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (this.model.member2122()) {
                D |= DrawableSortFlags.FLAG_OPAQUE;
            }
        }
        this.member4072(D);
    }

    destroy() {
        if (this.model !== null) {
            this.model.decRefCount();
            this.model = null;
        }
        this.animationWrapper = null;
        this.animationBlender = null;
        this.configType = null;
        if (this.particleSystem !== null) {
            this.particleSystem.destroy();
        }
        this.getNode().removeFromParent();
        this.member4094();
    }

    member8350() {
        if (this.animationWrapper === null) {
            return null;
        }
        return this.animationWrapper.member4262();
    }

    member2903() {
        if (this.animationWrapper === null || this.animationWrapper.member4262() === null) {
            return AnimationConstants.member371;
        }
        return this.animationWrapper.member4262().member2903();
    }

    member4281() {
        if (this.configType === null || this.animationWrapper === null) {
            return false;
        }
        if (this.configType.member8347()) {
            return this.animationWrapper.member4281();
        }
        return false;
    }

    member4280(D: number) {
        if (this.configType === null || this.animationWrapper === null) {
            return true;
        }
        if (this.configType.member8347()) {
            return this.animationWrapper.member4280(D);
        }
        return true;
    }

    member4093() {
        this.member4096();
    }

    member8348(N: number, E: number, H: number, G: number, O: number, F: AnimationWrapper, D: Animation, K: SequencePlayback, J: number) {
        const M = G != -1 ? (H * G) / 100 : H;
        let L: number;
        if (O === 0 && !this.localPlayer) {
            return;
        }
        if (this.localPlayer) {
            L = SoundShape.member3893;
        } else {
            L = SoundShape.member3889;
        }
        const I = SoundSystem.createSound(
            SoundType.member3758,
            N,
            E,
            M,
            SubBussType.GENERAL_ANIMATION_SUB,
            this,
            L,
            {
                member3985: 0,
                maxDistance: O
            },
            this.getWorldPosition(),
            this.getLevel(),
            J
        );
        if (I !== undefined) {
            I.start();
            this.member4099(I);
        }
    }

    private setTransform() {
        this.getNode().setPosition([this.x, this.height, this.z]);
        const D = quat4.create();
        quat4.fromAngleAxis([0, 1, 0], this.angle, D);
        this.getNode().setRotationQuat(D);
    }
}
