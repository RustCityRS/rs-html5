import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 858 obf: g.frv.a
// 858 obf: g.frv
export class SpriteAtlasManager {
    // 858 obf: g.frv._bjx
    readonly getID: () => number;

    // 858 obf: g.frv._gal
    readonly method_5494: () => Texture2D;

    // 858 obf: g.frv._gam
    readonly method_5495: () => boolean;

    // 858 obf: g.frv._gan
    readonly method_5493: () => number;

    // 858 obf: g.frv._gao
    readonly method_5496: (arg0: {
        // 858 obf: g._cej
        field_7151: number;
    }) => void;

    // 858 obf: g.frv._gaq
    readonly method_5497: (arg0: {
        // 858 obf: g._cej
        field_7151: number;
    }) => void;

    // 858 obf: g.frv._gas
    readonly method_5498: (arg0: number) => boolean;

    // 858 obf: g.frv._gau
    readonly method_5499: (arg0: number, arg1: number) => unknown;

    // 858 obf: g.frv._gaw
    readonly method_5500: (arg0: number) => {
        referencers: number;
        field_7154: number;
        field_7155: number;
        field_7156: number;
        field_7157: number;
        field_7158: number;
        field_7130: number;
        field_7132: number;
        field_7131: number;
        field_7133: number;
        field_7153: unknown;
        field_7152: number;
    };

    // 858 obf: g.frv._gax
    readonly method_5501: () => { field_7151: number; field_7159: unknown; field_7160: unknown[] }[];

    // 858 obf: g.frv._gbb
    readonly method_5502: (
        arg0: {
            // 858 obf: g.x
            x: number;
            // 858 obf: g.y
            y: number;
            // 858 obf: g.w
            w: number;
            // 858 obf: g._sdf
            h: number;
            // 858 obf: g.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 858 obf: g._wu
            rgba: unknown;
            // 858 obf: g._ceo
            field_7152: number;
            // 858 obf: g._cen
            field_7153: unknown;
        }
    ) => void;

    // 858 obf: g.frv._gbp
    readonly method_5503: () => { available: unknown; field_7161: unknown; field_7162: unknown };

    // 858 obf: g.frv._bfc
    mainLogic: (arg0: number) => void;

    // 858 obf: g.frv._gbs
    readonly getTextureId: () => unknown;

    // 858 obf: g.frv._kb
    readonly destroy: () => void;

    // 858 obf: g.frv.<init>
    constructor(arg0: {
        // 858 obf: g._bi
        field_6982: unknown;
        // 858 obf: g._cee
        textureManager: typeof TextureManager;
        // 858 obf: g.id
        id: number;
    }) {
        if (arg0.field_6982 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
            throw new Error('2502 ');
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
                field_7154: number;
                field_7155: number;
                field_7156: number;
                field_7157: number;
                field_7158: number;
                field_7130: number;
                field_7132: number;
                field_7131: number;
                field_7133: number;
                field_7153: unknown;
                field_7152: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_6931 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_6932 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_5490(var1.field_7154);
            delete var6[arg0];
        };
        const method_6933 = (): void => {};
        const method_6934 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_5494 = () => {
            return var9;
        };
        this.method_5495 = () => {
            return false;
        };
        this.method_5493 = () => {
            return var4.method_5493();
        };
        this.method_5496 = (arg0: {
            // 858 obf: g._cej
            field_7151: number;
        }) => {
            const var1 = arg0.field_7151;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_5497 = (arg0: {
            // 858 obf: g._cej
            field_7151: number;
        }) => {
            const var1 = arg0.field_7151;
            if (--var6[var1].referencers < 1) {
                method_6931(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_6931(var1);
            }
        };
        this.method_5498 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_5499 = (arg0: number, arg1: number) => {
            return var4.method_5489(arg0, arg1);
        };
        this.method_5500 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_5501 = () => {
            const var1 = new Array<{ field_7151: number; field_7159: unknown; field_7160: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_7151: string;
                            field_7159: {
                                referencers: number;
                                field_7154: number;
                                field_7155: number;
                                field_7156: number;
                                field_7157: number;
                                field_7158: number;
                                field_7130: number;
                                field_7132: number;
                                field_7131: number;
                                field_7133: number;
                                field_7153: unknown;
                                field_7152: number;
                            };
                            field_7160: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_7151: var2,
                        field_7159: var6[var2],
                        field_7160: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_5502 = (
            arg0: {
                // 858 obf: g.x
                x: number;
                // 858 obf: g.y
                y: number;
                // 858 obf: g.w
                w: number;
                // 858 obf: g._sdf
                h: number;
                // 858 obf: g.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 858 obf: g._wu
                rgba: unknown;
                // 858 obf: g._ceo
                field_7152: number;
                // 858 obf: g._cen
                field_7153: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.rgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_7154: number;
                      field_7155: number;
                      field_7156: number;
                      field_7157: number;
                      field_7158: number;
                      field_7130: number;
                      field_7132: number;
                      field_7131: number;
                      field_7133: number;
                      field_7153: unknown;
                      field_7152: number;
                  }
                | {
                      field_7155: number;
                      field_7156: number;
                      field_7157: number;
                      field_7158: number;
                      field_7130: number;
                      field_7132: number;
                      field_7131: number;
                      field_7133: number;
                      field_7153: unknown;
                      field_7152: number;
                      field_7154: number;
                  }) = {
                field_7155: arg0.x,
                field_7156: arg0.y,
                field_7157: arg0.w,
                field_7158: arg0.h,
                field_7130: (arg0.x + arg2.field_7152) / var2,
                field_7132: (arg0.x + arg0.w - arg2.field_7152) / var2,
                field_7131: (arg0.y + arg2.field_7152) / var2,
                field_7133: (arg0.y + arg0.h - arg2.field_7152) / var2,
                field_7153: arg2.field_7153,
                field_7152: arg2.field_7152,
                field_7154: arg0.id
            };
        };
        this.method_5503 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_7154);
                } else {
                    var2.push(var6[var3].field_7154);
                }
            }
            return {
                available: var4.method_5491(),
                field_7161: var4.method_5492(var2),
                field_7162: var4.method_5492(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_6932 as ((arg0: string) => void) & typeof method_6932)(var1);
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

        var1 = arg0.field_6982;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_6934();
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
