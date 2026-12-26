import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { Js5Archive } from '../Js5Archive';
import { EffectAnimConstants } from './EffectAnimConstants';

// 822 obf: bootstrap.sx
export interface EffectAnimType {
    // 822 obf: bootstrap.sx._bfm
    getID: () => unknown;

    // 822 obf: bootstrap.sx._nou
    method_2121: () => number;

    // 822 obf: bootstrap.sx._noy
    method_2490: () => boolean;

    // 822 obf: bootstrap.sx._npa
    method_2492: () => boolean;

    // 822 obf: bootstrap.sx._kyr
    method_2014: () => boolean;

    // 822 obf: bootstrap.sx.decode
    decode: (arg0: Packet) => void;

    // 822 obf: bootstrap.sx._laa
    method_2452: (arg0: unknown, arg1?: unknown, arg2?: unknown) => ModelRT7 | null;

    // 822 obf: bootstrap.sx._ccr
    method_916: () => unknown;
}

// 822 obf: bootstrap.sx.a
// 822 obf: bootstrap.sx
export const EffectAnimType = (arg0: {
    // 822 obf: bootstrap._he
    myID: number;
    // 822 obf: bootstrap._hg
    myList: {
        method_3894: () => { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void };
        method_3895: () => { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void };
        method_1107: () =>
            | { method_581: (arg0: unknown, arg1: number, arg2: number) => unknown }
            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
    };
}) => {
    let method_7992: (arg0: Packet, arg1: number) => void;
    let var2: () => unknown;

    let var3: {
        // 822 obf: bootstrap._ebv
        method_3894: () => { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void };

        // 822 obf: bootstrap._ebw
        method_3895: () => { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void };

        // 822 obf: bootstrap._qv
        method_1107: () =>
            | { method_581: (arg0: unknown, arg1: number, arg2: number) => unknown }
            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
    };
    let var4: number;

    if (arg0.myID !== undefined && arg0.myList !== undefined) {
        var4 = arg0.myID;
        var3 = arg0.myList;
    } else {
        throw new Error('1308 ');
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

    let var15: number = HillChange.field_828;

    let var16: number;
    let var17 = true;

    const var18 = {
        // 822 obf: bootstrap.sx._bfm
        getID() {
            return var4;
        },

        // 822 obf: bootstrap.sx._nou
        method_2121(): number {
            return var6;
        },

        // 822 obf: bootstrap.sx._noy
        method_2490(): boolean {
            return var14;
        },

        // 822 obf: bootstrap.sx._npa
        method_2492(): boolean {
            return var15 === HillChange.field_831;
        },

        // 822 obf: bootstrap.sx._kyr
        method_2014(): boolean {
            return var17;
        },

        // 822 obf: bootstrap.sx.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1309 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7992(arg0, var1_2);
            }
        }
    } as EffectAnimType;
    const var19 = var18.decode;
    method_7992 = (arg0: Packet, arg1: number): void => {
        if (arg1 === 1) {
            var5 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            var6 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            var11 = arg0.method_116() / EffectAnimConstants.field_1580;
        } else if (arg1 === 5) {
            var12 = arg0.method_116() / EffectAnimConstants.field_1580;
        } else if (arg1 === 6) {
            var13 = arg0.method_116();
        } else if (arg1 === 7) {
            arg0.g1();
        } else if (arg1 === 8) {
            arg0.g1();
        } else if (arg1 === 9) {
            var15 = HillChange.field_831;
            var16 = EffectAnimConstants.field_1581;
        } else if (arg1 === 10) {
            var14 = true;
        } else if (arg1 === 15) {
            var15 = HillChange.field_831;
            var16 = arg0.method_116();
        } else if (arg1 === 16) {
            var15 = HillChange.field_831;
            var16 = arg0.g4();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            var7 = new Float32Array(var1);
            var8 = new Float32Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                var7[var2] = arg0.method_116();
                var8[var2] = arg0.method_116();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            var9 = new Float32Array(var3);
            var10 = new Float32Array(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                var9[var4] = arg0.method_116();
                var10[var4] = arg0.method_116();
            }
        } else if (arg1 === 44) {
            arg0.method_116();
        } else if (arg1 === 45) {
            arg0.method_116();
        } else if (arg1 === 46) {
            var17 = false;
        }
    };
    {
        var18.method_2452 = (arg0: unknown, arg1?: unknown, arg2?: unknown) => {
            let var1: ModelRT7 | null = null;
            var1 = (
                var3.method_3894() as (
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

                const var3_2 = {
                    field_4084: var2_2
                } as {
                    // 822 obf: bootstrap._npf
                    field_4084: Model | null;
                };

                var1 = new (ModelRT7 as (new (arg0_2: typeof var2_2, arg1: undefined, arg2: typeof arg0) => ModelRT7) & typeof ModelRT7)(
                    var2_2,
                    undefined,
                    arg0
                );
                (
                    var3.method_3894() as (
                        { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void }
                    ) & { put: (arg0: ModelRT7, arg1: number, arg2: number) => void }
                ).put(var1, 1, var5);
            }
            return var1;
        };
        const var20 = var18.method_2452;
        var18.method_916 = () => {
            let var1 = (
                var3.method_3895() as ({ find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void }) & {
                    find: (arg0: number) => unknown;
                }
            ).find(var5);
            if (var1 === null) {
                if (!(var3.method_1107() as (| { method_581: (arg0: unknown, arg1: number, arg2: number) => unknown } | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }) & { method_581: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_581(Js5Archive.field_568, var5, 0)) {
                    return null;
                }
                var1 = new (Model as (new (arg0: unknown) => Model) & typeof Model)(
                    (
                        var3.method_1107() as (
                            | { method_581: (arg0: unknown, arg1: number, arg2: number) => unknown }
                            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }
                        ) & { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }
                    ).getFile(Js5Archive.field_568, var5, 0, Js5FetchPriority.field_191)
                );
                if ((var1 as { method_1093: () => number }).method_1093() < 13) {
                    (var1 as { method_1100: (arg0: number) => void }).method_1100(2);
                }
                if (var7 !== undefined) {
                    (
                        var1 as { method_1102: (arg0: Float32Array<ArrayBufferLike>, arg1: Float32Array<ArrayBufferLike>) => void }
                    ).method_1102(var7, var8);
                }
                if (var9 !== undefined) {
                    (
                        var1 as { method_1104: (arg0: Float32Array<ArrayBufferLike>, arg1: Float32Array<ArrayBufferLike>) => void }
                    ).method_1104(var9, var10);
                }
                if (var11 !== 1 || var12 !== 1) {
                    (var1 as { scale: (arg0: number, arg1: number, arg2: number) => void }).scale(var11, var12, var11);
                }
                (
                    var3.method_3895() as (
                        { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void }
                    ) & {
                        put: (arg0: unknown, arg1: number, arg2: number) => void;
                    }
                ).put(var1, 1, var5);
            }
            return var1;
        };
        var2 = var18.method_916;
    }
    return var18;
};
