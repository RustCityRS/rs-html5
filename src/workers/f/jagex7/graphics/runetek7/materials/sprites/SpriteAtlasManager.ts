import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 831 obf: f.frv.a
// 831 obf: f.frv
export class SpriteAtlasManager {
    // 831 obf: f.frv._bjx
    readonly getID: () => number;

    // 831 obf: f.frv._gal
    readonly method_6670: () => Texture2D;

    // 831 obf: f.frv._gam
    readonly method_6671: () => boolean;

    // 831 obf: f.frv._gan
    readonly method_6669: () => number;

    // 831 obf: f.frv._gao
    readonly method_6672: (arg0: {
        // 831 obf: f._cej
        field_8937: number;
    }) => void;

    // 831 obf: f.frv._gaq
    readonly method_6673: (arg0: {
        // 831 obf: f._cej
        field_8937: number;
    }) => void;

    // 831 obf: f.frv._gas
    readonly method_6674: (arg0: number) => boolean;

    // 831 obf: f.frv._gau
    readonly method_6675: (arg0: number, arg1: number) => unknown;

    // 831 obf: f.frv._gaw
    readonly method_6676: (arg0: number) => {
        referencers: number;
        field_8940: number;
        field_8941: number;
        field_8942: number;
        field_8943: number;
        field_8944: number;
        field_8916: number;
        field_8918: number;
        field_8917: number;
        field_8919: number;
        field_8939: unknown;
        field_8938: number;
    };

    // 831 obf: f.frv._internal_gax
    readonly _internal_gax: () => { field_8937: number; field_8945: unknown; field_8946: unknown[] }[];

    // 831 obf: f.frv._gbb
    readonly method_6677: (
        arg0: {
            // 831 obf: f.x
            x: number;
            // 831 obf: f.y
            y: number;
            // 831 obf: f.w
            w: number;
            // 831 obf: f._sdf
            h: number;
            // 831 obf: f.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 831 obf: f._wu
            rgba: unknown;
            // 831 obf: f._ceo
            field_8938: number;
            // 831 obf: f._cen
            field_8939: unknown;
        }
    ) => void;

    // 831 obf: f.frv._gbp
    readonly method_6678: () => { available: unknown; field_8947: unknown; field_8948: unknown };

    // 831 obf: f.frv._bfc
    mainLogic: (arg0: number) => void;

    // 831 obf: f.frv._gbs
    readonly getTextureId: () => unknown;

    // 831 obf: f.frv._kb
    readonly destroy: () => void;

    // 831 obf: f.frv.<init>
    constructor(arg0: {
        // 831 obf: f._bi
        field_8768: unknown;
        // 831 obf: f._cee
        textureManager: typeof TextureManager;
        // 831 obf: f.id
        id: number;
    }) {
        if (arg0.field_8768 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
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
                field_8940: number;
                field_8941: number;
                field_8942: number;
                field_8943: number;
                field_8944: number;
                field_8916: number;
                field_8918: number;
                field_8917: number;
                field_8919: number;
                field_8939: unknown;
                field_8938: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_8205 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_8206 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_6666(var1.field_8940);
            delete var6[arg0];
        };
        const method_8207 = (): void => {};
        const method_8208 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_6670 = () => {
            return var9;
        };
        this.method_6671 = () => {
            return false;
        };
        this.method_6669 = () => {
            return var4.method_6669();
        };
        this.method_6672 = (arg0: {
            // 831 obf: f._cej
            field_8937: number;
        }) => {
            const var1 = arg0.field_8937;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_6673 = (arg0: {
            // 831 obf: f._cej
            field_8937: number;
        }) => {
            const var1 = arg0.field_8937;
            if (--var6[var1].referencers < 1) {
                method_8205(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_8205(var1);
            }
        };
        this.method_6674 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_6675 = (arg0: number, arg1: number) => {
            return var4.method_6665(arg0, arg1);
        };
        this.method_6676 = (arg0: number) => {
            return var6[arg0];
        };
        this._internal_gax = () => {
            const var1 = new Array<{ field_8937: number; field_8945: unknown; field_8946: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_8937: string;
                            field_8945: {
                                referencers: number;
                                field_8940: number;
                                field_8941: number;
                                field_8942: number;
                                field_8943: number;
                                field_8944: number;
                                field_8916: number;
                                field_8918: number;
                                field_8917: number;
                                field_8919: number;
                                field_8939: unknown;
                                field_8938: number;
                            };
                            field_8946: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_8937: var2,
                        field_8945: var6[var2],
                        field_8946: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_6677 = (
            arg0: {
                // 831 obf: f.x
                x: number;
                // 831 obf: f.y
                y: number;
                // 831 obf: f.w
                w: number;
                // 831 obf: f._sdf
                h: number;
                // 831 obf: f.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 831 obf: f._wu
                rgba: unknown;
                // 831 obf: f._ceo
                field_8938: number;
                // 831 obf: f._cen
                field_8939: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.rgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_8940: number;
                      field_8941: number;
                      field_8942: number;
                      field_8943: number;
                      field_8944: number;
                      field_8916: number;
                      field_8918: number;
                      field_8917: number;
                      field_8919: number;
                      field_8939: unknown;
                      field_8938: number;
                  }
                | {
                      field_8941: number;
                      field_8942: number;
                      field_8943: number;
                      field_8944: number;
                      field_8916: number;
                      field_8918: number;
                      field_8917: number;
                      field_8919: number;
                      field_8939: unknown;
                      field_8938: number;
                      field_8940: number;
                  }) = {
                field_8941: arg0.x,
                field_8942: arg0.y,
                field_8943: arg0.w,
                field_8944: arg0.h,
                field_8916: (arg0.x + arg2.field_8938) / var2,
                field_8918: (arg0.x + arg0.w - arg2.field_8938) / var2,
                field_8917: (arg0.y + arg2.field_8938) / var2,
                field_8919: (arg0.y + arg0.h - arg2.field_8938) / var2,
                field_8939: arg2.field_8939,
                field_8938: arg2.field_8938,
                field_8940: arg0.id
            };
        };
        this.method_6678 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_8940);
                } else {
                    var2.push(var6[var3].field_8940);
                }
            }
            return {
                available: var4.method_6667(),
                field_8947: var4.method_6668(var2),
                field_8948: var4.method_6668(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_8206 as ((arg0: string) => void) & typeof method_8206)(var1);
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

        var1 = arg0.field_8768;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_8208();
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
