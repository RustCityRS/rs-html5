import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { class_48 } from '../../../../unidentified/class_48';
import { Js5Archive } from '../Js5Archive';

// 783 obf: bootstrap.eh
export interface EffectAnimType {
    // 783 obf: bootstrap.eh._bev
    getID: () => unknown;

    // 783 obf: bootstrap.eh._mzo
    method_2207: () => number;

    // 783 obf: bootstrap.eh._mzq
    method_3739: () => boolean;

    // 783 obf: bootstrap.eh._mzr
    method_3740: () => boolean;

    // 783 obf: bootstrap.eh._kqi
    method_1851: () => boolean;

    // 783 obf: bootstrap.eh.decode
    decode: (arg0: Packet) => void;

    // 783 obf: bootstrap.eh._krm
    method_1891: (arg0: unknown, arg1?: unknown, arg2?: unknown) => ModelRT7 | null;

    // 783 obf: bootstrap.eh._cck
    method_1138: () => unknown;
}

// 783 obf: bootstrap.eh.a
// 783 obf: bootstrap.eh
export const EffectAnimType = (arg0: {
    // 783 obf: bootstrap._ha
    myID: number;
    // 783 obf: bootstrap._hc
    field_169: {
        method_3282: () => { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void };
        method_3283: () => { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void };
        method_1844: () =>
            | { method_582: (arg0: unknown, arg1: number, arg2: number) => unknown }
            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
    };
}) => {
    let method_7727: (arg0: Packet, arg1: number) => void;
    let var2: () => unknown;

    let var3: {
        // 783 obf: bootstrap._dxb
        method_3282: () => { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void };

        // 783 obf: bootstrap._dxd
        method_3283: () => { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void };

        // 783 obf: bootstrap._qu
        method_1844: () =>
            | { method_582: (arg0: unknown, arg1: number, arg2: number) => unknown }
            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
    };
    let var4: number;

    if (arg0.myID !== undefined && arg0.field_169 !== undefined) {
        var4 = arg0.myID;
        var3 = arg0.field_169;
    } else {
        throw new Error('1459 ');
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

    let var15: number = HillChange.field_951;

    let var16: number;
    let var17 = true;

    const var18: EffectAnimType = {
        // 783 obf: bootstrap.eh._bev
        getID() {
            return var4;
        },

        // 783 obf: bootstrap.eh._mzo
        method_2207(): number {
            return var6;
        },

        // 783 obf: bootstrap.eh._mzq
        method_3739(): boolean {
            return var14;
        },

        // 783 obf: bootstrap.eh._mzr
        method_3740(): boolean {
            return var15 === HillChange.field_954;
        },

        // 783 obf: bootstrap.eh._kqi
        method_1851(): boolean {
            return var17;
        },

        // 783 obf: bootstrap.eh.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1460 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7727(arg0, var1_2);
            }
        },

        method_1891(arg0: unknown, arg1?: unknown, arg2?: unknown) {
            let var1: ModelRT7 | null = null;
            var1 = (
                var3.method_3282() as (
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
                    // 783 obf: bootstrap._mzv
                    field_3821: Model | null;
                };
                (var3_2.field_3821 as Model | {} | null | undefined) = var2_2;
                var1 = new (ModelRT7 as (new (arg0_2: typeof var2_2, arg1: undefined, arg2: typeof arg0) => ModelRT7) & typeof ModelRT7)(
                    var2_2,
                    undefined,
                    arg0
                );
                (
                    var3.method_3282() as (
                        { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void }
                    ) & {
                        put: (arg0: ModelRT7, arg1: number, arg2: number) => void;
                    }
                ).put(var1, 1, var5);
            }
            return var1;
        },

        method_1138() {
            let var1 = (
                var3.method_3283() as ({ find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void }) & {
                    find: (arg0: number) => unknown;
                }
            ).find(var5);
            if (var1 === null) {
                if (!(var3.method_1844() as (| { method_582: (arg0: unknown, arg1: number, arg2: number) => unknown } | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }) & { method_582: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_582(Js5Archive.field_996, var5, 0)) {
                    return null;
                }
                var1 = new (Model as (new (arg0: unknown) => Model) & typeof Model)(
                    (
                        var3.method_1844() as (
                            | { method_582: (arg0: unknown, arg1: number, arg2: number) => unknown }
                            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }
                        ) & { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }
                    ).getFile(Js5Archive.field_996, var5, 0, Js5FetchPriority.field_393)
                );
                if ((var1 as { method_1819: () => number }).method_1819() < 13) {
                    (var1 as { method_1823: (arg0: number) => void }).method_1823(2);
                }
                if (var7 !== undefined) {
                    (
                        var1 as { method_1825: (arg0: Float32Array<ArrayBufferLike>, arg1: Float32Array<ArrayBufferLike>) => void }
                    ).method_1825(var7, var8);
                }
                if (var9 !== undefined) {
                    (
                        var1 as { method_1827: (arg0: Float32Array<ArrayBufferLike>, arg1: Float32Array<ArrayBufferLike>) => void }
                    ).method_1827(var9, var10);
                }
                if (var11 !== 1 || var12 !== 1) {
                    (var1 as { scale: (arg0: number, arg1: number, arg2: number) => void }).scale(var11, var12, var11);
                }
                (
                    var3.method_3283() as (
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
    method_7727 = (arg0: Packet, arg1: number): void => {
        if (arg1 === 1) {
            var5 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            var6 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            var11 = arg0.method_171() / class_48.field_2818;
        } else if (arg1 === 5) {
            var12 = arg0.method_171() / class_48.field_2818;
        } else if (arg1 === 6) {
            var13 = arg0.method_171();
        } else if (arg1 === 7) {
            arg0.g1();
        } else if (arg1 === 8) {
            arg0.g1();
        } else if (arg1 === 9) {
            var15 = HillChange.field_954;
            var16 = class_48.field_2819;
        } else if (arg1 === 10) {
            var14 = true;
        } else if (arg1 === 15) {
            var15 = HillChange.field_954;
            var16 = arg0.method_171();
        } else if (arg1 === 16) {
            var15 = HillChange.field_954;
            var16 = arg0.g4();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            var7 = new Float32Array(var1);
            var8 = new Float32Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                var7[var2] = arg0.method_171();
                var8[var2] = arg0.method_171();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            var9 = new Float32Array(var3);
            var10 = new Float32Array(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                var9[var4] = arg0.method_171();
                var10[var4] = arg0.method_171();
            }
        } else if (arg1 === 44) {
            arg0.method_171();
        } else if (arg1 === 45) {
            arg0.method_171();
        } else if (arg1 === 46) {
            var17 = false;
        }
    };

    const var20 = var18.method_1891;

    var2 = var18.method_1138;
    return var18;
};
