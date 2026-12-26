import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 822 obf: g.frv.a
// 822 obf: g.frv
export class SpriteAtlasManager {
    // 822 obf: g.frv._bjx
    readonly getID: () => number;

    // 822 obf: g.frv._gal
    readonly method_6693: () => Texture2D;

    // 822 obf: g.frv._gam
    readonly method_6694: () => boolean;

    // 822 obf: g.frv._gan
    readonly method_6692: () => number;

    // 822 obf: g.frv._gao
    readonly method_6695: (arg0: {
        // 822 obf: g._cej
        field_8894: number;
    }) => void;

    // 822 obf: g.frv._gaq
    readonly method_6696: (arg0: {
        // 822 obf: g._cej
        field_8894: number;
    }) => void;

    // 822 obf: g.frv._gas
    readonly method_6697: (arg0: number) => boolean;

    // 822 obf: g.frv._gau
    readonly method_6698: (arg0: number, arg1: number) => unknown;

    // 822 obf: g.frv._gaw
    readonly method_6699: (arg0: number) => {
        referencers: number;
        field_8897: number;
        field_8898: number;
        field_8899: number;
        field_8900: number;
        field_8901: number;
        field_8873: number;
        field_8875: number;
        field_8874: number;
        field_8876: number;
        field_8896: unknown;
        field_8895: number;
    };

    // 822 obf: g.frv._gax
    readonly method_6700: () => { field_8894: number; field_8902: unknown; field_8903: unknown[] }[];

    // 822 obf: g.frv._gbb
    readonly method_6701: (
        arg0: {
            // 822 obf: g.x
            x: number;
            // 822 obf: g.y
            y: number;
            // 822 obf: g.w
            w: number;
            // 822 obf: g._sdf
            h: number;
            // 822 obf: g.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 822 obf: g._wu
            rgba: unknown;
            // 822 obf: g._ceo
            field_8895: number;
            // 822 obf: g._cen
            field_8896: unknown;
        }
    ) => void;

    // 822 obf: g.frv._gbp
    readonly method_6702: () => { available: unknown; field_8904: unknown; field_8905: unknown };

    // 822 obf: g.frv._bfc
    mainLogic: (arg0: number) => void;

    // 822 obf: g.frv._gbs
    readonly getTextureId: () => unknown;

    // 822 obf: g.frv._kb
    readonly destroy: () => void;

    // 822 obf: g.frv.<init>
    constructor(arg0: {
        // 822 obf: g._bi
        field_8725: unknown;
        // 822 obf: g._cee
        textureManager: typeof TextureManager;
        // 822 obf: g.id
        id: number;
    }) {
        if (arg0.field_8725 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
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
                field_8897: number;
                field_8898: number;
                field_8899: number;
                field_8900: number;
                field_8901: number;
                field_8873: number;
                field_8875: number;
                field_8874: number;
                field_8876: number;
                field_8896: unknown;
                field_8895: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_8229 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_8230 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_6689(var1.field_8897);
            delete var6[arg0];
        };
        const method_8231 = (): void => {};
        const method_8232 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_6693 = () => {
            return var9;
        };
        this.method_6694 = () => {
            return false;
        };
        this.method_6692 = () => {
            return var4.method_6692();
        };
        this.method_6695 = (arg0: {
            // 822 obf: g._cej
            field_8894: number;
        }) => {
            const var1 = arg0.field_8894;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_6696 = (arg0: {
            // 822 obf: g._cej
            field_8894: number;
        }) => {
            const var1 = arg0.field_8894;
            if (--var6[var1].referencers < 1) {
                method_8229(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_8229(var1);
            }
        };
        this.method_6697 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_6698 = (arg0: number, arg1: number) => {
            return var4.method_6688(arg0, arg1);
        };
        this.method_6699 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_6700 = () => {
            const var1 = new Array<{ field_8894: number; field_8902: unknown; field_8903: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_8894: string;
                            field_8902: {
                                referencers: number;
                                field_8897: number;
                                field_8898: number;
                                field_8899: number;
                                field_8900: number;
                                field_8901: number;
                                field_8873: number;
                                field_8875: number;
                                field_8874: number;
                                field_8876: number;
                                field_8896: unknown;
                                field_8895: number;
                            };
                            field_8903: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_8894: var2,
                        field_8902: var6[var2],
                        field_8903: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_6701 = (
            arg0: {
                // 822 obf: g.x
                x: number;
                // 822 obf: g.y
                y: number;
                // 822 obf: g.w
                w: number;
                // 822 obf: g._sdf
                h: number;
                // 822 obf: g.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 822 obf: g._wu
                rgba: unknown;
                // 822 obf: g._ceo
                field_8895: number;
                // 822 obf: g._cen
                field_8896: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.rgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_8897: number;
                      field_8898: number;
                      field_8899: number;
                      field_8900: number;
                      field_8901: number;
                      field_8873: number;
                      field_8875: number;
                      field_8874: number;
                      field_8876: number;
                      field_8896: unknown;
                      field_8895: number;
                  }
                | {
                      field_8898: number;
                      field_8899: number;
                      field_8900: number;
                      field_8901: number;
                      field_8873: number;
                      field_8875: number;
                      field_8874: number;
                      field_8876: number;
                      field_8896: unknown;
                      field_8895: number;
                      field_8897: number;
                  }) = {
                field_8898: arg0.x,
                field_8899: arg0.y,
                field_8900: arg0.w,
                field_8901: arg0.h,
                field_8873: (arg0.x + arg2.field_8895) / var2,
                field_8875: (arg0.x + arg0.w - arg2.field_8895) / var2,
                field_8874: (arg0.y + arg2.field_8895) / var2,
                field_8876: (arg0.y + arg0.h - arg2.field_8895) / var2,
                field_8896: arg2.field_8896,
                field_8895: arg2.field_8895,
                field_8897: arg0.id
            };
        };
        this.method_6702 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_8897);
                } else {
                    var2.push(var6[var3].field_8897);
                }
            }
            return {
                available: var4.method_6690(),
                field_8904: var4.method_6691(var2),
                field_8905: var4.method_6691(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_8230 as ((arg0: string) => void) & typeof method_8230)(var1);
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

        var1 = arg0.field_8725;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_8232();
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
