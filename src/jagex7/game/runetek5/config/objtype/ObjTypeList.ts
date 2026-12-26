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

// 855 obf: bootstrap.bpv
export class ObjTypeList {
    // 855 obf: bootstrap.bpv._lvr
    readonly field_1140: string | undefined;
    // 855 obf: bootstrap.bpv._lvs
    readonly field_1139: string | undefined;
    // 855 obf: bootstrap.bpv._lvu
    readonly field_1145: string | undefined;
    readonly #method_7912: () => void;
    readonly #field_5: {
        // 855 obf: bootstrap.id
        id: number;
    } | null;
    #field_6: unknown;
    readonly #field_7: typeof Js5ResourceProvider;
    readonly #field_8: number;
    readonly #field_9: {
        // 855 obf: bootstrap._enb
        method_1317: (arg0: number, arg1: number) => { method_3449: () => unknown };
    } | null;
    readonly #field_10;
    readonly #field_11;
    readonly #field_12;
    #field_13: { id: number; name: string; getStockMarket: boolean }[] | undefined;
    #field_15 = 0;
    #field_16 = 0;
    readonly #field_17: (string | null)[];
    readonly #field_18: (string | null)[];

    // 855 obf: bootstrap.bpv.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._qm
        field_1722: unknown;
        // 855 obf: bootstrap._qo
        field_1849: unknown;
        // 855 obf: bootstrap._lvw
        field_3559: boolean;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
    }) {
        if (arg0.field_1722 === undefined || arg0.field_1849 === undefined || arg0.field_3559 === undefined || arg0.js5ResourceProvider === null || arg0.field_1634 === undefined) {
            throw new Error('1247 ');
        }

        this.#field_10 = new LRUCache<ObjType>({ cacheSize: 64 });
        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 1e3,

            // 855 obf: bootstrap.bpv._qk
            method_452(arg0: ModelRT7): void {
                arg0.method_90();
            },

            // 855 obf: bootstrap.bpv._ql
            method_451(arg0: ModelRT7): void {
                arg0.method_91();
            }
        });
        this.#field_12 = new LRUCache<Model>({ cacheSize: 1e3 });
        this.#method_7912 = (): void => {
            this.#field_13 = undefined;
            this.#field_16 = 0;
            this.#field_15 = 0;
        };

        this.#field_5 = arg0.field_1849 as {
            // 855 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_6 = arg0.field_3559;
        this.#field_7 = arg0.js5ResourceProvider;
        this.#field_9 = arg0.field_1634 as {
            // 855 obf: bootstrap._enb
            method_1317: (arg0: number, arg1: number) => { method_3449: () => unknown };
        } | null;
        const var19 = this.#field_7.method_155(Js5Archive.field_402)!.method_1591();
        this.#field_8 =
            var19 * Js5ConfigGroup_.method_169(Js5ConfigGroup_.field_340.field_336) +
            this.#field_7.method_155(Js5Archive.field_402)!.method_156(var19);
        this.#field_17 = [null, null, LocalisedText.field_1144[this.#field_5!.id], null, null, LocalisedText.field_1264[this.#field_5!.id]];
        this.#field_18 = [null, null, null, null, LocalisedText.field_1145[this.#field_5!.id]];
        this.field_1140 = LocalisedText.field_1140[this.#field_5!.id];
        this.field_1139 = LocalisedText.field_1139[this.#field_5!.id];
        this.field_1145 = LocalisedText.field_1145[this.#field_5!.id];
    }

    // 855 obf: bootstrap.bpv._ra
    method_2004(arg0: unknown): void {
        this.#field_6 = arg0;
        this.method_456();
        this.#method_7912();
    }

    // 855 obf: bootstrap.bpv._rc
    method_247(): typeof Js5ResourceProvider {
        return this.#field_7;
    }

    // 855 obf: bootstrap.bpv._qd
    method_1357(): number {
        return this.#field_8;
    }

    // 855 obf: bootstrap.bpv._qe
    method_1977(): { method_1317: (arg0: number, arg1: number) => { method_3449: unknown } } | null {
        return this.#field_9;
    }

    // 855 obf: bootstrap.bpv._lvm
    method_3450(): number {
        return this.#field_13!.length;
    }

    // 855 obf: bootstrap.bpv._iau
    method_1355(arg0: number) {
        return this.#field_13![arg0];
    }

    // 855 obf: bootstrap.bpv._lvo
    method_3451(): boolean {
        return this.#field_15 >= this.#field_8 && this.#field_8 !== 0;
    }

    // 855 obf: bootstrap.bpv._lvp
    method_3452(): void {
        let var1: number;
        let var2_2: number;

        if (this.#field_13 === undefined) {
            this.#field_13 = new Array(this.#field_8);
        }
        if (this.#field_16 === 2) {
            return;
        }
        if (this.#field_16 === 0) {
            const var3 = this.#field_7.method_155(Js5Archive.field_402)!.method_1591() + 1;
            for (var1 = this.#field_15, var2_2 = 0; var1 < var3 && var2_2++ < 1; var1++) {
                if (this.#field_7.method_154(Js5Archive.field_402, var1, Priority.HIGH)) {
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
                        if (var4.method_2271() === -1 && var4.method_2275() === -1 && var4.method_2277() === -1 && var4.method_3433() === 0) {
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

    // 855 obf: bootstrap.bpv.list
    list(arg0: number): ObjType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2_2 = this.#field_7.getFile(
                Js5Archive.field_402,
                Js5ConfigGroup_.method_170(arg0, Js5ConfigGroup_.field_340.field_336),
                Js5ConfigGroup_.method_171(arg0, Js5ConfigGroup_.field_340.field_336),
                Js5FetchPriority.field_324,
                Js5ConfigGroup_.field_340.priority
            );
            if (var2_2 === null) {
                return null;
            }
            var1 = new ObjType(arg0, this, this.#field_17.slice(0), this.#field_18.slice(0), this.#field_5!.id);
            if (var2_2 !== undefined) {
                var1.decode(var2_2);
            }
            var1.postDecode();
            if (var1.method_2271() !== -1) {
                const var3: ObjType | null = this.list(var1.method_2271());
                const var4: ObjType | null = this.list(var1.method_2272());
                if (var3 === null || var4 === null) {
                    return null;
                }
                var1.method_3448(DerivedObjType.field_3540, var3, var4, undefined);
            }
            if (var1.method_2273() !== -1) {
                const var5_2: ObjType | null = this.list(var1.method_2273());
                const var6_2: ObjType | null = this.list(var1.method_2274());
                if (var5_2 === null || var6_2 === null) {
                    return null;
                }
                var1.method_3448(DerivedObjType.field_3543, var5_2, var6_2, this.field_1145);
            }
            if (var1.method_2275() !== -1) {
                const var7_2: ObjType | null = this.list(var1.method_2275());
                const var8: ObjType | null = this.list(var1.method_2276());
                if (var7_2 === null || var8 === null) {
                    return null;
                }
                var1.method_3448(DerivedObjType.field_3541, var7_2, var8, this.field_1139);
            }
            if (var1.method_2277() !== -1) {
                const var9_2: ObjType | null = this.list(var1.method_2277());
                const var10_2: ObjType | null = this.list(var1.method_2278());
                if (var9_2 === null || var10_2 === null) {
                    return null;
                }
                var1.method_3448(DerivedObjType.field_3542, var9_2, var10_2, this.field_1140);
            }
            if (!this.#field_6 && var1.members) {
                var1.method_3431(0);
                var1.method_3424(this.#field_17);
                var1.method_3426(this.#field_18);
                var1.method_3432(false);
                var1.method_3428(null);
                const var11 = var1.method_3435();
                if (var11 !== null) {
                    let var12 = true;
                    for (const var13 in var11) {
                        if (var11[var13] === undefined) {
                            continue;
                        }
                        const var14_2 = this.#field_9!.method_1317(Js5ConfigGroup_.field_341.field_330, parseInt(var13));
                        if (var14_2 === null) {
                            return null;
                        }
                        if (var14_2.method_3449()) {
                            delete var11[var13];
                        } else {
                            var12 = false;
                        }
                    }
                    if (var12) {
                        var1.method_3436(null);
                    }
                }
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 855 obf: bootstrap.bpv._qb
    method_1975(): unknown {
        return this.#field_6;
    }

    // 855 obf: bootstrap.bpv._dyo
    method_3444(): LRUCache<ModelRT7> {
        return this.#field_11;
    }

    // 855 obf: bootstrap.bpv._dyq
    method_3445(): LRUCache<Model> {
        return this.#field_12;
    }

    // 855 obf: bootstrap.bpv._rh
    method_456(): void {
        this.#field_10.method_380();
        this.#field_11.method_380();
        this.#field_12.method_380();
    }

    // 855 obf: bootstrap.bpv._rj
    method_457(arg0: number): void {
        this.#field_10.method_454(arg0);
        this.#field_11.method_454(arg0);
        this.#field_12.method_454(arg0);
    }
}
