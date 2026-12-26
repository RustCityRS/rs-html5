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
import { ObjType } from './ObjType';

// 783 obf: bootstrap.mz
export class ObjTypeList {
    // 783 obf: bootstrap.mz._lhr
    readonly field_1888: string | undefined;
    // 783 obf: bootstrap.mz._lht
    readonly field_1887: string | undefined;
    readonly #method_7643: () => void;
    #field_6: unknown;
    readonly #field_7: typeof Js5ResourceProvider;
    readonly #field_8: number;
    readonly #field_9: {
        // 783 obf: bootstrap._elb
        method_2019: (arg0: number, arg1: number) => { method_2267: () => unknown };
    } | null;
    readonly #field_10;
    readonly #field_11;
    readonly #field_12;
    #field_13: { id: number; name: string; getStockMarket: boolean }[] | undefined;
    #field_15 = 0;
    #field_16 = 0;
    readonly #field_17: (string | null)[];
    readonly #field_18: (string | null)[];

    // 783 obf: bootstrap.mz.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._qe
        field_650: unknown;
        // 783 obf: bootstrap._qf
        field_604: unknown;
        // 783 obf: bootstrap._lhv
        field_3586: boolean;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
    }) {
        if (arg0.field_650 === undefined || arg0.field_604 === undefined || arg0.field_3586 === undefined || arg0.js5ResourceProvider === null || arg0.field_2052 === undefined) {
            throw new Error('1347 ');
        }

        this.#field_10 = new LRUCache<ObjType>({ cacheSize: 64 });
        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 1e3,

            // 783 obf: bootstrap.mz._qc
            method_432(arg0: ModelRT7): void {
                arg0.method_65();
            },

            // 783 obf: bootstrap.mz._qd
            method_431(arg0: ModelRT7): void {
                arg0.method_66();
            }
        });
        this.#field_12 = new LRUCache<Model>({ cacheSize: 1e3 });
        this.#method_7643 = (): void => {
            this.#field_13 = undefined;
            this.#field_16 = 0;
            this.#field_15 = 0;
        };

        const var5: {
            // 783 obf: bootstrap.id
            id: number;
        } | null = arg0.field_604 as {
            // 783 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_6 = arg0.field_3586;
        this.#field_7 = arg0.js5ResourceProvider;
        this.#field_9 = arg0.field_2052 as {
            // 783 obf: bootstrap._elb
            method_2019: (arg0: number, arg1: number) => { method_2267: () => unknown };
        } | null;
        const var19 = this.#field_7.method_309(Js5Archive.field_1005)!.method_553();
        this.#field_8 =
            var19 * Js5ConfigGroup_.method_902(Js5ConfigGroup_.field_1126.field_1122) +
            this.#field_7.method_309(Js5Archive.field_1005)!.method_310(var19);
        this.#field_17 = [null, null, LocalisedText.field_1889[var5!.id], null, null, LocalisedText.field_2005[var5!.id]];
        this.#field_18 = [null, null, null, null, LocalisedText.field_1890[var5!.id]];
        this.field_1888 = LocalisedText.field_1888[var5!.id];
        this.field_1887 = LocalisedText.field_1887[var5!.id];
    }

    // 783 obf: bootstrap.mz._qs
    method_1893(arg0: unknown): void {
        this.#field_6 = arg0;
        this.method_1894();
        this.#method_7643();
    }

    // 783 obf: bootstrap.mz._qu
    method_1844(): typeof Js5ResourceProvider {
        return this.#field_7;
    }

    // 783 obf: bootstrap.mz._pu
    method_1892(): number {
        return this.#field_8;
    }

    // 783 obf: bootstrap.mz._pw
    method_1838(): { method_2019: (arg0: number, arg1: number) => { method_2267: unknown } } | null {
        return this.#field_9;
    }

    // 783 obf: bootstrap.mz._lho
    method_2579(): number {
        return this.#field_13!.length;
    }

    // 783 obf: bootstrap.mz._hqb
    method_2580(arg0: number) {
        return this.#field_13![arg0];
    }

    // 783 obf: bootstrap.mz._lhp
    method_2578(): boolean {
        return this.#field_15 >= this.#field_8 && this.#field_8 !== 0;
    }

    // 783 obf: bootstrap.mz._lhq
    method_3287(): void {
        let var1: number;
        let var2_2: number;

        if (this.#field_13 === undefined) {
            this.#field_13 = new Array(this.#field_8);
        }
        if (this.#field_16 === 2) {
            return;
        }
        if (this.#field_16 === 0) {
            const var3 = this.#field_7.method_309(Js5Archive.field_1005)!.method_553() + 1;
            for (var1 = this.#field_15, var2_2 = 0; var1 < var3 && var2_2++ < 1; var1++) {
                if (this.#field_7.method_308(Js5Archive.field_1005, var1, Priority.HIGH)) {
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
                        if (var4.method_2565() === -1 && var4.method_3016() === -1 && var4.method_3018() === -1 && var4.method_3275() === 0) {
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

    // 783 obf: bootstrap.mz.list
    list(arg0: number): ObjType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2_2 = this.#field_7.getFile(
                Js5Archive.field_1005,
                Js5ConfigGroup_.method_903(arg0, Js5ConfigGroup_.field_1126.field_1122),
                Js5ConfigGroup_.method_904(arg0, Js5ConfigGroup_.field_1126.field_1122),
                Js5FetchPriority.field_393,
                Js5ConfigGroup_.field_1126.priority
            );
            if (var2_2 === null) {
                return null;
            }
            var1 = new ObjType(arg0, this, this.#field_17.slice(0), this.#field_18.slice(0));
            if (var2_2 !== undefined) {
                var1.decode(var2_2);
            }
            var1.postDecode();
            if (var1.method_2565() !== -1) {
                const var3: ObjType | null = this.list(var1.method_2565());
                const var4: ObjType | null = this.list(var1.method_2566());
                if (var3 === null || var4 === null) {
                    return null;
                }
                (var1 as { method_3286: (arg0: ObjType, arg1: ObjType, arg2: unknown) => void }).method_3286(var3, var4, undefined);
            }
            if (var1.method_3016() !== -1) {
                const var5: ObjType | null = this.list(var1.method_3016());
                const var6_2: ObjType | null = this.list(var1.method_3017());
                if (var5 === null || var6_2 === null) {
                    return null;
                }
                (var1 as { method_3286: (arg0: ObjType, arg1: ObjType, arg2: string | undefined) => void }).method_3286(
                    var5,
                    var6_2,
                    this.field_1887
                );
            }
            if (var1.method_3018() !== -1) {
                const var7_2: ObjType | null = this.list(var1.method_3018());
                const var8: ObjType | null = this.list(var1.method_3019());
                if (var7_2 === null || var8 === null) {
                    return null;
                }
                (var1 as { method_3286: (arg0: ObjType, arg1: ObjType, arg2: string | undefined) => void }).method_3286(
                    var7_2,
                    var8,
                    this.field_1888
                );
            }
            if (!this.#field_6 && var1.members) {
                var1.method_3273(0);
                var1.method_3270(this.#field_17);
                var1.method_3271(this.#field_18);
                var1.method_3274(false);
                var1.method_3272(null);
                const var9_2 = var1.method_3277();
                if (var9_2 !== null) {
                    let var10_2 = true;
                    for (const var11 in var9_2) {
                        if (var9_2[var11] === undefined) {
                            continue;
                        }
                        const var12 = this.#field_9!.method_2019(Js5ConfigGroup_.field_1127.field_634, parseInt(var11));
                        if (var12 === null) {
                            return null;
                        }
                        if (var12.method_2267()) {
                            delete var9_2[var11];
                        } else {
                            var10_2 = false;
                        }
                    }
                    if (var10_2) {
                        var1.method_3278(null);
                    }
                }
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 783 obf: bootstrap.mz._pr
    method_1835(): unknown {
        return this.#field_6;
    }

    // 783 obf: bootstrap.mz._dxb
    method_3282(): LRUCache<ModelRT7> {
        return this.#field_11;
    }

    // 783 obf: bootstrap.mz._dxd
    method_3283(): LRUCache<Model> {
        return this.#field_12;
    }

    // 783 obf: bootstrap.mz._re
    method_1894(): void {
        this.#field_10.method_388();
        this.#field_11.method_388();
        this.#field_12.method_388();
    }

    // 783 obf: bootstrap.mz._rf
    method_1895(arg0: number): void {
        this.#field_10.method_434(arg0);
        this.#field_11.method_434(arg0);
        this.#field_12.method_434(arg0);
    }
}
