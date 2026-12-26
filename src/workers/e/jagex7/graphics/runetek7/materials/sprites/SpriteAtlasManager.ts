import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 783 obf: e.dgq.a
// 783 obf: e.dgq
export class SpriteAtlasManager {
    // 783 obf: e.dgq._bjx
    readonly getID: () => number;

    // 783 obf: e.dgq._gal
    readonly method_5503: () => Texture2D;

    // 783 obf: e.dgq._gam
    readonly method_5504: () => boolean;

    // 783 obf: e.dgq._internal_gan
    readonly _internal_gan: () => number;

    // 783 obf: e.dgq._gao
    readonly method_5505: (arg0: {
        // 783 obf: e._cej
        field_7221: number;
    }) => void;

    // 783 obf: e.dgq._gaq
    readonly method_5506: (arg0: {
        // 783 obf: e._cej
        field_7221: number;
    }) => void;

    // 783 obf: e.dgq._gas
    readonly method_5507: (arg0: number) => boolean;

    // 783 obf: e.dgq._gau
    readonly method_5508: (arg0: number, arg1: number) => unknown;

    // 783 obf: e.dgq._gaw
    readonly method_5509: (arg0: number) => {
        referencers: number;
        field_7224: number;
        field_7225: number;
        field_7226: number;
        field_7227: number;
        field_7228: number;
        field_7081: number;
        field_7083: number;
        field_7082: number;
        field_7084: number;
        field_7223: unknown;
        field_7222: number;
    };

    // 783 obf: e.dgq._gax
    readonly method_5510: () => { field_7221: number; field_7229: unknown; field_7230: unknown[] }[];

    // 783 obf: e.dgq._gbb
    readonly method_5511: (
        arg0: {
            // 783 obf: e.x
            x: number;
            // 783 obf: e.y
            y: number;
            // 783 obf: e.w
            w: number;
            // 783 obf: e._sdf
            h: number;
            // 783 obf: e.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 783 obf: e._bpf
            materialRgba: unknown;
            // 783 obf: e._ceo
            field_7222: number;
            // 783 obf: e._cen
            field_7223: unknown;
        }
    ) => void;

    // 783 obf: e.dgq._gbp
    readonly method_5512: () => { available: unknown; field_7231: unknown; field_7232: unknown };

    // 783 obf: e.dgq._bfc
    mainLogic: (arg0: number) => void;

    // 783 obf: e.dgq._gbs
    readonly getTextureId: () => unknown;

    // 783 obf: e.dgq._kb
    readonly destroy: () => void;

    // 783 obf: e.dgq.<init>
    constructor(arg0: {
        // 783 obf: e._bi
        field_7069: unknown;
        // 783 obf: e._cee
        textureManager: typeof TextureManager;
        // 783 obf: e.id
        id: number;
    }) {
        if (arg0.field_7069 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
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
                field_7224: number;
                field_7225: number;
                field_7226: number;
                field_7227: number;
                field_7228: number;
                field_7081: number;
                field_7083: number;
                field_7082: number;
                field_7084: number;
                field_7223: unknown;
                field_7222: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_7830 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_7831 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_5500(var1.field_7224);
            delete var6[arg0];
        };
        const method_7832 = (): void => {};
        const method_7833 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_5503 = () => {
            return var9;
        };
        this.method_5504 = () => {
            return false;
        };
        this._internal_gan = () => {
            return var4._internal_gan();
        };
        this.method_5505 = (arg0: {
            // 783 obf: e._cej
            field_7221: number;
        }) => {
            const var1 = arg0.field_7221;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_5506 = (arg0: {
            // 783 obf: e._cej
            field_7221: number;
        }) => {
            const var1 = arg0.field_7221;
            if (--var6[var1].referencers < 1) {
                method_7830(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_7830(var1);
            }
        };
        this.method_5507 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_5508 = (arg0: number, arg1: number) => {
            return var4.method_5499(arg0, arg1);
        };
        this.method_5509 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_5510 = () => {
            const var1 = new Array<{ field_7221: number; field_7229: unknown; field_7230: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_7221: string;
                            field_7229: {
                                referencers: number;
                                field_7224: number;
                                field_7225: number;
                                field_7226: number;
                                field_7227: number;
                                field_7228: number;
                                field_7081: number;
                                field_7083: number;
                                field_7082: number;
                                field_7084: number;
                                field_7223: unknown;
                                field_7222: number;
                            };
                            field_7230: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_7221: var2,
                        field_7229: var6[var2],
                        field_7230: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_5511 = (
            arg0: {
                // 783 obf: e.x
                x: number;
                // 783 obf: e.y
                y: number;
                // 783 obf: e.w
                w: number;
                // 783 obf: e._sdf
                h: number;
                // 783 obf: e.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 783 obf: e._bpf
                materialRgba: unknown;
                // 783 obf: e._ceo
                field_7222: number;
                // 783 obf: e._cen
                field_7223: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_7224: number;
                      field_7225: number;
                      field_7226: number;
                      field_7227: number;
                      field_7228: number;
                      field_7081: number;
                      field_7083: number;
                      field_7082: number;
                      field_7084: number;
                      field_7223: unknown;
                      field_7222: number;
                  }
                | {
                      field_7225: number;
                      field_7226: number;
                      field_7227: number;
                      field_7228: number;
                      field_7081: number;
                      field_7083: number;
                      field_7082: number;
                      field_7084: number;
                      field_7223: unknown;
                      field_7222: number;
                      field_7224: number;
                  }) = {
                field_7225: arg0.x,
                field_7226: arg0.y,
                field_7227: arg0.w,
                field_7228: arg0.h,
                field_7081: (arg0.x + arg2.field_7222) / var2,
                field_7083: (arg0.x + arg0.w - arg2.field_7222) / var2,
                field_7082: (arg0.y + arg2.field_7222) / var2,
                field_7084: (arg0.y + arg0.h - arg2.field_7222) / var2,
                field_7223: arg2.field_7223,
                field_7222: arg2.field_7222,
                field_7224: arg0.id
            };
        };
        this.method_5512 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_7224);
                } else {
                    var2.push(var6[var3].field_7224);
                }
            }
            return {
                available: var4.method_5501(),
                field_7231: var4.method_5502(var2),
                field_7232: var4.method_5502(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_7831 as ((arg0: string) => void) & typeof method_7831)(var1);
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

        var1 = arg0.field_7069;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_7833();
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
