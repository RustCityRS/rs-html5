import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 789 obf: e.dgq.a
// 789 obf: e.dgq
export class SpriteAtlasManager {
    // 789 obf: e.dgq._bjx
    readonly getID: () => number;

    // 789 obf: e.dgq._gal
    readonly method_5589: () => Texture2D;

    // 789 obf: e.dgq._gam
    readonly method_5590: () => boolean;

    // 789 obf: e.dgq._gan
    readonly method_5588: () => number;

    // 789 obf: e.dgq._gao
    readonly method_5591: (arg0: {
        // 789 obf: e._cej
        field_7334: number;
    }) => void;

    // 789 obf: e.dgq._gaq
    readonly method_5592: (arg0: {
        // 789 obf: e._cej
        field_7334: number;
    }) => void;

    // 789 obf: e.dgq._gas
    readonly method_5593: (arg0: number) => boolean;

    // 789 obf: e.dgq._gau
    readonly method_5594: (arg0: number, arg1: number) => unknown;

    // 789 obf: e.dgq._internal_gaw
    readonly _internal_gaw: (arg0: number) => {
        referencers: number;
        field_7337: number;
        field_7338: number;
        field_7339: number;
        field_7340: number;
        field_7341: number;
        field_7196: number;
        field_7198: number;
        field_7197: number;
        field_7199: number;
        field_7336: unknown;
        field_7335: number;
    };

    // 789 obf: e.dgq._gax
    readonly method_5595: () => { field_7334: number; _internal_gay: unknown; _internal_gba: unknown[] }[];

    // 789 obf: e.dgq._gbb
    readonly method_5596: (
        arg0: {
            // 789 obf: e.x
            x: number;
            // 789 obf: e.y
            y: number;
            // 789 obf: e.w
            w: number;
            // 789 obf: e._sdf
            h: number;
            // 789 obf: e.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 789 obf: e._bpl
            materialRgba: unknown;
            // 789 obf: e._ceo
            field_7335: number;
            // 789 obf: e._cen
            field_7336: unknown;
        }
    ) => void;

    // 789 obf: e.dgq._gbp
    readonly method_5597: () => { available: unknown; field_7342: unknown; field_7343: unknown };

    // 789 obf: e.dgq._bfc
    mainLogic: (arg0: number) => void;

    // 789 obf: e.dgq._gbs
    readonly getTextureId: () => unknown;

    // 789 obf: e.dgq._kb
    readonly destroy: () => void;

    // 789 obf: e.dgq.<init>
    constructor(arg0: {
        // 789 obf: e._bi
        field_7184: unknown;
        // 789 obf: e._cee
        textureManager: typeof TextureManager;
        // 789 obf: e.id
        id: number;
    }) {
        if (arg0.field_7184 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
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
                field_7337: number;
                field_7338: number;
                field_7339: number;
                field_7340: number;
                field_7341: number;
                field_7196: number;
                field_7198: number;
                field_7197: number;
                field_7199: number;
                field_7336: unknown;
                field_7335: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_7930 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_7931 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_5585(var1.field_7337);
            delete var6[arg0];
        };
        const method_7932 = (): void => {};
        const method_7933 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_5589 = () => {
            return var9;
        };
        this.method_5590 = () => {
            return false;
        };
        this.method_5588 = () => {
            return var4.method_5588();
        };
        this.method_5591 = (arg0: {
            // 789 obf: e._cej
            field_7334: number;
        }) => {
            const var1 = arg0.field_7334;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_5592 = (arg0: {
            // 789 obf: e._cej
            field_7334: number;
        }) => {
            const var1 = arg0.field_7334;
            if (--var6[var1].referencers < 1) {
                method_7930(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_7930(var1);
            }
        };
        this.method_5593 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_5594 = (arg0: number, arg1: number) => {
            return var4.method_5584(arg0, arg1);
        };
        this._internal_gaw = (arg0: number) => {
            return var6[arg0];
        };
        this.method_5595 = () => {
            const var1 = new Array<{ field_7334: number; _internal_gay: unknown; _internal_gba: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_7334: string;
                            _internal_gay: {
                                referencers: number;
                                field_7337: number;
                                field_7338: number;
                                field_7339: number;
                                field_7340: number;
                                field_7341: number;
                                field_7196: number;
                                field_7198: number;
                                field_7197: number;
                                field_7199: number;
                                field_7336: unknown;
                                field_7335: number;
                            };
                            _internal_gba: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_7334: var2,
                        _internal_gay: var6[var2],
                        _internal_gba: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_5596 = (
            arg0: {
                // 789 obf: e.x
                x: number;
                // 789 obf: e.y
                y: number;
                // 789 obf: e.w
                w: number;
                // 789 obf: e._sdf
                h: number;
                // 789 obf: e.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 789 obf: e._bpl
                materialRgba: unknown;
                // 789 obf: e._ceo
                field_7335: number;
                // 789 obf: e._cen
                field_7336: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_7337: number;
                      field_7338: number;
                      field_7339: number;
                      field_7340: number;
                      field_7341: number;
                      field_7196: number;
                      field_7198: number;
                      field_7197: number;
                      field_7199: number;
                      field_7336: unknown;
                      field_7335: number;
                  }
                | {
                      field_7338: number;
                      field_7339: number;
                      field_7340: number;
                      field_7341: number;
                      field_7196: number;
                      field_7198: number;
                      field_7197: number;
                      field_7199: number;
                      field_7336: unknown;
                      field_7335: number;
                      field_7337: number;
                  }) = {
                field_7338: arg0.x,
                field_7339: arg0.y,
                field_7340: arg0.w,
                field_7341: arg0.h,
                field_7196: (arg0.x + arg2.field_7335) / var2,
                field_7198: (arg0.x + arg0.w - arg2.field_7335) / var2,
                field_7197: (arg0.y + arg2.field_7335) / var2,
                field_7199: (arg0.y + arg0.h - arg2.field_7335) / var2,
                field_7336: arg2.field_7336,
                field_7335: arg2.field_7335,
                field_7337: arg0.id
            };
        };
        this.method_5597 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_7337);
                } else {
                    var2.push(var6[var3].field_7337);
                }
            }
            return {
                available: var4.method_5586(),
                field_7342: var4.method_5587(var2),
                field_7343: var4.method_5587(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_7931 as ((arg0: string) => void) & typeof method_7931)(var1);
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

        var1 = arg0.field_7184;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_7933();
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
