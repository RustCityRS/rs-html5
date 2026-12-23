// 858 bootstrap.bwa (module 479)
import type { IDKType } from '../config/idktype/IDKType';
import type { ObjType } from '../config/objtype/ObjType';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { GraphicsDefaults } from '../config/defaults/GraphicsDefaults';
import type { ObjTypeCustomisation } from '../config/objtype/ObjTypeCustomisation';
import type { AnimationWrapper } from '../animation/AnimationWrapper';
import type { WearposDefaults } from '../config/defaults/WearposDefaults';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { PlayerGender } from './PlayerGender';
import { PlayerModelCache, type PlayerEquipment, type PlayerModelSettings } from './PlayerModelCache';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5ConfigGroup } from '../config/Js5ConfigGroup';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { Model } from '../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';

const a = -1;

export class PlayerModel {
    private readonly configProvider: typeof ConfigProvider;
    private readonly assetBuilder: typeof AssetBuilder;
    private readonly graphicsDefaults: GraphicsDefaults;

    private wearposDefaults: WearposDefaults;
    private equipment: (PlayerEquipment | undefined)[] | null = null;
    private customisations: (ObjTypeCustomisation | undefined)[] | undefined;
    private colours: number[] | null = null;
    private textures: number[] | null = null;
    private gender: number;
    private npcId: number = -1;
    private changed: boolean = false;
    private H: PlayerEquipment | undefined | -1;
    private g: ObjTypeCustomisation | undefined | -1;
    private y: PlayerEquipment | undefined | -1;
    private Q: ObjTypeCustomisation | undefined | -1;

    private readonly bodySlots: number[] = [8, 11, 4, 6, 9, 7, 10, 0];
    private readonly bodyCache: PlayerModelCache;
    private readonly headCache: PlayerModelCache;
    private readonly lruCache: LRUCache<ModelRT7>;

    private model: Model | null = null;
    private modelRT7: ModelRT7 | null = null;
    private headModel: Model | null = null;
    private headModelRT7: ModelRT7 | null = null;

    constructor(client: {
        js5ResourceProvider: typeof Js5ResourceProvider;
        configProvider: typeof ConfigProvider;
        assetBuilder: typeof AssetBuilder;
        member7794: GraphicsDefaults;
    }) {
        this.gender = PlayerGender.member7780;
        this.H = a;
        this.g = a;
        this.y = a;
        this.Q = a;
        this.bodyCache = new PlayerModelCache();
        this.headCache = new PlayerModelCache();
        this.lruCache = new LRUCache<ModelRT7>({
            cacheSize: 100,
            cacheAddListener(aa) {
                aa.incRefCount();
            },
            cacheRemoveListener(aa) {
                aa.decRefCount();
            }
        });
        this.configProvider = client.configProvider;
        this.assetBuilder = client.assetBuilder;
        this.graphicsDefaults = client.member7794;
    }

    getNpcId() {
        return this.npcId;
    }

    member7793(aa: boolean) {
        if (!this.changed || !aa) {
            return this.changed;
        }
        this.changed = false;
        return true;
    }

    member7795(
        af: WearposDefaults,
        ae: (PlayerEquipment | undefined)[],
        ad: (ObjTypeCustomisation | undefined)[],
        ab: number[],
        ag: number[],
        ac: boolean,
        aa: number
    ) {
        this.wearposDefaults = af;
        this.equipment = ae;
        this.customisations = ad;
        this.colours = ab;
        this.textures = ag;
        this.gender = ac ? PlayerGender.FEMALE : PlayerGender.MALE;
        this.npcId = aa;
        this.H = a;
        this.g = a;
        this.y = a;
        this.Q = a;
        this.K();
        this.I();
    }

    member7796(aa: number, ab: number) {
        const ac = this.bodySlots[aa];
        if (
            this.equipment[ac] !== undefined &&
            this.equipment[ac].member7353 !== undefined &&
            this.equipment[ac].member7790 === undefined &&
            this.equipment[ac].member7353 === ab
        ) {
            return;
        }
        this.equipment[ac] = {
            member7353: ab
        };
        this.K();
        return true;
    }

    member7797(aa: number, ab: number) {
        if (this.colours[aa] === ab) {
            return;
        }
        this.colours[aa] = ab;
        this.K();
        this.I();
    }

    member7798(aa: number, ab: number) {
        if (this.textures[aa] === ab) {
            return;
        }
        this.textures[aa] = ab;
        this.K();
        this.I();
    }

    member7799(aa: number) {
        this.gender = aa;
        this.K();
    }

    getGender() {
        return this.gender;
    }

    member7801(ab: number, aa: number) {
        if (aa === -1 && this.equipment[ab] === undefined) {
            return;
        }
        if (
            this.equipment[ab] !== undefined &&
            this.equipment[ab].member7790 !== undefined &&
            this.equipment[ab].member7353 === undefined &&
            this.equipment[ab].member7790 === aa
        ) {
            return;
        }
        if (aa === -1) {
            this.equipment[ab] = undefined;
        } else {
            this.equipment[ab] = {
                member7790: aa
            };
        }
        this.K();
    }

    getBodyModel(af?: typeof RT7Core) {
        let ab: IDKType | null;
        let aa: ObjType | null;
        let ah: ObjTypeCustomisation | undefined;

        if (this.npcId !== -1) {
            const configType = this.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, this.npcId);
            if (configType === null) {
                return null;
            }
            return configType.getBodyModel(af, this.assetBuilder, AssetPriority.member4282, undefined);
        }
        if (this.model !== null) {
            return this.model;
        }
        if (this.restoreBodyModel() && this.model !== null) {
            return this.model;
        }
        let ad = true;
        for (let ae = 0; ae < this.equipment.length; ae++) {
            if (this.equipment[ae] === undefined) {
                continue;
            } else if (this.equipment[ae].member7353 !== undefined) {
                ab = this.configProvider.getConfigType(Js5ConfigGroup.IDKTYPE.groupId, this.equipment[ae].member7353);
                if (ab === null) {
                    ad = false;
                } else if (!ab.isBodyModelReady()) {
                    ad = false;
                }
            } else if (this.equipment[ae].member7790 !== undefined) {
                aa = this.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, this.equipment[ae].member7790);

                if (this.customisations !== undefined) {
                    ah = this.customisations[ae];
                }
                if (aa === null) {
                    ad = false;
                } else if (!aa.isBodyModelReady(this.gender === PlayerGender.FEMALE, ah)) {
                    ad = false;
                }
            }
        }
        if (!ad) {
            return null;
        }
        const ag = new Array<Model | null | undefined>(this.equipment.length);
        for (let ae = 0; ae < this.equipment.length; ae++) {
            if (this.equipment[ae] === undefined) {
                continue;
            } else if (this.equipment[ae].member7353 !== undefined) {
                ab = this.configProvider.getConfigType(Js5ConfigGroup.IDKTYPE.groupId, this.equipment[ae].member7353);
                ag[ae] = ab.getBodyModel();
            } else if (this.equipment[ae].member7790 !== undefined) {
                aa = this.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, this.equipment[ae].member7790);

                if (this.customisations !== undefined) {
                    ah = this.customisations[ae];
                }
                ag[ae] = aa.getBodyModel(this.gender === PlayerGender.FEMALE, ah);
            }
        }
        this.model = new Model(undefined, ag);
        this.applyRecolours(this.model);
        this.applyRetextures(this.model);
        this.model.applyAmbient(64);
        return this.model;
    }

    getBodyModelRT7(ab: typeof RT7Core) {
        if (this.npcId !== -1) {
            const configType = this.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, this.npcId);
            if (configType === null) {
                return null;
            }
            return configType.getBodyModelRT7(ab, this.assetBuilder, AssetPriority.member4282, undefined);
        }
        if (this.modelRT7 !== null) {
            return this.modelRT7;
        }
        if (this.restoreBodyModel() && this.modelRT7 !== null) {
            return this.modelRT7;
        }
        this.getBodyModel();
        if (this.model === null) {
            return null;
        }
        if (this.model === undefined) {
            return undefined;
        }
        this.modelRT7 = new ModelRT7(this.model, undefined, ab);
        if (this.modelRT7 !== null && this.model !== null) {
            this.bodyCache.member7783(this.modelRT7, this.model, this.snapshot());
        }
        this.changed = true;
        return this.modelRT7;
    }

    getHeadModel(aa?: (PlayerEquipment | undefined)[]) {
        let ae: IDKType | null;
        let ad: ObjType | null;
        let ah: ObjTypeCustomisation | undefined;

        if (this.npcId !== -1) {
            const configType = this.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, this.npcId);
            if (configType === null) {
                return null;
            }
            return configType.getHeadModel(undefined);
        }
        if (this.headModel !== null) {
            return this.headModel;
        }
        if (this.restoreHeadModel() && this.headModel !== null) {
            return this.headModel;
        }
        let aj = aa;
        if (aj === undefined) {
            aj = this.equipment;
        }
        let ai = true;
        for (let ac = 0; ac < aj.length; ac++) {
            if (aj[ac] === undefined) {
                continue;
            } else if (aj[ac].member7353 !== undefined) {
                ae = this.configProvider.getConfigType(Js5ConfigGroup.IDKTYPE.groupId, aj[ac].member7353);
                if (ae === null) {
                    ai = false;
                } else if (!ae.isHeadModelReady()) {
                    ai = false;
                }
            } else if (aj[ac].member7790 !== undefined) {
                ad = this.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, aj[ac].member7790);

                if (aa === undefined && this.customisations !== undefined) {
                    ah = this.customisations[ac];
                }
                if (ad === null) {
                    ai = false;
                } else if (!ad.isHeadModelReady(this.gender === PlayerGender.FEMALE, ah)) {
                    ai = false;
                }
            }
        }
        if (!ai) {
            return null;
        }
        const ag = new Array<Model | null | undefined>(aj.length);
        for (let ac = 0; ac < aj.length; ac++) {
            if (aj[ac] === undefined) {
                continue;
            } else if (aj[ac].member7353 !== undefined) {
                ae = this.configProvider.getConfigType(Js5ConfigGroup.IDKTYPE.groupId, aj[ac].member7353);
                ag[ac] = ae.getHeadModel();
            } else if (aj[ac].member7790 !== undefined) {
                ad = this.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, aj[ac].member7790);

                if (aa === undefined && this.customisations !== undefined) {
                    ah = this.customisations[ac];
                }
                ag[ac] = ad.getHeadModel(this.gender === PlayerGender.FEMALE, ah);
            }
        }
        const ab = new Model(undefined, ag);
        this.applyRecolours(ab);
        this.applyRetextures(this.model);
        ab.applyAmbient(64);
        if (aa === undefined) {
            this.headModel = ab;
        }
        return ab;
    }

    getHeadModelRT7(ab: typeof RT7Core) {
        if (this.npcId !== -1) {
            const configType = this.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, this.npcId);
            if (configType === null) {
                return null;
            }
            return configType.getHeadModelRT7(ab, undefined);
        }
        if (this.headModelRT7 !== null) {
            return this.headModelRT7;
        }
        if (this.restoreHeadModel() && this.headModelRT7 !== null) {
            return this.headModelRT7;
        }
        this.getHeadModel();
        if (this.headModel === null) {
            return null;
        }
        if (this.headModel === undefined) {
            return undefined;
        }
        this.headModelRT7 = new ModelRT7(this.headModel, undefined, ab);
        if (this.headModelRT7 !== null && this.headModel !== null) {
            this.headCache.member7783(this.headModelRT7, this.headModel, this.snapshot());
        }
        return this.headModelRT7;
    }

    applyRecolours(ae: Model) {
        const ab = this.graphicsDefaults.playerRecolSource;
        const ad = this.graphicsDefaults.playerRecolDest;
        for (let ac = 0; ac < 10; ac++) {
            for (let aa = 0; aa < ab[ac].length; aa++) {
                if (this.colours[ac] < ad[ac][aa].length) {
                    ae.recolour(ab[ac][aa], ad[ac][aa][this.colours[ac]]);
                }
            }
        }
    }

    applyRetextures(ab: Model) {
        const ae = this.graphicsDefaults.playerRematSource;
        const ad = this.graphicsDefaults.playerRematDest;
        for (let ac = 0; ac < 10; ac++) {
            for (let aa = 0; aa < ae[ac].length; aa++) {
                if (this.textures[ac] < ad[ac][aa].length) {
                    ab.retexture(ae[ac][aa], ad[ac][aa][this.textures[ac]]);
                }
            }
        }
    }

    member7431(aa: AnimationWrapper | null) {
        if (aa === null) {
            return;
        }
        aa.member4270(this.configProvider);
        const ab = aa.getSequenceType();
        if (ab === null) {
            return;
        }
        if (ab.getMainHand() !== -1) {
            this.C(ab.getMainHand(), true);
        } else {
            this.J(true);
        }
        if (ab.getOffHand() !== -1) {
            this.C(ab.getOffHand(), false);
        } else {
            this.J(false);
        }
    }

    member7432() {
        this.J(true);
        this.J(false);
    }

    destroy() {
        this.bodyCache.destroy();
        this.headCache.destroy();
        this.lruCache.reset();
    }

    getCachedObjModel(aa: number) {
        return this.lruCache.find(aa);
    }

    cacheObjModel(aa: number, ab: ModelRT7) {
        this.lruCache.put(ab, 1, aa);
    }

    private K() {
        this.modelRT7 = this.model = null;
        this.headModelRT7 = this.headModel = null;
        this.changed = true;
    }

    private I() {
        this.lruCache.reset();
    }

    private restoreBodyModel() {
        const aa = this.bodyCache.member7784(this.snapshot());
        if (aa === null) {
            return false;
        }
        this.model = aa.member2603;
        this.modelRT7 = aa.renderModel;
        return true;
    }

    private restoreHeadModel() {
        const aa = this.headCache.member7784(this.snapshot());
        if (aa === null) {
            return false;
        }
        this.headModel = aa.member2603;
        this.headModelRT7 = aa.renderModel;
        return true;
    }

    private C(af: number, ac: boolean) {
        if (af < 0) {
            return false;
        }
        let ae = false;
        let ad: number;
        let ab: number[] | null;
        if (ac) {
            ad = this.wearposDefaults.replaceHeldLeftWearPos;
            ab = this.wearposDefaults.replaceHeldLeftResetWearPos;
        } else {
            ad = this.wearposDefaults.replaceHeldRightWearPos;
            ab = this.wearposDefaults.replaceHeldRightResetWearPos;
        }
        if (ad === -1) {
            return false;
        }
        if (ac) {
            if (this.H === a) {
                this.H = this.equipment[ad];
                this.g = this.customisations[ad];
            }
        } else if (this.y === a) {
            this.y = this.equipment[ad];
            this.Q = this.customisations[ad];
        }
        if (af === 65535) {
            if (this.equipment[ad] !== undefined) {
                ae = true;
            }
            this.equipment[ad] = undefined;
        } else {
            if (this.equipment[ad] === undefined || this.equipment[ad].member7790 !== af || this.customisations[ad] !== undefined) {
                ae = true;
            }
            this.equipment[ad] = {
                member7790: af
            };
        }
        this.customisations[ad] = undefined;
        if (ab !== null && ab.length > 0) {
            for (let aa = 0; aa < ab.length; aa++) {
                if (this.equipment[ab[aa]] !== undefined) {
                    ae = true;
                }
                this.equipment[ab[aa]] = undefined;
            }
        }
        if (ae) {
            this.K();
        }
        return ae;
    }

    private J(aa: boolean) {
        let ac = false;
        let ab: number;
        if (aa) {
            if (this.H === a) {
                return false;
            }
            ab = this.wearposDefaults.replaceHeldLeftWearPos;
            if (this.equipment[ab] !== this.H || this.g !== a) {
                if (this.equipment[ab] !== this.H) {
                    this.equipment[ab] = this.H;
                }
                if (this.g !== a) {
                    this.customisations[ab] = this.g;
                }
                this.H = a;
                this.g = a;
                ac = true;
            }
        } else {
            if (this.y === a) {
                return false;
            }
            ab = this.wearposDefaults.replaceHeldRightWearPos;
            if (this.equipment[ab] !== this.y || this.Q !== a) {
                if (this.equipment[ab] !== this.y) {
                    this.equipment[ab] = this.y;
                }
                if (this.Q !== a) {
                    this.customisations[ab] = this.Q;
                }
                this.y = a;
                this.Q = a;
                ac = true;
            }
        }
        if (ac) {
            this.K();
        }
        return ac;
    }

    private snapshot(): PlayerModelSettings {
        const ab = new Array<PlayerEquipment | undefined>(this.equipment.length);
        for (let aa = 0; aa < this.equipment.length; aa++) {
            if (this.equipment[aa] !== undefined) {
                if (this.equipment[aa].member7790 !== undefined && this.equipment[aa].member7790 !== -1) {
                    ab[aa] = {
                        member7790: this.equipment[aa].member7790
                    };
                } else if (this.equipment[aa].member7353 !== undefined && this.equipment[aa].member7353 !== -1) {
                    ab[aa] = {
                        member7353: this.equipment[aa].member7353
                    };
                }
            }
        }
        return {
            gender: this.gender,
            equipment: ab,
            customisations: this.customisations.slice(0),
            colours: this.colours.slice(0),
            textures: this.textures.slice(0)
        };
    }
}
