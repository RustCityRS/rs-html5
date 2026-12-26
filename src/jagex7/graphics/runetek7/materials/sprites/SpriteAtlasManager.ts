import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 822 obf: bootstrap.gk.a
// 822 obf: bootstrap.gk
export class SpriteAtlasManager {
    // 822 obf: bootstrap.gk._bfm
    readonly getID: () => number;

    // 822 obf: bootstrap.gk._pnt
    readonly method_180: () => Texture2D;

    // 822 obf: bootstrap.gk._pnu
    readonly method_398: () => boolean;

    // 822 obf: bootstrap.gk._lnz
    readonly method_397: () => number;

    // 822 obf: bootstrap.gk._pnv
    readonly method_399: (arg0: {
        // 822 obf: bootstrap._bsh
        field_539: number;
    }) => void;

    // 822 obf: bootstrap.gk._pnw
    readonly method_400: (arg0: {
        // 822 obf: bootstrap._bsh
        field_539: number;
    }) => void;

    // 822 obf: bootstrap.gk._pnx
    readonly method_401: (arg0: number) => boolean;

    // 822 obf: bootstrap.gk._pnz
    readonly method_402: (arg0: number, arg1: number) => unknown;

    // 822 obf: bootstrap.gk._pob
    readonly method_403: (arg0: number) => {
        referencers: number;
        field_542: number;
        field_543: number;
        field_544: number;
        field_545: number;
        field_546: number;
        field_534: number;
        field_536: number;
        field_535: number;
        field_537: number;
        field_541: unknown;
        field_540: number;
    };

    // 822 obf: bootstrap.gk._pod
    readonly method_404: () => { field_539: number; field_547: unknown; field_548: unknown[] }[];

    // 822 obf: bootstrap.gk._poi
    readonly method_405: (
        arg0: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
            // 822 obf: bootstrap.w
            w: number;
            // 822 obf: bootstrap._bwt
            field_538: number;
            // 822 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 822 obf: bootstrap._bpl
            materialRgba: unknown;
            // 822 obf: bootstrap._bso
            field_540: number;
            // 822 obf: bootstrap._bsm
            field_541: unknown;
        }
    ) => void;

    // 822 obf: bootstrap.gk._pou
    readonly method_406: () => { available: unknown; field_549: unknown; field_550: unknown };

    // 822 obf: bootstrap.gk._rt
    method_196: (arg0: number) => void;

    // 822 obf: bootstrap.gk._exr
    readonly method_165: () => unknown;

    // 822 obf: bootstrap.gk._jk
    method_150: () => void;

    // 822 obf: bootstrap.gk.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: unknown;
        // 822 obf: bootstrap._bsb
        field_241: typeof TextureManager;
        // 822 obf: bootstrap.id
        id: number;
    }) {
        if (arg0.field_236 === undefined || arg0.field_241 === undefined || arg0.id === undefined) {
            throw new Error('1430 ');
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
                field_542: number;
                field_543: number;
                field_544: number;
                field_545: number;
                field_546: number;
                field_534: number;
                field_536: number;
                field_535: number;
                field_537: number;
                field_541: unknown;
                field_540: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_7609 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_7610 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_394(var1.field_542);
            delete var6[arg0];
        };
        const method_7611 = (): void => {};
        const method_7612 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_180 = () => {
            return var9;
        };
        this.method_398 = () => {
            return false;
        };
        this.method_397 = () => {
            return var4.method_397();
        };
        this.method_399 = (arg0: {
            // 822 obf: bootstrap._bsh
            field_539: number;
        }) => {
            const var1 = arg0.field_539;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_400 = (arg0: {
            // 822 obf: bootstrap._bsh
            field_539: number;
        }) => {
            const var1 = arg0.field_539;
            if (--var6[var1].referencers < 1) {
                method_7609(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_7609(var1);
            }
        };
        this.method_401 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_402 = (arg0: number, arg1: number) => {
            return var4.method_393(arg0, arg1);
        };
        this.method_403 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_404 = () => {
            const var1 = new Array<{ field_539: number; field_547: unknown; field_548: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_539: string;
                            field_547: {
                                referencers: number;
                                field_542: number;
                                field_543: number;
                                field_544: number;
                                field_545: number;
                                field_546: number;
                                field_534: number;
                                field_536: number;
                                field_535: number;
                                field_537: number;
                                field_541: unknown;
                                field_540: number;
                            };
                            field_548: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_539: var2,
                        field_547: var6[var2],
                        field_548: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_405 = (
            arg0: {
                // 822 obf: bootstrap.x
                x: number;
                // 822 obf: bootstrap.y
                y: number;
                // 822 obf: bootstrap.w
                w: number;
                // 822 obf: bootstrap._bwt
                field_538: number;
                // 822 obf: bootstrap.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 822 obf: bootstrap._bpl
                materialRgba: unknown;
                // 822 obf: bootstrap._bso
                field_540: number;
                // 822 obf: bootstrap._bsm
                field_541: unknown;
            }
        ) => {
            var9.method_170(arg0.x, arg0.y, arg0.w, arg0.field_538, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_542: number;
                      field_543: number;
                      field_544: number;
                      field_545: number;
                      field_546: number;
                      field_534: number;
                      field_536: number;
                      field_535: number;
                      field_537: number;
                      field_541: unknown;
                      field_540: number;
                  }
                | {
                      field_543: number;
                      field_544: number;
                      field_545: number;
                      field_546: number;
                      field_534: number;
                      field_536: number;
                      field_535: number;
                      field_537: number;
                      field_541: unknown;
                      field_540: number;
                      field_542: number;
                  }) = {
                field_543: arg0.x,
                field_544: arg0.y,
                field_545: arg0.w,
                field_546: arg0.field_538,
                field_534: (arg0.x + arg2.field_540) / var2,
                field_536: (arg0.x + arg0.w - arg2.field_540) / var2,
                field_535: (arg0.y + arg2.field_540) / var2,
                field_537: (arg0.y + arg0.field_538 - arg2.field_540) / var2,
                field_541: arg2.field_541,
                field_540: arg2.field_540,
                field_542: arg0.id
            };
        };
        this.method_406 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_542);
                } else {
                    var2.push(var6[var3].field_542);
                }
            }
            return {
                available: var4.method_395(),
                field_549: var4.method_396(var2),
                field_550: var4.method_396(var1)
            };
        };
        this.method_196 = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_7610 as ((arg0: string) => void) & typeof method_7610)(var1);
                    delete var8[var1];
                }
            }
        };
        this.method_165 = () => {
            return var9.method_165();
        };
        this.method_150 = () => {
            var9.method_150();
        };

        var1 = arg0.field_236;
        const var15: typeof TextureManager = arg0.field_241;
        var5 = arg0.id;
        method_7612();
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
        var9.method_169();
    }
}
