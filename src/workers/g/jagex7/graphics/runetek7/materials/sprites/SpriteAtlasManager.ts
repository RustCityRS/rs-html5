import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 780 obf: g.frv.a
// 780 obf: g.frv
export class SpriteAtlasManager {
    // 780 obf: g.frv._bjx
    readonly getID: () => number;

    // 780 obf: g.frv._gal
    readonly method_6427: () => Texture2D;

    // 780 obf: g.frv._gam
    readonly method_6428: () => boolean;

    // 780 obf: g.frv._gan
    readonly method_6426: () => number;

    // 780 obf: g.frv._gao
    readonly method_6429: (arg0: {
        // 780 obf: g._cej
        field_8531: number;
    }) => void;

    // 780 obf: g.frv._gaq
    readonly method_6430: (arg0: {
        // 780 obf: g._cej
        field_8531: number;
    }) => void;

    // 780 obf: g.frv._gas
    readonly method_6431: (arg0: number) => boolean;

    // 780 obf: g.frv._gau
    readonly method_6432: (arg0: number, arg1: number) => unknown;

    // 780 obf: g.frv._gaw
    readonly method_6433: (arg0: number) => {
        referencers: number;
        field_8534: number;
        field_8535: number;
        field_8536: number;
        field_8537: number;
        field_8538: number;
        field_8510: number;
        field_8512: number;
        field_8511: number;
        field_8513: number;
        field_8533: unknown;
        field_8532: number;
    };

    // 780 obf: g.frv._gax
    readonly method_6434: () => { field_8531: number; field_8539: unknown; field_8540: unknown[] }[];

    // 780 obf: g.frv._gbb
    readonly method_6435: (
        arg0: {
            // 780 obf: g.x
            x: number;
            // 780 obf: g.y
            y: number;
            // 780 obf: g.w
            w: number;
            // 780 obf: g._sdf
            h: number;
            // 780 obf: g.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 780 obf: g._wu
            rgba: unknown;
            // 780 obf: g._ceo
            field_8532: number;
            // 780 obf: g._cen
            field_8533: unknown;
        }
    ) => void;

    // 780 obf: g.frv._gbp
    readonly method_6436: () => { available: unknown; field_8541: unknown; field_8542: unknown };

    // 780 obf: g.frv._bfc
    mainLogic: (arg0: number) => void;

    // 780 obf: g.frv._gbs
    readonly getTextureId: () => unknown;

    // 780 obf: g.frv._kb
    readonly destroy: () => void;

    // 780 obf: g.frv.<init>
    constructor(arg0: {
        // 780 obf: g._bi
        field_8362: unknown;
        // 780 obf: g._cee
        textureManager: typeof TextureManager;
        // 780 obf: g.id
        id: number;
    }) {
        if (arg0.field_8362 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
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
                field_8534: number;
                field_8535: number;
                field_8536: number;
                field_8537: number;
                field_8538: number;
                field_8510: number;
                field_8512: number;
                field_8511: number;
                field_8513: number;
                field_8533: unknown;
                field_8532: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_7916 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_7917 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_6423(var1.field_8534);
            delete var6[arg0];
        };
        const method_7918 = (): void => {};
        const method_7919 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_6427 = () => {
            return var9;
        };
        this.method_6428 = () => {
            return false;
        };
        this.method_6426 = () => {
            return var4.method_6426();
        };
        this.method_6429 = (arg0: {
            // 780 obf: g._cej
            field_8531: number;
        }) => {
            const var1 = arg0.field_8531;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_6430 = (arg0: {
            // 780 obf: g._cej
            field_8531: number;
        }) => {
            const var1 = arg0.field_8531;
            if (--var6[var1].referencers < 1) {
                method_7916(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_7916(var1);
            }
        };
        this.method_6431 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_6432 = (arg0: number, arg1: number) => {
            return var4.method_6422(arg0, arg1);
        };
        this.method_6433 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_6434 = () => {
            const var1 = new Array<{ field_8531: number; field_8539: unknown; field_8540: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_8531: string;
                            field_8539: {
                                referencers: number;
                                field_8534: number;
                                field_8535: number;
                                field_8536: number;
                                field_8537: number;
                                field_8538: number;
                                field_8510: number;
                                field_8512: number;
                                field_8511: number;
                                field_8513: number;
                                field_8533: unknown;
                                field_8532: number;
                            };
                            field_8540: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_8531: var2,
                        field_8539: var6[var2],
                        field_8540: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_6435 = (
            arg0: {
                // 780 obf: g.x
                x: number;
                // 780 obf: g.y
                y: number;
                // 780 obf: g.w
                w: number;
                // 780 obf: g._sdf
                h: number;
                // 780 obf: g.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 780 obf: g._wu
                rgba: unknown;
                // 780 obf: g._ceo
                field_8532: number;
                // 780 obf: g._cen
                field_8533: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.rgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_8534: number;
                      field_8535: number;
                      field_8536: number;
                      field_8537: number;
                      field_8538: number;
                      field_8510: number;
                      field_8512: number;
                      field_8511: number;
                      field_8513: number;
                      field_8533: unknown;
                      field_8532: number;
                  }
                | {
                      field_8535: number;
                      field_8536: number;
                      field_8537: number;
                      field_8538: number;
                      field_8510: number;
                      field_8512: number;
                      field_8511: number;
                      field_8513: number;
                      field_8533: unknown;
                      field_8532: number;
                      field_8534: number;
                  }) = {
                field_8535: arg0.x,
                field_8536: arg0.y,
                field_8537: arg0.w,
                field_8538: arg0.h,
                field_8510: (arg0.x + arg2.field_8532) / var2,
                field_8512: (arg0.x + arg0.w - arg2.field_8532) / var2,
                field_8511: (arg0.y + arg2.field_8532) / var2,
                field_8513: (arg0.y + arg0.h - arg2.field_8532) / var2,
                field_8533: arg2.field_8533,
                field_8532: arg2.field_8532,
                field_8534: arg0.id
            };
        };
        this.method_6436 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_8534);
                } else {
                    var2.push(var6[var3].field_8534);
                }
            }
            return {
                available: var4.method_6424(),
                field_8541: var4.method_6425(var2),
                field_8542: var4.method_6425(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_7917 as ((arg0: string) => void) & typeof method_7917)(var1);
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

        var1 = arg0.field_8362;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_7919();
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
