import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 780 obf: e.dgq.a
// 780 obf: e.dgq
export class SpriteAtlasManager {
    // 780 obf: e.dgq._bjx
    readonly getID: () => number;

    // 780 obf: e.dgq._gal
    readonly method_5476: () => Texture2D;

    // 780 obf: e.dgq._gam
    readonly method_5477: () => boolean;

    // 780 obf: e.dgq._gan
    readonly method_5475: () => number;

    // 780 obf: e.dgq._gao
    readonly method_5478: (arg0: {
        // 780 obf: e._cej
        field_7191: number;
    }) => void;

    // 780 obf: e.dgq._gaq
    readonly method_5479: (arg0: {
        // 780 obf: e._cej
        field_7191: number;
    }) => void;

    // 780 obf: e.dgq._gas
    readonly method_5480: (arg0: number) => boolean;

    // 780 obf: e.dgq._internal_gau
    readonly _internal_gau: (arg0: number, arg1: number) => unknown;

    // 780 obf: e.dgq._gaw
    readonly method_5481: (arg0: number) => {
        referencers: number;
        field_7194: number;
        field_7195: number;
        field_7196: number;
        field_7197: number;
        field_7198: number;
        field_7052: number;
        field_7054: number;
        field_7053: number;
        field_7055: number;
        field_7193: unknown;
        field_7192: number;
    };

    // 780 obf: e.dgq._gax
    readonly method_5482: () => { field_7191: number; field_7199: unknown; field_7200: unknown[] }[];

    // 780 obf: e.dgq._gbb
    readonly method_5483: (
        arg0: {
            // 780 obf: e.x
            x: number;
            // 780 obf: e.y
            y: number;
            // 780 obf: e.w
            w: number;
            // 780 obf: e._sdf
            h: number;
            // 780 obf: e.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 780 obf: e._bpj
            materialRgba: unknown;
            // 780 obf: e._ceo
            field_7192: number;
            // 780 obf: e._cen
            field_7193: unknown;
        }
    ) => void;

    // 780 obf: e.dgq._gbp
    readonly method_5484: () => { available: unknown; field_7201: unknown; field_7202: unknown };

    // 780 obf: e.dgq._bfc
    mainLogic: (arg0: number) => void;

    // 780 obf: e.dgq._gbs
    readonly getTextureId: () => unknown;

    // 780 obf: e.dgq._kb
    readonly destroy: () => void;

    // 780 obf: e.dgq.<init>
    constructor(arg0: {
        // 780 obf: e._bi
        field_7040: unknown;
        // 780 obf: e._cee
        textureManager: typeof TextureManager;
        // 780 obf: e.id
        id: number;
    }) {
        if (arg0.field_7040 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
            throw new Error('1778 ');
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
                field_7194: number;
                field_7195: number;
                field_7196: number;
                field_7197: number;
                field_7198: number;
                field_7052: number;
                field_7054: number;
                field_7053: number;
                field_7055: number;
                field_7193: unknown;
                field_7192: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_7794 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_7795 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_5472(var1.field_7194);
            delete var6[arg0];
        };
        const method_7796 = (): void => {};
        const method_7797 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_5476 = () => {
            return var9;
        };
        this.method_5477 = () => {
            return false;
        };
        this.method_5475 = () => {
            return var4.method_5475();
        };
        this.method_5478 = (arg0: {
            // 780 obf: e._cej
            field_7191: number;
        }) => {
            const var1 = arg0.field_7191;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_5479 = (arg0: {
            // 780 obf: e._cej
            field_7191: number;
        }) => {
            const var1 = arg0.field_7191;
            if (--var6[var1].referencers < 1) {
                method_7794(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_7794(var1);
            }
        };
        this.method_5480 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this._internal_gau = (arg0: number, arg1: number) => {
            return var4.method_5471(arg0, arg1);
        };
        this.method_5481 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_5482 = () => {
            const var1 = new Array<{ field_7191: number; field_7199: unknown; field_7200: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_7191: string;
                            field_7199: {
                                referencers: number;
                                field_7194: number;
                                field_7195: number;
                                field_7196: number;
                                field_7197: number;
                                field_7198: number;
                                field_7052: number;
                                field_7054: number;
                                field_7053: number;
                                field_7055: number;
                                field_7193: unknown;
                                field_7192: number;
                            };
                            field_7200: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_7191: var2,
                        field_7199: var6[var2],
                        field_7200: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_5483 = (
            arg0: {
                // 780 obf: e.x
                x: number;
                // 780 obf: e.y
                y: number;
                // 780 obf: e.w
                w: number;
                // 780 obf: e._sdf
                h: number;
                // 780 obf: e.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 780 obf: e._bpj
                materialRgba: unknown;
                // 780 obf: e._ceo
                field_7192: number;
                // 780 obf: e._cen
                field_7193: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_7194: number;
                      field_7195: number;
                      field_7196: number;
                      field_7197: number;
                      field_7198: number;
                      field_7052: number;
                      field_7054: number;
                      field_7053: number;
                      field_7055: number;
                      field_7193: unknown;
                      field_7192: number;
                  }
                | {
                      field_7195: number;
                      field_7196: number;
                      field_7197: number;
                      field_7198: number;
                      field_7052: number;
                      field_7054: number;
                      field_7053: number;
                      field_7055: number;
                      field_7193: unknown;
                      field_7192: number;
                      field_7194: number;
                  }) = {
                field_7195: arg0.x,
                field_7196: arg0.y,
                field_7197: arg0.w,
                field_7198: arg0.h,
                field_7052: (arg0.x + arg2.field_7192) / var2,
                field_7054: (arg0.x + arg0.w - arg2.field_7192) / var2,
                field_7053: (arg0.y + arg2.field_7192) / var2,
                field_7055: (arg0.y + arg0.h - arg2.field_7192) / var2,
                field_7193: arg2.field_7193,
                field_7192: arg2.field_7192,
                field_7194: arg0.id
            };
        };
        this.method_5484 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_7194);
                } else {
                    var2.push(var6[var3].field_7194);
                }
            }
            return {
                available: var4.method_5473(),
                field_7201: var4.method_5474(var2),
                field_7202: var4.method_5474(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_7795 as ((arg0: string) => void) & typeof method_7795)(var1);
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

        var1 = arg0.field_7040;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_7797();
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
