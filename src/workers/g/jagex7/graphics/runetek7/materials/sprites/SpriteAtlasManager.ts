import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 783 obf: g.frv.a
// 783 obf: g.frv
export class SpriteAtlasManager {
    // 783 obf: g.frv._bjx
    readonly getID: () => number;

    // 783 obf: g.frv._gal
    readonly method_6454: () => Texture2D;

    // 783 obf: g.frv._gam
    readonly method_6455: () => boolean;

    // 783 obf: g.frv._gan
    readonly method_6453: () => number;

    // 783 obf: g.frv._gao
    readonly method_6456: (arg0: {
        // 783 obf: g._cej
        field_8559: number;
    }) => void;

    // 783 obf: g.frv._gaq
    readonly method_6457: (arg0: {
        // 783 obf: g._cej
        field_8559: number;
    }) => void;

    // 783 obf: g.frv._gas
    readonly method_6458: (arg0: number) => boolean;

    // 783 obf: g.frv._gau
    readonly method_6459: (arg0: number, arg1: number) => unknown;

    // 783 obf: g.frv._gaw
    readonly method_6460: (arg0: number) => {
        referencers: number;
        field_8562: number;
        field_8563: number;
        field_8564: number;
        field_8565: number;
        field_8566: number;
        field_8538: number;
        field_8540: number;
        field_8539: number;
        field_8541: number;
        field_8561: unknown;
        field_8560: number;
    };

    // 783 obf: g.frv._gax
    readonly method_6461: () => { field_8559: number; field_8567: unknown; field_8568: unknown[] }[];

    // 783 obf: g.frv._gbb
    readonly method_6462: (
        arg0: {
            // 783 obf: g.x
            x: number;
            // 783 obf: g.y
            y: number;
            // 783 obf: g.w
            w: number;
            // 783 obf: g._sdf
            h: number;
            // 783 obf: g.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 783 obf: g._wu
            rgba: unknown;
            // 783 obf: g._ceo
            field_8560: number;
            // 783 obf: g._cen
            field_8561: unknown;
        }
    ) => void;

    // 783 obf: g.frv._gbp
    readonly method_6463: () => { available: unknown; field_8569: unknown; field_8570: unknown };

    // 783 obf: g.frv._bfc
    mainLogic: (arg0: number) => void;

    // 783 obf: g.frv._gbs
    readonly getTextureId: () => unknown;

    // 783 obf: g.frv._kb
    readonly destroy: () => void;

    // 783 obf: g.frv.<init>
    constructor(arg0: {
        // 783 obf: g._bi
        field_8390: unknown;
        // 783 obf: g._cee
        textureManager: typeof TextureManager;
        // 783 obf: g.id
        id: number;
    }) {
        if (arg0.field_8390 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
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
                field_8562: number;
                field_8563: number;
                field_8564: number;
                field_8565: number;
                field_8566: number;
                field_8538: number;
                field_8540: number;
                field_8539: number;
                field_8541: number;
                field_8561: unknown;
                field_8560: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_7952 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_7953 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_6450(var1.field_8562);
            delete var6[arg0];
        };
        const method_7954 = (): void => {};
        const method_7955 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_6454 = () => {
            return var9;
        };
        this.method_6455 = () => {
            return false;
        };
        this.method_6453 = () => {
            return var4.method_6453();
        };
        this.method_6456 = (arg0: {
            // 783 obf: g._cej
            field_8559: number;
        }) => {
            const var1 = arg0.field_8559;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_6457 = (arg0: {
            // 783 obf: g._cej
            field_8559: number;
        }) => {
            const var1 = arg0.field_8559;
            if (--var6[var1].referencers < 1) {
                method_7952(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_7952(var1);
            }
        };
        this.method_6458 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_6459 = (arg0: number, arg1: number) => {
            return var4.method_6449(arg0, arg1);
        };
        this.method_6460 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_6461 = () => {
            const var1 = new Array<{ field_8559: number; field_8567: unknown; field_8568: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_8559: string;
                            field_8567: {
                                referencers: number;
                                field_8562: number;
                                field_8563: number;
                                field_8564: number;
                                field_8565: number;
                                field_8566: number;
                                field_8538: number;
                                field_8540: number;
                                field_8539: number;
                                field_8541: number;
                                field_8561: unknown;
                                field_8560: number;
                            };
                            field_8568: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_8559: var2,
                        field_8567: var6[var2],
                        field_8568: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_6462 = (
            arg0: {
                // 783 obf: g.x
                x: number;
                // 783 obf: g.y
                y: number;
                // 783 obf: g.w
                w: number;
                // 783 obf: g._sdf
                h: number;
                // 783 obf: g.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 783 obf: g._wu
                rgba: unknown;
                // 783 obf: g._ceo
                field_8560: number;
                // 783 obf: g._cen
                field_8561: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.rgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_8562: number;
                      field_8563: number;
                      field_8564: number;
                      field_8565: number;
                      field_8566: number;
                      field_8538: number;
                      field_8540: number;
                      field_8539: number;
                      field_8541: number;
                      field_8561: unknown;
                      field_8560: number;
                  }
                | {
                      field_8563: number;
                      field_8564: number;
                      field_8565: number;
                      field_8566: number;
                      field_8538: number;
                      field_8540: number;
                      field_8539: number;
                      field_8541: number;
                      field_8561: unknown;
                      field_8560: number;
                      field_8562: number;
                  }) = {
                field_8563: arg0.x,
                field_8564: arg0.y,
                field_8565: arg0.w,
                field_8566: arg0.h,
                field_8538: (arg0.x + arg2.field_8560) / var2,
                field_8540: (arg0.x + arg0.w - arg2.field_8560) / var2,
                field_8539: (arg0.y + arg2.field_8560) / var2,
                field_8541: (arg0.y + arg0.h - arg2.field_8560) / var2,
                field_8561: arg2.field_8561,
                field_8560: arg2.field_8560,
                field_8562: arg0.id
            };
        };
        this.method_6463 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_8562);
                } else {
                    var2.push(var6[var3].field_8562);
                }
            }
            return {
                available: var4.method_6451(),
                field_8569: var4.method_6452(var2),
                field_8570: var4.method_6452(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_7953 as ((arg0: string) => void) & typeof method_7953)(var1);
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

        var1 = arg0.field_8390;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_7955();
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
