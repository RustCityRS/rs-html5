import type { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Language } from '../../../../constants/Language';
import type { ModeGame } from '../../../../constants/ModeGame';
import type { Model } from '../../../../graphics/runetek5/model/Model';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { DerivedObjType } from './DerivedObjType';
import { ObjType } from './ObjType';

// 858 obf: bootstrap.zi
export class ObjTypeList {
    // 858 obf: bootstrap.zi._lvm
    readonly DISCARD_BOUGHT: string | undefined;
    // 858 obf: bootstrap.zi._lvn
    readonly DISCARD_LENT: string | undefined;
    // 858 obf: bootstrap.zi._lvp
    readonly DROP: string | undefined;
    readonly #method_6679: () => void;
    readonly #field_5: Language | null;
    #field_6: boolean;
    readonly #field_7: typeof Js5ResourceProvider;
    readonly #field_8: number;
    readonly #field_9: typeof ConfigProvider;
    readonly #field_10;
    readonly #field_11;
    readonly #field_12;
    #field_13: { id: number; name: string; getStockMarket: boolean }[] | undefined;
    #field_15 = 0;
    #field_16 = 0;
    readonly #field_17: (string | null)[];
    readonly #field_18: (string | null)[];

    // 858 obf: bootstrap.zi.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._qj
        modeGame: ModeGame | null | undefined;
        // 858 obf: bootstrap._qk
        field_1079: Language | null | undefined;
        // 858 obf: bootstrap._lvq
        field_2224: boolean;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
    }) {
        if (arg0.modeGame === undefined || arg0.field_1079 === undefined || arg0.field_2224 === undefined || arg0.js5ResourceProvider === null || arg0.configProvider === undefined) {
            throw new Error('1320 ');
        }

        this.#field_10 = new LRUCache<ObjType>({ cacheSize: 64 });
        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 1e3,

            // 858 obf: bootstrap.zi._qg
            cacheAddListener(arg0: ModelRT7): void {
                arg0.incRefCount();
            },

            // 858 obf: bootstrap.zi._qh
            cacheRemoveListener(arg0: ModelRT7): void {
                arg0.decRefCount();
            }
        });
        this.#field_12 = new LRUCache<Model>({ cacheSize: 1e3 });
        this.#method_6679 = (): void => {
            this.#field_13 = undefined;
            this.#field_16 = 0;
            this.#field_15 = 0;
        };

        this.#field_5 = arg0.field_1079;
        this.#field_6 = arg0.field_2224;
        this.#field_7 = arg0.js5ResourceProvider;
        this.#field_9 = arg0.configProvider;
        const var19 = this.#field_7.getIndex(Js5Archive.JS5_CONFIG_OBJ)!.getHighestGroupId();
        this.#field_8 =
            var19 * Js5ConfigGroup_.getGroupSize(Js5ConfigGroup_.OBJTYPE.fileBits) +
            this.#field_7.getIndex(Js5Archive.JS5_CONFIG_OBJ)!.getGroupFileArrayLength(var19);
        this.#field_17 = [null, null, LocalisedText.TAKE[this.#field_5!.id], null, null, LocalisedText.EXAMINE[this.#field_5!.id]];
        this.#field_18 = [null, null, null, null, LocalisedText.DROP[this.#field_5!.id]];
        this.DISCARD_BOUGHT = LocalisedText.DISCARD_BOUGHT[this.#field_5!.id];
        this.DISCARD_LENT = LocalisedText.DISCARD_LENT[this.#field_5!.id];
        this.DROP = LocalisedText.DROP[this.#field_5!.id];
    }

    // 858 obf: bootstrap.zi._qt
    method_2152(arg0: boolean): void {
        this.#field_6 = arg0;
        this.resetCache();
        this.#method_6679();
    }

    // 858 obf: bootstrap.zi._qv
    getJs5ResourceProvider(): typeof Js5ResourceProvider {
        return this.#field_7;
    }

    // 858 obf: bootstrap.zi._qb
    method_642(): number {
        return this.#field_8;
    }

    // 858 obf: bootstrap.zi._qd
    getVarTypeProvider(): typeof ConfigProvider {
        return this.#field_9;
    }

    // 858 obf: bootstrap.zi._lvg
    method_2572(): number {
        return this.#field_13!.length;
    }

    // 858 obf: bootstrap.zi._iar
    method_2573(arg0: number) {
        return this.#field_13![arg0];
    }

    // 858 obf: bootstrap.zi._lvi
    method_2571(): boolean {
        return this.#field_15 >= this.#field_8 && this.#field_8 !== 0;
    }

    // 858 obf: bootstrap.zi._lvk
    method_2703(): void {
        let var1: number;
        let var2_2: number;

        if (this.#field_13 === undefined) {
            this.#field_13 = new Array(this.#field_8);
        }
        if (this.#field_16 === 2) {
            return;
        }
        if (this.#field_16 === 0) {
            const var3 = this.#field_7.getIndex(Js5Archive.JS5_CONFIG_OBJ)!.getHighestGroupId() + 1;
            for (var1 = this.#field_15, var2_2 = 0; var1 < var3 && var2_2++ < 1; var1++) {
                if (this.#field_7.groupReady(Js5Archive.JS5_CONFIG_OBJ, var1, Priority.HIGH)) {
                    if (var1 === this.#field_15) {
                        this.#field_15++;
                    }
                }
            }
            if (this.#field_15 < var3) {
                return;
            }
            this.#field_16 = 1;
            this.#field_15 = 0;
        }
        if (this.#field_16 === 1) {
            for (var1 = this.#field_15, var2_2 = 0; var1 < this.#field_8 && var2_2++ < 200; var1++) {
                if (this.#field_13[var1] === undefined) {
                    const var4 = this.list(var1);
                    if (var4 === null) {
                        continue;
                    }
                    if (var4 !== undefined) {
                        if (var4.getCertTemplate() === -1 && var4.getLentTemplate() === -1 && var4.getBoughtTemplate() === -1 && var4.getDummyItem() === 0) {
                            this.#field_13[var1] = {
                                id: var4.getID(),
                                name: var4.getName(),
                                getStockMarket: var4.getStockMarket()
                            };
                        }
                    }
                }
                if (var1 === this.#field_15) {
                    this.#field_15++;
                }
            }
            if (this.#field_15 < this.#field_8) {
                return;
            }
            this.#field_16 = 2;
        }
    }

    // 858 obf: bootstrap.zi.list
    list(arg0: number): ObjType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2_2 = this.#field_7.getFile(
                Js5Archive.JS5_CONFIG_OBJ,
                Js5ConfigGroup_.getClientGroupID(arg0, Js5ConfigGroup_.OBJTYPE.fileBits),
                Js5ConfigGroup_.getClientFileID(arg0, Js5ConfigGroup_.OBJTYPE.fileBits),
                Js5FetchPriority.SHARED,
                Js5ConfigGroup_.OBJTYPE.priority
            );
            if (var2_2 === null) {
                return null;
            }
            var1 = new ObjType(arg0, this, this.#field_17.slice(0), this.#field_18.slice(0), this.#field_5!.id);
            if (var2_2 !== undefined) {
                var1.decode(var2_2);
            }
            var1.postDecode();
            if (var1.getCertTemplate() !== -1) {
                const var3: ObjType | null = this.list(var1.getCertTemplate());
                const var4: ObjType | null = this.list(var1.getCertLink());
                if (var3 === null || var4 === null) {
                    return null;
                }
                var1.setupDerivedObject(DerivedObjType.CERT, var3, var4, undefined);
            }
            if (var1.getShardTemplate() !== -1) {
                const var5_2: ObjType | null = this.list(var1.getShardTemplate());
                const var6_2: ObjType | null = this.list(var1.getShardLink());
                if (var5_2 === null || var6_2 === null) {
                    return null;
                }

                var1.setupDerivedObject(DerivedObjType.SHARD, var5_2, var6_2, this.DROP);
            }
            if (var1.getLentTemplate() !== -1) {
                const var7_2: ObjType | null = this.list(var1.getLentTemplate());
                const var8: ObjType | null = this.list(var1.getLentLink());
                if (var7_2 === null || var8 === null) {
                    return null;
                }

                var1.setupDerivedObject(DerivedObjType.LENT, var7_2, var8, this.DISCARD_LENT);
            }
            if (var1.getBoughtTemplate() !== -1) {
                const var9_2: ObjType | null = this.list(var1.getBoughtTemplate());
                const var10_2: ObjType | null = this.list(var1.getBoughtLink());
                if (var9_2 === null || var10_2 === null) {
                    return null;
                }

                var1.setupDerivedObject(DerivedObjType.BOUGHT, var9_2, var10_2, this.DISCARD_BOUGHT);
            }
            if (!this.#field_6 && var1.members) {
                var1.setTeam(0);
                var1.setGroundOps(this.#field_17);
                var1.setInventoryOps(this.#field_18);
                var1.setStockMarket(false);
                var1.setQuests(null);
                const var11 = var1.getParams();
                if (var11 !== null) {
                    let var12 = true;
                    for (const var13 in var11) {
                        if (var11[var13] === undefined) {
                            continue;
                        }
                        const var14_2 = this.#field_9.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, parseInt(var13));
                        if (var14_2 === null) {
                            return null;
                        }
                        if (var14_2.shouldAutoDisable()) {
                            delete var11[var13];
                        } else {
                            var12 = false;
                        }
                    }
                    if (var12) {
                        var1.setParams(null);
                    }
                }
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 858 obf: bootstrap.zi._qa
    getAllowMembers(): boolean {
        return this.#field_6;
    }

    // 858 obf: bootstrap.zi._dzg
    getModelCache(): LRUCache<ModelRT7> {
        return this.#field_11;
    }

    // 858 obf: bootstrap.zi._dzh
    getUnlitModelCache(): LRUCache<Model> {
        return this.#field_12;
    }

    // 858 obf: bootstrap.zi._rf
    resetCache(): void {
        this.#field_10.reset();
        this.#field_11.reset();
        this.#field_12.reset();
    }

    // 858 obf: bootstrap.zi._rg
    cleanCache(arg0: number): void {
        this.#field_10.clean(arg0);
        this.#field_11.clean(arg0);
        this.#field_12.clean(arg0);
    }
}
