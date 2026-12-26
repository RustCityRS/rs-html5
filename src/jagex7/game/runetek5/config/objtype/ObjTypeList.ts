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

// 822 obf: bootstrap.bkt
export class ObjTypeList {
    // 822 obf: bootstrap.bkt._lqq
    readonly field_2366: string | undefined;
    // 822 obf: bootstrap.bkt._lqr
    readonly field_2365: string | undefined;
    // 822 obf: bootstrap.bkt._lqs
    readonly field_2371: string | undefined;
    readonly #method_8045: () => void;
    readonly #field_5: {
        // 822 obf: bootstrap.id
        id: number;
    } | null;
    #field_6: unknown;
    readonly #field_7: typeof Js5ResourceProvider;
    readonly #field_8: number;
    readonly #field_9: {
        // 822 obf: bootstrap._eqe
        method_1505: (arg0: number, arg1: number) => { method_4025: () => unknown };
    } | null;
    readonly #field_10;
    readonly #field_11;
    readonly #field_12;
    #field_13: { id: number; name: string; getStockMarket: boolean }[] | undefined;
    #field_15 = 0;
    #field_16 = 0;
    readonly #field_17: (string | null)[];
    readonly #field_18: (string | null)[];

    // 822 obf: bootstrap.bkt.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._qg
        field_1364: unknown;
        // 822 obf: bootstrap._qk
        field_1309: unknown;
        // 822 obf: bootstrap._lqt
        field_4192: boolean;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
    }) {
        if (arg0.field_1364 === undefined || arg0.field_1309 === undefined || arg0.field_4192 === undefined || arg0.js5ResourceProvider === null || arg0.field_1488 === undefined) {
            throw new Error('1192 ');
        }

        this.#field_10 = new LRUCache<ObjType>({ cacheSize: 64 });
        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 1e3,

            // 822 obf: bootstrap.bkt._qd
            method_484(arg0: ModelRT7): void {
                arg0.method_155();
            },

            // 822 obf: bootstrap.bkt._qe
            method_483(arg0: ModelRT7): void {
                arg0.method_156();
            }
        });
        this.#field_12 = new LRUCache<Model>({ cacheSize: 1e3 });
        this.#method_8045 = (): void => {
            this.#field_13 = undefined;
            this.#field_16 = 0;
            this.#field_15 = 0;
        };

        this.#field_5 = arg0.field_1309 as {
            // 822 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_6 = arg0.field_4192;
        this.#field_7 = arg0.js5ResourceProvider;
        this.#field_9 = arg0.field_1488 as {
            // 822 obf: bootstrap._eqe
            method_1505: (arg0: number, arg1: number) => { method_4025: () => unknown };
        } | null;
        const var19 = this.#field_7.method_146(Js5Archive.field_577)!.method_1286();
        this.#field_8 =
            var19 * Js5ConfigGroup_.method_543(Js5ConfigGroup_.field_624.field_620) +
            this.#field_7.method_146(Js5Archive.field_577)!.method_147(var19);
        this.#field_17 = [null, null, LocalisedText.field_2370[this.#field_5!.id], null, null, LocalisedText.field_2489[this.#field_5!.id]];
        this.#field_18 = [null, null, null, null, LocalisedText.field_2371[this.#field_5!.id]];
        this.field_2366 = LocalisedText.field_2366[this.#field_5!.id];
        this.field_2365 = LocalisedText.field_2365[this.#field_5!.id];
        this.field_2371 = LocalisedText.field_2371[this.#field_5!.id];
    }

    // 822 obf: bootstrap.bkt._qu
    method_2455(arg0: unknown): void {
        this.#field_6 = arg0;
        this.method_2456();
        this.#method_8045();
    }

    // 822 obf: bootstrap.bkt._qv
    method_1107(): typeof Js5ResourceProvider {
        return this.#field_7;
    }

    // 822 obf: bootstrap.bkt._pv
    method_2454(): number {
        return this.#field_8;
    }

    // 822 obf: bootstrap.bkt._pw
    method_2416(): { method_1505: (arg0: number, arg1: number) => { method_4025: unknown } } | null {
        return this.#field_9;
    }

    // 822 obf: bootstrap.bkt._lqn
    method_3891(): number {
        return this.#field_13!.length;
    }

    // 822 obf: bootstrap.bkt._hxc
    method_3697(arg0: number) {
        return this.#field_13![arg0];
    }

    // 822 obf: bootstrap.bkt._lqo
    method_3890(): boolean {
        return this.#field_15 >= this.#field_8 && this.#field_8 !== 0;
    }

    // 822 obf: bootstrap.bkt._lqp
    method_4026(): void {
        let var1: number;
        let var2_2: number;

        if (this.#field_13 === undefined) {
            this.#field_13 = new Array(this.#field_8);
        }
        if (this.#field_16 === 2) {
            return;
        }
        if (this.#field_16 === 0) {
            const var3 = this.#field_7.method_146(Js5Archive.field_577)!.method_1286() + 1;
            for (var1 = this.#field_15, var2_2 = 0; var1 < var3 && var2_2++ < 1; var1++) {
                if (this.#field_7.method_145(Js5Archive.field_577, var1, Priority.HIGH)) {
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
                        if (var4.method_3187() === -1 && var4.method_3191() === -1 && var4.method_3193() === -1 && var4.method_4017() === 0) {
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

    // 822 obf: bootstrap.bkt.list
    list(arg0: number): ObjType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2_2 = this.#field_7.getFile(
                Js5Archive.field_577,
                Js5ConfigGroup_.method_544(arg0, Js5ConfigGroup_.field_624.field_620),
                Js5ConfigGroup_.method_545(arg0, Js5ConfigGroup_.field_624.field_620),
                Js5FetchPriority.field_191,
                Js5ConfigGroup_.field_624.priority
            );
            if (var2_2 === null) {
                return null;
            }
            var1 = new ObjType(arg0, this, this.#field_17.slice(0), this.#field_18.slice(0), this.#field_5!.id);
            if (var2_2 !== undefined) {
                var1.decode(var2_2);
            }
            var1.postDecode();
            if (var1.method_3187() !== -1) {
                const var3: ObjType | null = this.list(var1.method_3187());
                const var4: ObjType | null = this.list(var1.method_3188());
                if (var3 === null || var4 === null) {
                    return null;
                }
                var1.method_4023(DerivedObjType.field_2872, var3, var4, undefined);
            }
            if (var1.method_3189() !== -1) {
                const var5_2: ObjType | null = this.list(var1.method_3189());
                const var6_2: ObjType | null = this.list(var1.method_3190());
                if (var5_2 === null || var6_2 === null) {
                    return null;
                }
                var1.method_4023(DerivedObjType.field_2875, var5_2, var6_2, this.field_2371);
            }
            if (var1.method_3191() !== -1) {
                const var7_2: ObjType | null = this.list(var1.method_3191());
                const var8: ObjType | null = this.list(var1.method_3192());
                if (var7_2 === null || var8 === null) {
                    return null;
                }
                var1.method_4023(DerivedObjType.field_2873, var7_2, var8, this.field_2365);
            }
            if (var1.method_3193() !== -1) {
                const var9_2: ObjType | null = this.list(var1.method_3193());
                const var10_2: ObjType | null = this.list(var1.method_3194());
                if (var9_2 === null || var10_2 === null) {
                    return null;
                }
                var1.method_4023(DerivedObjType.field_2874, var9_2, var10_2, this.field_2366);
            }
            if (!this.#field_6 && var1.members) {
                var1.method_2946(0);
                var1.method_4013(this.#field_17);
                var1.method_4014(this.#field_18);
                var1.method_4016(false);
                var1.method_4015(null);
                const var11 = var1.method_3621();
                if (var11 !== null) {
                    let var12 = true;
                    for (const var13 in var11) {
                        if (var11[var13] === undefined) {
                            continue;
                        }
                        const var14_2 = this.#field_9!.method_1505(Js5ConfigGroup_.field_625.field_614, parseInt(var13));
                        if (var14_2 === null) {
                            return null;
                        }
                        if (var14_2.method_4025()) {
                            delete var11[var13];
                        } else {
                            var12 = false;
                        }
                    }
                    if (var12) {
                        var1.method_4018(null);
                    }
                }
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 822 obf: bootstrap.bkt._pu
    method_2413(): unknown {
        return this.#field_6;
    }

    // 822 obf: bootstrap.bkt._ebv
    method_3894(): LRUCache<ModelRT7> {
        return this.#field_11;
    }

    // 822 obf: bootstrap.bkt._ebw
    method_3895(): LRUCache<Model> {
        return this.#field_12;
    }

    // 822 obf: bootstrap.bkt._rg
    method_2456(): void {
        this.#field_10.method_33();
        this.#field_11.method_33();
        this.#field_12.method_33();
    }

    // 822 obf: bootstrap.bkt._rh
    method_2457(arg0: number): void {
        this.#field_10.method_486(arg0);
        this.#field_11.method_486(arg0);
        this.#field_12.method_486(arg0);
    }
}
