import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { Js5Archive } from '../Js5Archive';
import { EffectAnimConstants } from './EffectAnimConstants';

// 858 obf: bootstrap.bfh
export interface EffectAnimType {
    // 858 obf: bootstrap.bfh._bfv
    getID: () => unknown;

    // 858 obf: bootstrap.bfh._nts
    getSeq: () => number;

    // 858 obf: bootstrap.bfh._ntu
    method_2106: () => boolean;

    // 858 obf: bootstrap.bfh._ntw
    method_2108: () => boolean;

    // 858 obf: bootstrap.bfh._ldb
    isShadowed: () => boolean;

    // 858 obf: bootstrap.bfh.decode
    decode: (arg0: Packet) => void;

    // 858 obf: bootstrap.bfh._lel
    method_1600: (arg0: unknown, arg1?: unknown, arg2?: unknown) => ModelRT7 | null;

    // 858 obf: bootstrap.bfh._cdz
    method_567: () => unknown;
}

// 858 obf: bootstrap.bfh.a
// 858 obf: bootstrap.bfh
export const EffectAnimType = (arg0: {
    // 858 obf: bootstrap._gz
    myID: number;
    // 858 obf: bootstrap._ha
    myList: {
        getModelCache: () => { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void };
        getUnlitModelCache: () => { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void };
        getJs5ResourceProvider: () =>
            | { fileReady: (arg0: unknown, arg1: number, arg2: number) => unknown }
            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
    };
}) => {
    let method_6687: (arg0: Packet, arg1: number) => void;
    let var2: () => unknown;

    let var3: {
        // 858 obf: bootstrap._dzg
        getModelCache: () => { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void };

        // 858 obf: bootstrap._dzh
        getUnlitModelCache: () => { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void };

        // 858 obf: bootstrap._qv
        getJs5ResourceProvider: () =>
            | { fileReady: (arg0: unknown, arg1: number, arg2: number) => unknown }
            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
    };
    let var4: number;

    if (arg0.myID !== undefined && arg0.myList !== undefined) {
        var4 = arg0.myID;
        var3 = arg0.myList;
    } else {
        throw new Error('1440 ');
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

    let var15: number = HillChange.field_396;

    let var16: number;
    let var17 = true;

    const var18 = {
        // 858 obf: bootstrap.bfh._bfv
        getID() {
            return var4;
        },

        // 858 obf: bootstrap.bfh._nts
        getSeq(): number {
            return var6;
        },

        // 858 obf: bootstrap.bfh._ntu
        method_2106(): boolean {
            return var14;
        },

        // 858 obf: bootstrap.bfh._ntw
        method_2108(): boolean {
            return var15 === HillChange.ROTATE$1;
        },

        // 858 obf: bootstrap.bfh._ldb
        isShadowed(): boolean {
            return var17;
        },

        // 858 obf: bootstrap.bfh.decode
        decode(arg0: Packet): void {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1441 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_6687(arg0, var1_2);
            }
        }
    } as EffectAnimType;
    const var19 = var18.decode;
    method_6687 = (arg0: Packet, arg1: number): void => {
        if (arg1 === 1) {
            var5 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            var6 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            var11 = arg0.g2() / EffectAnimConstants.field_1603;
        } else if (arg1 === 5) {
            var12 = arg0.g2() / EffectAnimConstants.field_1603;
        } else if (arg1 === 6) {
            var13 = arg0.g2();
        } else if (arg1 === 7) {
            arg0.g1();
        } else if (arg1 === 8) {
            arg0.g1();
        } else if (arg1 === 9) {
            var15 = HillChange.ROTATE$1;
            var16 = EffectAnimConstants.field_1604;
        } else if (arg1 === 10) {
            var14 = true;
        } else if (arg1 === 15) {
            var15 = HillChange.ROTATE$1;
            var16 = arg0.g2();
        } else if (arg1 === 16) {
            var15 = HillChange.ROTATE$1;
            var16 = arg0.g4();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            var7 = new Float32Array(var1);
            var8 = new Float32Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                var7[var2] = arg0.g2();
                var8[var2] = arg0.g2();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            var9 = new Float32Array(var3);
            var10 = new Float32Array(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                var9[var4] = arg0.g2();
                var10[var4] = arg0.g2();
            }
        } else if (arg1 === 44) {
            arg0.g2();
        } else if (arg1 === 45) {
            arg0.g2();
        } else if (arg1 === 46) {
            var17 = false;
        }
    };
    {
        var18.method_1600 = (arg0: unknown, arg1?: unknown, arg2?: unknown) => {
            let var1: ModelRT7 | null = null;
            var1 = (
                var3.getModelCache() as (
                    { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void }
                ) & { find: (arg0: number) => ModelRT7 | null }
            ).find(var5) as ModelRT7 | null;
            if (var1 === null) {
                const var2_2 = var2();
                if (var2_2 === null) {
                    return null;
                }

                const var3_2 = {
                    field_2275: var2_2
                } as {
                    // 858 obf: bootstrap._nty
                    field_2275: Model | null;
                };

                var1 = new (ModelRT7 as (new (arg0_2: typeof var2_2, arg1: undefined, arg2: typeof arg0) => ModelRT7) & typeof ModelRT7)(
                    var2_2,
                    undefined,
                    arg0
                );
                (
                    var3.getModelCache() as (
                        { find: (arg0: number) => unknown } | { put: (arg0: ModelRT7 | null, arg1: number, arg2: number) => void }
                    ) & { put: (arg0: ModelRT7, arg1: number, arg2: number) => void }
                ).put(var1, 1, var5);
            }
            return var1;
        };
        const var20 = var18.method_1600;
        var18.method_567 = () => {
            let var1 = (
                var3.getUnlitModelCache() as (
                    { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void }
                ) & { find: (arg0: number) => unknown }
            ).find(var5);
            if (var1 === null) {
                if (!(var3.getJs5ResourceProvider() as (| { fileReady: (arg0: unknown, arg1: number, arg2: number) => unknown } | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }) & { fileReady: (arg0: unknown, arg1: number, arg2: number) => unknown }).fileReady(Js5Archive.JS5_MODELS, var5, 0)) {
                    return null;
                }
                var1 = new (Model as (new (arg0: unknown) => Model) & typeof Model)(
                    (
                        var3.getJs5ResourceProvider() as (
                            | { fileReady: (arg0: unknown, arg1: number, arg2: number) => unknown }
                            | { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }
                        ) & { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }
                    ).getFile(Js5Archive.JS5_MODELS, var5, 0, Js5FetchPriority.SHARED)
                );
                if ((var1 as { getModelVersion: () => number }).getModelVersion() < 13) {
                    (var1 as { scaleByPowerOfTwo: (arg0: number) => void }).scaleByPowerOfTwo(2);
                }
                if (var7 !== undefined) {
                    (var1 as { recolour: (arg0: Float32Array<ArrayBufferLike>, arg1: Float32Array<ArrayBufferLike>) => void }).recolour(
                        var7,
                        var8
                    );
                }
                if (var9 !== undefined) {
                    (var1 as { retexture: (arg0: Float32Array<ArrayBufferLike>, arg1: Float32Array<ArrayBufferLike>) => void }).retexture(
                        var9,
                        var10
                    );
                }
                if (var11 !== 1 || var12 !== 1) {
                    (var1 as { scale: (arg0: number, arg1: number, arg2: number) => void }).scale(var11, var12, var11);
                }
                (
                    var3.getUnlitModelCache() as (
                        { find: (arg0: number) => unknown } | { put: (arg0: Model, arg1: number, arg2: number) => void }
                    ) & { put: (arg0: unknown, arg1: number, arg2: number) => void }
                ).put(var1, 1, var5);
            }
            return var1;
        };
        var2 = var18.method_567;
    }
    return var18;
};
