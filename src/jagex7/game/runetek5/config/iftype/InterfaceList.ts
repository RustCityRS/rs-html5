import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { ComponentType } from './ComponentType';
import { InterfaceDefinition } from './InterfaceDefinition';
import { IfModel } from './components/IfModel';
import { Layer } from './components/Layer';
import { Line } from './components/Line';
import { Rectangle } from './components/Rectangle';
import { Sprite } from './components/Sprite';
import { Text } from './components/Text';

// 854 obf: bootstrap.bxh
// 854 obf: bootstrap.bxh.a
export class InterfaceList {
    // 854 obf: bootstrap.bxh._rg
    readonly method_2026: () => typeof Js5ResourceProvider | null;

    // 854 obf: bootstrap.bxh._qj
    method_2069: () => number;

    // 854 obf: bootstrap.bxh._ql
    readonly method_2020;

    // 854 obf: bootstrap.bxh._lyw
    readonly method_3480: () => LRUCache;

    // 854 obf: bootstrap.bxh._lyy
    readonly method_3059: () => LRUCache;

    // 854 obf: bootstrap.bxh._lza
    method_3481: (arg0: number, arg1: unknown) => unknown;

    // 854 obf: bootstrap.bxh._lzb
    method_3482: (arg0?: number, arg1?: unknown) => undefined;

    // 854 obf: bootstrap.bxh._lzc
    readonly method_2733: (arg0: number, arg1: boolean, arg2?: unknown) => { method_302: (arg0: unknown) => void } | null;

    // 854 obf: bootstrap.bxh._dfa
    readonly method_2520: (arg0: number, arg1: number) => unknown;

    // 854 obf: bootstrap.bxh._lij
    readonly getStaticComponent: (arg0: number) => unknown;

    // 854 obf: bootstrap.bxh._lzd
    readonly method_3150: (arg0: number, arg1: number) => null | undefined;

    // 854 obf: bootstrap.bxh._lze
    readonly method_3483: (arg0: number, arg1: unknown) => undefined;

    // 854 obf: bootstrap.bxh.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
    }) {
        if (arg0.js5ResourceProvider === null || arg0.field_1662 === undefined) {
            throw new Error('1462 ');
        }
        let var1: (arg0: number) => unknown;
        let var2: (arg0: number, arg1: number) => null | undefined;

        const var4 = 0;
        let var5: {} | null = null;
        const var6 = new LRUCache<{
            // 854 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 400,

            // 854 obf: bootstrap.bxh._qq
            method_521(arg0: { texture: Texture2D }): void {
                arg0.texture.method_129();
            },

            // 854 obf: bootstrap.bxh._qr
            method_520(arg0: { texture: Texture2D }): void {
                arg0.texture.method_128();
            }
        });
        const var7 = new LRUCache<{
            // 854 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 256,

            // 854 obf: bootstrap.bxh._qq
            method_521(arg0: { texture: Texture2D }): void {
                arg0.texture.method_129();
            },

            // 854 obf: bootstrap.bxh._qr
            method_520(arg0: { texture: Texture2D }): void {
                arg0.texture.method_128();
            }
        });
        const var8 = new LRUCache({ cacheSize: 8 });
        const var9 = new LRUCache({ cacheSize: 4 });
        let var10: InterfaceDefinition[] | null = null;

        const var3 = arg0.js5ResourceProvider;
        var5 = arg0.field_1662;

        const method_7943 = () => {
            if (!var3.method_401(Js5Archive.field_653)) {
                return;
            }
            var10 = new Array(var3.method_403(Js5Archive.field_653)!.method_1007());
        };
        const var12: InterfaceList = this;
        this.method_2026 = () => {
            return var3;
        };
        this.method_2069 = (): number => {
            return var4;
        };
        this.method_2020 = () => {
            return var5;
        };
        this.method_3480 = () => {
            return var6;
        };
        this.method_3059 = () => {
            return var7;
        };
        this.method_3481 = (arg0: number, arg1: unknown) => {
            let var1 = undefined;
            const selector = arg0;
            if (selector === ComponentType.field_3217) {
                var1 = Layer;
            } else if (selector === ComponentType.field_387) {
                var1 = Line;
            } else if (selector === ComponentType.field_1895) {
                var1 = IfModel;
            } else if (selector === ComponentType.field_3218) {
                var1 = Rectangle;
            } else if (selector === ComponentType.field_3220) {
                var1 = Sprite;
            } else if (selector === ComponentType.field_3219) {
                var1 = Text;
            } else {
                throw new Error('1463 ' + arg0 + '1463 ' + arg1);
            }
            return var1;
        };
        this.method_3482 = (arg0?: number, arg1?: unknown) => {
            return undefined;
        };
        this.method_2733 = (arg0: number, arg1: boolean, arg2?: unknown) => {
            let var1: unknown = undefined;

            if (var10 === null) {
                method_7943();
            }
            if (var10 === null) {
                return null;
            }
            if (var10[arg0] === undefined) {
                if (var3.method_402(Js5Archive.field_653, arg0, Priority.field_585)) {
                    const var2 = var3.method_403(Js5Archive.field_653)!.method_404(arg0);
                    const var3_2 = new Array<{ method_2707: (arg0: unknown[]) => void }>(var2);
                    const var4 = {};
                    const var5 = new Array<unknown[]>(var2);
                    for (let var6 = 0; var6 < var2; var6++) {
                        const var7 = var3.getFile(Js5Archive.field_653, arg0, var6, Js5FetchPriority.COPY, Priority.field_585);
                        if (var7 === undefined) {
                            continue;
                        }
                        let var8 = var7!.g1();
                        if (var8 === 255) {
                            var8 = -1;
                        }
                        let var9 = var7!.g1();
                        if ((var9 & 128) != 0) {
                            var9 &= 127;
                            var1 = var7!.method_111();
                        }
                        const var10_2 = var7!.method_112();
                        const var11_2 = var12.method_3481(var9, var10_2);
                        const var12_2 = new (
                            var11_2 as (new (
                                arg0: typeof var12,
                                arg1: number,
                                arg2_2: number,
                                arg3: undefined,
                                arg4: undefined,
                                arg5: number,
                                arg6: number,
                                arg7: typeof var7,
                                arg8: typeof var1,
                                arg9: typeof arg2,
                                arg10: typeof var10_2
                            ) => unknown) &
                                typeof var11_2
                        )(var12, arg0, var6, undefined, undefined, var9, var8, var7, var1, arg2, var10_2);
                        const var13 = var12.method_3482(var9, var10_2);
                        if (var13 !== undefined) {
                            (var13 as (arg0: unknown) => void)(var12_2);
                        }
                        const var14 = (var12_2 as { getLayerID: () => number }).getLayerID();
                        if (var5[var14] === undefined) {
                            var5[var14] = new Array<unknown>(0);
                        }
                        var5[var14][var5[var14].length] = var12_2;
                        var3_2[var6] = var12_2 as { method_2707: (arg0: unknown[]) => void };
                    }
                    for (let var15 = 0; var15 < var2; var15++) {
                        if (var5[var15] !== undefined) {
                            var3_2[var15].method_2707(var5[var15]);
                        }
                    }
                    var10[arg0] = (
                        InterfaceDefinition as ((arg0: {
                            field_3241: number;
                            field_3736: { method_2707: (arg0: unknown[]) => void }[];
                            field_3737: boolean;
                            field_3738: unknown[];
                        }) => InterfaceDefinition) &
                            typeof InterfaceDefinition
                    )({
                        field_3241: arg0,
                        field_3736: var3_2,
                        field_3737: arg1,
                        field_3738: var5[-1]
                    });
                    return var10[arg0];
                } else {
                    return null;
                }
            } else {
                return var10[arg0];
            }
        };
        this.method_2520 = (arg0: number, arg1: number) => {
            if (arg1 === -1) {
                return var1(arg0);
            } else {
                return var2(arg0, arg1);
            }
        };
        this.getStaticComponent = (arg0: number) => {
            const var1 = arg0 >> 16;
            const var2 = var13(var1, false);
            if (var2 === null) {
                return null;
            } else {
                return (var2 as typeof var2 & { getStaticComponent: (arg0: number) => unknown }).getStaticComponent(arg0 & 65535);
            }
        };
        this.method_3150 = (arg0: number, arg1: number) => {
            const var1_2 = var1(arg0);
            if (var1_2 === null) {
                return null;
            } else {
                const var2 = (var1_2 as { method_2709: () => unknown }).method_2709();
                if (var2 === null || arg1 >= (var2 as typeof var2 & { length: number }).length) {
                    return undefined;
                } else {
                    return (var2 as typeof var2 & (null | undefined)[])[arg1];
                }
            }
        };
        this.method_3483 = (arg0: number, arg1: unknown) => {
            if (var10![arg0] === undefined) {
                return;
            }
            var10![arg0].method_302(arg1);
            delete var10![arg0];
        };
        const var13 = var12.method_2733;
        var1 = var12.getStaticComponent;
        var2 = var12.method_3150;
    }
}
