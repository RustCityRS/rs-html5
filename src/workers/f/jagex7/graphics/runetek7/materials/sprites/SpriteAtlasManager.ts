import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 858 obf: f.dgq.a
// 858 obf: f.dgq
export class SpriteAtlasManager {
    // 858 obf: f.dgq._bjx
    readonly getID: () => number;

    // 858 obf: f.dgq._gal
    readonly method_4537: () => Texture2D;

    // 858 obf: f.dgq._gam
    readonly method_4538: () => boolean;

    // 858 obf: f.dgq._gan
    readonly method_4536: () => number;

    // 858 obf: f.dgq._gao
    readonly method_4539: (arg0: {
        // 858 obf: f._cej
        field_5808: number;
    }) => void;

    // 858 obf: f.dgq._gaq
    readonly method_4540: (arg0: {
        // 858 obf: f._cej
        field_5808: number;
    }) => void;

    // 858 obf: f.dgq._gas
    readonly method_4541: (arg0: number) => boolean;

    // 858 obf: f.dgq._gau
    readonly method_4542: (arg0: number, arg1: number) => unknown;

    // 858 obf: f.dgq._gaw
    readonly method_4543: (arg0: number) => {
        referencers: number;
        field_5811: number;
        field_5812: number;
        field_5813: number;
        field_5814: number;
        field_5815: number;
        field_5668: number;
        field_5670: number;
        field_5669: number;
        field_5671: number;
        field_5810: unknown;
        field_5809: number;
    };

    // 858 obf: f.dgq._gax
    readonly method_4544: () => { field_5808: number; field_5816: unknown; field_5817: unknown[] }[];

    // 858 obf: f.dgq._gbb
    readonly method_4545: (
        arg0: {
            // 858 obf: f.x
            x: number;
            // 858 obf: f.y
            y: number;
            // 858 obf: f.w
            w: number;
            // 858 obf: f._sdf
            h: number;
            // 858 obf: f.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 858 obf: f._wu
            materialRgba: unknown;
            // 858 obf: f._ceo
            field_5809: number;
            // 858 obf: f._cen
            field_5810: unknown;
        }
    ) => void;

    // 858 obf: f.dgq._gbp
    readonly method_4546: () => { available: unknown; field_5818: unknown; field_5819: unknown };

    // 858 obf: f.dgq._bfc
    mainLogic: (arg0: number) => void;

    // 858 obf: f.dgq._gbs
    readonly getTextureId: () => unknown;

    // 858 obf: f.dgq._kb
    readonly destroy: () => void;

    // 858 obf: f.dgq.<init>
    constructor(arg0: {
        // 858 obf: f._bi
        field_5656: unknown;
        // 858 obf: f._cee
        textureManager: typeof TextureManager;
        // 858 obf: f.id
        id: number;
    }) {
        if (arg0.field_5656 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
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
                field_5811: number;
                field_5812: number;
                field_5813: number;
                field_5814: number;
                field_5815: number;
                field_5668: number;
                field_5670: number;
                field_5669: number;
                field_5671: number;
                field_5810: unknown;
                field_5809: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_6809 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_6810 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_4533(var1.field_5811);
            delete var6[arg0];
        };
        const method_6811 = (): void => {};
        const method_6812 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_4537 = () => {
            return var9;
        };
        this.method_4538 = () => {
            return false;
        };
        this.method_4536 = () => {
            return var4.method_4536();
        };
        this.method_4539 = (arg0: {
            // 858 obf: f._cej
            field_5808: number;
        }) => {
            const var1 = arg0.field_5808;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_4540 = (arg0: {
            // 858 obf: f._cej
            field_5808: number;
        }) => {
            const var1 = arg0.field_5808;
            if (--var6[var1].referencers < 1) {
                method_6809(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_6809(var1);
            }
        };
        this.method_4541 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_4542 = (arg0: number, arg1: number) => {
            return var4.method_4532(arg0, arg1);
        };
        this.method_4543 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_4544 = () => {
            const var1 = new Array<{ field_5808: number; field_5816: unknown; field_5817: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_5808: string;
                            field_5816: {
                                referencers: number;
                                field_5811: number;
                                field_5812: number;
                                field_5813: number;
                                field_5814: number;
                                field_5815: number;
                                field_5668: number;
                                field_5670: number;
                                field_5669: number;
                                field_5671: number;
                                field_5810: unknown;
                                field_5809: number;
                            };
                            field_5817: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_5808: var2,
                        field_5816: var6[var2],
                        field_5817: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_4545 = (
            arg0: {
                // 858 obf: f.x
                x: number;
                // 858 obf: f.y
                y: number;
                // 858 obf: f.w
                w: number;
                // 858 obf: f._sdf
                h: number;
                // 858 obf: f.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 858 obf: f._wu
                materialRgba: unknown;
                // 858 obf: f._ceo
                field_5809: number;
                // 858 obf: f._cen
                field_5810: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_5811: number;
                      field_5812: number;
                      field_5813: number;
                      field_5814: number;
                      field_5815: number;
                      field_5668: number;
                      field_5670: number;
                      field_5669: number;
                      field_5671: number;
                      field_5810: unknown;
                      field_5809: number;
                  }
                | {
                      field_5812: number;
                      field_5813: number;
                      field_5814: number;
                      field_5815: number;
                      field_5668: number;
                      field_5670: number;
                      field_5669: number;
                      field_5671: number;
                      field_5810: unknown;
                      field_5809: number;
                      field_5811: number;
                  }) = {
                field_5812: arg0.x,
                field_5813: arg0.y,
                field_5814: arg0.w,
                field_5815: arg0.h,
                field_5668: (arg0.x + arg2.field_5809) / var2,
                field_5670: (arg0.x + arg0.w - arg2.field_5809) / var2,
                field_5669: (arg0.y + arg2.field_5809) / var2,
                field_5671: (arg0.y + arg0.h - arg2.field_5809) / var2,
                field_5810: arg2.field_5810,
                field_5809: arg2.field_5809,
                field_5811: arg0.id
            };
        };
        this.method_4546 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_5811);
                } else {
                    var2.push(var6[var3].field_5811);
                }
            }
            return {
                available: var4.method_4534(),
                field_5818: var4.method_4535(var2),
                field_5819: var4.method_4535(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_6810 as ((arg0: string) => void) & typeof method_6810)(var1);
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

        var1 = arg0.field_5656;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_6812();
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
