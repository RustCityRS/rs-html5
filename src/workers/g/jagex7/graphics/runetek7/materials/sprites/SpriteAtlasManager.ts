import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 854 obf: g.frv.a
// 854 obf: g.frv
export class SpriteAtlasManager {
    // 854 obf: g.frv._bjx
    readonly getID: () => number;

    // 854 obf: g.frv._gal
    readonly method_6677: () => Texture2D;

    // 854 obf: g.frv._gam
    readonly method_6678: () => boolean;

    // 854 obf: g.frv._gan
    readonly method_6676: () => number;

    // 854 obf: g.frv._gao
    readonly method_6679: (arg0: {
        // 854 obf: g._cej
        field_8873: number;
    }) => void;

    // 854 obf: g.frv._gaq
    readonly method_6680: (arg0: {
        // 854 obf: g._cej
        field_8873: number;
    }) => void;

    // 854 obf: g.frv._gas
    readonly method_6681: (arg0: number) => boolean;

    // 854 obf: g.frv._gau
    readonly method_6682: (arg0: number, arg1: number) => unknown;

    // 854 obf: g.frv._gaw
    readonly method_6683: (arg0: number) => {
        referencers: number;
        field_8876: number;
        field_8877: number;
        field_8878: number;
        field_8879: number;
        field_8880: number;
        field_8852: number;
        field_8854: number;
        field_8853: number;
        field_8855: number;
        field_8875: unknown;
        field_8874: number;
    };

    // 854 obf: g.frv._gax
    readonly method_6684: () => { field_8873: number; field_8881: unknown; field_8882: unknown[] }[];

    // 854 obf: g.frv._gbb
    readonly method_6685: (
        arg0: {
            // 854 obf: g.x
            x: number;
            // 854 obf: g.y
            y: number;
            // 854 obf: g.w
            w: number;
            // 854 obf: g._sdf
            h: number;
            // 854 obf: g.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 854 obf: g._wu
            rgba: unknown;
            // 854 obf: g._ceo
            field_8874: number;
            // 854 obf: g._cen
            field_8875: unknown;
        }
    ) => void;

    // 854 obf: g.frv._gbp
    readonly method_6686: () => { available: unknown; field_8883: unknown; field_8884: unknown };

    // 854 obf: g.frv._bfc
    mainLogic: (arg0: number) => void;

    // 854 obf: g.frv._gbs
    readonly getTextureId: () => unknown;

    // 854 obf: g.frv._kb
    readonly destroy: () => void;

    // 854 obf: g.frv.<init>
    constructor(arg0: {
        // 854 obf: g._bi
        field_8704: unknown;
        // 854 obf: g._cee
        textureManager: typeof TextureManager;
        // 854 obf: g.id
        id: number;
    }) {
        if (arg0.field_8704 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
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
                field_8876: number;
                field_8877: number;
                field_8878: number;
                field_8879: number;
                field_8880: number;
                field_8852: number;
                field_8854: number;
                field_8853: number;
                field_8855: number;
                field_8875: unknown;
                field_8874: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_8219 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_8220 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_6673(var1.field_8876);
            delete var6[arg0];
        };
        const method_8221 = (): void => {};
        const method_8222 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_6677 = () => {
            return var9;
        };
        this.method_6678 = () => {
            return false;
        };
        this.method_6676 = () => {
            return var4.method_6676();
        };
        this.method_6679 = (arg0: {
            // 854 obf: g._cej
            field_8873: number;
        }) => {
            const var1 = arg0.field_8873;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_6680 = (arg0: {
            // 854 obf: g._cej
            field_8873: number;
        }) => {
            const var1 = arg0.field_8873;
            if (--var6[var1].referencers < 1) {
                method_8219(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_8219(var1);
            }
        };
        this.method_6681 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_6682 = (arg0: number, arg1: number) => {
            return var4.method_6672(arg0, arg1);
        };
        this.method_6683 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_6684 = () => {
            const var1 = new Array<{ field_8873: number; field_8881: unknown; field_8882: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_8873: string;
                            field_8881: {
                                referencers: number;
                                field_8876: number;
                                field_8877: number;
                                field_8878: number;
                                field_8879: number;
                                field_8880: number;
                                field_8852: number;
                                field_8854: number;
                                field_8853: number;
                                field_8855: number;
                                field_8875: unknown;
                                field_8874: number;
                            };
                            field_8882: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_8873: var2,
                        field_8881: var6[var2],
                        field_8882: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_6685 = (
            arg0: {
                // 854 obf: g.x
                x: number;
                // 854 obf: g.y
                y: number;
                // 854 obf: g.w
                w: number;
                // 854 obf: g._sdf
                h: number;
                // 854 obf: g.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 854 obf: g._wu
                rgba: unknown;
                // 854 obf: g._ceo
                field_8874: number;
                // 854 obf: g._cen
                field_8875: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.rgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_8876: number;
                      field_8877: number;
                      field_8878: number;
                      field_8879: number;
                      field_8880: number;
                      field_8852: number;
                      field_8854: number;
                      field_8853: number;
                      field_8855: number;
                      field_8875: unknown;
                      field_8874: number;
                  }
                | {
                      field_8877: number;
                      field_8878: number;
                      field_8879: number;
                      field_8880: number;
                      field_8852: number;
                      field_8854: number;
                      field_8853: number;
                      field_8855: number;
                      field_8875: unknown;
                      field_8874: number;
                      field_8876: number;
                  }) = {
                field_8877: arg0.x,
                field_8878: arg0.y,
                field_8879: arg0.w,
                field_8880: arg0.h,
                field_8852: (arg0.x + arg2.field_8874) / var2,
                field_8854: (arg0.x + arg0.w - arg2.field_8874) / var2,
                field_8853: (arg0.y + arg2.field_8874) / var2,
                field_8855: (arg0.y + arg0.h - arg2.field_8874) / var2,
                field_8875: arg2.field_8875,
                field_8874: arg2.field_8874,
                field_8876: arg0.id
            };
        };
        this.method_6686 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_8876);
                } else {
                    var2.push(var6[var3].field_8876);
                }
            }
            return {
                available: var4.method_6674(),
                field_8883: var4.method_6675(var2),
                field_8884: var4.method_6675(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_8220 as ((arg0: string) => void) & typeof method_8220)(var1);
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

        var1 = arg0.field_8704;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_8222();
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
