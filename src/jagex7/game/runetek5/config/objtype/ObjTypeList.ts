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

// 789 obf: bootstrap.bsj
export class ObjTypeList {
    // 789 obf: bootstrap.bsj._lme
    readonly field_2768: string | undefined;
    // 789 obf: bootstrap.bsj._lmg
    readonly field_2767: string | undefined;
    // 789 obf: bootstrap.bsj._lmi
    readonly field_2773: string | undefined;
    readonly #method_7842: () => void;
    readonly #field_5: {
        // 789 obf: bootstrap.id
        id: number;
    } | null;
    #field_6: unknown;
    readonly #field_7: typeof Js5ResourceProvider;
    readonly #field_8: number;
    readonly #field_9: {
        // 789 obf: bootstrap._enp
        method_1493: (arg0: number, arg1: number) => { method_3748: () => unknown };
    } | null;
    readonly #field_10;
    readonly #field_11;
    readonly #field_12;
    #field_13: { id: number; name: string; getStockMarket: boolean }[] | undefined;
    #field_15 = 0;
    #field_16 = 0;
    readonly #field_17: (string | null)[];
    readonly #field_18: (string | null)[];

    // 789 obf: bootstrap.bsj.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._qd
        field_1294: unknown;
        // 789 obf: bootstrap._qf
        field_1269: unknown;
        // 789 obf: bootstrap._lmj
        field_4010: boolean;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
    }) {
        if (arg0.field_1294 === undefined || arg0.field_1269 === undefined || arg0.field_4010 === undefined || arg0.js5ResourceProvider === null || arg0.field_1523 === undefined) {
            throw new Error('885 ');
        }

        this.#field_10 = new LRUCache<ObjType>({ cacheSize: 64 });
        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 1e3,

            // 789 obf: bootstrap.bsj._qb
            method_586(arg0: ModelRT7): void {
                arg0.method_166();
            },

            // 789 obf: bootstrap.bsj._qc
            method_585(arg0: ModelRT7): void {
                arg0.method_167();
            }
        });
        this.#field_12 = new LRUCache<Model>({ cacheSize: 1e3 });
        this.#method_7842 = (): void => {
            this.#field_13 = undefined;
            this.#field_16 = 0;
            this.#field_15 = 0;
        };

        this.#field_5 = arg0.field_1269 as {
            // 789 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_6 = arg0.field_4010;
        this.#field_7 = arg0.js5ResourceProvider;
        this.#field_9 = arg0.field_1523 as {
            // 789 obf: bootstrap._enp
            method_1493: (arg0: number, arg1: number) => { method_3748: () => unknown };
        } | null;
        const var19 = this.#field_7.method_131(Js5Archive.field_286)!.method_1162();
        this.#field_8 =
            var19 * Js5ConfigGroup_.method_244(Js5ConfigGroup_.field_490.field_486) +
            this.#field_7.method_131(Js5Archive.field_286)!.method_132(var19);
        this.#field_17 = [null, null, LocalisedText.field_2772[this.#field_5!.id], null, null, LocalisedText.field_2891[this.#field_5!.id]];
        this.#field_18 = [null, null, null, null, LocalisedText.field_2773[this.#field_5!.id]];
        this.field_2768 = LocalisedText.field_2768[this.#field_5!.id];
        this.field_2767 = LocalisedText.field_2767[this.#field_5!.id];
        this.field_2773 = LocalisedText.field_2773[this.#field_5!.id];
    }

    // 789 obf: bootstrap.bsj._qq
    method_2198(arg0: unknown): void {
        this.#field_6 = arg0;
        this.method_2065();
        this.#method_7842();
    }

    // 789 obf: bootstrap.bsj._qr
    method_1591(): typeof Js5ResourceProvider {
        return this.#field_7;
    }

    // 789 obf: bootstrap.bsj._pu
    method_2435(): number {
        return this.#field_8;
    }

    // 789 obf: bootstrap.bsj._pv
    method_1869(): { method_1493: (arg0: number, arg1: number) => { method_3748: unknown } } | null {
        return this.#field_9;
    }

    // 789 obf: bootstrap.bsj._llz
    method_2397(): number {
        return this.#field_13!.length;
    }

    // 789 obf: bootstrap.bsj._hsp
    method_2398(arg0: number) {
        return this.#field_13![arg0];
    }

    // 789 obf: bootstrap.bsj._lmb
    method_2396(): boolean {
        return this.#field_15 >= this.#field_8 && this.#field_8 !== 0;
    }

    // 789 obf: bootstrap.bsj._lmc
    method_3749(): void {
        let var1: number;
        let var2_2: number;

        if (this.#field_13 === undefined) {
            this.#field_13 = new Array(this.#field_8);
        }
        if (this.#field_16 === 2) {
            return;
        }
        if (this.#field_16 === 0) {
            const var3 = this.#field_7.method_131(Js5Archive.field_286)!.method_1162() + 1;
            for (var1 = this.#field_15, var2_2 = 0; var1 < var3 && var2_2++ < 1; var1++) {
                if (this.#field_7.method_130(Js5Archive.field_286, var1, Priority.HIGH)) {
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
                        if (var4.method_2377() === -1 && var4.method_3100() === -1 && var4.method_3102() === -1 && var4.method_3381() === 0) {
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

    // 789 obf: bootstrap.bsj.list
    list(arg0: number): ObjType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2_2 = this.#field_7.getFile(
                Js5Archive.field_286,
                Js5ConfigGroup_.method_245(arg0, Js5ConfigGroup_.field_490.field_486),
                Js5ConfigGroup_.method_246(arg0, Js5ConfigGroup_.field_490.field_486),
                Js5FetchPriority.field_210,
                Js5ConfigGroup_.field_490.priority
            );
            if (var2_2 === null) {
                return null;
            }
            var1 = new ObjType(arg0, this, this.#field_17.slice(0), this.#field_18.slice(0), this.#field_5!.id);
            if (var2_2 !== undefined) {
                var1.decode(var2_2);
            }
            var1.postDecode();
            if (var1.method_2377() !== -1) {
                const var3: ObjType | null = this.list(var1.method_2377());
                const var4: ObjType | null = this.list(var1.method_2378());
                if (var3 === null || var4 === null) {
                    return null;
                }
                var1.method_3389(DerivedObjType.field_3714, var3, var4, undefined);
            }
            if (var1.method_2379() !== -1) {
                const var5_2: ObjType | null = this.list(var1.method_2379());
                const var6_2: ObjType | null = this.list(var1.method_2380());
                if (var5_2 === null || var6_2 === null) {
                    return null;
                }
                var1.method_3389(DerivedObjType.field_3717, var5_2, var6_2, this.field_2773);
            }
            if (var1.method_3100() !== -1) {
                const var7_2: ObjType | null = this.list(var1.method_3100());
                const var8: ObjType | null = this.list(var1.method_3101());
                if (var7_2 === null || var8 === null) {
                    return null;
                }
                var1.method_3389(DerivedObjType.field_3715, var7_2, var8, this.field_2767);
            }
            if (var1.method_3102() !== -1) {
                const var9_2: ObjType | null = this.list(var1.method_3102());
                const var10_2: ObjType | null = this.list(var1.method_3103());
                if (var9_2 === null || var10_2 === null) {
                    return null;
                }
                var1.method_3389(DerivedObjType.field_3716, var9_2, var10_2, this.field_2768);
            }
            if (!this.#field_6 && var1.members) {
                var1.method_3379(0);
                var1.method_3376(this.#field_17);
                var1.method_3377(this.#field_18);
                var1.method_3380(false);
                var1.method_3378(null);
                const var11 = var1.method_1884();
                if (var11 !== null) {
                    let var12 = true;
                    for (const var13 in var11) {
                        if (var11[var13] === undefined) {
                            continue;
                        }
                        const var14_2 = this.#field_9!.method_1493(Js5ConfigGroup_.field_491.field_480, parseInt(var13));
                        if (var14_2 === null) {
                            return null;
                        }
                        if (var14_2.method_3748()) {
                            delete var11[var13];
                        } else {
                            var12 = false;
                        }
                    }
                    if (var12) {
                        var1.method_3382(null);
                    }
                }
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 789 obf: bootstrap.bsj._ps
    method_2436(): unknown {
        return this.#field_6;
    }

    // 789 obf: bootstrap.bsj._dzk
    method_2843(): LRUCache<ModelRT7> {
        return this.#field_11;
    }

    // 789 obf: bootstrap.bsj._dzm
    method_2844(): LRUCache<Model> {
        return this.#field_12;
    }

    // 789 obf: bootstrap.bsj._rb
    method_2065(): void {
        this.#field_10.method_444();
        this.#field_11.method_444();
        this.#field_12.method_444();
    }

    // 789 obf: bootstrap.bsj._rc
    method_2066(arg0: number): void {
        this.#field_10.method_588(arg0);
        this.#field_11.method_588(arg0);
        this.#field_12.method_588(arg0);
    }
}
