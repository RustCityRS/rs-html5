import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 789 obf: f.frv.a
// 789 obf: f.frv
export class SpriteAtlasManager {
    // 789 obf: f.frv._bjx
    readonly getID: () => number;

    // 789 obf: f.frv._gal
    readonly method_6538: () => Texture2D;

    // 789 obf: f.frv._gam
    readonly method_6539: () => boolean;

    // 789 obf: f.frv._gan
    readonly method_6537: () => number;

    // 789 obf: f.frv._gao
    readonly method_6540: (arg0: {
        // 789 obf: f._cej
        field_8665: number;
    }) => void;

    // 789 obf: f.frv._gaq
    readonly method_6541: (arg0: {
        // 789 obf: f._cej
        field_8665: number;
    }) => void;

    // 789 obf: f.frv._gas
    readonly method_6542: (arg0: number) => boolean;

    // 789 obf: f.frv._gau
    readonly method_6543: (arg0: number, arg1: number) => unknown;

    // 789 obf: f.frv._gaw
    readonly method_6544: (arg0: number) => {
        referencers: number;
        field_8668: number;
        field_8669: number;
        field_8670: number;
        field_8671: number;
        field_8672: number;
        field_8646: number;
        field_8648: number;
        field_8647: number;
        field_8649: number;
        field_8667: unknown;
        field_8666: number;
    };

    // 789 obf: f.frv._gax
    readonly method_6545: () => { field_8665: number; field_8673: unknown; field_8674: unknown[] }[];

    // 789 obf: f.frv._gbb
    readonly method_6546: (
        arg0: {
            // 789 obf: f.x
            x: number;
            // 789 obf: f.y
            y: number;
            // 789 obf: f.w
            w: number;
            // 789 obf: f._sdf
            h: number;
            // 789 obf: f.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 789 obf: f._wu
            rgba: unknown;
            // 789 obf: f._ceo
            field_8666: number;
            // 789 obf: f._cen
            field_8667: unknown;
        }
    ) => void;

    // 789 obf: f.frv._gbp
    readonly method_6547: () => { available: unknown; field_8675: unknown; field_8676: unknown };

    // 789 obf: f.frv._bfc
    mainLogic: (arg0: number) => void;

    // 789 obf: f.frv._gbs
    readonly getTextureId: () => unknown;

    // 789 obf: f.frv._kb
    readonly destroy: () => void;

    // 789 obf: f.frv.<init>
    constructor(arg0: {
        // 789 obf: f._bi
        field_8498: unknown;
        // 789 obf: f._cee
        textureManager: typeof TextureManager;
        // 789 obf: f.id
        id: number;
    }) {
        if (arg0.field_8498 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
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
                field_8668: number;
                field_8669: number;
                field_8670: number;
                field_8671: number;
                field_8672: number;
                field_8646: number;
                field_8648: number;
                field_8647: number;
                field_8649: number;
                field_8667: unknown;
                field_8666: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_8052 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_8053 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_6534(var1.field_8668);
            delete var6[arg0];
        };
        const method_8054 = (): void => {};
        const method_8055 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_6538 = () => {
            return var9;
        };
        this.method_6539 = () => {
            return false;
        };
        this.method_6537 = () => {
            return var4.method_6537();
        };
        this.method_6540 = (arg0: {
            // 789 obf: f._cej
            field_8665: number;
        }) => {
            const var1 = arg0.field_8665;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_6541 = (arg0: {
            // 789 obf: f._cej
            field_8665: number;
        }) => {
            const var1 = arg0.field_8665;
            if (--var6[var1].referencers < 1) {
                method_8052(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_8052(var1);
            }
        };
        this.method_6542 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_6543 = (arg0: number, arg1: number) => {
            return var4.method_6533(arg0, arg1);
        };
        this.method_6544 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_6545 = () => {
            const var1 = new Array<{ field_8665: number; field_8673: unknown; field_8674: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_8665: string;
                            field_8673: {
                                referencers: number;
                                field_8668: number;
                                field_8669: number;
                                field_8670: number;
                                field_8671: number;
                                field_8672: number;
                                field_8646: number;
                                field_8648: number;
                                field_8647: number;
                                field_8649: number;
                                field_8667: unknown;
                                field_8666: number;
                            };
                            field_8674: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_8665: var2,
                        field_8673: var6[var2],
                        field_8674: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_6546 = (
            arg0: {
                // 789 obf: f.x
                x: number;
                // 789 obf: f.y
                y: number;
                // 789 obf: f.w
                w: number;
                // 789 obf: f._sdf
                h: number;
                // 789 obf: f.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 789 obf: f._wu
                rgba: unknown;
                // 789 obf: f._ceo
                field_8666: number;
                // 789 obf: f._cen
                field_8667: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.rgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_8668: number;
                      field_8669: number;
                      field_8670: number;
                      field_8671: number;
                      field_8672: number;
                      field_8646: number;
                      field_8648: number;
                      field_8647: number;
                      field_8649: number;
                      field_8667: unknown;
                      field_8666: number;
                  }
                | {
                      field_8669: number;
                      field_8670: number;
                      field_8671: number;
                      field_8672: number;
                      field_8646: number;
                      field_8648: number;
                      field_8647: number;
                      field_8649: number;
                      field_8667: unknown;
                      field_8666: number;
                      field_8668: number;
                  }) = {
                field_8669: arg0.x,
                field_8670: arg0.y,
                field_8671: arg0.w,
                field_8672: arg0.h,
                field_8646: (arg0.x + arg2.field_8666) / var2,
                field_8648: (arg0.x + arg0.w - arg2.field_8666) / var2,
                field_8647: (arg0.y + arg2.field_8666) / var2,
                field_8649: (arg0.y + arg0.h - arg2.field_8666) / var2,
                field_8667: arg2.field_8667,
                field_8666: arg2.field_8666,
                field_8668: arg0.id
            };
        };
        this.method_6547 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_8668);
                } else {
                    var2.push(var6[var3].field_8668);
                }
            }
            return {
                available: var4.method_6535(),
                field_8675: var4.method_6536(var2),
                field_8676: var4.method_6536(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_8053 as ((arg0: string) => void) & typeof method_8053)(var1);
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

        var1 = arg0.field_8498;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_8055();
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
