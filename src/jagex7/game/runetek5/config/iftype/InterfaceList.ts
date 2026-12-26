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

// 858 obf: bootstrap.bfp
// 858 obf: bootstrap.bfp.a
export class InterfaceList {
    // 858 obf: bootstrap.bfp._qv
    readonly getJs5ResourceProvider: () => typeof Js5ResourceProvider | null;

    // 858 obf: bootstrap.bfp._qb
    readonly method_642: () => number;

    // 858 obf: bootstrap.bfp._qd
    readonly getVarTypeProvider;

    // 858 obf: bootstrap.bfp._lyo
    readonly method_2189: () => LRUCache;

    // 858 obf: bootstrap.bfp._lyq
    readonly method_1599: () => LRUCache;

    // 858 obf: bootstrap.bfp._lys
    constructGameComponent: (arg0: number, arg1: number) => unknown;

    // 858 obf: bootstrap.bfp._lyt
    method_2190: (arg0?: number, arg1?: number) => undefined;

    // 858 obf: bootstrap.bfp._lyu
    readonly getInterface: (arg0: number, arg1: boolean, arg2?: unknown) => { destroy: (arg0: unknown) => void } | null;

    // 858 obf: bootstrap.bfp._dfe
    readonly method_1606: (arg0: number, arg1: number) => unknown;

    // 858 obf: bootstrap.bfp._lij
    readonly getStaticComponent: (arg0: number) => unknown;

    // 858 obf: bootstrap.bfp._lyv
    readonly method_1788: (arg0: number, arg1: number) => null | undefined;

    // 858 obf: bootstrap.bfp._lyx
    readonly method_1933: (arg0: number, arg1: unknown) => undefined;

    // 858 obf: bootstrap.bfp.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
    }) {
        if (arg0.js5ResourceProvider === null || arg0.configProvider === undefined) {
            throw new Error('1326 ');
        }
        let var1: (arg0: number) => unknown;
        let var2: (arg0: number, arg1: number) => null | undefined;

        const var4 = 0;
        let var5: {} | null = null;
        const var6 = new LRUCache<{
            // 858 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 400,

            // 858 obf: bootstrap.bfp._qg
            cacheAddListener(arg0: { texture: Texture2D }): void {
                arg0.texture.incRefCount();
            },

            // 858 obf: bootstrap.bfp._qh
            cacheRemoveListener(arg0: { texture: Texture2D }): void {
                arg0.texture.decRefCount();
            }
        });
        const var7 = new LRUCache<{
            // 858 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 256,

            // 858 obf: bootstrap.bfp._qg
            cacheAddListener(arg0: { texture: Texture2D }): void {
                arg0.texture.incRefCount();
            },

            // 858 obf: bootstrap.bfp._qh
            cacheRemoveListener(arg0: { texture: Texture2D }): void {
                arg0.texture.decRefCount();
            }
        });
        const var8 = new LRUCache({ cacheSize: 8 });
        const var9 = new LRUCache({ cacheSize: 4 });
        let var10: InterfaceDefinition[] | null = null;

        const var3 = arg0.js5ResourceProvider;
        var5 = arg0.configProvider;

        const method_6638 = () => {
            if (!var3.indexReady(Js5Archive.JS5_INTERFACES)) {
                return;
            }
            var10 = new Array(var3.getIndex(Js5Archive.JS5_INTERFACES)!.getHighestGroupId());
        };
        const var12: InterfaceList = this;
        this.getJs5ResourceProvider = () => {
            return var3;
        };
        this.method_642 = (): number => {
            return var4;
        };
        this.getVarTypeProvider = () => {
            return var5;
        };
        this.method_2189 = () => {
            return var6;
        };
        this.method_1599 = () => {
            return var7;
        };
        this.constructGameComponent = (arg0: number, arg1: number) => {
            let var1 = undefined;
            const selector = arg0;
            if (selector === ComponentType.LAYER) {
                var1 = Layer;
            } else if (selector === ComponentType.LINE) {
                var1 = Line;
            } else if (selector === ComponentType.MODEL) {
                var1 = IfModel;
            } else if (selector === ComponentType.RECTANGLE) {
                var1 = Rectangle;
            } else if (selector === ComponentType.SPRITE) {
                var1 = Sprite;
            } else if (selector === ComponentType.TEXT) {
                var1 = Text;
            } else {
                throw new Error('1327 ' + arg0 + '1327 ' + arg1);
            }
            return var1;
        };
        this.method_2190 = (arg0?: number, arg1?: number) => {
            return undefined;
        };
        this.getInterface = (arg0: number, arg1: boolean, arg2?: unknown) => {
            let var1: string | undefined = undefined;

            if (var10 === null) {
                method_6638();
            }
            if (var10 === null) {
                return null;
            }
            if (var10[arg0] === undefined) {
                if (var3.groupReady(Js5Archive.JS5_INTERFACES, arg0, Priority.HIGHEST)) {
                    const var2 = var3.getIndex(Js5Archive.JS5_INTERFACES)!.getGroupFileArrayLength(arg0);
                    const var3_2 = new Array<{ method_1764: (arg0: unknown[]) => void }>(var2);
                    const var4 = {};
                    const var5 = new Array<unknown[]>(var2);
                    for (let var6 = 0; var6 < var2; var6++) {
                        const var7 = var3.getFile(Js5Archive.JS5_INTERFACES, arg0, var6, Js5FetchPriority.COPY, Priority.HIGHEST);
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
                            var1 = var7!.gjstr();
                        }
                        const var10_2 = var7!.g2();
                        const var11_2 = var12.constructGameComponent(var9, var10_2);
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
                                arg10: number
                            ) => unknown) &
                                typeof var11_2
                        )(var12, arg0, var6, undefined, undefined, var9, var8, var7, var1, arg2, var10_2);
                        const var13 = var12.method_2190(var9, var10_2);
                        if (var13 !== undefined) {
                            (var13 as (arg0: unknown) => void)(var12_2);
                        }
                        const var14 = (var12_2 as { getLayerID: () => number }).getLayerID();
                        if (var5[var14] === undefined) {
                            var5[var14] = new Array<unknown>(0);
                        }
                        var5[var14][var5[var14].length] = var12_2;
                        var3_2[var6] = var12_2 as { method_1764: (arg0: unknown[]) => void };
                    }
                    for (let var15 = 0; var15 < var2; var15++) {
                        if (var5[var15] !== undefined) {
                            var3_2[var15].method_1764(var5[var15]);
                        }
                    }
                    var10[arg0] = (
                        InterfaceDefinition as ((arg0: {
                            field_1528: number;
                            field_1892: { method_1764: (arg0: unknown[]) => void }[];
                            disableClientPredictionsRollback: boolean;
                            field_1893: unknown[];
                        }) => InterfaceDefinition) &
                            typeof InterfaceDefinition
                    )({
                        field_1528: arg0,
                        field_1892: var3_2,
                        disableClientPredictionsRollback: arg1,
                        field_1893: var5[-1]
                    });
                    return var10[arg0];
                } else {
                    return null;
                }
            } else {
                return var10[arg0];
            }
        };
        this.method_1606 = (arg0: number, arg1: number) => {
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
        this.method_1788 = (arg0: number, arg1: number) => {
            const var1_2 = var1(arg0);
            if (var1_2 === null) {
                return null;
            } else {
                const var2 = (var1_2 as { method_1686: () => unknown }).method_1686();
                if (var2 === null || arg1 >= (var2 as typeof var2 & { length: number }).length) {
                    return undefined;
                } else {
                    return (var2 as typeof var2 & (null | undefined)[])[arg1];
                }
            }
        };
        this.method_1933 = (arg0: number, arg1: unknown) => {
            if (var10![arg0] === undefined) {
                return;
            }
            var10![arg0].destroy(arg1);
            delete var10![arg0];
        };
        const var13 = var12.getInterface;
        var1 = var12.getStaticComponent;
        var2 = var12.method_1788;
    }
}
