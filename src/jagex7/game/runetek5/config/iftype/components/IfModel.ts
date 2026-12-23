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
    member2146: number;
    member7354: number;
    member7355: number;
    member7356: Float32Array;
    member7357: Float32Array;
    member7358: number;
    member7359: number;
    member4461: number;
    member7360: boolean;
    member7361: boolean;
    member7362: number[] | null;
    member7363: number[] | null;
    member7364: number[] | null;
    member7365: number[] | null;
    member7366: number;
    member7367: number;
    member7368: number;
    member7369: number;
    member7370: boolean;
    member7371: number;
    member6896: number;
    member6897: number;
    member6899: boolean;
    member3405: ParticleSystem | null;
    member7372: NPCTypeCustomisation | undefined;
    member7373: Float32Array;
    member7374: boolean;
    member2375: ModelRT7 | null;
    member2603: Model | null;
    member7375: AnimationWrapper | null;
    member1728: AnimationBlender;
    member7376: ModelRT7 | null;
    member7377: Model | null;
    member7378: AnimationWrapper | null;
    member7379: number;

    constructor(...args: ComponentArgs) {
        super();
        this.member6885();
        this.initComponent(...args);
    }

    member6885() {
        this.member2146 = ComponentModelType.MODEL;
        this.member7354 = -1;
        this.member7355 = -1;
        this.member7356 = new Float32Array(3);
        this.member7357 = new Float32Array(3);
        this.member7358 = 100;
        this.member7359 = 0;
        this.member4461 = 0;
        this.member7360 = false;
        this.member7361 = false;
        this.member7362 = null;
        this.member7363 = null;
        this.member7364 = null;
        this.member7365 = null;
        this.member7366 = 0;
        this.member7367 = 0;
        this.member7368 = 0;
        this.member7369 = 0;
        this.member7370 = false;
        this.member7371 = -1;
        this.member6896 = -1;
        this.member6897 = 0;
        this.member6899 = false;
        this.member3405 = null;
        this.member7372 = undefined;
        this.member7373 = new Float32Array(2);
        this.member7374 = true;
        this.member2375 = null;
        this.member2603 = null;
        this.member7375 = null;
        this.member3405 = null;
        this.member1728 = new AnimationBlender();
        this.member7376 = null;
        this.member7377 = null;
        this.member7378 = null;
        this.member7379 = -1;
    }

    member6909() {
        this.member6885();
        this.clearComponent();
    }

    decodeSpecific(packet: Packet, g: number, h: number, e: number) {
        this.member2146 = ComponentModelType.MODEL;
        this.member7354 = packet.gSmart2or4null();
        const i = packet.g1();
        const k = (i & 1) === 1;
        this.member7370 = (i & 2) === 2;
        this.member7360 = (i & 4) === 4;
        this.member7361 = (i & 8) === 8;
        if (k) {
            this.member7357[0] = packet.g2s();
            this.member7357[1] = packet.g2s();
            this.member7356[0] = packet.g2();
            this.member7356[1] = packet.g2();
            this.member7356[2] = packet.g2();
            this.member7358 = packet.g2();
        } else if (this.member7370) {
            this.member7357[0] = packet.g2s();
            this.member7357[1] = packet.g2s();
            this.member7357[2] = packet.g2s();
            this.member7356[0] = packet.g2();
            this.member7356[1] = packet.g2();
            this.member7356[2] = packet.g2();
            this.member7358 = packet.g2s();
        }
        this.member7371 = packet.gSmart2or4null();
        if (h !== 0) {
            this.member7359 = packet.g2();
        }
        if (e !== 0) {
            this.member4461 = packet.g2();
        }
        return {
            colour$1: 0,
            alpha: 255
        };
    }

    member7380(e: number) {
        if (this.member2146 !== e) {
            this.member7381();
            this.member7382(null);
            this.member2146 = e;
        }
    }

    member1886() {
        return this.member2146;
    }

    member7383(e: number) {
        if (this.member7354 !== e) {
            this.member7381();
            this.member7382(null);
            this.member7354 = e;
        }
    }

    member7384() {
        return this.member7354;
    }

    member7385(e: number) {
        if (this.member7355 !== e) {
            this.member7381();
            this.member7382(null);
            this.member7355 = e;
        }
    }

    member7386() {
        return this.member7355;
    }

    member7387(e: Float32Array) {
        this.member7356 = e;
    }

    member7388() {
        return this.member7356;
    }

    member7389() {
        return this.member7358;
    }

    member7390(e: number) {
        this.member7358 = e;
    }

    member7391() {
        return this.member7357;
    }

    member7392(e: Float32Array) {
        this.member7357 = e;
    }

    member7393() {
        return this.member7359;
    }

    member7394(e: number) {
        this.member7359 = e;
    }

    member7395() {
        return this.member4461;
    }

    member7396(e: number) {
        this.member4461 = e;
    }

    member7397() {
        return this.member7360;
    }

    member7398(e: boolean) {
        this.member7360 = e;
    }

    member7399() {
        return this.member7361;
    }

    member7400(h: number, e: number, g: number) {
        if (h >= a) {
            return;
        }
        if (this.member7362 === null) {
            this.member7362 = new Array(a);
            this.member7363 = new Array(a);
        }
        this.member7362[h] = e;
        this.member7363[h] = g;
        this.member7381();
    }

    member7401(g: number, e: number, h: number) {
        if (g >= d) {
            return;
        }
        if (this.member7364 === null) {
            this.member7364 = new Array(d);
            this.member7365 = new Array(d);
        }
        this.member7364[g] = e;
        this.member7365[g] = h;
        this.member7381();
    }

    member7402() {
        return this.member7366;
    }

    member7403(e: number) {
        this.member7366 = e;
    }

    member7404() {
        return this.member7367;
    }

    member7405(e: number) {
        this.member7367 = e;
    }

    member7406() {
        return this.member7368;
    }

    member7407(e: number) {
        this.member7368 = e;
    }

    member7408() {
        return this.member7369;
    }

    member7409(e: number) {
        this.member7369 = e;
    }

    member7410() {
        return this.member7370;
    }

    member7411() {
        return this.member7372;
    }

    member7412(e?: NPCTypeCustomisation) {
        if (this.member7372 !== e) {
            this.member7381();
            this.member7372 = e;
        }
    }

    getObjId() {
        return this.member6896;
    }

    member6926(e: number) {
        if (this.member6896 !== e) {
            this.member7381();
            this.member7382(null);
            this.member6896 = e;
        }
    }

    getObjCount() {
        return this.member6897;
    }

    member6928(e: number) {
        if (this.member6897 !== e) {
            this.member7381();
            this.member6897 = e;
        }
    }

    member6931() {
        return this.member6899;
    }

    member6932(e: boolean) {
        this.member6899 = e;
    }

    member7413(e: number) {
        if (this.member7371 !== e) {
            this.member7371 = e;
            this.member7381();
        }
    }

    member7414() {
        return this.member7371;
    }

    member7415() {
        return this.member7373;
    }

    member7416(e: Float32Array) {
        this.member7373 = e;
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

    member7382(e: ModelRT7 | null | undefined) {
        if (e !== null && e !== undefined) {
            e.incRefCount();
        }
        if (this.member2375 !== null && this.member2375 !== undefined) {
            this.member2375.decRefCount();
        }
        this.member2375 = e;
    }

    member7381() {
        this.member7374 = true;
        this.member7419(null);
        this.member7377 = null;
        this.member7378 = null;
    }

    member7420() {
        this.member7419(undefined);
        this.member7377 = this.member7378 = null;
    }

    member7421(g: PlayerModel | undefined) {
        if (!this.member7374) {
            return true;
        }
        const configType = this.getComponentList().getVarTypeProvider().getConfigType(Js5ConfigGroup.OBJTYPE.groupId, this.member6896);
        if (configType === null) {
            return false;
        }
        this.member7377 = configType.getCountModel(this.member6897, this.member6899 ? g : undefined);
        if (this.member7377 === null) {
            return false;
        }
        this.member7379 = configType.getCountObj(this.member6897).getID();
        return true;
    }

    member7424() {
        if (this.member7354 === -1) {
            this.member7420();
            return true;
        }
        if (!this.member7374) {
            return true;
        }
        this.member7377 = this.loadModel(this.member7354);
        if (this.member7377 === null) {
            return false;
        }
        if (this.member7362 !== null) {
            this.member7377.recolourAll(this.member7362, this.member7363);
        }
        if (this.member7364 !== null) {
            this.member7377.retextureAll(this.member7364, this.member7365);
        }
        this.member7379 = this.member7354;
        return true;
    }

    member7425(h: typeof RT7Core, g: typeof AssetBuilder) {
        this.member7379 = this.member7354;
        const configType = this.getComponentList().getVarTypeProvider().getConfigType(Js5ConfigGroup.NPCTYPE.groupId, this.member7354);
        if (configType === null) {
            return false;
        }
        if (this.member2146 === ComponentModelType.NPC_HEAD) {
            this.member7419(configType.getHeadModelRT7(h, this.member7372));
            if (this.member7376 === null) {
                return false;
            }
            if (this.member7374) {
                this.member7377 = configType.getHeadModel(this.member7372);
            }
        } else {
            this.member7419(configType.getBodyModelRT7(h, g, AssetPriority.member4291, this.member7372));
            if (this.member7376 === null) {
                return false;
            }
            if (this.member7374) {
                this.member7377 = configType.getBodyModel(h, g, AssetPriority.member4291, this.member7372);
            }
        }
        if (!this.member7374) {
            this.member7382(this.member7376);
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
            this.member7374 = true;
            this.member7379 = j;
        }
        if (this.member2146 === ComponentModelType.PLAYER_HEAD) {
            this.member7419(e.getHeadModelRT7(m));
            if (this.member7376 === null) {
                return false;
            }
            if (this.member7374) {
                this.member7377 = e.getHeadModel();
                if (this.member7377 === null) {
                    return false;
                }
            }
        } else if (this.member2146 === ComponentModelType.PLAYER_BODY) {
            if (this.member7375 !== null) {
                e.member7431(this.member7375);
            } else {
                e.member7432();
            }
            this.member7419(e.getBodyModelRT7(m));
            if (this.member7376 === null) {
                return false;
            }
            if (this.member7374) {
                this.member7377 = e.getBodyModel();
                if (this.member7377 === null) {
                    return false;
                }
            }
        } else {
            this.member7379 |= this.member7355 << 16;
            if (!this.member7374) {
                return true;
            }
            const n = this.member7354 >>> 16,
                i = this.member7354 & 65535,
                h = this.member7355;
            c[0].member7353 = n;
            c[1].member7353 = i;
            c[2].member7353 = h;
            this.member7377 = e.getHeadModel(c);
            if (this.member7377 === null) {
                return false;
            }
        }
        if (!this.member7374) {
            this.member7382(this.member7376);
            this.member7419(null);
        }
        return true;
    }

    member7433(g: PlayerModel) {
        if (!this.member7374) {
            return true;
        }
        const configType = this.getComponentList().getVarTypeProvider().getConfigType(Js5ConfigGroup.OBJTYPE.groupId, this.member7354);
        if (configType === null) {
            return false;
        }
        this.member7377 = configType.getCountModel(10, g);
        if (this.member7377 === null) {
            return false;
        }
        this.member7379 = configType.getCountObj(10).getID();
        return true;
    }

    member7434(e: typeof InventoryManager, g: PlayerModel) {
        if (!this.member7374) {
            return true;
        }
        const inventory = e.getInventory(this.member7354, false);
        if (inventory === null) {
            this.member7420();
            return true;
        }
        this.member7377 = inventory.getBodyModel(this.member2146 === ComponentModelType.member7163, this.member6899 ? g : undefined);
        if (this.member7377 === null) {
            return false;
        }
        this.member7379 = this.member7354 | ((this.member2146 === ComponentModelType.member7163 ? 1 : 0) << 16);
        return true;
    }

    getModelRT7(rt7Core: typeof RT7Core, k: typeof AssetBuilder, e: typeof InventoryManager, j: PlayerEntity | undefined, i: number) {
        const h = j === undefined ? undefined : j.member7019();
        if (this.member6896 !== -1) {
            if (!this.member7421(h)) {
                return this.member2375;
            }
        } else {
            const modelKind = this.member2146;
            if (modelKind === ComponentModelType.MODEL) {
                if (!this.member7424()) {
                    return this.member2375;
                }
            } else if (modelKind === ComponentModelType.NPC_HEAD || modelKind === ComponentModelType.member7160) {
                if (!this.member7425(rt7Core, k)) {
                    return this.member2375;
                }
            } else if (
                modelKind === ComponentModelType.PLAYER_HEAD ||
                modelKind === ComponentModelType.PLAYER_BODY ||
                modelKind === ComponentModelType.PLAYER_HEAD_IGNORE_WORN
            ) {
                if (!this.member7430(rt7Core, j)) {
                    return this.member2375;
                }
            } else if (modelKind === ComponentModelType.OBJECT) {
                if (!this.member7433(h)) {
                    return this.member2375;
                }
            } else if (modelKind === ComponentModelType.member7162 || modelKind === ComponentModelType.member7163) {
                if (!this.member7434(e, h)) {
                    return this.member2375;
                }
            } else {
                this.member7420();
                return undefined;
            }
        }
        if (this.member7374) {
            let g = false;
            if (this.member7377 !== undefined && this.member7377 !== null) {
                if (this.member7371 !== -1 && !this.member7436(k, this.member7379, i)) {
                    return this.member2375;
                }
                if (this.member7376 === null) {
                    this.member7419(new ModelRT7(this.member7377, undefined, rt7Core));
                }
                if (this.member7376.member2101() !== undefined) {
                    if (this.member3405 === null) {
                        this.member3405 = new ParticleSystem({
                            rt7Core: rt7Core
                        });
                    }
                } else {
                    g = true;
                }
            } else {
                g = true;
            }
            if (g && this.member3405 !== null) {
                this.member3405.destroy();
                this.member3405 = null;
            }
            this.member7374 = false;
            this.member7382(this.member7376);
            this.member2603 = this.member7377;
            this.member7375 = this.member7378;
            this.member7419(null);
            this.member7377 = null;
            this.member7378 = null;
        }
        return this.member2375;
    }

    member7436(h: typeof AssetBuilder, g: number, e: number) {
        if (this.member7378 === null) {
            this.member7378 = new AnimationWrapper({
                id: this.member7371,
                configProvider: this.getComponentList().getVarTypeProvider()
            });
        }
        if (this.member7377 === null || g === -1) {
            return false;
        } else {
            return this.member7378.build(this.getComponentList().getVarTypeProvider(), h, AssetPriority.member104, g, this.member7377, e);
        }
    }

    member4335(e: number) {
        if (this.member7375 === null || !this.member7375.isLoaded()) {
            return null;
        }
        if (this.member7375.member1999()) {
            this.member7375.member4277(e);
        }
        this.member7375.update(e);
        this.member7375.member1998(this.member1728, false);
        return this.member1728;
    }

    member4336(g: Float32Array, e: ViewTransforms) {
        if (this.member3405 === null || this.member2375 === null || this.member2375 === undefined) {
            return;
        }
        if (this.member7375 !== null) {
            this.member7375.member1998(this.member1728, false);
            this.member2375.member2128(this.member3405, g, this.member1728);
        } else {
            this.member2375.member2128(this.member3405, g, null);
        }
        this.member3405.mainDraw(e);
    }

    member7437(e: number) {
        if (this.member7375 !== null) {
            this.member7375.member4277(e);
        }
    }

    destroy() {
        this.member7382(null);
        this.member7419(null);
    }
}
