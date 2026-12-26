import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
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

// 854 obf: bootstrap.sj
export class ObjTypeList {
    // 854 obf: bootstrap.sj._lvw
    readonly field_2021: string | undefined;
    // 854 obf: bootstrap.sj._lvx
    readonly field_2020: string | undefined;
    // 854 obf: bootstrap.sj._lvz
    readonly field_2026: string | undefined;
    readonly #method_7972: () => void;
    readonly #field_5: {
        // 854 obf: bootstrap.id
        id: number;
    } | null;
    #field_6: unknown;
    readonly #field_7: typeof Js5ResourceProvider;
    readonly #field_8: number;
    readonly #field_9: {
        // 854 obf: bootstrap._eog
        method_1522: (arg0: number, arg1: number) => { method_3485: () => unknown };
    } | null;
    readonly #field_10;
    readonly #field_11;
    readonly #field_12;
    #field_13: { id: number; name: string; getStockMarket: boolean }[] | undefined;
    #field_15 = 0;
    #field_16 = 0;
    readonly #field_17: (string | null)[];
    readonly #field_18: (string | null)[];

    // 854 obf: bootstrap.sj.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._qt
        field_1177: unknown;
        // 854 obf: bootstrap._qu
        field_1337: unknown;
        // 854 obf: bootstrap._lwa
        field_3894: boolean;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
    }) {
        if (arg0.field_1177 === undefined || arg0.field_1337 === undefined || arg0.field_3894 === undefined || arg0.js5ResourceProvider === null || arg0.field_1662 === undefined) {
            throw new Error('1456 ');
        }

        this.#field_10 = new LRUCache<ObjType>({ cacheSize: 64 });
        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 1e3,

            // 854 obf: bootstrap.sj._qq
            method_521(arg0: ModelRT7): void {
                arg0.method_129();
            },

            // 854 obf: bootstrap.sj._qr
            method_520(arg0: ModelRT7): void {
                arg0.method_128();
            }
        });
        this.#field_12 = new LRUCache<Model>({ cacheSize: 1e3 });
        this.#method_7972 = (): void => {
            this.#field_13 = undefined;
            this.#field_16 = 0;
            this.#field_15 = 0;
        };

        this.#field_5 = arg0.field_1337 as {
            // 854 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_6 = arg0.field_3894;
        this.#field_7 = arg0.js5ResourceProvider;
        this.#field_9 = arg0.field_1662 as {
            // 854 obf: bootstrap._eog
            method_1522: (arg0: number, arg1: number) => { method_3485: () => unknown };
        } | null;
        const var19 = this.#field_7.method_403(Js5Archive.field_663)!.method_1007();
        this.#field_8 =
            var19 * Js5ConfigGroup_.method_525(Js5ConfigGroup_.field_597.field_593) +
            this.#field_7.method_403(Js5Archive.field_663)!.method_404(var19);
        this.#field_17 = [null, null, LocalisedText.field_2025[this.#field_5!.id], null, null, LocalisedText.field_2144[this.#field_5!.id]];
        this.#field_18 = [null, null, null, null, LocalisedText.field_2026[this.#field_5!.id]];
        this.field_2021 = LocalisedText.field_2021[this.#field_5!.id];
        this.field_2020 = LocalisedText.field_2020[this.#field_5!.id];
        this.field_2026 = LocalisedText.field_2026[this.#field_5!.id];
    }

    // 854 obf: bootstrap.sj._rf
    method_2070(arg0: unknown): void {
        this.#field_6 = arg0;
        this.method_2071();
        this.#method_7972();
    }

    // 854 obf: bootstrap.sj._rg
    method_2026(): typeof Js5ResourceProvider {
        return this.#field_7;
    }

    // 854 obf: bootstrap.sj._qj
    method_2069(): number {
        return this.#field_8;
    }

    // 854 obf: bootstrap.sj._ql
    method_2020(): { method_1522: (arg0: number, arg1: number) => { method_3485: unknown } } | null {
        return this.#field_9;
    }

    // 854 obf: bootstrap.sj._lvt
    method_3623(): number {
        return this.#field_13!.length;
    }

    // 854 obf: bootstrap.sj._iar
    method_3624(arg0: number) {
        return this.#field_13![arg0];
    }

    // 854 obf: bootstrap.sj._lvu
    method_3622(): boolean {
        return this.#field_15 >= this.#field_8 && this.#field_8 !== 0;
    }

    // 854 obf: bootstrap.sj._lvv
    method_3761(): void {
        let var1: number;
        let var2_2: number;

        if (this.#field_13 === undefined) {
            this.#field_13 = new Array(this.#field_8);
        }
        if (this.#field_16 === 2) {
            return;
        }
        if (this.#field_16 === 0) {
            const var3 = this.#field_7.method_403(Js5Archive.field_663)!.method_1007() + 1;
            for (var1 = this.#field_15, var2_2 = 0; var1 < var3 && var2_2++ < 1; var1++) {
                if (this.#field_7.method_402(Js5Archive.field_663, var1, Priority.HIGH)) {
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
                        if (var4.method_3061() === -1 && var4.method_3065() === -1 && var4.method_3067() === -1 && var4.method_3723() === 0) {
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

    // 854 obf: bootstrap.sj.list
    list(arg0: number): ObjType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2_2 = this.#field_7.getFile(
                Js5Archive.field_663,
                Js5ConfigGroup_.method_526(arg0, Js5ConfigGroup_.field_597.field_593),
                Js5ConfigGroup_.method_527(arg0, Js5ConfigGroup_.field_597.field_593),
                Js5FetchPriority.field_463,
                Js5ConfigGroup_.field_597.priority
            );
            if (var2_2 === null) {
                return null;
            }
            var1 = new ObjType(arg0, this, this.#field_17.slice(0), this.#field_18.slice(0), this.#field_5!.id);
            if (var2_2 !== undefined) {
                var1.decode(var2_2);
            }
            var1.postDecode();
            if (var1.method_3061() !== -1) {
                const var3: ObjType | null = this.list(var1.method_3061());
                const var4: ObjType | null = this.list(var1.method_3062());
                if (var3 === null || var4 === null) {
                    return null;
                }
                var1.method_3735(DerivedObjType.field_3313, var3, var4, undefined);
            }
            if (var1.method_3063() !== -1) {
                const var5_2: ObjType | null = this.list(var1.method_3063());
                const var6_2: ObjType | null = this.list(var1.method_3064());
                if (var5_2 === null || var6_2 === null) {
                    return null;
                }
                var1.method_3735(DerivedObjType.field_3316, var5_2, var6_2, this.field_2026);
            }
            if (var1.method_3065() !== -1) {
                const var7_2: ObjType | null = this.list(var1.method_3065());
                const var8: ObjType | null = this.list(var1.method_3066());
                if (var7_2 === null || var8 === null) {
                    return null;
                }
                var1.method_3735(DerivedObjType.field_3314, var7_2, var8, this.field_2020);
            }
            if (var1.method_3067() !== -1) {
                const var9_2: ObjType | null = this.list(var1.method_3067());
                const var10_2: ObjType | null = this.list(var1.method_3068());
                if (var9_2 === null || var10_2 === null) {
                    return null;
                }
                var1.method_3735(DerivedObjType.field_3315, var9_2, var10_2, this.field_2021);
            }
            if (!this.#field_6 && var1.members) {
                var1.method_2823(0);
                var1.method_3719(this.#field_17);
                var1.method_3720(this.#field_18);
                var1.method_3722(false);
                var1.method_3721(null);
                const var11 = var1.method_2452();
                if (var11 !== null) {
                    let var12 = true;
                    for (const var13 in var11) {
                        if (var11[var13] === undefined) {
                            continue;
                        }
                        const var14_2 = this.#field_9!.method_1522(Js5ConfigGroup_.field_598.field_587, parseInt(var13));
                        if (var14_2 === null) {
                            return null;
                        }
                        if (var14_2.method_3485()) {
                            delete var11[var13];
                        } else {
                            var12 = false;
                        }
                    }
                    if (var12) {
                        var1.method_3725(null);
                    }
                }
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 854 obf: bootstrap.sj._qh
    method_2017(): unknown {
        return this.#field_6;
    }

    // 854 obf: bootstrap.sj._dze
    method_2431(): LRUCache<ModelRT7> {
        return this.#field_11;
    }

    // 854 obf: bootstrap.sj._dzg
    method_2432(): LRUCache<Model> {
        return this.#field_12;
    }

    // 854 obf: bootstrap.sj._rm
    method_2071(): void {
        this.#field_10.method_64();
        this.#field_11.method_64();
        this.#field_12.method_64();
    }

    // 854 obf: bootstrap.sj._ro
    method_2072(arg0: number): void {
        this.#field_10.method_523(arg0);
        this.#field_11.method_523(arg0);
        this.#field_12.method_523(arg0);
    }
}
