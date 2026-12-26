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

// 855 obf: bootstrap.lf
// 855 obf: bootstrap.lf.a
export class InterfaceList {
    // 855 obf: bootstrap.lf._rc
    readonly method_247: () => typeof Js5ResourceProvider | null;

    // 855 obf: bootstrap.lf._qd
    method_1357: () => number;

    // 855 obf: bootstrap.lf._qe
    readonly method_1977;

    // 855 obf: bootstrap.lf._lyx
    readonly method_3265: () => LRUCache;

    // 855 obf: bootstrap.lf._lyy
    readonly method_2268: () => LRUCache;

    // 855 obf: bootstrap.lf._lyz
    method_3266: (arg0: number, arg1: unknown) => unknown;

    // 855 obf: bootstrap.lf._lzb
    method_3267: (arg0?: number, arg1?: unknown) => undefined;

    // 855 obf: bootstrap.lf._lzd
    readonly method_1305: (arg0: number, arg1: boolean, arg2?: unknown) => { method_93: (arg0: unknown) => void } | null;

    // 855 obf: bootstrap.lf._deq
    readonly method_1247: (arg0: number, arg1: number) => unknown;

    // 855 obf: bootstrap.lf._liv
    readonly getStaticComponent: (arg0: number) => unknown;

    // 855 obf: bootstrap.lf._lze
    readonly method_2781: (arg0: number, arg1: number) => null | undefined;

    // 855 obf: bootstrap.lf._lzf
    readonly method_3053: (arg0: number, arg1: unknown) => undefined;

    // 855 obf: bootstrap.lf.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
    }) {
        if (arg0.js5ResourceProvider === null || arg0.field_1634 === undefined) {
            throw new Error('1253 ');
        }
        let var1: (arg0: number) => unknown;
        let var2: (arg0: number, arg1: number) => null | undefined;

        const var4 = 0;
        let var5: {} | null = null;
        const var6 = new LRUCache<{
            // 855 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 400,

            // 855 obf: bootstrap.lf._qk
            method_452(arg0: { texture: Texture2D }): void {
                arg0.texture.method_90();
            },

            // 855 obf: bootstrap.lf._ql
            method_451(arg0: { texture: Texture2D }): void {
                arg0.texture.method_91();
            }
        });
        const var7 = new LRUCache<{
            // 855 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 256,

            // 855 obf: bootstrap.lf._qk
            method_452(arg0: { texture: Texture2D }): void {
                arg0.texture.method_90();
            },

            // 855 obf: bootstrap.lf._ql
            method_451(arg0: { texture: Texture2D }): void {
                arg0.texture.method_91();
            }
        });
        const var8 = new LRUCache({ cacheSize: 8 });
        const var9 = new LRUCache({ cacheSize: 4 });
        let var10: InterfaceDefinition[] | null = null;

        const var3 = arg0.js5ResourceProvider;
        var5 = arg0.field_1634;

        const method_7907 = () => {
            if (!var3.method_153(Js5Archive.field_392)) {
                return;
            }
            var10 = new Array(var3.method_155(Js5Archive.field_392)!.method_1591());
        };
        const var12: InterfaceList = this;
        this.method_247 = () => {
            return var3;
        };
        this.method_1357 = (): number => {
            return var4;
        };
        this.method_1977 = () => {
            return var5;
        };
        this.method_3265 = () => {
            return var6;
        };
        this.method_2268 = () => {
            return var7;
        };
        this.method_3266 = (arg0: number, arg1: unknown) => {
            let var1 = undefined;
            const selector = arg0;
            if (selector === ComponentType.field_1617) {
                var1 = Layer;
            } else if (selector === ComponentType.field_711) {
                var1 = Line;
            } else if (selector === ComponentType.field_1621) {
                var1 = IfModel;
            } else if (selector === ComponentType.field_1618) {
                var1 = Rectangle;
            } else if (selector === ComponentType.field_1620) {
                var1 = Sprite;
            } else if (selector === ComponentType.field_1619) {
                var1 = Text;
            } else {
                throw new Error('1254 ' + arg0 + '1254 ' + arg1);
            }
            return var1;
        };
        this.method_3267 = (arg0?: number, arg1?: unknown) => {
            return undefined;
        };
        this.method_1305 = (arg0: number, arg1: boolean, arg2?: unknown) => {
            let var1: unknown = undefined;

            if (var10 === null) {
                method_7907();
            }
            if (var10 === null) {
                return null;
            }
            if (var10[arg0] === undefined) {
                if (var3.method_154(Js5Archive.field_392, arg0, Priority.field_328)) {
                    const var2 = var3.method_155(Js5Archive.field_392)!.method_156(arg0);
                    const var3_2 = new Array<{ method_2832: (arg0: unknown[]) => void }>(var2);
                    const var4 = {};
                    const var5 = new Array<unknown[]>(var2);
                    for (let var6 = 0; var6 < var2; var6++) {
                        const var7 = var3.getFile(Js5Archive.field_392, arg0, var6, Js5FetchPriority.COPY, Priority.field_328);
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
                            var1 = var7!.method_661();
                        }
                        const var10_2 = var7!.method_142();
                        const var11_2 = var12.method_3266(var9, var10_2);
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
                        const var13 = var12.method_3267(var9, var10_2);
                        if (var13 !== undefined) {
                            (var13 as (arg0: unknown) => void)(var12_2);
                        }
                        const var14 = (var12_2 as { getLayerID: () => number }).getLayerID();
                        if (var5[var14] === undefined) {
                            var5[var14] = new Array<unknown>(0);
                        }
                        var5[var14][var5[var14].length] = var12_2;
                        var3_2[var6] = var12_2 as { method_2832: (arg0: unknown[]) => void };
                    }
                    for (let var15 = 0; var15 < var2; var15++) {
                        if (var5[var15] !== undefined) {
                            var3_2[var15].method_2832(var5[var15]);
                        }
                    }
                    var10[arg0] = (
                        InterfaceDefinition as ((arg0: {
                            field_2372: number;
                            field_3461: { method_2832: (arg0: unknown[]) => void }[];
                            field_3462: boolean;
                            field_3463: unknown[];
                        }) => InterfaceDefinition) &
                            typeof InterfaceDefinition
                    )({
                        field_2372: arg0,
                        field_3461: var3_2,
                        field_3462: arg1,
                        field_3463: var5[-1]
                    });
                    return var10[arg0];
                } else {
                    return null;
                }
            } else {
                return var10[arg0];
            }
        };
        this.method_1247 = (arg0: number, arg1: number) => {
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
        this.method_2781 = (arg0: number, arg1: number) => {
            const var1_2 = var1(arg0);
            if (var1_2 === null) {
                return null;
            } else {
                const var2 = (var1_2 as { method_2834: () => unknown }).method_2834();
                if (var2 === null || arg1 >= (var2 as typeof var2 & { length: number }).length) {
                    return undefined;
                } else {
                    return (var2 as typeof var2 & (null | undefined)[])[arg1];
                }
            }
        };
        this.method_3053 = (arg0: number, arg1: unknown) => {
            if (var10![arg0] === undefined) {
                return;
            }
            var10![arg0].method_93(arg1);
            delete var10![arg0];
        };
        const var13 = var12.method_1305;
        var1 = var12.getStaticComponent;
        var2 = var12.method_2781;
    }
}
