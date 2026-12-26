import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 855 obf: f.dgq.a
// 855 obf: f.dgq
export class SpriteAtlasManager {
    // 855 obf: f.dgq._bjx
    readonly getID: () => number;

    // 855 obf: f.dgq._gal
    readonly method_5735: () => Texture2D;

    // 855 obf: f.dgq._gam
    readonly method_5736: () => boolean;

    // 855 obf: f.dgq._gan
    readonly method_5734: () => number;

    // 855 obf: f.dgq._gao
    readonly method_5737: (arg0: {
        // 855 obf: f._cej
        field_7526: number;
    }) => void;

    // 855 obf: f.dgq._gaq
    readonly method_5738: (arg0: {
        // 855 obf: f._cej
        field_7526: number;
    }) => void;

    // 855 obf: f.dgq._gas
    readonly method_5739: (arg0: number) => boolean;

    // 855 obf: f.dgq._gau
    readonly method_5740: (arg0: number, arg1: number) => unknown;

    // 855 obf: f.dgq._gaw
    readonly method_5741: (arg0: number) => {
        referencers: number;
        field_7529: number;
        field_7530: number;
        field_7531: number;
        field_7532: number;
        field_7533: number;
        field_7386: number;
        field_7388: number;
        field_7387: number;
        field_7389: number;
        field_7528: unknown;
        field_7527: number;
    };

    // 855 obf: f.dgq._gax
    readonly method_5742: () => { field_7526: number; field_7534: unknown; field_7535: unknown[] }[];

    // 855 obf: f.dgq._gbb
    readonly method_5743: (
        arg0: {
            // 855 obf: f.x
            x: number;
            // 855 obf: f.y
            y: number;
            // 855 obf: f.w
            w: number;
            // 855 obf: f._sdf
            h: number;
            // 855 obf: f.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 855 obf: f._bpn
            materialRgba: unknown;
            // 855 obf: f._ceo
            field_7527: number;
            // 855 obf: f._cen
            field_7528: unknown;
        }
    ) => void;

    // 855 obf: f.dgq._gbp
    readonly method_5744: () => { available: unknown; field_7536: unknown; field_7537: unknown };

    // 855 obf: f.dgq._bfc
    mainLogic: (arg0: number) => void;

    // 855 obf: f.dgq._gbs
    readonly getTextureId: () => unknown;

    // 855 obf: f.dgq._kb
    readonly destroy: () => void;

    // 855 obf: f.dgq.<init>
    constructor(arg0: {
        // 855 obf: f._bi
        field_7374: unknown;
        // 855 obf: f._cee
        textureManager: typeof TextureManager;
        // 855 obf: f.id
        id: number;
    }) {
        if (arg0.field_7374 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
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
                field_7529: number;
                field_7530: number;
                field_7531: number;
                field_7532: number;
                field_7533: number;
                field_7386: number;
                field_7388: number;
                field_7387: number;
                field_7389: number;
                field_7528: unknown;
                field_7527: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_8098 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_8099 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_5731(var1.field_7529);
            delete var6[arg0];
        };
        const method_8100 = (): void => {};
        const method_8101 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_5735 = () => {
            return var9;
        };
        this.method_5736 = () => {
            return false;
        };
        this.method_5734 = () => {
            return var4.method_5734();
        };
        this.method_5737 = (arg0: {
            // 855 obf: f._cej
            field_7526: number;
        }) => {
            const var1 = arg0.field_7526;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_5738 = (arg0: {
            // 855 obf: f._cej
            field_7526: number;
        }) => {
            const var1 = arg0.field_7526;
            if (--var6[var1].referencers < 1) {
                method_8098(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_8098(var1);
            }
        };
        this.method_5739 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_5740 = (arg0: number, arg1: number) => {
            return var4.method_5730(arg0, arg1);
        };
        this.method_5741 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_5742 = () => {
            const var1 = new Array<{ field_7526: number; field_7534: unknown; field_7535: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_7526: string;
                            field_7534: {
                                referencers: number;
                                field_7529: number;
                                field_7530: number;
                                field_7531: number;
                                field_7532: number;
                                field_7533: number;
                                field_7386: number;
                                field_7388: number;
                                field_7387: number;
                                field_7389: number;
                                field_7528: unknown;
                                field_7527: number;
                            };
                            field_7535: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_7526: var2,
                        field_7534: var6[var2],
                        field_7535: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_5743 = (
            arg0: {
                // 855 obf: f.x
                x: number;
                // 855 obf: f.y
                y: number;
                // 855 obf: f.w
                w: number;
                // 855 obf: f._sdf
                h: number;
                // 855 obf: f.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 855 obf: f._bpn
                materialRgba: unknown;
                // 855 obf: f._ceo
                field_7527: number;
                // 855 obf: f._cen
                field_7528: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_7529: number;
                      field_7530: number;
                      field_7531: number;
                      field_7532: number;
                      field_7533: number;
                      field_7386: number;
                      field_7388: number;
                      field_7387: number;
                      field_7389: number;
                      field_7528: unknown;
                      field_7527: number;
                  }
                | {
                      field_7530: number;
                      field_7531: number;
                      field_7532: number;
                      field_7533: number;
                      field_7386: number;
                      field_7388: number;
                      field_7387: number;
                      field_7389: number;
                      field_7528: unknown;
                      field_7527: number;
                      field_7529: number;
                  }) = {
                field_7530: arg0.x,
                field_7531: arg0.y,
                field_7532: arg0.w,
                field_7533: arg0.h,
                field_7386: (arg0.x + arg2.field_7527) / var2,
                field_7388: (arg0.x + arg0.w - arg2.field_7527) / var2,
                field_7387: (arg0.y + arg2.field_7527) / var2,
                field_7389: (arg0.y + arg0.h - arg2.field_7527) / var2,
                field_7528: arg2.field_7528,
                field_7527: arg2.field_7527,
                field_7529: arg0.id
            };
        };
        this.method_5744 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_7529);
                } else {
                    var2.push(var6[var3].field_7529);
                }
            }
            return {
                available: var4.method_5732(),
                field_7536: var4.method_5733(var2),
                field_7537: var4.method_5733(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_8099 as ((arg0: string) => void) & typeof method_8099)(var1);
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

        var1 = arg0.field_7374;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_8101();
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
