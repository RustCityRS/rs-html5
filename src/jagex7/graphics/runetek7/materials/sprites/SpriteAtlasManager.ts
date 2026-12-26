import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 780 obf: bootstrap.bvq.a
// 780 obf: bootstrap.bvq
export class SpriteAtlasManager {
    // 780 obf: bootstrap.bvq._bfj
    readonly getID: () => number;

    // 780 obf: bootstrap.bvq._oyw
    readonly method_242: () => Texture2D;

    // 780 obf: bootstrap.bvq._oyx
    readonly method_908: () => boolean;

    // 780 obf: bootstrap.bvq._lfq
    readonly method_907: () => number;

    // 780 obf: bootstrap.bvq._oyz
    readonly method_909: (arg0: {
        // 780 obf: bootstrap._bsa
        field_1051: number;
    }) => void;

    // 780 obf: bootstrap.bvq._ozb
    readonly method_910: (arg0: {
        // 780 obf: bootstrap._bsa
        field_1051: number;
    }) => void;

    // 780 obf: bootstrap.bvq._ozc
    readonly method_911: (arg0: number) => boolean;

    // 780 obf: bootstrap.bvq._oze
    readonly method_912: (arg0: number, arg1: number) => unknown;

    // 780 obf: bootstrap.bvq._ozf
    readonly method_241: (arg0: number) => {
        referencers: number;
        field_1054: number;
        field_1055: number;
        field_1056: number;
        field_1057: number;
        field_1058: number;
        field_461: number;
        field_463: number;
        field_462: number;
        field_464: number;
        field_1053: unknown;
        field_1052: number;
    };

    // 780 obf: bootstrap.bvq._ozg
    readonly method_913: () => { field_1051: number; field_1059: unknown; field_1060: unknown[] }[];

    // 780 obf: bootstrap.bvq._ozk
    readonly method_914: (
        arg0: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
            // 780 obf: bootstrap.w
            w: number;
            // 780 obf: bootstrap._bwl
            field_1050: number;
            // 780 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 780 obf: bootstrap._bpj
            materialRgba: unknown;
            // 780 obf: bootstrap._bsg
            field_1052: number;
            // 780 obf: bootstrap._bse
            field_1053: unknown;
        }
    ) => void;

    // 780 obf: bootstrap.bvq._ozs
    readonly method_915: () => { available: unknown; field_1061: unknown; field_1062: unknown };

    // 780 obf: bootstrap.bvq._rn
    method_567: (arg0: number) => void;

    // 780 obf: bootstrap.bvq._esu
    readonly method_573: () => unknown;

    // 780 obf: bootstrap.bvq._iq
    method_607: () => void;

    // 780 obf: bootstrap.bvq.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: unknown;
        // 780 obf: bootstrap._brw
        field_926: typeof TextureManager;
        // 780 obf: bootstrap.id
        id: number;
    }) {
        if (arg0.field_266 === undefined || arg0.field_926 === undefined || arg0.id === undefined) {
            throw new Error('1296 ');
        }
        let var1: unknown;
        const var2 = 2048;
        const var3 = 15e3;
        let var4: RectanglePacker;
        let var5: number;
        const var6: Record<
            number,
            {
                referencers: number;
                field_1054: number;
                field_1055: number;
                field_1056: number;
                field_1057: number;
                field_1058: number;
                field_461: number;
                field_463: number;
                field_462: number;
                field_464: number;
                field_1053: unknown;
                field_1052: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_7448 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_7449 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_904(var1.field_1054);
            delete var6[arg0];
        };
        const method_7450 = (): void => {};
        const method_7451 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_242 = () => {
            return var9;
        };
        this.method_908 = () => {
            return false;
        };
        this.method_907 = () => {
            return var4.method_907();
        };
        this.method_909 = (arg0: {
            // 780 obf: bootstrap._bsa
            field_1051: number;
        }) => {
            const var1 = arg0.field_1051;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_910 = (arg0: {
            // 780 obf: bootstrap._bsa
            field_1051: number;
        }) => {
            const var1 = arg0.field_1051;
            if (--var6[var1].referencers < 1) {
                method_7448(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_7448(var1);
            }
        };
        this.method_911 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_912 = (arg0: number, arg1: number) => {
            return var4.method_903(arg0, arg1);
        };
        this.method_241 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_913 = () => {
            const var1 = new Array<{ field_1051: number; field_1059: unknown; field_1060: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_1051: string;
                            field_1059: {
                                referencers: number;
                                field_1054: number;
                                field_1055: number;
                                field_1056: number;
                                field_1057: number;
                                field_1058: number;
                                field_461: number;
                                field_463: number;
                                field_462: number;
                                field_464: number;
                                field_1053: unknown;
                                field_1052: number;
                            };
                            field_1060: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_1051: var2,
                        field_1059: var6[var2],
                        field_1060: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_914 = (
            arg0: {
                // 780 obf: bootstrap.x
                x: number;
                // 780 obf: bootstrap.y
                y: number;
                // 780 obf: bootstrap.w
                w: number;
                // 780 obf: bootstrap._bwl
                field_1050: number;
                // 780 obf: bootstrap.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 780 obf: bootstrap._bpj
                materialRgba: unknown;
                // 780 obf: bootstrap._bsg
                field_1052: number;
                // 780 obf: bootstrap._bse
                field_1053: unknown;
            }
        ) => {
            var9.method_618(arg0.x, arg0.y, arg0.w, arg0.field_1050, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_1054: number;
                      field_1055: number;
                      field_1056: number;
                      field_1057: number;
                      field_1058: number;
                      field_461: number;
                      field_463: number;
                      field_462: number;
                      field_464: number;
                      field_1053: unknown;
                      field_1052: number;
                  }
                | {
                      field_1055: number;
                      field_1056: number;
                      field_1057: number;
                      field_1058: number;
                      field_461: number;
                      field_463: number;
                      field_462: number;
                      field_464: number;
                      field_1053: unknown;
                      field_1052: number;
                      field_1054: number;
                  }) = {
                field_1055: arg0.x,
                field_1056: arg0.y,
                field_1057: arg0.w,
                field_1058: arg0.field_1050,
                field_461: (arg0.x + arg2.field_1052) / var2,
                field_463: (arg0.x + arg0.w - arg2.field_1052) / var2,
                field_462: (arg0.y + arg2.field_1052) / var2,
                field_464: (arg0.y + arg0.field_1050 - arg2.field_1052) / var2,
                field_1053: arg2.field_1053,
                field_1052: arg2.field_1052,
                field_1054: arg0.id
            };
        };
        this.method_915 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_1054);
                } else {
                    var2.push(var6[var3].field_1054);
                }
            }
            return {
                available: var4.method_905(),
                field_1061: var4.method_906(var2),
                field_1062: var4.method_906(var1)
            };
        };
        this.method_567 = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_7449 as ((arg0: string) => void) & typeof method_7449)(var1);
                    delete var8[var1];
                }
            }
        };
        this.method_573 = () => {
            return var9.method_573();
        };
        this.method_607 = () => {
            var9.method_607();
        };

        var1 = arg0.field_266;
        const var15: typeof TextureManager = arg0.field_926;
        var5 = arg0.id;
        method_7451();
        const var16 = var2 * var2;
        const var17 = new Uint32Array(var16);
        var9 = new (
            Texture2D as (new (
                arg0: typeof var1,
                arg1: number,
                arg2: number,
                arg3: ArrayBuffer,
                arg4: boolean,
                arg5: boolean,
                arg6: boolean,
                arg7: boolean
            ) => Texture2D) &
                typeof Texture2D
        )(var1, var2, var2, var17.buffer, false, true, true, false);
        var9.method_617();
    }
}
