import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { class_149 } from '../../../../unidentified/class_149';
import { Js5Archive } from '../Js5Archive';

// 789 obf: bootstrap.boh
export interface EffectAnimType {
    // 789 obf: bootstrap.boh._ber
    getID: () => unknown;

    // 789 obf: bootstrap.boh._nhg
    method_2291: () => number;

    // 789 obf: bootstrap.boh._nhi
    method_2845: () => boolean;

    // 789 obf: bootstrap.boh._nhj
    method_2846: () => boolean;

    // 789 obf: bootstrap.boh._kug
    method_2705: () => boolean;

    // 789 obf: bootstrap.boh.decode
    decode: (arg0: Packet) => void;

    // 789 obf: bootstrap.boh._kvp
    method_2847: (arg0: unknown, arg1?: unknown, arg2?: unknown) => ModelRT7 | null;

    // 789 obf: bootstrap.boh._cdd
    method_411: () => unknown;
}

// 789 obf: bootstrap.boh.a
// 789 obf: bootstrap.boh
export const EffectAnimType = (arg0: {
    // 789 obf: bootstrap._hc
    myID: number;
    // 789 obf: bootstrap._he
    field_1624: {
        method_2843: () => { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void };
        method_2844: () => { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void };
        method_1591: () =>
            | { method_858: (arg0: unknown, arg1: number, arg2: number) => unknown }
            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
    };
}) => {
    let method_7733: (arg0: Packet, arg1: number) => void;
    let var2: () => unknown;

    let var3: {
        // 789 obf: bootstrap._dzk
        method_2843: () => { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void };

        // 789 obf: bootstrap._dzm
        method_2844: () => { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void };

        // 789 obf: bootstrap._qr
        method_1591: () =>
            | { method_858: (arg0: unknown, arg1: number, arg2: number) => unknown }
            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
    };
    let var4: number;

    if (arg0.myID !== undefined && arg0.field_1624 !== undefined) {
        var4 = arg0.myID;
        var3 = arg0.field_1624;
    } else {
        throw new Error('999 ');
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

    let var15: number = HillChange.field_558;

    let var16: number;
    let var17 = true;

    const var18: EffectAnimType = {
        // 789 obf: bootstrap.boh._ber
        getID() {
            return var4;
        },

        // 789 obf: bootstrap.boh._nhg
        method_2291(): number {
            return var6;
        },

        // 789 obf: bootstrap.boh._nhi
        method_2845(): boolean {
            return var14;
        },

        // 789 obf: bootstrap.boh._nhj
        method_2846(): boolean {
            return var15 === HillChange.field_561;
        },

        // 789 obf: bootstrap.boh._kug
        method_2705(): boolean {
            return var17;
        },

        // 789 obf: bootstrap.boh.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1000 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7733(arg0, var1_2);
            }
        },

        method_2847(arg0: unknown, arg1?: unknown, arg2?: unknown) {
            let var1: ModelRT7 | null = null;
            var1 = (
                var3.method_2843() as (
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
                    // 789 obf: bootstrap._nhn
                    field_3258: Model | null;
                };
                (var3_2.field_3258 as Model | {} | null | undefined) = var2_2;
                var1 = new (ModelRT7 as (new (arg0_2: typeof var2_2, arg1: undefined, arg2: typeof arg0) => ModelRT7) & typeof ModelRT7)(
                    var2_2,
                    undefined,
                    arg0
                );
                (
                    var3.method_2843() as (
                        { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void }
                    ) & {
                        put: (arg0: ModelRT7, arg1: number, arg2: number) => void;
                    }
                ).put(var1, 1, var5);
            }
            return var1;
        },

        method_411() {
            let var1 = (
                var3.method_2844() as ({ find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void }) & {
                    find: (arg0: number) => unknown;
                }
            ).find(var5);
            if (var1 === null) {
                if (!(var3.method_1591() as (| { method_858: (arg0: unknown, arg1: number, arg2: number) => unknown } | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }) & { method_858: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_858(Js5Archive.field_277, var5, 0)) {
                    return null;
                }
                var1 = new (Model as (new (arg0: unknown) => Model) & typeof Model)(
                    (
                        var3.method_1591() as (
                            | { method_858: (arg0: unknown, arg1: number, arg2: number) => unknown }
                            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }
                        ) & { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }
                    ).getFile(Js5Archive.field_277, var5, 0, Js5FetchPriority.field_210)
                );
                if ((var1 as { method_1470: () => number }).method_1470() < 13) {
                    (var1 as { method_1474: (arg0: number) => void }).method_1474(2);
                }
                if (var7 !== undefined) {
                    (
                        var1 as { method_1476: (arg0: Float32Array<ArrayBufferLike>, arg1: Float32Array<ArrayBufferLike>) => void }
                    ).method_1476(var7, var8);
                }
                if (var9 !== undefined) {
                    (
                        var1 as { method_1478: (arg0: Float32Array<ArrayBufferLike>, arg1: Float32Array<ArrayBufferLike>) => void }
                    ).method_1478(var9, var10);
                }
                if (var11 !== 1 || var12 !== 1) {
                    (var1 as { scale: (arg0: number, arg1: number, arg2: number) => void }).scale(var11, var12, var11);
                }
                (
                    var3.method_2844() as (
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
    method_7733 = (arg0: Packet, arg1: number): void => {
        if (arg1 === 1) {
            var5 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            var6 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            var11 = arg0.method_46() / class_149.field_1679;
        } else if (arg1 === 5) {
            var12 = arg0.method_46() / class_149.field_1679;
        } else if (arg1 === 6) {
            var13 = arg0.method_46();
        } else if (arg1 === 7) {
            arg0.g1();
        } else if (arg1 === 8) {
            arg0.g1();
        } else if (arg1 === 9) {
            var15 = HillChange.field_561;
            var16 = class_149.field_1680;
        } else if (arg1 === 10) {
            var14 = true;
        } else if (arg1 === 15) {
            var15 = HillChange.field_561;
            var16 = arg0.method_46();
        } else if (arg1 === 16) {
            var15 = HillChange.field_561;
            var16 = arg0.g4();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            var7 = new Float32Array(var1);
            var8 = new Float32Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                var7[var2] = arg0.method_46();
                var8[var2] = arg0.method_46();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            var9 = new Float32Array(var3);
            var10 = new Float32Array(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                var9[var4] = arg0.method_46();
                var10[var4] = arg0.method_46();
            }
        } else if (arg1 === 44) {
            arg0.method_46();
        } else if (arg1 === 45) {
            arg0.method_46();
        } else if (arg1 === 46) {
            var17 = false;
        }
    };

    const var20 = var18.method_2847;

    var2 = var18.method_411;
    return var18;
};
