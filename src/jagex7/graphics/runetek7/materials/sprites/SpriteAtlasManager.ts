import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 858 obf: bootstrap.sn.a
// 858 obf: bootstrap.sn
export class SpriteAtlasManager {
    // 858 obf: bootstrap.sn._bfv
    readonly getID: () => number;

    // 858 obf: bootstrap.sn._pvu
    readonly method_315: () => Texture2D;

    // 858 obf: bootstrap.sn._pvv
    readonly method_316: () => boolean;

    // 858 obf: bootstrap.sn._ltc
    readonly method_314: () => number;

    // 858 obf: bootstrap.sn._pvw
    readonly method_317: (arg0: {
        // 858 obf: bootstrap._bsy
        field_400: number;
    }) => void;

    // 858 obf: bootstrap.sn._pvy
    readonly method_318: (arg0: {
        // 858 obf: bootstrap._bsy
        field_400: number;
    }) => void;

    // 858 obf: bootstrap.sn._pwa
    readonly method_319: (arg0: number) => boolean;

    // 858 obf: bootstrap.sn._pwb
    readonly method_320: (arg0: number, arg1: number) => unknown;

    // 858 obf: bootstrap.sn._pwd
    readonly method_321: (arg0: number) => {
        referencers: number;
        field_403: number;
        field_404: number;
        field_405: number;
        field_406: number;
        field_407: number;
        field_314: number;
        field_316: number;
        field_315: number;
        field_317: number;
        field_402: unknown;
        field_401: number;
    };

    // 858 obf: bootstrap.sn._pwe
    readonly method_322: () => { field_400: number; field_408: unknown; field_409: unknown[] }[];

    // 858 obf: bootstrap.sn._pwj
    readonly method_323: (
        arg0: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
            // 858 obf: bootstrap.w
            w: number;
            // 858 obf: bootstrap._bxp
            h: number;
            // 858 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 858 obf: bootstrap._bqf
            materialRgba: unknown;
            // 858 obf: bootstrap._bte
            field_401: number;
            // 858 obf: bootstrap._btd
            field_402: unknown;
        }
    ) => void;

    // 858 obf: bootstrap.sn._pwt
    readonly method_324: () => { available: unknown; field_410: unknown; field_411: unknown };

    // 858 obf: bootstrap.sn._rv
    mainLogic: (arg0: number) => void;

    // 858 obf: bootstrap.sn._euj
    readonly getTextureId: () => unknown;

    // 858 obf: bootstrap.sn._iv
    destroy: () => void;

    // 858 obf: bootstrap.sn.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: unknown;
        // 858 obf: bootstrap._bst
        textureManager: typeof TextureManager;
        // 858 obf: bootstrap.id
        id: number;
    }) {
        if (arg0.field_33 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
            throw new Error('1562 ');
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
                field_403: number;
                field_404: number;
                field_405: number;
                field_406: number;
                field_407: number;
                field_314: number;
                field_316: number;
                field_315: number;
                field_317: number;
                field_402: unknown;
                field_401: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_6299 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_6300 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_311(var1.field_403);
            delete var6[arg0];
        };
        const method_6301 = (): void => {};
        const method_6302 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_315 = () => {
            return var9;
        };
        this.method_316 = () => {
            return false;
        };
        this.method_314 = () => {
            return var4.method_314();
        };
        this.method_317 = (arg0: {
            // 858 obf: bootstrap._bsy
            field_400: number;
        }) => {
            const var1 = arg0.field_400;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_318 = (arg0: {
            // 858 obf: bootstrap._bsy
            field_400: number;
        }) => {
            const var1 = arg0.field_400;
            if (--var6[var1].referencers < 1) {
                method_6299(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_6299(var1);
            }
        };
        this.method_319 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_320 = (arg0: number, arg1: number) => {
            return var4.method_310(arg0, arg1);
        };
        this.method_321 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_322 = () => {
            const var1 = new Array<{ field_400: number; field_408: unknown; field_409: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_400: string;
                            field_408: {
                                referencers: number;
                                field_403: number;
                                field_404: number;
                                field_405: number;
                                field_406: number;
                                field_407: number;
                                field_314: number;
                                field_316: number;
                                field_315: number;
                                field_317: number;
                                field_402: unknown;
                                field_401: number;
                            };
                            field_409: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_400: var2,
                        field_408: var6[var2],
                        field_409: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_323 = (
            arg0: {
                // 858 obf: bootstrap.x
                x: number;
                // 858 obf: bootstrap.y
                y: number;
                // 858 obf: bootstrap.w
                w: number;
                // 858 obf: bootstrap._bxp
                h: number;
                // 858 obf: bootstrap.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 858 obf: bootstrap._bqf
                materialRgba: unknown;
                // 858 obf: bootstrap._bte
                field_401: number;
                // 858 obf: bootstrap._btd
                field_402: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_403: number;
                      field_404: number;
                      field_405: number;
                      field_406: number;
                      field_407: number;
                      field_314: number;
                      field_316: number;
                      field_315: number;
                      field_317: number;
                      field_402: unknown;
                      field_401: number;
                  }
                | {
                      field_404: number;
                      field_405: number;
                      field_406: number;
                      field_407: number;
                      field_314: number;
                      field_316: number;
                      field_315: number;
                      field_317: number;
                      field_402: unknown;
                      field_401: number;
                      field_403: number;
                  }) = {
                field_404: arg0.x,
                field_405: arg0.y,
                field_406: arg0.w,
                field_407: arg0.h,
                field_314: (arg0.x + arg2.field_401) / var2,
                field_316: (arg0.x + arg0.w - arg2.field_401) / var2,
                field_315: (arg0.y + arg2.field_401) / var2,
                field_317: (arg0.y + arg0.h - arg2.field_401) / var2,
                field_402: arg2.field_402,
                field_401: arg2.field_401,
                field_403: arg0.id
            };
        };
        this.method_324 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_403);
                } else {
                    var2.push(var6[var3].field_403);
                }
            }
            return {
                available: var4.method_312(),
                field_410: var4.method_313(var2),
                field_411: var4.method_313(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_6300 as ((arg0: string) => void) & typeof method_6300)(var1);
                    delete var8[var1];
                }
            }
        };
        this.getTextureId = () => {
            return var9.getTextureId();
        };
        this.destroy = () => {
            var9.destroy();
        };

        var1 = arg0.field_33;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_6302();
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
        var9.uploadState();
    }
}
