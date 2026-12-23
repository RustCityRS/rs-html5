// 858 bootstrap.bst (module 681)
import type { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import { FastPool } from '../../../datastructure/FastPool';
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { mat3 } from '../../../glMatrix/mat3';
import { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { AnimationWrapper } from '../../../game/runetek5/animation/AnimationWrapper';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { AssetPriority } from '../../../game/runetek5/assetbuilder/AssetPriority';
import { mat4 } from '../../../glMatrix/mat4';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { RenderPassType } from '../../../graphics/runetek7/constants/RenderPassType';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { AngleUtils } from '../../../math/AngleUtils';

import type { Client } from '../../../../Client';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { World } from '../../../game/runetek5/scene/World';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { EffectAnimType } from '../../../game/runetek5/config/effectanimtype/EffectAnimType';

// Reused scratch buffers start with the same zeroes as a fresh allocation.
function clearScratchBuffer(this: Float32Array): void {
    this.fill(0);
}
const d = new FastPool(() => vec3.create(), clearScratchBuffer, undefined, 50);
const a = new FastPool(() => quat4.create(), clearScratchBuffer, undefined, 50);
const c = new FastPool(() => mat3.create(), clearScratchBuffer, undefined, 25);
export interface ProjectileRequest {
    member6315: number;
    member873: number;
    member875: number;
    member6316: number;
    member6317: number;
    member6318: boolean;
    member6319: number;
    member6320: number;
    member6321: number;
    member6322: number;
    member6323: number;
    member6324: number;
    member6325: number;
    member6326: number;
    member1788: number;
}
interface ProjectileRequestOptions extends ProjectileRequest {
    client: typeof Client;
    parent: GraphNode | null;
    node: GraphNode;
    world: World | null;
    level: number;
}

export class ProjectileAnimation extends Entity {
    private readonly client: typeof Client;
    private readonly spotId: number;
    private readonly startCycle: number;
    private readonly endCycle: number;
    private readonly sourceId: number;
    private readonly targetId: number;
    private readonly startX: number;
    private readonly startZ: number;
    private readonly endX: number;
    private readonly endZ: number;
    private readonly angle: number;
    private readonly startDistance: number;
    private readonly followTerrain: boolean;
    private readonly startHeight: number;
    private readonly endHeight: number;
    private readonly sourceSlot: number;

    private configType: EffectAnimType | null = null;
    private model: ModelRT7 | null = null;
    private particleSystem: ParticleSystem | null = null;
    private animationWrapper: AnimationWrapper | null = null;
    private animationBlender: AnimationBlender | undefined = new AnimationBlender();
    private activeBlender: AnimationBlender | undefined;
    private built = false;
    private velocityX = 0;
    private velocityZ = 0;
    private horizontalSpeed = 0;
    private velocityY = 0;
    private accelerationY = 0;

    private readonly position = d.get();
    private readonly destination = d.get();
    private readonly yaw = a.get();
    private readonly pitch = a.get();
    private readonly normalMatrix = c.get();
    private readonly xAxis = [1, 0, 0];
    private readonly yAxis = [0, 1, 0];

    constructor(options: ProjectileRequestOptions) {
        super();
        this.initEntity(options.node, options.parent, options.world, EntityType.PROJANIM, options.level);
        this.client = options.client;
        this.spotId = options.member6315;
        this.startCycle = options.member873;
        this.endCycle = options.member875;
        this.sourceId = options.member6316;
        this.targetId = options.member6317;
        this.followTerrain = options.member6318;
        this.startHeight = options.member6319;
        this.endHeight = options.member6320;
        this.sourceSlot = options.member6321;
        this.startX = options.member6322;
        this.startZ = options.member6323;
        this.endX = options.member6324;
        this.endZ = options.member6325;
        this.startDistance = options.member6326;
        if (options.member1788 === 255) {
            this.angle = -1;
        } else {
            this.angle = options.member1788 * ((2 * Math.PI) / 255);
        }
        this.setStartPosition();
        this.updateVelocity(true);
    }

    member1999(Y: number) {
        return Y > this.endCycle;
    }

    build(aa: number) {
        if (this.configType === null) {
            this.configType = this.client.configProvider.getConfigType(Js5ConfigGroup.SPOTTYPE.groupId, this.spotId);
            if (this.configType === null) {
                return false;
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
        this.built = true;
        if (this.animationWrapper === null) {
            const seq = this.configType.getSeq();
            if (seq === -1) {
                return true;
            }
            this.animationWrapper = new AnimationWrapper({
                id: seq,
                configProvider: this.client.configProvider,
                member4233: AnimationConstants.member369
            });
        }
        if (!this.animationWrapper.isLoaded()) {
            const Z = this.configType.getModel();
            if (Z === null) {
                return true;
            }
            this.animationWrapper.build(this.client.configProvider, this.client.assetBuilder, AssetPriority.member104, this.spotId, Z, aa);
        }
        this.animationWrapper.update(aa, 0);
        return true;
    }

    gatherDrawCommands(ad: DrawableQueueManager, ac: ViewTransforms, ab: Float32Array, aa: number, Z: number) {
        mat4.member334(ab, this.normalMatrix);
        this.model.gatherDrawCommands(ad, aa, ac, ab, this.normalMatrix, this.activeBlender, false, Z, undefined);
        if (this.particleSystem !== null) {
            const effectState = EffectManager.getEffectState();
            ad.setDrawGathering(RenderPassType.member96, false);
            if (!effectState.member522(EffectId.SUNLIGHT_SHADOWS)) {
                this.particleSystem.gatherDrawCommands(ad, ac);
            }
            ad.decreaseDrawCount(RenderPassType.member96);
        }
    }

    mainDraw(ac: ViewTransforms, ab: Float32Array, aa: number, Z: number) {
        mat4.member334(ab, this.normalMatrix);
        this.model.member1630(aa, ac, ab, this.normalMatrix, this.activeBlender, false, Z, undefined);
        if (this.particleSystem !== null) {
            const effectState = EffectManager.getEffectState();
            if (!effectState.member522(EffectId.SUNLIGHT_SHADOWS) && !effectState.member522(EffectId.member96)) {
                this.particleSystem.mainDraw(ac);
            }
        }
    }

    member3408(Y: number, aa: Float32Array, ab: Float32Array, ac: Float32Array, Z: number) {
        if (this.member4074(Y)) {
            if (!this.built || Z < this.startCycle) {
                this.member4076(false);
                return;
            }
            if (this.animationWrapper !== null && this.animationWrapper.isLoaded()) {
                this.animationWrapper.member1998(this.animationBlender, false);
                this.activeBlender = this.animationBlender;
            } else {
                this.activeBlender = undefined;
            }
            this.member4073();
            if (this.particleSystem !== null) {
                this.model.member2128(this.particleSystem, aa, this.activeBlender);
            }
            this.member4076(true);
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
        let Y = 0;
        if (this.particleSystem !== null) {
            Y |= DrawableSortFlags.FLAG_ALPHA_LAST;
        }
        if (this.model !== null) {
            if (this.model.member2121()) {
                Y |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (this.model.member2122()) {
                Y |= DrawableSortFlags.FLAG_OPAQUE;
            }
        }
        this.member4072(Y);
    }

    member9792(Z: number) {
        if (Z >= this.startCycle) {
            this.updateVelocity(false);
            this.getNode().getTranslation(this.position);
            this.position[0] += this.velocityX;
            this.position[2] += this.velocityZ;
            if (this.followTerrain) {
                this.position[1] =
                    this.getWorld().getHeightMap().member4086(this.member4081(), this.destination[0], this.destination[2], true) +
                    this.startHeight;
            } else if (this.angle !== -1) {
                this.position[1] += this.velocityY + 0.5 * this.accelerationY;
                this.velocityY += this.accelerationY;
            } else {
                this.position[1] += this.velocityY;
            }
            this.getNode().setPosition(this.position);
            const Y = Math.atan2(this.velocityY, this.horizontalSpeed);
            quat4.fromAngleAxis(this.xAxis, Y, this.yaw);
            const aa = AngleUtils.member4432(this.velocityX, this.velocityZ);
            quat4.fromAngleAxis(this.yAxis, aa, this.pitch);
            quat4.multiply(this.pitch, this.yaw);
            this.getNode().setRotationQuat(this.pitch);
        }
    }

    destroy() {
        if (this.model !== null) {
            this.model.decRefCount();
            this.model = null;
        }
        this.animationWrapper = null;
        this.animationBlender = undefined;
        this.activeBlender = undefined;
        this.configType = null;
        if (this.particleSystem !== null) {
            this.particleSystem.destroy();
        }
        this.getNode().removeFromParent();
        d.destruct(this.position);
        d.destruct(this.destination);
        a.destruct(this.yaw);
        a.destruct(this.pitch);
        c.destruct(this.normalMatrix);
    }

    private updateVelocity(initial: boolean) {
        const target = this.getTarget(this.targetId);
        let level: number;
        if (target !== undefined) {
            target.getPosition(this.destination);
            level = target.member4081();
        } else if (this.endX !== undefined && this.endZ !== undefined) {
            this.destination[0] = this.endX;
            this.destination[2] = this.endZ;
            level = this.member4081();
        } else {
            return;
        }
        this.getNode().getTranslation(this.position);
        const remaining = this.endCycle + 1 - this.client.gameStateManager.getGameCycle();
        this.velocityX = (this.destination[0] - this.position[0]) / remaining;
        this.velocityZ = (this.destination[2] - this.position[2]) / remaining;
        this.horizontalSpeed = Math.sqrt(this.velocityX * this.velocityX + this.velocityZ * this.velocityZ);
        if (initial && this.angle !== -1) {
            this.velocityY = this.horizontalSpeed * Math.tan(this.angle);
            return;
        }
        const targetHeight =
            this.getWorld().getHeightMap().member4086(level, this.destination[0], this.destination[2], true) + this.endHeight;
        if (this.angle === -1) {
            this.velocityY = (targetHeight - this.position[1]) / remaining;
        } else {
            this.accelerationY = (2 * (targetHeight - this.position[1] - this.velocityY * remaining)) / (remaining * remaining);
        }
    }

    private setStartPosition() {
        let ac = 0;
        const aa = this.getTarget(this.sourceId);
        if (aa !== undefined) {
            aa.getPosition(this.position);
            ac = aa.member4081();
        } else {
            this.position[0] = this.startX;
            this.position[2] = this.startZ;
            ac = this.member4081();
        }
        this.position[1] = this.getWorld().getHeightMap().member4086(ac, this.position[0], this.position[2], true) + this.startHeight;
        const Y = this.endX - this.startX;
        const Z = this.endZ - this.startZ;
        if (Y !== 0 || Z !== 0) {
            const ab = Math.sqrt(Y * Y + Z * Z);
            this.position[0] += (Y * this.startDistance) / ab;
            this.position[2] += (Z * this.startDistance) / ab;
        }
        if (this.followTerrain) {
            this.position[1] += this.startHeight;
        }
        this.getNode().setPosition(this.position);
    }

    private getTarget(Z: number) {
        if (Z !== 0) {
            if (Z < 0) {
                return this.client.playerList.getPlayer(-Z - 1);
            } else {
                return this.client.npcList.getNPC(Z - 1);
            }
        }
        return undefined;
    }
}
