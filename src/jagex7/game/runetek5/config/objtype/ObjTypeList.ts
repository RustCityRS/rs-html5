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

// 780 obf: bootstrap.bjq
export class ObjTypeList {
    // 780 obf: bootstrap.bjq._lia
    readonly field_2368: string | undefined;
    // 780 obf: bootstrap.bjq._lib
    readonly field_2367: string | undefined;
    readonly #method_7588: () => void;
    #field_6: unknown;
    readonly #field_7: typeof Js5ResourceProvider;
    readonly #field_8: number;
    readonly #field_9: {
        // 780 obf: bootstrap._elu
        method_1446: (arg0: number, arg1: number) => { method_1988: () => unknown };
    } | null;
    readonly #field_10;
    readonly #field_11;
    readonly #field_12;
    #field_13: { id: number; name: string; getStockMarket: boolean }[] | undefined;
    #field_15 = 0;
    #field_16 = 0;
    readonly #field_17: (string | null)[];
    readonly #field_18: (string | null)[];

    // 780 obf: bootstrap.bjq.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._qf
        field_766: unknown;
        // 780 obf: bootstrap._qg
        field_729: unknown;
        // 780 obf: bootstrap._lid
        field_2728: boolean;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
    }) {
        if (arg0.field_766 === undefined || arg0.field_729 === undefined || arg0.field_2728 === undefined || arg0.js5ResourceProvider === null || arg0.field_1427 === undefined) {
            throw new Error('1070 ');
        }

        this.#field_10 = new LRUCache<ObjType>({ cacheSize: 64 });
        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 1e3,

            // 780 obf: bootstrap.bjq._qd
            method_527(arg0: ModelRT7): void {
                arg0.method_574();
            },

            // 780 obf: bootstrap.bjq._qe
            method_526(arg0: ModelRT7): void {
                arg0.method_582();
            }
        });
        this.#field_12 = new LRUCache<Model>({ cacheSize: 1e3 });
        this.#method_7588 = (): void => {
            this.#field_13 = undefined;
            this.#field_16 = 0;
            this.#field_15 = 0;
        };

        const var5: {
            // 780 obf: bootstrap.id
            id: number;
        } | null = arg0.field_729 as {
            // 780 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_6 = arg0.field_2728;
        this.#field_7 = arg0.js5ResourceProvider;
        this.#field_9 = arg0.field_1427 as {
            // 780 obf: bootstrap._elu
            method_1446: (arg0: number, arg1: number) => { method_1988: () => unknown };
        } | null;
        const var19 = this.#field_7.method_537(Js5Archive.field_885)!.method_490();
        this.#field_8 =
            var19 * Js5ConfigGroup_.method_165(Js5ConfigGroup_.field_337.field_333) +
            this.#field_7.method_537(Js5Archive.field_885)!.method_492(var19);
        this.#field_17 = [null, null, LocalisedText.field_2369[var5!.id], null, null, LocalisedText.field_2485[var5!.id]];
        this.#field_18 = [null, null, null, null, LocalisedText.field_2370[var5!.id]];
        this.field_2368 = LocalisedText.field_2368[var5!.id];
        this.field_2367 = LocalisedText.field_2367[var5!.id];
    }

    // 780 obf: bootstrap.bjq._qs
    method_1982(arg0: unknown): void {
        this.#field_6 = arg0;
        this.method_1807();
        this.#method_7588();
    }

    // 780 obf: bootstrap.bjq._qt
    method_1983(): typeof Js5ResourceProvider {
        return this.#field_7;
    }

    // 780 obf: bootstrap.bjq._pv
    method_1806(): number {
        return this.#field_8;
    }

    // 780 obf: bootstrap.bjq._pw
    method_1920(): { method_1446: (arg0: number, arg1: number) => { method_1988: unknown } } | null {
        return this.#field_9;
    }

    // 780 obf: bootstrap.bjq._lhw
    method_2072(): number {
        return this.#field_13!.length;
    }

    // 780 obf: bootstrap.bjq._hqs
    method_2073(arg0: number) {
        return this.#field_13![arg0];
    }

    // 780 obf: bootstrap.bjq._lhx
    method_2074(): boolean {
        return this.#field_15 >= this.#field_8 && this.#field_8 !== 0;
    }

    // 780 obf: bootstrap.bjq._lhy
    method_2075(): void {
        let var1: number;
        let var2_2: number;

        if (this.#field_13 === undefined) {
            this.#field_13 = new Array(this.#field_8);
        }
        if (this.#field_16 === 2) {
            return;
        }
        if (this.#field_16 === 0) {
            const var3 = this.#field_7.method_537(Js5Archive.field_885)!.method_490() + 1;
            for (var1 = this.#field_15, var2_2 = 0; var1 < var3 && var2_2++ < 1; var1++) {
                if (this.#field_7.method_541(Js5Archive.field_885, var1, Priority.HIGH)) {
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
                        if (var4.method_2028() === -1 && var4.method_2030() === -1 && var4.method_2032() === -1 && var4.method_2012() === 0) {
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

    // 780 obf: bootstrap.bjq.list
    list(arg0: number): ObjType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2_2 = this.#field_7.getFile(
                Js5Archive.field_885,
                Js5ConfigGroup_.method_166(arg0, Js5ConfigGroup_.field_337.field_333),
                Js5ConfigGroup_.method_167(arg0, Js5ConfigGroup_.field_337.field_333),
                Js5FetchPriority.field_574,
                Js5ConfigGroup_.field_337.priority
            );
            if (var2_2 === null) {
                return null;
            }
            var1 = new ObjType(arg0, this, this.#field_17.slice(0), this.#field_18.slice(0));
            if (var2_2 !== undefined) {
                var1.decode(var2_2);
            }
            var1.postDecode();
            if (var1.method_2028() !== -1) {
                const var3: ObjType | null = this.list(var1.method_2028());
                const var4: ObjType | null = this.list(var1.method_2027());
                if (var3 === null || var4 === null) {
                    return null;
                }
                (var1 as { method_2050: (arg0: ObjType, arg1: ObjType, arg2: unknown) => void }).method_2050(var3, var4, undefined);
            }
            if (var1.method_2030() !== -1) {
                const var5: ObjType | null = this.list(var1.method_2030());
                const var6_2: ObjType | null = this.list(var1.method_2029());
                if (var5 === null || var6_2 === null) {
                    return null;
                }
                (var1 as { method_2050: (arg0: ObjType, arg1: ObjType, arg2: string | undefined) => void }).method_2050(
                    var5,
                    var6_2,
                    this.field_2367
                );
            }
            if (var1.method_2032() !== -1) {
                const var7_2: ObjType | null = this.list(var1.method_2032());
                const var8: ObjType | null = this.list(var1.method_2031());
                if (var7_2 === null || var8 === null) {
                    return null;
                }
                (var1 as { method_2050: (arg0: ObjType, arg1: ObjType, arg2: string | undefined) => void }).method_2050(
                    var7_2,
                    var8,
                    this.field_2368
                );
            }
            if (!this.#field_6 && var1.members) {
                var1.method_2010(0);
                var1.method_2001(this.#field_17);
                var1.method_2003(this.#field_18);
                var1.method_2011(false);
                var1.method_2005(null);
                const var9_2 = var1.method_2017();
                if (var9_2 !== null) {
                    let var10_2 = true;
                    for (const var11 in var9_2) {
                        if (var9_2[var11] === undefined) {
                            continue;
                        }
                        const var12 = this.#field_9!.method_1446(Js5ConfigGroup_.field_338.field_327, parseInt(var11));
                        if (var12 === null) {
                            return null;
                        }
                        if (var12.method_1988()) {
                            delete var9_2[var11];
                        } else {
                            var10_2 = false;
                        }
                    }
                    if (var10_2) {
                        var1.method_2018(null);
                    }
                }
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 780 obf: bootstrap.bjq._pu
    method_1918(): unknown {
        return this.#field_6;
    }

    // 780 obf: bootstrap.bjq._dxv
    method_2043(): LRUCache<ModelRT7> {
        return this.#field_11;
    }

    // 780 obf: bootstrap.bjq._dxw
    method_2044(): LRUCache<Model> {
        return this.#field_12;
    }

    // 780 obf: bootstrap.bjq._rd
    method_1807(): void {
        this.#field_10.method_179();
        this.#field_11.method_179();
        this.#field_12.method_179();
    }

    // 780 obf: bootstrap.bjq._re
    method_1808(arg0: number): void {
        this.#field_10.method_529(arg0);
        this.#field_11.method_529(arg0);
        this.#field_12.method_529(arg0);
    }
}
