import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 783 obf: bootstrap.bnj.a
// 783 obf: bootstrap.bnj
export class SpriteAtlasManager {
    // 783 obf: bootstrap.bnj._bev
    readonly getID: () => number;

    // 783 obf: bootstrap.bnj._oye
    readonly method_749: () => Texture2D;

    // 783 obf: bootstrap.bnj._oyg
    readonly method_750: () => boolean;

    // 783 obf: bootstrap.bnj._lfh
    readonly method_319: () => number;

    // 783 obf: bootstrap.bnj._oyi
    readonly method_751: (arg0: {
        // 783 obf: bootstrap._brr
        field_939: number;
    }) => void;

    // 783 obf: bootstrap.bnj._oyk
    readonly method_752: (arg0: {
        // 783 obf: bootstrap._brr
        field_939: number;
    }) => void;

    // 783 obf: bootstrap.bnj._oym
    readonly method_753: (arg0: number) => boolean;

    // 783 obf: bootstrap.bnj._oyn
    readonly method_754: (arg0: number, arg1: number) => unknown;

    // 783 obf: bootstrap.bnj._oyp
    readonly method_755: (arg0: number) => {
        referencers: number;
        field_942: number;
        field_943: number;
        field_944: number;
        field_945: number;
        field_946: number;
        field_907: number;
        field_909: number;
        field_908: number;
        field_910: number;
        field_941: unknown;
        field_940: number;
    };

    // 783 obf: bootstrap.bnj._oyr
    readonly method_756: () => { field_939: number; field_947: unknown; field_948: unknown[] }[];

    // 783 obf: bootstrap.bnj._oyw
    readonly method_757: (
        arg0: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
            // 783 obf: bootstrap.w
            w: number;
            // 783 obf: bootstrap._bwh
            field_428: number;
            // 783 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 783 obf: bootstrap._bpf
            materialRgba: unknown;
            // 783 obf: bootstrap._brz
            field_940: number;
            // 783 obf: bootstrap._brx
            field_941: unknown;
        }
    ) => void;

    // 783 obf: bootstrap.bnj._ozf
    readonly method_758: () => { available: unknown; field_949: unknown; field_950: unknown };

    // 783 obf: bootstrap.bnj._rq
    method_698: (arg0: number) => void;

    // 783 obf: bootstrap.bnj._esf
    readonly method_180: () => unknown;

    // 783 obf: bootstrap.bnj._it
    method_68: () => void;

    // 783 obf: bootstrap.bnj.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: unknown;
        // 783 obf: bootstrap._brn
        field_938: typeof TextureManager;
        // 783 obf: bootstrap.id
        id: number;
    }) {
        if (arg0.field_159 === undefined || arg0.field_938 === undefined || arg0.id === undefined) {
            throw new Error('1580 ');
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
                field_942: number;
                field_943: number;
                field_944: number;
                field_945: number;
                field_946: number;
                field_907: number;
                field_909: number;
                field_908: number;
                field_910: number;
                field_941: unknown;
                field_940: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_7423 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_7424 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_316(var1.field_942);
            delete var6[arg0];
        };
        const method_7425 = (): void => {};
        const method_7426 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_749 = () => {
            return var9;
        };
        this.method_750 = () => {
            return false;
        };
        this.method_319 = () => {
            return var4.method_319();
        };
        this.method_751 = (arg0: {
            // 783 obf: bootstrap._brr
            field_939: number;
        }) => {
            const var1 = arg0.field_939;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_752 = (arg0: {
            // 783 obf: bootstrap._brr
            field_939: number;
        }) => {
            const var1 = arg0.field_939;
            if (--var6[var1].referencers < 1) {
                method_7423(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_7423(var1);
            }
        };
        this.method_753 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_754 = (arg0: number, arg1: number) => {
            return var4.method_315(arg0, arg1);
        };
        this.method_755 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_756 = () => {
            const var1 = new Array<{ field_939: number; field_947: unknown; field_948: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_939: string;
                            field_947: {
                                referencers: number;
                                field_942: number;
                                field_943: number;
                                field_944: number;
                                field_945: number;
                                field_946: number;
                                field_907: number;
                                field_909: number;
                                field_908: number;
                                field_910: number;
                                field_941: unknown;
                                field_940: number;
                            };
                            field_948: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_939: var2,
                        field_947: var6[var2],
                        field_948: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_757 = (
            arg0: {
                // 783 obf: bootstrap.x
                x: number;
                // 783 obf: bootstrap.y
                y: number;
                // 783 obf: bootstrap.w
                w: number;
                // 783 obf: bootstrap._bwh
                field_428: number;
                // 783 obf: bootstrap.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 783 obf: bootstrap._bpf
                materialRgba: unknown;
                // 783 obf: bootstrap._brz
                field_940: number;
                // 783 obf: bootstrap._brx
                field_941: unknown;
            }
        ) => {
            var9.method_185(arg0.x, arg0.y, arg0.w, arg0.field_428, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_942: number;
                      field_943: number;
                      field_944: number;
                      field_945: number;
                      field_946: number;
                      field_907: number;
                      field_909: number;
                      field_908: number;
                      field_910: number;
                      field_941: unknown;
                      field_940: number;
                  }
                | {
                      field_943: number;
                      field_944: number;
                      field_945: number;
                      field_946: number;
                      field_907: number;
                      field_909: number;
                      field_908: number;
                      field_910: number;
                      field_941: unknown;
                      field_940: number;
                      field_942: number;
                  }) = {
                field_943: arg0.x,
                field_944: arg0.y,
                field_945: arg0.w,
                field_946: arg0.field_428,
                field_907: (arg0.x + arg2.field_940) / var2,
                field_909: (arg0.x + arg0.w - arg2.field_940) / var2,
                field_908: (arg0.y + arg2.field_940) / var2,
                field_910: (arg0.y + arg0.field_428 - arg2.field_940) / var2,
                field_941: arg2.field_941,
                field_940: arg2.field_940,
                field_942: arg0.id
            };
        };
        this.method_758 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_942);
                } else {
                    var2.push(var6[var3].field_942);
                }
            }
            return {
                available: var4.method_317(),
                field_949: var4.method_318(var2),
                field_950: var4.method_318(var1)
            };
        };
        this.method_698 = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_7424 as ((arg0: string) => void) & typeof method_7424)(var1);
                    delete var8[var1];
                }
            }
        };
        this.method_180 = () => {
            return var9.method_180();
        };
        this.method_68 = () => {
            var9.method_68();
        };

        var1 = arg0.field_159;
        const var15: typeof TextureManager = arg0.field_938;
        var5 = arg0.id;
        method_7426();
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
        var9.method_184();
    }
}
