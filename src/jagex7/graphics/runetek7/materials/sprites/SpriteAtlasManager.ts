import type { TextureManager } from '../textures/TextureManager';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';

// 831 obf: bootstrap.bcq.a
// 831 obf: bootstrap.bcq
export class SpriteAtlasManager {
    // 831 obf: bootstrap.bcq._bgb
    readonly getID: () => number;

    // 831 obf: bootstrap.bcq._pva
    readonly method_767: () => Texture2D;

    // 831 obf: bootstrap.bcq._pvb
    readonly method_786: () => boolean;

    // 831 obf: bootstrap.bcq._lug
    readonly method_785: () => number;

    // 831 obf: bootstrap.bcq._pvc
    readonly method_787: (arg0: {
        // 831 obf: bootstrap._btb
        field_1254: number;
    }) => void;

    // 831 obf: bootstrap.bcq._pvd
    readonly method_788: (arg0: {
        // 831 obf: bootstrap._btb
        field_1254: number;
    }) => void;

    // 831 obf: bootstrap.bcq._pvf
    readonly method_789: (arg0: number) => boolean;

    // 831 obf: bootstrap.bcq._pvg
    readonly method_790: (arg0: number, arg1: number) => unknown;

    // 831 obf: bootstrap.bcq._pvh
    readonly method_791: (arg0: number) => {
        referencers: number;
        field_1257: number;
        field_1258: number;
        field_1259: number;
        field_1260: number;
        field_1261: number;
        field_1094: number;
        field_1096: number;
        field_1095: number;
        field_1097: number;
        field_1256: unknown;
        field_1255: number;
    };

    // 831 obf: bootstrap.bcq._pvi
    readonly method_792: () => { field_1254: number; field_1262: unknown; field_1263: unknown[] }[];

    // 831 obf: bootstrap.bcq._pvm
    readonly method_793: (
        arg0: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
            // 831 obf: bootstrap.w
            w: number;
            // 831 obf: bootstrap._bxn
            field_1253: number;
            // 831 obf: bootstrap.id
            id: number;
        },
        arg1: number,
        arg2: {
            // 831 obf: bootstrap._bqn
            materialRgba: unknown;
            // 831 obf: bootstrap._btg
            field_1255: number;
            // 831 obf: bootstrap._bte
            field_1256: unknown;
        }
    ) => void;

    // 831 obf: bootstrap.bcq._pvw
    readonly method_794: () => { available: unknown; field_1264: unknown; field_1265: unknown };

    // 831 obf: bootstrap.bcq._sg
    method_434: (arg0: number) => void;

    // 831 obf: bootstrap.bcq._eyh
    readonly method_442: () => unknown;

    // 831 obf: bootstrap.bcq._je
    method_420: () => void;

    // 831 obf: bootstrap.bcq.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: unknown;
        // 831 obf: bootstrap._bsv
        field_1252: typeof TextureManager;
        // 831 obf: bootstrap.id
        id: number;
    }) {
        if (arg0.field_936 === undefined || arg0.field_1252 === undefined || arg0.id === undefined) {
            throw new Error('693 ');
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
                field_1257: number;
                field_1258: number;
                field_1259: number;
                field_1260: number;
                field_1261: number;
                field_1094: number;
                field_1096: number;
                field_1095: number;
                field_1097: number;
                field_1256: unknown;
                field_1255: number;
            }
        > = {};
        const var7: Record<number, unknown[]> = {};
        const var8: Record<number, number> = {};
        let var9: Texture2D;
        const method_7619 = (arg0: number): void => {
            var8[arg0] = Date.now() + var3;
        };
        const method_7620 = (arg0: number): void => {
            const var1 = var6[arg0];
            var4.method_782(var1.field_1257);
            delete var6[arg0];
        };
        const method_7621 = (): void => {};
        const method_7622 = (): void => {
            var4 = new RectanglePacker({
                width: var2,
                height: var2
            });
        };
        this.getID = () => {
            return var5;
        };
        this.method_767 = () => {
            return var9;
        };
        this.method_786 = () => {
            return false;
        };
        this.method_785 = () => {
            return var4.method_785();
        };
        this.method_787 = (arg0: {
            // 831 obf: bootstrap._btb
            field_1254: number;
        }) => {
            const var1 = arg0.field_1254;
            if (var7[var1] === undefined) {
                var7[var1] = new Array<unknown>(0);
            } else if (var7[var1].length === 0 && var8[var1] !== undefined) {
                delete var8[var1];
            }

            var7[var1].push(arg0);
        };
        this.method_788 = (arg0: {
            // 831 obf: bootstrap._btb
            field_1254: number;
        }) => {
            const var1 = arg0.field_1254;
            if (--var6[var1].referencers < 1) {
                method_7619(var1);
            }
            for (let var2 = 0; var2 < var7[var1].length; var2++) {
                if (var7[var1][var2] === arg0) {
                    var7[var1].splice(var2, 1);
                    break;
                }
            }
            if (var7[var1].length === 0) {
                method_7619(var1);
            }
        };
        this.method_789 = (arg0: number) => {
            return var6[arg0] !== undefined;
        };
        this.method_790 = (arg0: number, arg1: number) => {
            return var4.method_781(arg0, arg1);
        };
        this.method_791 = (arg0: number) => {
            return var6[arg0];
        };
        this.method_792 = () => {
            const var1 = new Array<{ field_1254: number; field_1262: unknown; field_1263: unknown[] }>(0);
            for (const var2 in var6) {
                if (var8[var2] === undefined) {
                    (
                        var1.push as ((arg0: {
                            field_1254: string;
                            field_1262: {
                                referencers: number;
                                field_1257: number;
                                field_1258: number;
                                field_1259: number;
                                field_1260: number;
                                field_1261: number;
                                field_1094: number;
                                field_1096: number;
                                field_1095: number;
                                field_1097: number;
                                field_1256: unknown;
                                field_1255: number;
                            };
                            field_1263: unknown[];
                        }) => number) &
                            typeof var1.push
                    )({
                        field_1254: var2,
                        field_1262: var6[var2],
                        field_1263: var7[var2]
                    });
                }
            }
            return var1;
        };
        this.method_793 = (
            arg0: {
                // 831 obf: bootstrap.x
                x: number;
                // 831 obf: bootstrap.y
                y: number;
                // 831 obf: bootstrap.w
                w: number;
                // 831 obf: bootstrap._bxn
                field_1253: number;
                // 831 obf: bootstrap.id
                id: number;
            },
            arg1: number,
            arg2: {
                // 831 obf: bootstrap._bqn
                materialRgba: unknown;
                // 831 obf: bootstrap._btg
                field_1255: number;
                // 831 obf: bootstrap._bte
                field_1256: unknown;
            }
        ) => {
            var9.method_447(arg0.x, arg0.y, arg0.w, arg0.field_1253, false, new Uint8Array(arg2.materialRgba as Iterable<number>));
            (var6[arg1] as
                | {
                      referencers: number;
                      field_1257: number;
                      field_1258: number;
                      field_1259: number;
                      field_1260: number;
                      field_1261: number;
                      field_1094: number;
                      field_1096: number;
                      field_1095: number;
                      field_1097: number;
                      field_1256: unknown;
                      field_1255: number;
                  }
                | {
                      field_1258: number;
                      field_1259: number;
                      field_1260: number;
                      field_1261: number;
                      field_1094: number;
                      field_1096: number;
                      field_1095: number;
                      field_1097: number;
                      field_1256: unknown;
                      field_1255: number;
                      field_1257: number;
                  }) = {
                field_1258: arg0.x,
                field_1259: arg0.y,
                field_1260: arg0.w,
                field_1261: arg0.field_1253,
                field_1094: (arg0.x + arg2.field_1255) / var2,
                field_1096: (arg0.x + arg0.w - arg2.field_1255) / var2,
                field_1095: (arg0.y + arg2.field_1255) / var2,
                field_1097: (arg0.y + arg0.field_1253 - arg2.field_1255) / var2,
                field_1256: arg2.field_1256,
                field_1255: arg2.field_1255,
                field_1257: arg0.id
            };
        };
        this.method_794 = () => {
            const var1 = new Array<number>(0);
            const var2 = new Array<number>(0);
            for (const var3 in var6) {
                if (var8[var3] !== undefined) {
                    var1.push(var6[var3].field_1257);
                } else {
                    var2.push(var6[var3].field_1257);
                }
            }
            return {
                available: var4.method_783(),
                field_1264: var4.method_784(var2),
                field_1265: var4.method_784(var1)
            };
        };
        this.method_434 = (arg0: number) => {
            for (const var1 in var8) {
                if (var8[var1] < arg0) {
                    (method_7620 as ((arg0: string) => void) & typeof method_7620)(var1);
                    delete var8[var1];
                }
            }
        };
        this.method_442 = () => {
            return var9.method_442();
        };
        this.method_420 = () => {
            var9.method_420();
        };

        var1 = arg0.field_936;
        const var15: typeof TextureManager = arg0.field_1252;
        var5 = arg0.id;
        method_7622();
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
        var9.method_446();
    }
}
