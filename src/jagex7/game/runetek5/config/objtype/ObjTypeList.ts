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

// 831 obf: bootstrap.xw
export class ObjTypeList {
    // 831 obf: bootstrap.xw._lwt
    readonly field_2510: string | undefined;
    // 831 obf: bootstrap.xw._lwu
    readonly field_2509: string | undefined;
    // 831 obf: bootstrap.xw._lww
    readonly field_2515: string | undefined;
    readonly #method_8014: () => void;
    readonly #field_5: {
        // 831 obf: bootstrap.id
        id: number;
    } | null;
    #field_6: unknown;
    readonly #field_7: typeof Js5ResourceProvider;
    readonly #field_8: number;
    readonly #field_9: {
        // 831 obf: bootstrap._equ
        method_1483: (arg0: number, arg1: number) => { method_3851: () => unknown };
    } | null;
    readonly #field_10;
    readonly #field_11;
    readonly #field_12;
    #field_13: { id: number; name: string; getStockMarket: boolean }[] | undefined;
    #field_15 = 0;
    #field_16 = 0;
    readonly #field_17: (string | null)[];
    readonly #field_18: (string | null)[];

    // 831 obf: bootstrap.xw.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._qu
        field_1611: unknown;
        // 831 obf: bootstrap._qv
        field_1551: unknown;
        // 831 obf: bootstrap._lwx
        field_4228: boolean;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
    }) {
        if (arg0.field_1611 === undefined || arg0.field_1551 === undefined || arg0.field_4228 === undefined || arg0.js5ResourceProvider === null || arg0.field_1946 === undefined) {
            throw new Error('455 ');
        }

        this.#field_10 = new LRUCache<ObjType>({ cacheSize: 64 });
        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 1e3,

            // 831 obf: bootstrap.xw._qr
            method_158(arg0: ModelRT7): void {
                arg0.method_417();
            },

            // 831 obf: bootstrap.xw._qs
            method_157(arg0: ModelRT7): void {
                arg0.method_418();
            }
        });
        this.#field_12 = new LRUCache<Model>({ cacheSize: 1e3 });
        this.#method_8014 = (): void => {
            this.#field_13 = undefined;
            this.#field_16 = 0;
            this.#field_15 = 0;
        };

        this.#field_5 = arg0.field_1551 as {
            // 831 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_6 = arg0.field_4228;
        this.#field_7 = arg0.js5ResourceProvider;
        this.#field_9 = arg0.field_1946 as {
            // 831 obf: bootstrap._equ
            method_1483: (arg0: number, arg1: number) => { method_3851: () => unknown };
        } | null;
        const var19 = this.#field_7.method_669(Js5Archive.field_1072)!.method_1151();
        this.#field_8 =
            var19 * Js5ConfigGroup_.method_795(Js5ConfigGroup_.field_1277.field_1273) +
            this.#field_7.method_669(Js5Archive.field_1072)!.method_670(var19);
        this.#field_17 = [null, null, LocalisedText.field_2514[this.#field_5!.id], null, null, LocalisedText.field_2632[this.#field_5!.id]];
        this.#field_18 = [null, null, null, null, LocalisedText.field_2515[this.#field_5!.id]];
        this.field_2510 = LocalisedText.field_2510[this.#field_5!.id];
        this.field_2509 = LocalisedText.field_2509[this.#field_5!.id];
        this.field_2515 = LocalisedText.field_2515[this.#field_5!.id];
    }

    // 831 obf: bootstrap.xw._ri
    method_2670(arg0: unknown): void {
        this.#field_6 = arg0;
        this.method_1987();
        this.#method_8014();
    }

    // 831 obf: bootstrap.xw._rj
    method_1583(): typeof Js5ResourceProvider {
        return this.#field_7;
    }

    // 831 obf: bootstrap.xw._qk
    method_1985(): number {
        return this.#field_8;
    }

    // 831 obf: bootstrap.xw._ql
    method_1998(): { method_1483: (arg0: number, arg1: number) => { method_3851: unknown } } | null {
        return this.#field_9;
    }

    // 831 obf: bootstrap.xw._lwo
    method_3522(): number {
        return this.#field_13!.length;
    }

    // 831 obf: bootstrap.xw._ico
    method_2476(arg0: number) {
        return this.#field_13![arg0];
    }

    // 831 obf: bootstrap.xw._lwp
    method_3521(): boolean {
        return this.#field_15 >= this.#field_8 && this.#field_8 !== 0;
    }

    // 831 obf: bootstrap.xw._lwr
    method_3921(): void {
        let var1: number;
        let var2_2: number;

        if (this.#field_13 === undefined) {
            this.#field_13 = new Array(this.#field_8);
        }
        if (this.#field_16 === 2) {
            return;
        }
        if (this.#field_16 === 0) {
            const var3 = this.#field_7.method_669(Js5Archive.field_1072)!.method_1151() + 1;
            for (var1 = this.#field_15, var2_2 = 0; var1 < var3 && var2_2++ < 1; var1++) {
                if (this.#field_7.method_668(Js5Archive.field_1072, var1, Priority.HIGH)) {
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
                        if (var4.method_2553() === -1 && var4.method_2557() === -1 && var4.method_2559() === -1 && var4.method_3267() === 0) {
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

    // 831 obf: bootstrap.xw.list
    list(arg0: number): ObjType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2_2 = this.#field_7.getFile(
                Js5Archive.field_1072,
                Js5ConfigGroup_.method_796(arg0, Js5ConfigGroup_.field_1277.field_1273),
                Js5ConfigGroup_.method_797(arg0, Js5ConfigGroup_.field_1277.field_1273),
                Js5FetchPriority.field_1050,
                Js5ConfigGroup_.field_1277.priority
            );
            if (var2_2 === null) {
                return null;
            }
            var1 = new ObjType(arg0, this, this.#field_17.slice(0), this.#field_18.slice(0), this.#field_5!.id);
            if (var2_2 !== undefined) {
                var1.decode(var2_2);
            }
            var1.postDecode();
            if (var1.method_2553() !== -1) {
                const var3: ObjType | null = this.list(var1.method_2553());
                const var4: ObjType | null = this.list(var1.method_2554());
                if (var3 === null || var4 === null) {
                    return null;
                }
                var1.method_3281(DerivedObjType.field_3664, var3, var4, undefined);
            }
            if (var1.method_2555() !== -1) {
                const var5_2: ObjType | null = this.list(var1.method_2555());
                const var6_2: ObjType | null = this.list(var1.method_2556());
                if (var5_2 === null || var6_2 === null) {
                    return null;
                }
                var1.method_3281(DerivedObjType.field_3667, var5_2, var6_2, this.field_2515);
            }
            if (var1.method_2557() !== -1) {
                const var7_2: ObjType | null = this.list(var1.method_2557());
                const var8: ObjType | null = this.list(var1.method_2558());
                if (var7_2 === null || var8 === null) {
                    return null;
                }
                var1.method_3281(DerivedObjType.field_3665, var7_2, var8, this.field_2509);
            }
            if (var1.method_2559() !== -1) {
                const var9_2: ObjType | null = this.list(var1.method_2559());
                const var10_2: ObjType | null = this.list(var1.method_2560());
                if (var9_2 === null || var10_2 === null) {
                    return null;
                }
                var1.method_3281(DerivedObjType.field_3666, var9_2, var10_2, this.field_2510);
            }
            if (!this.#field_6 && var1.members) {
                var1.method_3265(0);
                var1.method_3259(this.#field_17);
                var1.method_3261(this.#field_18);
                var1.method_3266(false);
                var1.method_3263(null);
                const var11 = var1.method_2407();
                if (var11 !== null) {
                    let var12 = true;
                    for (const var13 in var11) {
                        if (var11[var13] === undefined) {
                            continue;
                        }
                        const var14_2 = this.#field_9!.method_1483(Js5ConfigGroup_.field_1278.field_1267, parseInt(var13));
                        if (var14_2 === null) {
                            return null;
                        }
                        if (var14_2.method_3851()) {
                            delete var11[var13];
                        } else {
                            var12 = false;
                        }
                    }
                    if (var12) {
                        var1.method_3270(null);
                    }
                }
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 831 obf: bootstrap.xw._qj
    method_2619(): unknown {
        return this.#field_6;
    }

    // 831 obf: bootstrap.xw._eca
    method_3278(): LRUCache<ModelRT7> {
        return this.#field_11;
    }

    // 831 obf: bootstrap.xw._ecb
    method_3279(): LRUCache<Model> {
        return this.#field_12;
    }

    // 831 obf: bootstrap.xw._ru
    method_1987(): void {
        this.#field_10.method_154();
        this.#field_11.method_154();
        this.#field_12.method_154();
    }

    // 831 obf: bootstrap.xw._rv
    method_1988(arg0: number): void {
        this.#field_10.method_160(arg0);
        this.#field_11.method_160(arg0);
        this.#field_12.method_160(arg0);
    }
}
