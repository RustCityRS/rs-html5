import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 831 obf: d.dgq.a
// 831 obf: d.dgq
export class SpriteAtlasManager {
    // 831 obf: d.dgq._bjx
    readonly getID: () => number;

    // 831 obf: d.dgq._gal
    readonly method_5717: () => Texture2D;

    // 831 obf: d.dgq._gam
    readonly method_5718: () => boolean;

    // 831 obf: d.dgq._gan
    readonly method_5716: () => number;

    // 831 obf: d.dgq._gao
    readonly method_5719: (arg0: {
        // 831 obf: d._cej
        field_7601: number;
    }) => void;

    // 831 obf: d.dgq._gaq
    readonly method_5720: (arg0: {
        // 831 obf: d._cej
        field_7601: number;
    }) => void;

    // 831 obf: d.dgq._gas
    readonly method_5721: (arg0: number) => boolean;

    // 831 obf: d.dgq._gau
    readonly method_5722: (arg0: number, arg1: number) => unknown;

    // 831 obf: d.dgq._internal_gaw
    readonly _internal_gaw: (arg0: number) => {
        referencers: number;
        _internal_gbl: number;
        _internal_gbd: number;
        field_7604: number;
        _internal_gbg: number;
        _internal_gbh: number;
        _internal_gbi: number;
        field_7465: number;
        field_7464: number;
        field_7466: number;
        field_7603: unknown;
        field_7602: number;
    };

    // 831 obf: d.dgq._internal_gax
    readonly _internal_gax: () => { field_7601: number; field_7605: unknown; _internal_gba: unknown[] }[];

    // 831 obf: d.dgq._internal_gbb
    readonly _internal_gbb: (
        arg0: {
            // 831 obf: d.x
            x: number;
            // 831 obf: d.y
            y: number;
            // 831 obf: d.w
            w: number;
            // 831 obf: d._sdf
            h: number;
            // 831 obf: d.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 831 obf: d._bqn
            materialRgba: unknown;
            // 831 obf: d._ceo
            field_7602: number;
            // 831 obf: d._cen
            field_7603: unknown;
        }
    ) => void;

    // 831 obf: d.dgq._gbp
    readonly method_5723: () => { available: unknown; field_7606: unknown; field_7607: unknown };

    // 831 obf: d.dgq._bfc
    mainLogic: (arg0: number) => void;

    // 831 obf: d.dgq._gbs
    readonly getTextureId: () => unknown;

    // 831 obf: d.dgq._kb
    readonly destroy: () => void;

    // 831 obf: d.dgq.<init>
    constructor(arg0: {
        // 831 obf: d._bi
        field_7452: unknown;
        // 831 obf: d._cee
        textureManager: typeof TextureManager;
        // 831 obf: d.id
        id: number;
    }) {
        if (arg0.field_7452 === undefined || arg0.textureManager === undefined || arg0.id === undefined) {
            throw new Error('1778 ');
        }
        let var1: unknown;
        const var2 = 2048;
        const var3 = 15e3;
        let var4: RectanglePacker;
        let var5: number;
        const var6 = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_8083 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_8084 = (arg0: number): void => {
            const var1 = (var6 as typeof var6 & unknown[])[arg0];
            var4.method_5713((var1 as { _internal_gbl: number })._internal_gbl);
            delete (var6 as typeof var6 & unknown[])[arg0];
        };
        const method_8085 = (): void => {};
        const method_8086 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_5717 = () => {
            return var9;
        };
        this.method_5718 = () => {
            return false;
        };
        this.method_5716 = () => {
            return var4.method_5716();
        };
        this.method_5719 = (arg0: {
            // 831 obf: d._cej
            field_7601: number;
        }) => {
            const var1 = arg0.field_7601;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_5720 = (arg0: {
            // 831 obf: d._cej
            field_7601: number;
        }) => {
            const var1 = arg0.field_7601;
            if (--(var6 as typeof var6 & { referencers: number }[])[var1].referencers < 1) {
                method_8083(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_8083(var1);
            }
        };
        this.method_5721 = (arg0: number) => {
            return (var6 as typeof var6 & unknown[])[arg0] !== undefined;
        };
        this.method_5722 = (arg0: number, arg1: number) => {
            return var4.method_5712(arg0, arg1);
        };
        this._internal_gaw = (arg0: number) => {
            return (
                var6 as typeof var6 &
                    {
                        referencers: number;
                        _internal_gbl: number;
                        _internal_gbd: number;
                        field_7604: number;
                        _internal_gbg: number;
                        _internal_gbh: number;
                        _internal_gbi: number;
                        field_7465: number;
                        field_7464: number;
                        field_7466: number;
                        field_7603: unknown;
                        field_7602: number;
                    }[]
            )[arg0];
        };
        this._internal_gax = () => {
            const var1 = new Array<{ field_7601: number; field_7605: unknown; _internal_gba: unknown[] }>(0);
            for (const var2 in var6) {
                if ((var8 as typeof var8 & Record<string, unknown>)[var2] === undefined) {
                    (
                        var1.push as ((arg0: { field_7601: string; field_7605: unknown; _internal_gba: unknown[] }) => number) &
                            typeof var1.push
                    )({
                        field_7601: var2,
                        field_7605: (var6 as typeof var6 & Record<string, unknown>)[var2],
                        _internal_gba: (var7 as typeof var7 & Record<string, unknown[]>)[var2]
                    });
                }
            }
            return var1;
        };
        this._internal_gbb = (
            arg0: {
                // 831 obf: d.x
                x: number;
                // 831 obf: d.y
                y: number;
                // 831 obf: d.w
                w: number;
                // 831 obf: d._sdf
                h: number;
                // 831 obf: d.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 831 obf: d._bqn
                materialRgba: unknown;
                // 831 obf: d._ceo
                field_7602: number;
                // 831 obf: d._cen
                field_7603: unknown;
            }
        ) => {
            var9.updateRegion(arg0.x, arg0.y, arg0.w, arg0.h, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (
                var6 as typeof var6 &
                    {
                        _internal_gbd: number;
                        field_7604: number;
                        _internal_gbg: number;
                        _internal_gbh: number;
                        _internal_gbi: number;
                        field_7465: number;
                        field_7464: number;
                        field_7466: number;
                        field_7603: unknown;
                        field_7602: number;
                        _internal_gbl: number;
                    }[]
            )[arg1] = {
                _internal_gbd: arg0.x,
                field_7604: arg0.y,
                _internal_gbg: arg0.w,
                _internal_gbh: arg0.h,
                _internal_gbi: (arg0.x + arg2.field_7602) / var2,
                field_7465: (arg0.x + arg0.w - arg2.field_7602) / var2,
                field_7464: (arg0.y + arg2.field_7602) / var2,
                field_7466: (arg0.y + arg0.h - arg2.field_7602) / var2,
                field_7603: arg2.field_7603,
                field_7602: arg2.field_7602,
                _internal_gbl: arg0.id
            };
        };
        this.method_5723 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if ((var8 as typeof var8 & Record<string, unknown>)[var3] !== undefined) {
                    var1.push((var6 as typeof var6 & Record<string, { _internal_gbl: number }>)[var3]._internal_gbl);
                } else {
                    var2.push((var6 as typeof var6 & Record<string, { _internal_gbl: number }>)[var3]._internal_gbl);
                }
            }
            return {
                available: var4.method_5714(),
                field_7606: var4.method_5715(var2),
                field_7607: var4.method_5715(var1)
            };
        };
        this.mainLogic = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_8084 as ((arg0: string) => void) & typeof method_8084)(var1);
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

        var1 = arg0.field_7452;
        const var15: typeof TextureManager | null = arg0.textureManager;
        var5 = arg0.id;
        method_8086();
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
