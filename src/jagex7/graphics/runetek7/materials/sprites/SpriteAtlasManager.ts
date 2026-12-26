import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 855 obf: bootstrap.bfu.a
// 855 obf: bootstrap.bfu
export class SpriteAtlasManager {
    // 855 obf: bootstrap.bfu._bfd
    readonly getID: () => number;

    // 855 obf: bootstrap.bfu._pwv
    readonly method_114: () => Texture2D;

    // 855 obf: bootstrap.bfu._pww
    readonly method_115: () => boolean;

    // 855 obf: bootstrap.bfu._ltm
    readonly method_113: () => number;

    // 855 obf: bootstrap.bfu._pwy
    readonly method_116: (arg0: {
        // 855 obf: bootstrap._bsb
        field_136: number;
    }) => void;

    // 855 obf: bootstrap.bfu._pwz
    readonly method_117: (arg0: {
        // 855 obf: bootstrap._bsb
        field_136: number;
    }) => void;

    // 855 obf: bootstrap.bfu._pxb
    readonly method_118: (arg0: number) => boolean;

    // 855 obf: bootstrap.bfu._pxc
    readonly method_119: (arg0: number, arg1: number) => unknown;

    // 855 obf: bootstrap.bfu._pxd
    readonly method_120: (arg0: number) => {
        referencers: number;
        field_139: number;
        field_140: number;
        field_141: number;
        field_142: number;
        field_143: number;
        field_144: number;
        field_145: number;
        field_146: number;
        field_147: number;
        field_138: unknown;
        field_137: number;
    };

    // 855 obf: bootstrap.bfu._pxe
    readonly method_121: () => { field_136: number; field_148: unknown; field_149: unknown[] }[];

    // 855 obf: bootstrap.bfu._pxk
    readonly method_122: (
        arg0: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
            // 855 obf: bootstrap.w
            w: number;
            // 855 obf: bootstrap._bwm
            field_134: number;
            // 855 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 855 obf: bootstrap._bpn
            materialRgba: unknown;
            // 855 obf: bootstrap._bsh
            field_137: number;
            // 855 obf: bootstrap._bsg
            field_138: unknown;
        }
    ) => void;

    // 855 obf: bootstrap.bfu._pxu
    readonly method_123: () => { available: unknown; field_150: unknown; field_151: unknown };

    // 855 obf: bootstrap.bfu._rw
    method_124: (arg0: number) => void;

    // 855 obf: bootstrap.bfu._eub
    readonly method_101: () => unknown;

    // 855 obf: bootstrap.bfu._jd
    method_93: () => void;

    // 855 obf: bootstrap.bfu.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: unknown;
        // 855 obf: bootstrap._brx
        field_135: typeof TextureManager;
        // 855 obf: bootstrap.id
        id: number;
    }) {
        if (arg0.field_129 === undefined || arg0.field_135 === undefined || arg0.id === undefined) {
            throw new Error('1489 ');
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
                field_139: number;
                field_140: number;
                field_141: number;
                field_142: number;
                field_143: number;
                field_144: number;
                field_145: number;
                field_146: number;
                field_147: number;
                field_138: unknown;
                field_137: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_7557 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_7558 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_110(var1.field_139);
            delete var6[arg0];
        };
        const method_7559 = (): void => {};
        const method_7560 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_114 = () => {
            return var9;
        };
        this.method_115 = () => {
            return false;
        };
        this.method_113 = () => {
            return var4.method_113();
        };
        this.method_116 = (arg0: {
            // 855 obf: bootstrap._bsb
            field_136: number;
        }) => {
            const var1 = arg0.field_136;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_117 = (arg0: {
            // 855 obf: bootstrap._bsb
            field_136: number;
        }) => {
            const var1 = arg0.field_136;
            if (--var6[var1].referencers < 1) {
                method_7557(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_7557(var1);
            }
        };
        this.method_118 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_119 = (arg0: number, arg1: number) => {
            return var4.method_109(arg0, arg1);
        };
        this.method_120 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_121 = () => {
            const var1 = new Array<{ field_136: number; field_148: unknown; field_149: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_136: string;
                            field_148: {
                                referencers: number;
                                field_139: number;
                                field_140: number;
                                field_141: number;
                                field_142: number;
                                field_143: number;
                                field_144: number;
                                field_145: number;
                                field_146: number;
                                field_147: number;
                                field_138: unknown;
                                field_137: number;
                            };
                            field_149: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_136: var2,
                        field_148: var6[var2],
                        field_149: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_122 = (
            arg0: {
                // 855 obf: bootstrap.x
                x: number;
                // 855 obf: bootstrap.y
                y: number;
                // 855 obf: bootstrap.w
                w: number;
                // 855 obf: bootstrap._bwm
                field_134: number;
                // 855 obf: bootstrap.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 855 obf: bootstrap._bpn
                materialRgba: unknown;
                // 855 obf: bootstrap._bsh
                field_137: number;
                // 855 obf: bootstrap._bsg
                field_138: unknown;
            }
        ) => {
            var9.method_106(arg0.x, arg0.y, arg0.w, arg0.field_134, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_139: number;
                      field_140: number;
                      field_141: number;
                      field_142: number;
                      field_143: number;
                      field_144: number;
                      field_145: number;
                      field_146: number;
                      field_147: number;
                      field_138: unknown;
                      field_137: number;
                  }
                | {
                      field_140: number;
                      field_141: number;
                      field_142: number;
                      field_143: number;
                      field_144: number;
                      field_145: number;
                      field_146: number;
                      field_147: number;
                      field_138: unknown;
                      field_137: number;
                      field_139: number;
                  }) = {
                field_140: arg0.x,
                field_141: arg0.y,
                field_142: arg0.w,
                field_143: arg0.field_134,
                field_144: (arg0.x + arg2.field_137) / var2,
                field_145: (arg0.x + arg0.w - arg2.field_137) / var2,
                field_146: (arg0.y + arg2.field_137) / var2,
                field_147: (arg0.y + arg0.field_134 - arg2.field_137) / var2,
                field_138: arg2.field_138,
                field_137: arg2.field_137,
                field_139: arg0.id
            };
        };
        this.method_123 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_139);
                } else {
                    var2.push(var6[var3].field_139);
                }
            }
            return {
                available: var4.method_111(),
                field_150: var4.method_112(var2),
                field_151: var4.method_112(var1)
            };
        };
        this.method_124 = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_7558 as ((arg0: string) => void) & typeof method_7558)(var1);
                    delete var8[var1];
                }
            }
        };
        this.method_101 = () => {
            return var9.method_101();
        };
        this.method_93 = () => {
            var9.method_93();
        };

        var1 = arg0.field_129;
        const var15: typeof TextureManager | null = arg0.field_135;
        var5 = arg0.id;
        method_7560();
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
        var9.method_105();
    }
}
