import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 822 obf: e.dgq.a
// 822 obf: e.dgq
export class SpriteAtlasManager {
    // 822 obf: e.dgq._bjx
    readonly getID: () => number;

    // 822 obf: e.dgq._internal_gal
    readonly _internal_gal: () => Texture2D;

    // 822 obf: e.dgq._gam
    readonly method_5739: () => boolean;

    // 822 obf: e.dgq._internal_gan
    readonly _internal_gan: () => number;

    // 822 obf: e.dgq._gao
    readonly method_5740: (arg0: {
        // 822 obf: e._cej
        field_7554: number;
    }) => void;

    // 822 obf: e.dgq._gaq
    readonly method_5741: (arg0: {
        // 822 obf: e._cej
        field_7554: number;
    }) => void;

    // 822 obf: e.dgq._gas
    readonly method_5742: (arg0: number) => boolean;

    // 822 obf: e.dgq._gau
    readonly method_5743: (arg0: number, arg1: number) => unknown;

    // 822 obf: e.dgq._gaw
    readonly method_5744: (arg0: number) => {
        referencers: number;
        field_7557: number;
        field_7558: number;
        field_7559: number;
        field_7560: number;
        field_7561: number;
        field_7419: number;
        field_7421: number;
        field_7420: number;
        field_7422: number;
        field_7556: unknown;
        field_7555: number;
    };

    // 822 obf: e.dgq._gax
    readonly method_5745: () => { field_7554: number; field_7562: unknown; field_7563: unknown[] }[];

    // 822 obf: e.dgq._gbb
    readonly method_5746: (
        arg0: {
            // 822 obf: e.x
            x: number;
            // 822 obf: e.y
            y: number;
            // 822 obf: e.w
            w: number;
            // 822 obf: e._sdf
            h: number;
            // 822 obf: e.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 822 obf: e._bpl
            materialRgba: unknown;
            // 822 obf: e._ceo
            field_7555: number;
            // 822 obf: e._cen
            field_7556: unknown;
        }
    ) => void;

    // 822 obf: e.dgq._gbp
    readonly method_5747: () => { available: unknown; field_7564: unknown; field_7565: unknown };

    // 822 obf: e.dgq._bfc
    mainLogic: (arg0: number) => void;

    // 822 obf: e.dgq._gbs
    readonly getTextureId: () => unknown;

    // 822 obf: e.dgq._kb
    readonly destroy: () => void;

    // 822 obf: e.dgq.<init>
    constructor(arg0: {
        // 822 obf: e._bi
        field_7407: unknown;
        // 822 obf: e._cee
        textureManager: typeof TextureManager;
        // 822 obf: e.id
        id: number;
    }) {
        if (arg0.field_7407 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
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
                field_7557: number;
                field_7558: number;
                field_7559: number;
                field_7560: number;
                field_7561: number;
                field_7419: number;
                field_7421: number;
                field_7420: number;
                field_7422: number;
                field_7556: unknown;
                field_7555: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_8107 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_8108 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_5736(var1.field_7557);
            delete var6[arg0];
        };
        const method_8109 = (): void => {};
        const method_8110 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this._internal_gal = () => {
            return var9;
        };
        this.method_5739 = () => {
            return false;
        };
        this._internal_gan = () => {
            return var4._internal_gan();
        };
        this.method_5740 = (arg0: {
            // 822 obf: e._cej
            field_7554: number;
        }) => {
            const var1 = arg0.field_7554;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_5741 = (arg0: {
            // 822 obf: e._cej
            field_7554: number;
        }) => {
            const var1 = arg0.field_7554;
            if (--var6[var1].referencers < 1) {
                method_8107(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_8107(var1);
            }
        };
        this.method_5742 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_5743 = (arg0: number, arg1: number) => {
            return var4.method_5735(arg0, arg1);
        };
        this.method_5744 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_5745 = () => {
            const var1 = new Array<{ field_7554: number; field_7562: unknown; field_7563: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_7554: string;
                            field_7562: {
                                referencers: number;
                                field_7557: number;
                                field_7558: number;
                                field_7559: number;
                                field_7560: number;
                                field_7561: number;
                                field_7419: number;
                                field_7421: number;
                                field_7420: number;
                                field_7422: number;
                                field_7556: unknown;
                                field_7555: number;
                            };
                            field_7563: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_7554: var2,
                        field_7562: var6[var2],
                        field_7563: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_5746 = (
            arg0: {
                // 822 obf: e.x
                x: number;
                // 822 obf: e.y
                y: number;
                // 822 obf: e.w
                w: number;
                // 822 obf: e._sdf
                h: number;
                // 822 obf: e.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 822 obf: e._bpl
                materialRgba: unknown;
                // 822 obf: e._ceo
                field_7555: number;
                // 822 obf: e._cen
                field_7556: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_7557: number;
                      field_7558: number;
                      field_7559: number;
                      field_7560: number;
                      field_7561: number;
                      field_7419: number;
                      field_7421: number;
                      field_7420: number;
                      field_7422: number;
                      field_7556: unknown;
                      field_7555: number;
                  }
                | {
                      field_7558: number;
                      field_7559: number;
                      field_7560: number;
                      field_7561: number;
                      field_7419: number;
                      field_7421: number;
                      field_7420: number;
                      field_7422: number;
                      field_7556: unknown;
                      field_7555: number;
                      field_7557: number;
                  }) = {
                field_7558: arg0.x,
                field_7559: arg0.y,
                field_7560: arg0.w,
                field_7561: arg0.h,
                field_7419: (arg0.x + arg2.field_7555) / var2,
                field_7421: (arg0.x + arg0.w - arg2.field_7555) / var2,
                field_7420: (arg0.y + arg2.field_7555) / var2,
                field_7422: (arg0.y + arg0.h - arg2.field_7555) / var2,
                field_7556: arg2.field_7556,
                field_7555: arg2.field_7555,
                field_7557: arg0.id
            };
        };
        this.method_5747 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_7557);
                } else {
                    var2.push(var6[var3].field_7557);
                }
            }
            return {
                available: var4.method_5737(),
                field_7564: var4.method_5738(var2),
                field_7565: var4.method_5738(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_8108 as ((arg0: string) => void) & typeof method_8108)(var1);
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

        var1 = arg0.field_7407;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_8110();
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
