import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 855 obf: h.frv.a
// 855 obf: h.frv
export class SpriteAtlasManager {
    // 855 obf: h.frv._bjx
    readonly getID: () => number;

    // 855 obf: h.frv._gal
    readonly method_6682: () => Texture2D;

    // 855 obf: h.frv._gam
    readonly method_6683: () => boolean;

    // 855 obf: h.frv._gan
    readonly method_6681: () => number;

    // 855 obf: h.frv._gao
    readonly method_6684: (arg0: {
        // 855 obf: h._cej
        field_8867: number;
    }) => void;

    // 855 obf: h.frv._gaq
    readonly method_6685: (arg0: {
        // 855 obf: h._cej
        field_8867: number;
    }) => void;

    // 855 obf: h.frv._gas
    readonly method_6686: (arg0: number) => boolean;

    // 855 obf: h.frv._gau
    readonly method_6687: (arg0: number, arg1: number) => unknown;

    // 855 obf: h.frv._gaw
    readonly method_6688: (arg0: number) => {
        referencers: number;
        field_8870: number;
        field_8871: number;
        field_8872: number;
        field_8873: number;
        field_8874: number;
        field_8846: number;
        field_8848: number;
        field_8847: number;
        field_8849: number;
        field_8869: unknown;
        field_8868: number;
    };

    // 855 obf: h.frv._gax
    readonly method_6689: () => { field_8867: number; field_8875: unknown; field_8876: unknown[] }[];

    // 855 obf: h.frv._gbb
    readonly method_6690: (
        arg0: {
            // 855 obf: h.x
            x: number;
            // 855 obf: h.y
            y: number;
            // 855 obf: h.w
            w: number;
            // 855 obf: h._sdf
            h: number;
            // 855 obf: h.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 855 obf: h._wu
            rgba: unknown;
            // 855 obf: h._ceo
            field_8868: number;
            // 855 obf: h._cen
            field_8869: unknown;
        }
    ) => void;

    // 855 obf: h.frv._gbp
    readonly method_6691: () => { available: unknown; field_8877: unknown; field_8878: unknown };

    // 855 obf: h.frv._bfc
    mainLogic: (arg0: number) => void;

    // 855 obf: h.frv._gbs
    readonly getTextureId: () => unknown;

    // 855 obf: h.frv._kb
    readonly destroy: () => void;

    // 855 obf: h.frv.<init>
    constructor(arg0: {
        // 855 obf: h._bi
        field_8698: unknown;
        // 855 obf: h._cee
        textureManager: typeof TextureManager;
        // 855 obf: h.id
        id: number;
    }) {
        if (arg0.field_8698 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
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
                field_8870: number;
                field_8871: number;
                field_8872: number;
                field_8873: number;
                field_8874: number;
                field_8846: number;
                field_8848: number;
                field_8847: number;
                field_8849: number;
                field_8869: unknown;
                field_8868: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_8220 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_8221 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_6678(var1.field_8870);
            delete var6[arg0];
        };
        const method_8222 = (): void => {};
        const method_8223 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_6682 = () => {
            return var9;
        };
        this.method_6683 = () => {
            return false;
        };
        this.method_6681 = () => {
            return var4.method_6681();
        };
        this.method_6684 = (arg0: {
            // 855 obf: h._cej
            field_8867: number;
        }) => {
            const var1 = arg0.field_8867;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_6685 = (arg0: {
            // 855 obf: h._cej
            field_8867: number;
        }) => {
            const var1 = arg0.field_8867;
            if (--var6[var1].referencers < 1) {
                method_8220(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_8220(var1);
            }
        };
        this.method_6686 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_6687 = (arg0: number, arg1: number) => {
            return var4.method_6677(arg0, arg1);
        };
        this.method_6688 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_6689 = () => {
            const var1 = new Array<{ field_8867: number; field_8875: unknown; field_8876: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_8867: string;
                            field_8875: {
                                referencers: number;
                                field_8870: number;
                                field_8871: number;
                                field_8872: number;
                                field_8873: number;
                                field_8874: number;
                                field_8846: number;
                                field_8848: number;
                                field_8847: number;
                                field_8849: number;
                                field_8869: unknown;
                                field_8868: number;
                            };
                            field_8876: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_8867: var2,
                        field_8875: var6[var2],
                        field_8876: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_6690 = (
            arg0: {
                // 855 obf: h.x
                x: number;
                // 855 obf: h.y
                y: number;
                // 855 obf: h.w
                w: number;
                // 855 obf: h._sdf
                h: number;
                // 855 obf: h.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 855 obf: h._wu
                rgba: unknown;
                // 855 obf: h._ceo
                field_8868: number;
                // 855 obf: h._cen
                field_8869: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.rgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_8870: number;
                      field_8871: number;
                      field_8872: number;
                      field_8873: number;
                      field_8874: number;
                      field_8846: number;
                      field_8848: number;
                      field_8847: number;
                      field_8849: number;
                      field_8869: unknown;
                      field_8868: number;
                  }
                | {
                      field_8871: number;
                      field_8872: number;
                      field_8873: number;
                      field_8874: number;
                      field_8846: number;
                      field_8848: number;
                      field_8847: number;
                      field_8849: number;
                      field_8869: unknown;
                      field_8868: number;
                      field_8870: number;
                  }) = {
                field_8871: arg0.x,
                field_8872: arg0.y,
                field_8873: arg0.w,
                field_8874: arg0.h,
                field_8846: (arg0.x + arg2.field_8868) / var2,
                field_8848: (arg0.x + arg0.w - arg2.field_8868) / var2,
                field_8847: (arg0.y + arg2.field_8868) / var2,
                field_8849: (arg0.y + arg0.h - arg2.field_8868) / var2,
                field_8869: arg2.field_8869,
                field_8868: arg2.field_8868,
                field_8870: arg0.id
            };
        };
        this.method_6691 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_8870);
                } else {
                    var2.push(var6[var3].field_8870);
                }
            }
            return {
                available: var4.method_6679(),
                field_8877: var4.method_6680(var2),
                field_8878: var4.method_6680(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_8221 as ((arg0: string) => void) & typeof method_8221)(var1);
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

        var1 = arg0.field_8698;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_8223();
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
