// 858 bootstrap.bpb (module 456)
import type { PlayerModel } from '../../../player/PlayerModel';
import type { PlayerEntity } from '../../../../../client/scene/entities/PlayerEntity';
import type { AssetBuilder } from '../../../assetbuilder/AssetBuilder';
import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';
import type { InventoryManager } from '../../../inventories/InventoryManager';
import type { ViewTransforms } from '../../../../../graphics/view/ViewTransforms';
import type { NPCTypeCustomisation } from '../../npctype/NPCTypeCustomisation';
import type { Packet } from '../../../../../bytepacking/Packet';
import { Component, type ComponentArgs } from '../Component';
import { ComponentModelType } from '../ComponentModelType';
import { AnimationBlender } from '../../../animation/AnimationBlender';
import { Js5Archive } from '../../Js5Archive';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../../constants/Priority';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { Js5ConfigGroup } from '../../Js5ConfigGroup';
import { AssetPriority } from '../../../assetbuilder/AssetPriority';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { ParticleSystem } from '../../../../../graphics/runetek7/particles/ParticleSystem';
import { AnimationWrapper } from '../../../animation/AnimationWrapper';

const c = [
    {
        member7353: -1
    },
    {
        member7353: -1
    },
    {
        member7353: -1
    }
];
const d = 5;
const a = 5;

export class IfModel extends Component {
    modelType: number;
    modelId: number;
    modelExtraId: number;
    modelAngles: Float32Array;
    modelOrigin: Float32Array;
    modelZoom: number;
    modelWidth: number;
    modelHeight: number;
    orthographic: boolean;
    member7361: boolean;
    recolourSource: number[] | null;
    recolourDestination: number[] | null;
    retextureSource: number[] | null;
    retextureDestination: number[] | null;
    tintHue: number;
    tintSaturation: number;
    tintLuminance: number;
    tintWeight: number;
    member7370: boolean;
    modelSequenceId: number;
    objId: number;
    objCount: number;
    wearColours: boolean;
    particleSystem: ParticleSystem | null;
    npcCustomisation: NPCTypeCustomisation | undefined;
    modelOffsets: Float32Array;
    modelDirty: boolean;
    renderModel: ModelRT7 | null;
    member2603: Model | null;
    modelAnimation: AnimationWrapper | null;
    animationBlender: AnimationBlender;
    member7376: ModelRT7 | null;
    rawModel: Model | null;
    member7378: AnimationWrapper | null;
    member7379: number;

    constructor(...args: ComponentArgs) {
        super();
        this.resetDefaults();
        this.initComponent(...args);
    }

    resetDefaults() {
        this.modelType = ComponentModelType.MODEL;
        this.modelId = -1;
        this.modelExtraId = -1;
        this.modelAngles = new Float32Array(3);
        this.modelOrigin = new Float32Array(3);
        this.modelZoom = 100;
        this.modelWidth = 0;
        this.modelHeight = 0;
        this.orthographic = false;
        this.member7361 = false;
        this.recolourSource = null;
        this.recolourDestination = null;
        this.retextureSource = null;
        this.retextureDestination = null;
        this.tintHue = 0;
        this.tintSaturation = 0;
        this.tintLuminance = 0;
        this.tintWeight = 0;
        this.member7370 = false;
        this.modelSequenceId = -1;
        this.objId = -1;
        this.objCount = 0;
        this.wearColours = false;
        this.particleSystem = null;
        this.npcCustomisation = undefined;
        this.modelOffsets = new Float32Array(2);
        this.modelDirty = true;
        this.renderModel = null;
        this.member2603 = null;
        this.modelAnimation = null;
        this.particleSystem = null;
        this.animationBlender = new AnimationBlender();
        this.member7376 = null;
        this.rawModel = null;
        this.member7378 = null;
        this.member7379 = -1;
    }

    resetForReuse() {
        this.resetDefaults();
        this.clearComponent();
    }

    decodeSpecific(packet: Packet, g: number, h: number, e: number) {
        this.modelType = ComponentModelType.MODEL;
        this.modelId = packet.gSmart2or4null();
        const i = packet.g1();
        const k = (i & 1) === 1;
        this.member7370 = (i & 2) === 2;
        this.orthographic = (i & 4) === 4;
        this.member7361 = (i & 8) === 8;
        if (k) {
            this.modelOrigin[0] = packet.g2s();
            this.modelOrigin[1] = packet.g2s();
            this.modelAngles[0] = packet.g2();
            this.modelAngles[1] = packet.g2();
            this.modelAngles[2] = packet.g2();
            this.modelZoom = packet.g2();
        } else if (this.member7370) {
            this.modelOrigin[0] = packet.g2s();
            this.modelOrigin[1] = packet.g2s();
            this.modelOrigin[2] = packet.g2s();
            this.modelAngles[0] = packet.g2();
            this.modelAngles[1] = packet.g2();
            this.modelAngles[2] = packet.g2();
            this.modelZoom = packet.g2s();
        }
        this.modelSequenceId = packet.gSmart2or4null();
        if (h !== 0) {
            this.modelWidth = packet.g2();
        }
        if (e !== 0) {
            this.modelHeight = packet.g2();
        }
        return {
            colour$1: 0,
            alpha: 255
        };
    }

    setModelType(e: number) {
        if (this.modelType !== e) {
            this.invalidateModel();
            this.setRenderModel(null);
            this.modelType = e;
        }
    }

    getModelType() {
        return this.modelType;
    }

    setModelId(e: number) {
        if (this.modelId !== e) {
            this.invalidateModel();
            this.setRenderModel(null);
            this.modelId = e;
        }
    }

    getModelId() {
        return this.modelId;
    }

    setModelExtraId(e: number) {
        if (this.modelExtraId !== e) {
            this.invalidateModel();
            this.setRenderModel(null);
            this.modelExtraId = e;
        }
    }

    getModelExtraId() {
        return this.modelExtraId;
    }

    setModelAngles(e: Float32Array) {
        this.modelAngles = e;
    }

    getModelAngles() {
        return this.modelAngles;
    }

    getModelZoom() {
        return this.modelZoom;
    }

    setModelZoom(e: number) {
        this.modelZoom = e;
    }

    getModelOrigin() {
        return this.modelOrigin;
    }

    setModelOrigin(e: Float32Array) {
        this.modelOrigin = e;
    }

    getModelWidth() {
        return this.modelWidth;
    }

    setModelWidth(e: number) {
        this.modelWidth = e;
    }

    getModelHeight() {
        return this.modelHeight;
    }

    setModelHeight(e: number) {
        this.modelHeight = e;
    }

    isOrthographic() {
        return this.orthographic;
    }

    setOrthographic(e: boolean) {
        this.orthographic = e;
    }

    member7399() {
        return this.member7361;
    }

    setRecolour(h: number, e: number, g: number) {
        if (h >= a) {
            return;
        }
        if (this.recolourSource === null) {
            this.recolourSource = new Array(a);
            this.recolourDestination = new Array(a);
        }
        this.recolourSource[h] = e;
        this.recolourDestination[h] = g;
        this.invalidateModel();
    }

    setRetexture(g: number, e: number, h: number) {
        if (g >= d) {
            return;
        }
        if (this.retextureSource === null) {
            this.retextureSource = new Array(d);
            this.retextureDestination = new Array(d);
        }
        this.retextureSource[g] = e;
        this.retextureDestination[g] = h;
        this.invalidateModel();
    }

    getTintHue() {
        return this.tintHue;
    }

    setTintHue(e: number) {
        this.tintHue = e;
    }

    getTintSaturation() {
        return this.tintSaturation;
    }

    setTintSaturation(e: number) {
        this.tintSaturation = e;
    }

    getTintLuminance() {
        return this.tintLuminance;
    }

    setTintLuminance(e: number) {
        this.tintLuminance = e;
    }

    getTintWeight() {
        return this.tintWeight;
    }

    setTintWeight(e: number) {
        this.tintWeight = e;
    }

    member7410() {
        return this.member7370;
    }

    getNpcCustomisation() {
        return this.npcCustomisation;
    }

    setNpcCustomisation(e?: NPCTypeCustomisation) {
        if (this.npcCustomisation !== e) {
            this.invalidateModel();
            this.npcCustomisation = e;
        }
    }

    getObjId() {
        return this.objId;
    }

    setObjId(e: number) {
        if (this.objId !== e) {
            this.invalidateModel();
            this.setRenderModel(null);
            this.objId = e;
        }
    }

    getObjCount() {
        return this.objCount;
    }

    setObjCount(e: number) {
        if (this.objCount !== e) {
            this.invalidateModel();
            this.objCount = e;
        }
    }

    usesWearColours() {
        return this.wearColours;
    }

    setWearColours(e: boolean) {
        this.wearColours = e;
    }

    setModelSequence(e: number) {
        if (this.modelSequenceId !== e) {
            this.modelSequenceId = e;
            this.invalidateModel();
        }
    }

    getModelSequence() {
        return this.modelSequenceId;
    }

    getModelOffsets() {
        return this.modelOffsets;
    }

    setModelOffsets(e: Float32Array) {
        this.modelOffsets = e;
    }

    loadModel(h: number) {
        const file = this.getComponentList()
            .getResourceProvider()
            .getFile(Js5Archive.JS5_MODELS, h, 0, Js5FetchPriority.SHARED, Priority.HIGH);
        if (file === null || file === undefined) {
            return null;
        }
        const model = new Model(file);
        if (model.getModelVersion() < 13) {
            model.scaleByPowerOfTwo(2);
        }
        return model;
    }

    member7419(e: ModelRT7 | null | undefined) {
        if (e !== null && e !== undefined) {
            e.incRefCount();
        }
        if (this.member7376 !== null && this.member7376 !== undefined) {
            this.member7376.decRefCount();
        }
        this.member7376 = e;
    }

    setRenderModel(e: ModelRT7 | null | undefined) {
        if (e !== null && e !== undefined) {
            e.incRefCount();
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.decRefCount();
        }
        this.renderModel = e;
    }

    invalidateModel() {
        this.modelDirty = true;
        this.member7419(null);
        this.rawModel = null;
        this.member7378 = null;
    }

    member7420() {
        this.member7419(undefined);
        this.rawModel = this.member7378 = null;
    }

    updatePlayerModel(g: PlayerModel | undefined) {
        if (!this.modelDirty) {
            return true;
        }
        const configType = this.getComponentList().getVarTypeProvider().getConfigType(Js5ConfigGroup.OBJTYPE.groupId, this.objId);
        if (configType === null) {
            return false;
        }
        this.rawModel = configType.getCountModel(this.objCount, this.wearColours ? g : undefined);
        if (this.rawModel === null) {
            return false;
        }
        this.member7379 = configType.getCountObj(this.objCount).getID();
        return true;
    }

    member7424() {
        if (this.modelId === -1) {
            this.member7420();
            return true;
        }
        if (!this.modelDirty) {
            return true;
        }
        this.rawModel = this.loadModel(this.modelId);
        if (this.rawModel === null) {
            return false;
        }
        if (this.recolourSource !== null) {
            this.rawModel.recolourAll(this.recolourSource, this.recolourDestination);
        }
        if (this.retextureSource !== null) {
            this.rawModel.retextureAll(this.retextureSource, this.retextureDestination);
        }
        this.member7379 = this.modelId;
        return true;
    }

    member7425(h: typeof RT7Core, g: typeof AssetBuilder) {
        this.member7379 = this.modelId;
        const configType = this.getComponentList().getVarTypeProvider().getConfigType(Js5ConfigGroup.NPCTYPE.groupId, this.modelId);
        if (configType === null) {
            return false;
        }
        if (this.modelType === ComponentModelType.NPC_HEAD) {
            this.member7419(configType.getHeadModelRT7(h, this.npcCustomisation));
            if (this.member7376 === null) {
                return false;
            }
            if (this.modelDirty) {
                this.rawModel = configType.getHeadModel(this.npcCustomisation);
            }
        } else {
            this.member7419(configType.getBodyModelRT7(h, g, AssetPriority.member4291, this.npcCustomisation));
            if (this.member7376 === null) {
                return false;
            }
            if (this.modelDirty) {
                this.rawModel = configType.getBodyModel(h, g, AssetPriority.member4291, this.npcCustomisation);
            }
        }
        if (!this.modelDirty) {
            this.setRenderModel(this.member7376);
            this.member7419(null);
        }
        return true;
    }

    member7430(m: typeof RT7Core, k: PlayerEntity) {
        const e = k.member7019();
        if (e === null) {
            return false;
        }
        const g = e.getBodyModel();
        if (g === null) {
            return false;
        }
        const j = g.member2198();
        if (j !== this.member7379) {
            this.modelDirty = true;
            this.member7379 = j;
        }
        if (this.modelType === ComponentModelType.PLAYER_HEAD) {
            this.member7419(e.getHeadModelRT7(m));
            if (this.member7376 === null) {
                return false;
            }
            if (this.modelDirty) {
                this.rawModel = e.getHeadModel();
                if (this.rawModel === null) {
                    return false;
                }
            }
        } else if (this.modelType === ComponentModelType.PLAYER_BODY) {
            if (this.modelAnimation !== null) {
                e.member7431(this.modelAnimation);
            } else {
                e.member7432();
            }
            this.member7419(e.getBodyModelRT7(m));
            if (this.member7376 === null) {
                return false;
            }
            if (this.modelDirty) {
                this.rawModel = e.getBodyModel();
                if (this.rawModel === null) {
                    return false;
                }
            }
        } else {
            this.member7379 |= this.modelExtraId << 16;
            if (!this.modelDirty) {
                return true;
            }
            const n = this.modelId >>> 16,
                i = this.modelId & 65535,
                h = this.modelExtraId;
            c[0].member7353 = n;
            c[1].member7353 = i;
            c[2].member7353 = h;
            this.rawModel = e.getHeadModel(c);
            if (this.rawModel === null) {
                return false;
            }
        }
        if (!this.modelDirty) {
            this.setRenderModel(this.member7376);
            this.member7419(null);
        }
        return true;
    }

    member7433(g: PlayerModel) {
        if (!this.modelDirty) {
            return true;
        }
        const configType = this.getComponentList().getVarTypeProvider().getConfigType(Js5ConfigGroup.OBJTYPE.groupId, this.modelId);
        if (configType === null) {
            return false;
        }
        this.rawModel = configType.getCountModel(10, g);
        if (this.rawModel === null) {
            return false;
        }
        this.member7379 = configType.getCountObj(10).getID();
        return true;
    }

    member7434(e: typeof InventoryManager, g: PlayerModel) {
        if (!this.modelDirty) {
            return true;
        }
        const inventory = e.getInventory(this.modelId, false);
        if (inventory === null) {
            this.member7420();
            return true;
        }
        this.rawModel = inventory.getBodyModel(this.modelType === ComponentModelType.member7163, this.wearColours ? g : undefined);
        if (this.rawModel === null) {
            return false;
        }
        this.member7379 = this.modelId | ((this.modelType === ComponentModelType.member7163 ? 1 : 0) << 16);
        return true;
    }

    getModelRT7(rt7Core: typeof RT7Core, k: typeof AssetBuilder, e: typeof InventoryManager, j: PlayerEntity | undefined, i: number) {
        const h = j === undefined ? undefined : j.member7019();
        if (this.objId !== -1) {
            if (!this.updatePlayerModel(h)) {
                return this.renderModel;
            }
        } else {
            const modelKind = this.modelType;
            if (modelKind === ComponentModelType.MODEL) {
                if (!this.member7424()) {
                    return this.renderModel;
                }
            } else if (modelKind === ComponentModelType.NPC_HEAD || modelKind === ComponentModelType.member7160) {
                if (!this.member7425(rt7Core, k)) {
                    return this.renderModel;
                }
            } else if (
                modelKind === ComponentModelType.PLAYER_HEAD ||
                modelKind === ComponentModelType.PLAYER_BODY ||
                modelKind === ComponentModelType.PLAYER_HEAD_IGNORE_WORN
            ) {
                if (!this.member7430(rt7Core, j)) {
                    return this.renderModel;
                }
            } else if (modelKind === ComponentModelType.OBJECT) {
                if (!this.member7433(h)) {
                    return this.renderModel;
                }
            } else if (modelKind === ComponentModelType.member7162 || modelKind === ComponentModelType.member7163) {
                if (!this.member7434(e, h)) {
                    return this.renderModel;
                }
            } else {
                this.member7420();
                return undefined;
            }
        }
        if (this.modelDirty) {
            let g = false;
            if (this.rawModel !== undefined && this.rawModel !== null) {
                if (this.modelSequenceId !== -1 && !this.member7436(k, this.member7379, i)) {
                    return this.renderModel;
                }
                if (this.member7376 === null) {
                    this.member7419(new ModelRT7(this.rawModel, undefined, rt7Core));
                }
                if (this.member7376.getParticleEmitter() !== undefined) {
                    if (this.particleSystem === null) {
                        this.particleSystem = new ParticleSystem({
                            rt7Core: rt7Core
                        });
                    }
                } else {
                    g = true;
                }
            } else {
                g = true;
            }
            if (g && this.particleSystem !== null) {
                this.particleSystem.destroy();
                this.particleSystem = null;
            }
            this.modelDirty = false;
            this.setRenderModel(this.member7376);
            this.member2603 = this.rawModel;
            this.modelAnimation = this.member7378;
            this.member7419(null);
            this.rawModel = null;
            this.member7378 = null;
        }
        return this.renderModel;
    }

    member7436(h: typeof AssetBuilder, g: number, e: number) {
        if (this.member7378 === null) {
            this.member7378 = new AnimationWrapper({
                id: this.modelSequenceId,
                configProvider: this.getComponentList().getVarTypeProvider()
            });
        }
        if (this.rawModel === null || g === -1) {
            return false;
        } else {
            return this.member7378.build(this.getComponentList().getVarTypeProvider(), h, AssetPriority.member104, g, this.rawModel, e);
        }
    }

    member4335(e: number) {
        if (this.modelAnimation === null || !this.modelAnimation.isLoaded()) {
            return null;
        }
        if (this.modelAnimation.member1999()) {
            this.modelAnimation.member4277(e);
        }
        this.modelAnimation.update(e);
        this.modelAnimation.member1998(this.animationBlender, false);
        return this.animationBlender;
    }

    member4336(g: Float32Array, e: ViewTransforms) {
        if (this.particleSystem === null || this.renderModel === null || this.renderModel === undefined) {
            return;
        }
        if (this.modelAnimation !== null) {
            this.modelAnimation.member1998(this.animationBlender, false);
            this.renderModel.member2128(this.particleSystem, g, this.animationBlender);
        } else {
            this.renderModel.member2128(this.particleSystem, g, null);
        }
        this.particleSystem.mainDraw(e);
    }

    member7437(e: number) {
        if (this.modelAnimation !== null) {
            this.modelAnimation.member4277(e);
        }
    }

    destroy() {
        this.setRenderModel(null);
        this.member7419(null);
    }
}
