import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 789 obf: bootstrap.bof.a
// 789 obf: bootstrap.bof
export class SpriteAtlasManager {
    // 789 obf: bootstrap.bof._ber
    readonly getID: () => number;

    // 789 obf: bootstrap.bof._pfv
    readonly method_195: () => Texture2D;

    // 789 obf: bootstrap.bof._pfx
    readonly method_232: () => boolean;

    // 789 obf: bootstrap.bof._ljm
    readonly method_156: () => number;

    // 789 obf: bootstrap.bof._pfy
    readonly method_233: (arg0: {
        // 789 obf: bootstrap._bsd
        field_311: number;
    }) => void;

    // 789 obf: bootstrap.bof._pfz
    readonly method_234: (arg0: {
        // 789 obf: bootstrap._bsd
        field_311: number;
    }) => void;

    // 789 obf: bootstrap.bof._pgb
    readonly method_235: (arg0: number) => boolean;

    // 789 obf: bootstrap.bof._pgd
    readonly method_236: (arg0: number, arg1: number) => unknown;

    // 789 obf: bootstrap.bof._pge
    readonly method_237: (arg0: number) => {
        referencers: number;
        field_314: number;
        field_315: number;
        field_316: number;
        field_317: number;
        field_318: number;
        field_319: number;
        field_320: number;
        field_321: number;
        field_322: number;
        field_313: unknown;
        field_312: number;
    };

    // 789 obf: bootstrap.bof._pgf
    readonly method_238: () => { field_311: number; field_323: unknown; field_324: unknown[] }[];

    // 789 obf: bootstrap.bof._pgj
    readonly method_239: (
        arg0: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
            // 789 obf: bootstrap.w
            w: number;
            // 789 obf: bootstrap._bww
            field_218: number;
            // 789 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 789 obf: bootstrap._bpl
            materialRgba: unknown;
            // 789 obf: bootstrap._bsh
            field_312: number;
            // 789 obf: bootstrap._bsg
            field_313: unknown;
        }
    ) => void;

    // 789 obf: bootstrap.bof._pgu
    readonly method_240: () => { available: unknown; field_325: unknown; field_326: unknown };

    // 789 obf: bootstrap.bof._rm
    method_142: (arg0: number) => void;

    // 789 obf: bootstrap.bof._eup
    readonly method_178: () => unknown;

    // 789 obf: bootstrap.bof._jc
    method_135: () => void;

    // 789 obf: bootstrap.bof.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: unknown;
        // 789 obf: bootstrap._bry
        field_264: typeof TextureManager;
        // 789 obf: bootstrap.id
        id: number;
    }) {
        if (arg0.field_259 === undefined || arg0.field_264 === undefined || arg0.id === undefined) {
            throw new Error('1120 ');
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
                field_314: number;
                field_315: number;
                field_316: number;
                field_317: number;
                field_318: number;
                field_319: number;
                field_320: number;
                field_321: number;
                field_322: number;
                field_313: unknown;
                field_312: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_7436 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_7437 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_153(var1.field_314);
            delete var6[arg0];
        };
        const method_7438 = (): void => {};
        const method_7439 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_195 = () => {
            return var9;
        };
        this.method_232 = () => {
            return false;
        };
        this.method_156 = () => {
            return var4.method_156();
        };
        this.method_233 = (arg0: {
            // 789 obf: bootstrap._bsd
            field_311: number;
        }) => {
            const var1 = arg0.field_311;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_234 = (arg0: {
            // 789 obf: bootstrap._bsd
            field_311: number;
        }) => {
            const var1 = arg0.field_311;
            if (--var6[var1].referencers < 1) {
                method_7436(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_7436(var1);
            }
        };
        this.method_235 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_236 = (arg0: number, arg1: number) => {
            return var4.method_152(arg0, arg1);
        };
        this.method_237 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_238 = () => {
            const var1 = new Array<{ field_311: number; field_323: unknown; field_324: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_311: string;
                            field_323: {
                                referencers: number;
                                field_314: number;
                                field_315: number;
                                field_316: number;
                                field_317: number;
                                field_318: number;
                                field_319: number;
                                field_320: number;
                                field_321: number;
                                field_322: number;
                                field_313: unknown;
                                field_312: number;
                            };
                            field_324: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_311: var2,
                        field_323: var6[var2],
                        field_324: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_239 = (
            arg0: {
                // 789 obf: bootstrap.x
                x: number;
                // 789 obf: bootstrap.y
                y: number;
                // 789 obf: bootstrap.w
                w: number;
                // 789 obf: bootstrap._bww
                field_218: number;
                // 789 obf: bootstrap.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 789 obf: bootstrap._bpl
                materialRgba: unknown;
                // 789 obf: bootstrap._bsh
                field_312: number;
                // 789 obf: bootstrap._bsg
                field_313: unknown;
            }
        ) => {
            var9.method_183(arg0.x, arg0.y, arg0.w, arg0.field_218, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_314: number;
                      field_315: number;
                      field_316: number;
                      field_317: number;
                      field_318: number;
                      field_319: number;
                      field_320: number;
                      field_321: number;
                      field_322: number;
                      field_313: unknown;
                      field_312: number;
                  }
                | {
                      field_315: number;
                      field_316: number;
                      field_317: number;
                      field_318: number;
                      field_319: number;
                      field_320: number;
                      field_321: number;
                      field_322: number;
                      field_313: unknown;
                      field_312: number;
                      field_314: number;
                  }) = {
                field_315: arg0.x,
                field_316: arg0.y,
                field_317: arg0.w,
                field_318: arg0.field_218,
                field_319: (arg0.x + arg2.field_312) / var2,
                field_320: (arg0.x + arg0.w - arg2.field_312) / var2,
                field_321: (arg0.y + arg2.field_312) / var2,
                field_322: (arg0.y + arg0.field_218 - arg2.field_312) / var2,
                field_313: arg2.field_313,
                field_312: arg2.field_312,
                field_314: arg0.id
            };
        };
        this.method_240 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_314);
                } else {
                    var2.push(var6[var3].field_314);
                }
            }
            return {
                available: var4.method_154(),
                field_325: var4.method_155(var2),
                field_326: var4.method_155(var1)
            };
        };
        this.method_142 = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_7437 as ((arg0: string) => void) & typeof method_7437)(var1);
                    delete var8[var1];
                }
            }
        };
        this.method_178 = () => {
            return var9.method_178();
        };
        this.method_135 = () => {
            var9.method_135();
        };

        var1 = arg0.field_259;
        const var15: typeof TextureManager = arg0.field_264;
        var5 = arg0.id;
        method_7439();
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
        var9.method_182();
    }
}
