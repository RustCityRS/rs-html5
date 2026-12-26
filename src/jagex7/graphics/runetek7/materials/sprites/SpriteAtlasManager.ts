import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 854 obf: bootstrap.oo.a
// 854 obf: bootstrap.oo
export class SpriteAtlasManager {
    // 854 obf: bootstrap.oo._bfe
    readonly getID: () => number;

    // 854 obf: bootstrap.oo._pwk
    readonly method_558: () => Texture2D;

    // 854 obf: bootstrap.oo._pwm
    readonly method_559: () => boolean;

    // 854 obf: bootstrap.oo._ltk
    readonly method_557: () => number;

    // 854 obf: bootstrap.oo._pwo
    readonly method_560: (arg0: {
        // 854 obf: bootstrap._bsn
        field_687: number;
    }) => void;

    // 854 obf: bootstrap.oo._pwp
    readonly method_561: (arg0: {
        // 854 obf: bootstrap._bsn
        field_687: number;
    }) => void;

    // 854 obf: bootstrap.oo._pwq
    readonly method_562: (arg0: number) => boolean;

    // 854 obf: bootstrap.oo._pwr
    readonly method_563: (arg0: number, arg1: number) => unknown;

    // 854 obf: bootstrap.oo._pws
    readonly method_564: (arg0: number) => {
        referencers: number;
        field_690: number;
        field_691: number;
        field_692: number;
        field_693: number;
        field_694: number;
        field_570: number;
        field_572: number;
        field_571: number;
        field_573: number;
        field_689: unknown;
        field_688: number;
    };

    // 854 obf: bootstrap.oo._pwt
    readonly method_565: () => { field_687: number; field_695: unknown; field_696: unknown[] }[];

    // 854 obf: bootstrap.oo._pwy
    readonly method_566: (
        arg0: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
            // 854 obf: bootstrap.w
            w: number;
            // 854 obf: bootstrap._bwu
            field_686: number;
            // 854 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 854 obf: bootstrap._bpt
            materialRgba: unknown;
            // 854 obf: bootstrap._bss
            field_688: number;
            // 854 obf: bootstrap._bsr
            field_689: unknown;
        }
    ) => void;

    // 854 obf: bootstrap.oo._pxi
    readonly method_567: () => { available: unknown; field_697: unknown; field_698: unknown };

    // 854 obf: bootstrap.oo._rz
    method_291: (arg0: number) => void;

    // 854 obf: bootstrap.oo._eve
    readonly method_130: () => unknown;

    // 854 obf: bootstrap.oo._jl
    method_302: () => void;

    // 854 obf: bootstrap.oo.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: unknown;
        // 854 obf: bootstrap._bsh
        field_520: typeof TextureManager;
        // 854 obf: bootstrap.id
        id: number;
    }) {
        if (arg0.field_261 === undefined || arg0.field_520 === undefined || arg0.id === undefined) {
            throw new Error('1698 ');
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
                field_690: number;
                field_691: number;
                field_692: number;
                field_693: number;
                field_694: number;
                field_570: number;
                field_572: number;
                field_571: number;
                field_573: number;
                field_689: unknown;
                field_688: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_7595 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_7596 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_554(var1.field_690);
            delete var6[arg0];
        };
        const method_7597 = (): void => {};
        const method_7598 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_558 = () => {
            return var9;
        };
        this.method_559 = () => {
            return false;
        };
        this.method_557 = () => {
            return var4.method_557();
        };
        this.method_560 = (arg0: {
            // 854 obf: bootstrap._bsn
            field_687: number;
        }) => {
            const var1 = arg0.field_687;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_561 = (arg0: {
            // 854 obf: bootstrap._bsn
            field_687: number;
        }) => {
            const var1 = arg0.field_687;
            if (--var6[var1].referencers < 1) {
                method_7595(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_7595(var1);
            }
        };
        this.method_562 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_563 = (arg0: number, arg1: number) => {
            return var4.method_553(arg0, arg1);
        };
        this.method_564 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_565 = () => {
            const var1 = new Array<{ field_687: number; field_695: unknown; field_696: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_687: string;
                            field_695: {
                                referencers: number;
                                field_690: number;
                                field_691: number;
                                field_692: number;
                                field_693: number;
                                field_694: number;
                                field_570: number;
                                field_572: number;
                                field_571: number;
                                field_573: number;
                                field_689: unknown;
                                field_688: number;
                            };
                            field_696: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_687: var2,
                        field_695: var6[var2],
                        field_696: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_566 = (
            arg0: {
                // 854 obf: bootstrap.x
                x: number;
                // 854 obf: bootstrap.y
                y: number;
                // 854 obf: bootstrap.w
                w: number;
                // 854 obf: bootstrap._bwu
                field_686: number;
                // 854 obf: bootstrap.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 854 obf: bootstrap._bpt
                materialRgba: unknown;
                // 854 obf: bootstrap._bss
                field_688: number;
                // 854 obf: bootstrap._bsr
                field_689: unknown;
            }
        ) => {
            var9.method_316(arg0.x, arg0.y, arg0.w, arg0.field_686, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_690: number;
                      field_691: number;
                      field_692: number;
                      field_693: number;
                      field_694: number;
                      field_570: number;
                      field_572: number;
                      field_571: number;
                      field_573: number;
                      field_689: unknown;
                      field_688: number;
                  }
                | {
                      field_691: number;
                      field_692: number;
                      field_693: number;
                      field_694: number;
                      field_570: number;
                      field_572: number;
                      field_571: number;
                      field_573: number;
                      field_689: unknown;
                      field_688: number;
                      field_690: number;
                  }) = {
                field_691: arg0.x,
                field_692: arg0.y,
                field_693: arg0.w,
                field_694: arg0.field_686,
                field_570: (arg0.x + arg2.field_688) / var2,
                field_572: (arg0.x + arg0.w - arg2.field_688) / var2,
                field_571: (arg0.y + arg2.field_688) / var2,
                field_573: (arg0.y + arg0.field_686 - arg2.field_688) / var2,
                field_689: arg2.field_689,
                field_688: arg2.field_688,
                field_690: arg0.id
            };
        };
        this.method_567 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_690);
                } else {
                    var2.push(var6[var3].field_690);
                }
            }
            return {
                available: var4.method_555(),
                field_697: var4.method_556(var2),
                field_698: var4.method_556(var1)
            };
        };
        this.method_291 = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_7596 as ((arg0: string) => void) & typeof method_7596)(var1);
                    delete var8[var1];
                }
            }
        };
        this.method_130 = () => {
            return var9.method_130();
        };
        this.method_302 = () => {
            var9.method_302();
        };

        var1 = arg0.field_261;
        const var15: typeof TextureManager | null = arg0.field_520;
        var5 = arg0.id;
        method_7598();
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
        var9.method_315();
    }
}
