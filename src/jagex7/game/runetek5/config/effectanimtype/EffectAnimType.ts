import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { class_1 } from '../../../../unidentified/class_1';
import { Js5Archive } from '../Js5Archive';

// 780 obf: bootstrap.bcy
export interface EffectAnimType {
    // 780 obf: bootstrap.bcy._bfj
    getID: () => unknown;

    // 780 obf: bootstrap.bcy._nah
    method_1484: () => number;

    // 780 obf: bootstrap.bcy._naj
    method_2076: () => boolean;

    // 780 obf: bootstrap.bcy._kql
    method_1932: () => boolean;

    // 780 obf: bootstrap.bcy.decode
    decode: (arg0: Packet) => void;

    // 780 obf: bootstrap.bcy._krl
    method_1483: (arg0: unknown, arg1: unknown, arg2: unknown) => ModelRT7 | null;

    // 780 obf: bootstrap.bcy._ccz
    method_887: () => unknown;
}

// 780 obf: bootstrap.bcy.a
// 780 obf: bootstrap.bcy
export const EffectAnimType = (arg0: {
    // 780 obf: bootstrap._gv
    myID: number;
    // 780 obf: bootstrap._gx
    field_2127: {
        method_2043: () => { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void };
        method_2044: () => { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void };
        method_1983: () =>
            | { method_539: (arg0: unknown, arg1: number, arg2: number) => unknown }
            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
    };
}) => {
    let method_7592: (arg0: Packet, arg1: number) => void;
    let var2: () => unknown;

    let var3: {
        // 780 obf: bootstrap._dxv
        method_2043: () => { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void };

        // 780 obf: bootstrap._dxw
        method_2044: () => { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void };

        // 780 obf: bootstrap._qt
        method_1983: () =>
            | { method_539: (arg0: unknown, arg1: number, arg2: number) => unknown }
            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
    };
    let var4: number;

    if (arg0.myID !== undefined && arg0.field_2127 !== undefined) {
        var4 = arg0.myID;
        var3 = arg0.field_2127;
    } else {
        throw new Error('1175 ');
    }
    let var5: number;
    let var6 = -1;

    let var7: Float32Array;
    let var8: Float32Array;
    let var9: Float32Array;
    let var10: Float32Array;
    let var11 = 1;
    let var12 = 1;
    let var13 = 0;
    let var14 = false;

    let var15: number = HillChange.field_1022;
    let var16: number;
    let var17 = true;

    const var18: EffectAnimType = {
        // 780 obf: bootstrap.bcy._bfj
        getID() {
            return var4;
        },

        // 780 obf: bootstrap.bcy._nah
        method_1484(): number {
            return var6;
        },

        // 780 obf: bootstrap.bcy._naj
        method_2076(): boolean {
            return var14;
        },

        // 780 obf: bootstrap.bcy._kql
        method_1932(): boolean {
            return var17;
        },

        // 780 obf: bootstrap.bcy.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1176 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7592(arg0, var1_2);
            }
        },

        method_1483(arg0: unknown, arg1: unknown, arg2: unknown) {
            let var1: ModelRT7 | null;

            var1 = null;
            var1 = (
                var3.method_2043() as (
                    { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void }
                ) & {
                    find: (arg0: number) => ModelRT7 | null;
                }
            ).find(var5) as ModelRT7 | null;
            if (var1 === null) {
                const var2_2 = var2();
                if (var2_2 === null) {
                    return null;
                }
                const var3_2 = {} as {
                    // 780 obf: bootstrap._nas
                    field_2733: Model | null;
                    // 780 obf: bootstrap._bk
                    field_266: unknown;
                };
                (var3_2.field_2733 as Model | {} | null | undefined) = var2_2;
                if (var15 === HillChange.field_1022) {
                    var3_2.field_266 = arg0;
                } else {
                    var3_2.field_266 = null;
                }
                var1 = new (ModelRT7 as (new (arg0: typeof var2_2, arg1: undefined, arg2: unknown) => ModelRT7) & typeof ModelRT7)(
                    var2_2,
                    undefined,
                    var15 === HillChange.field_1022 ? arg0 : null
                );
                (
                    var3.method_2043() as (
                        { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void }
                    ) & {
                        put: (arg0: ModelRT7, arg1: number, arg2: number) => void;
                    }
                ).put(var1, 1, var5);
            }
            if (var15 === HillChange.field_1022 || var15 === HillChange.field_1025) {
                return var1;
            }
            const var4 = new (
                ModelRT7 as (new (arg0_2: undefined, arg1: undefined, arg2: typeof arg0, arg3: undefined, arg4: typeof var1) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, arg0, undefined, var1);
            (
                var4.method_1005 as ((
                    arg0: number,
                    arg1: number,
                    arg2_2: (arg0: number, arg1: number) => number,
                    arg3: typeof arg2
                ) => void) &
                    typeof var4.method_1005
            )(var15, var16, arg1 as (arg0: number, arg1: number) => number, arg2);
            var4.method_617(false);
            return var4;
        },

        method_887() {
            let var1 = (
                var3.method_2044() as ({ find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void }) & {
                    find: (arg0: number) => unknown;
                }
            ).find(var5);
            if (var1 === null) {
                if (!(var3.method_1983() as (| { method_539: (arg0: unknown, arg1: number, arg2: number) => unknown } | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }) & { method_539: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_539(Js5Archive.field_876, var5, 0)) {
                    return null;
                }
                var1 = new (Model as (new (arg0: unknown) => Model) & typeof Model)(
                    (
                        var3.method_1983() as (
                            | { method_539: (arg0: unknown, arg1: number, arg2: number) => unknown }
                            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }
                        ) & { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }
                    ).getFile(Js5Archive.field_876, var5, 0, Js5FetchPriority.field_574)
                );
                if ((var1 as { method_1900: () => number }).method_1900() < 13) {
                    (var1 as { method_1904: (arg0: number) => void }).method_1904(2);
                }
                if (var7 !== undefined) {
                    (
                        var1 as { method_1906: (arg0: Float32Array<ArrayBufferLike>, arg1: Float32Array<ArrayBufferLike>) => void }
                    ).method_1906(var7, var8);
                }
                if (var9 !== undefined) {
                    (
                        var1 as { method_1908: (arg0: Float32Array<ArrayBufferLike>, arg1: Float32Array<ArrayBufferLike>) => void }
                    ).method_1908(var9, var10);
                }
                if (var11 !== 1 || var12 !== 1) {
                    (var1 as { scale: (arg0: number, arg1: number, arg2: number) => void }).scale(var11, var12, var11);
                }
                (
                    var3.method_2044() as (
                        { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void }
                    ) & {
                        put: (arg0: unknown, arg1: number, arg2: number) => void;
                    }
                ).put(var1, 1, var5);
            }
            return var1;
        }
    };

    const var19 = var18.decode;
    method_7592 = (arg0: Packet, arg1: number): void => {
        if (arg1 === 1) {
            var5 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            var6 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            var11 = arg0.method_69() / class_1.field_2729;
        } else if (arg1 === 5) {
            var12 = arg0.method_69() / class_1.field_2729;
        } else if (arg1 === 6) {
            var13 = arg0.method_69();
        } else if (arg1 === 7) {
            arg0.g1();
        } else if (arg1 === 8) {
            arg0.g1();
        } else if (arg1 === 9) {
            var15 = HillChange.field_1025;
            var16 = class_1.field_2730;
        } else if (arg1 === 10) {
            var14 = true;
        } else if (arg1 === 11) {
            var15 = HillChange.field_1023;
        } else if (arg1 === 12) {
            var15 = HillChange.field_1026;
        } else if (arg1 === 13) {
            var15 = HillChange.field_1027;
        } else if (arg1 === 14) {
            var15 = HillChange.field_1024;
            var16 = arg0.g1() * class_1.field_2731;
        } else if (arg1 === 15) {
            var15 = HillChange.field_1025;
            var16 = arg0.method_69();
        } else if (arg1 === 16) {
            var15 = HillChange.field_1025;
            var16 = arg0.g4();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            var7 = new Float32Array(var1);
            var8 = new Float32Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                var7[var2] = arg0.method_69();
                var8[var2] = arg0.method_69();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            var9 = new Float32Array(var3);
            var10 = new Float32Array(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                var9[var4] = arg0.method_69();
                var10[var4] = arg0.method_69();
            }
        } else if (arg1 === 44) {
            arg0.method_69();
        } else if (arg1 === 45) {
            arg0.method_69();
        } else if (arg1 === 46) {
            var17 = false;
        }
    };

    const var20 = var18.method_1483;

    var2 = var18.method_887;
    return var18;
};
