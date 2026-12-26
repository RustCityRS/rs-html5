import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { Js5Archive } from '../Js5Archive';
import { EffectAnimConstants } from './EffectAnimConstants';

// 831 obf: bootstrap.bjq
export interface EffectAnimType {
    // 831 obf: bootstrap.bjq._bgb
    getID: () => unknown;

    // 831 obf: bootstrap.bjq._nur
    method_1950: () => number;

    // 831 obf: bootstrap.bjq._nus
    method_3577: () => boolean;

    // 831 obf: bootstrap.bjq._nut
    method_3578: () => boolean;

    // 831 obf: bootstrap.bjq._leq
    method_2484: () => boolean;

    // 831 obf: bootstrap.bjq.decode
    decode: (arg0: Packet) => void;

    // 831 obf: bootstrap.bjq._lga
    method_2552: (arg0: unknown, arg1?: unknown, arg2?: unknown) => ModelRT7 | null;

    // 831 obf: bootstrap.bjq._cdx
    method_1056: () => unknown;
}

// 831 obf: bootstrap.bjq.a
// 831 obf: bootstrap.bjq
export const EffectAnimType = (arg0: {
    // 831 obf: bootstrap._he
    myID: number;
    // 831 obf: bootstrap._hf
    myList: {
        method_3278: () => { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void };
        method_3279: () => { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void };
        method_1583: () =>
            | { method_834: (arg0: unknown, arg1: number, arg2: number) => unknown }
            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
    };
}) => {
    let method_7979: (arg0: Packet, arg1: number) => void;
    let var2: () => unknown;

    let var3: {
        // 831 obf: bootstrap._eca
        method_3278: () => { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void };

        // 831 obf: bootstrap._ecb
        method_3279: () => { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void };

        // 831 obf: bootstrap._rj
        method_1583: () =>
            | { method_834: (arg0: unknown, arg1: number, arg2: number) => unknown }
            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
    };
    let var4: number;

    if (arg0.myID !== undefined && arg0.myList !== undefined) {
        var4 = arg0.myID;
        var3 = arg0.myList;
    } else {
        throw new Error('571 ');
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

    let var15: number = HillChange.field_880;

    let var16: number;
    let var17 = true;

    const var18 = {
        // 831 obf: bootstrap.bjq._bgb
        getID() {
            return var4;
        },

        // 831 obf: bootstrap.bjq._nur
        method_1950(): number {
            return var6;
        },

        // 831 obf: bootstrap.bjq._nus
        method_3577(): boolean {
            return var14;
        },

        // 831 obf: bootstrap.bjq._nut
        method_3578(): boolean {
            return var15 === HillChange.field_883;
        },

        // 831 obf: bootstrap.bjq._leq
        method_2484(): boolean {
            return var17;
        },

        // 831 obf: bootstrap.bjq.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('572 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_7979(arg0, var1_2);
            }
        }
    } as EffectAnimType;
    const var19 = var18.decode;
    method_7979 = (arg0: Packet, arg1: number): void => {
        if (arg1 === 1) {
            var5 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            var6 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            var11 = arg0.method_226() / EffectAnimConstants.field_2097;
        } else if (arg1 === 5) {
            var12 = arg0.method_226() / EffectAnimConstants.field_2097;
        } else if (arg1 === 6) {
            var13 = arg0.method_226();
        } else if (arg1 === 7) {
            arg0.g1();
        } else if (arg1 === 8) {
            arg0.g1();
        } else if (arg1 === 9) {
            var15 = HillChange.field_883;
            var16 = EffectAnimConstants.field_2098;
        } else if (arg1 === 10) {
            var14 = true;
        } else if (arg1 === 15) {
            var15 = HillChange.field_883;
            var16 = arg0.method_226();
        } else if (arg1 === 16) {
            var15 = HillChange.field_883;
            var16 = arg0.g4();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            var7 = new Float32Array(var1);
            var8 = new Float32Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                var7[var2] = arg0.method_226();
                var8[var2] = arg0.method_226();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            var9 = new Float32Array(var3);
            var10 = new Float32Array(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                var9[var4] = arg0.method_226();
                var10[var4] = arg0.method_226();
            }
        } else if (arg1 === 44) {
            arg0.method_226();
        } else if (arg1 === 45) {
            arg0.method_226();
        } else if (arg1 === 46) {
            var17 = false;
        }
    };
    {
        var18.method_2552 = (arg0: unknown, arg1?: unknown, arg2?: unknown) => {
            let var1: ModelRT7 | null = null;
            var1 = (
                var3.method_3278() as (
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
                    field_3974: var2_2
                } as {
                    // 831 obf: bootstrap._nuw
                    field_3974: Model | null;
                };

                var1 = new (ModelRT7 as (new (arg0_2: typeof var2_2, arg1: undefined, arg2: typeof arg0) => ModelRT7) & typeof ModelRT7)(
                    var2_2,
                    undefined,
                    arg0
                );
                (
                    var3.method_3278() as (
                        { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void }
                    ) & { put: (arg0: ModelRT7, arg1: number, arg2: number) => void }
                ).put(var1, 1, var5);
            }
            return var1;
        };
        const var20 = var18.method_2552;
        var18.method_1056 = () => {
            let var1 = (
                var3.method_3279() as ({ find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void }) & {
                    find: (arg0: number) => unknown;
                }
            ).find(var5);
            if (var1 === null) {
                if (!(var3.method_1583() as (| { method_834: (arg0: unknown, arg1: number, arg2: number) => unknown } | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }) & { method_834: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_834(Js5Archive.field_1063, var5, 0)) {
                    return null;
                }
                var1 = new (Model as (new (arg0: unknown) => Model) & typeof Model)(
                    (
                        var3.method_1583() as (
                            | { method_834: (arg0: unknown, arg1: number, arg2: number) => unknown }
                            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }
                        ) & { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }
                    ).getFile(Js5Archive.field_1063, var5, 0, Js5FetchPriority.field_1050)
                );
                if ((var1 as { method_1573: () => number }).method_1573() < 13) {
                    (var1 as { method_1576: (arg0: number) => void }).method_1576(2);
                }
                if (var7 !== undefined) {
                    (
                        var1 as { method_1578: (arg0: Float32Array<ArrayBufferLike>, arg1: Float32Array<ArrayBufferLike>) => void }
                    ).method_1578(var7, var8);
                }
                if (var9 !== undefined) {
                    (
                        var1 as { method_1580: (arg0: Float32Array<ArrayBufferLike>, arg1: Float32Array<ArrayBufferLike>) => void }
                    ).method_1580(var9, var10);
                }
                if (var11 !== 1 || var12 !== 1) {
                    (var1 as { scale: (arg0: number, arg1: number, arg2: number) => void }).scale(var11, var12, var11);
                }
                (
                    var3.method_3279() as (
                        { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void }
                    ) & {
                        put: (arg0: unknown, arg1: number, arg2: number) => void;
                    }
                ).put(var1, 1, var5);
            }
            return var1;
        };
        var2 = var18.method_1056;
    }
    return var18;
};
