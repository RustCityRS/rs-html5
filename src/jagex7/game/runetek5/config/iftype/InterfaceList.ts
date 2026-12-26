import type { class_25 } from '../../../../unidentified/class_25';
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

// 789 obf: bootstrap.bul
// 789 obf: bootstrap.bul.a
export class InterfaceList {
    // 789 obf: bootstrap.bul._qr
    readonly method_1591: () => typeof Js5ResourceProvider | null;

    // 789 obf: bootstrap.bul._pu
    method_2435: () => number;

    // 789 obf: bootstrap.bul._pv
    readonly method_1869;

    // 789 obf: bootstrap.bul._lpn
    readonly method_3470: () => LRUCache;

    // 789 obf: bootstrap.bul._lpp
    readonly method_3098: () => LRUCache;

    // 789 obf: bootstrap.bul._lpr
    method_3471: (arg0: number, arg1: unknown) => unknown;

    // 789 obf: bootstrap.bul._lpu
    method_3472: (arg0?: number, arg1?: unknown) => undefined;

    // 789 obf: bootstrap.bul._lpw
    readonly method_1789: (arg0: number, arg1: boolean, arg2?: unknown) => { method_135: (arg0: unknown) => void } | null;

    // 789 obf: bootstrap.bul._dgh
    readonly method_2902: (arg0: number, arg1: number) => unknown;

    // 789 obf: bootstrap.bul._kze
    readonly getStaticComponent: (arg0: number) => unknown;

    // 789 obf: bootstrap.bul._lqa
    readonly method_3115: (arg0: number, arg1: number) => null | undefined;

    // 789 obf: bootstrap.bul._lqb
    readonly method_1806: (arg0: number, arg1: unknown) => undefined;

    // 789 obf: bootstrap.bul.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bk
        js5ResourceProvider: unknown;
        // 789 obf: bootstrap._ih
        field_1523: unknown;
    }) {
        if (arg0.js5ResourceProvider === null || arg0.field_1523 === undefined) {
            throw new Error('891 ');
        }
        let var1: (arg0: number) => unknown;
        let var2: (arg0: number, arg1: number) => null | undefined;
        let var3: {
            // 789 obf: bootstrap._tci
            method_129: (arg0: class_25 | undefined) => boolean;

            // 789 obf: bootstrap._prr
            method_131: (arg0: class_25) => { method_1162: () => number } | { method_132: (arg0: number) => number };

            // 789 obf: bootstrap._tcn
            method_130: (arg0: class_25, arg1: number, arg2: number) => boolean | undefined;

            // 789 obf: bootstrap.getFile
            getFile: (
                arg0: class_25,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number
            ) => { g1: () => number; method_305: () => string; method_46: () => string };
        } | null = null;
        const var4 = 0;
        let var5: {} | null = null;
        const var6 = new LRUCache<{
            // 789 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 400,

            // 789 obf: bootstrap.bul._qb
            method_586(arg0: { texture: Texture2D }): void {
                arg0.texture.method_166();
            },

            // 789 obf: bootstrap.bul._qc
            method_585(arg0: { texture: Texture2D }): void {
                arg0.texture.method_167();
            }
        });
        const var7 = new LRUCache<{
            // 789 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 256,

            // 789 obf: bootstrap.bul._qb
            method_586(arg0: { texture: Texture2D }): void {
                arg0.texture.method_166();
            },

            // 789 obf: bootstrap.bul._qc
            method_585(arg0: { texture: Texture2D }): void {
                arg0.texture.method_167();
            }
        });
        const var8 = new LRUCache({ cacheSize: 8 });
        const var9 = new LRUCache({ cacheSize: 4 });
        let var10: InterfaceDefinition[] | null = null;

        (var3 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.field_1523;

        const method_7784 = () => {
            if (!var3!.method_129(Js5Archive.field_275)) {
                return;
            }
            var10 = new Array(
                (
                    var3!.method_131(Js5Archive.field_275) as ({ method_1162: () => number } | { method_132: (arg0: number) => number }) & {
                        method_1162: () => number;
                    }
                ).method_1162()
            );
        };
        const var12: InterfaceList = this;
        this.method_1591 = () => {
            return var3;
        };
        this.method_2435 = (): number => {
            return var4;
        };
        this.method_1869 = () => {
            return var5;
        };
        this.method_3470 = () => {
            return var6;
        };
        this.method_3098 = () => {
            return var7;
        };
        this.method_3471 = (arg0: number, arg1: unknown) => {
            let var1 = undefined;
            const selector = arg0;
            if (selector === ComponentType.field_2245) {
                var1 = Layer;
            } else if (selector === ComponentType.field_675) {
                var1 = Line;
            } else if (selector === ComponentType.field_2249) {
                var1 = IfModel;
            } else if (selector === ComponentType.field_2246) {
                var1 = Rectangle;
            } else if (selector === ComponentType.field_2248) {
                var1 = Sprite;
            } else if (selector === ComponentType.field_2247) {
                var1 = Text;
            } else {
                throw new Error('892 ' + arg0 + '892 ' + arg1);
            }
            return var1;
        };
        this.method_3472 = (arg0?: number, arg1?: unknown) => {
            return undefined;
        };
        this.method_1789 = (arg0: number, arg1: boolean, arg2?: unknown) => {
            let var1: unknown = undefined;

            if (var10 === null) {
                method_7784();
            }
            if (var10 === null) {
                return null;
            }
            if (var10[arg0] === undefined) {
                if (var3!.method_130(Js5Archive.field_275, arg0, Priority.field_265)) {
                    const var2 = (
                        var3!.method_131(Js5Archive.field_275) as (
                            { method_1162: () => number } | { method_132: (arg0: number) => number }
                        ) & {
                            method_132: (arg0: number) => number;
                        }
                    ).method_132(arg0);
                    const var3_2 = new Array<{ method_2635: (arg0: unknown[]) => void }>(var2);
                    const var4 = {};
                    const var5 = new Array<unknown[]>(var2);
                    for (let var6 = 0; var6 < var2; var6++) {
                        const var7 = var3!.getFile(Js5Archive.field_275, arg0, var6, Js5FetchPriority.COPY, Priority.field_265);
                        if (var7 === undefined) {
                            continue;
                        }
                        let var8 = var7.g1();
                        if (var8 === 255) {
                            var8 = -1;
                        }
                        let var9 = var7.g1();
                        if ((var9 & 128) != 0) {
                            var9 &= 127;
                            var1 = var7.method_305();
                        }
                        const var10_2 = var7.method_46();
                        const var11_2 = var12.method_3471(var9, var10_2);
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
                        const var13 = var12.method_3472(var9, var10_2);
                        if (var13 !== undefined) {
                            (var13 as (arg0: unknown) => void)(var12_2);
                        }
                        const var14 = (var12_2 as { getLayerID: () => number }).getLayerID();
                        if (var5[var14] === undefined) {
                            var5[var14] = new Array<unknown>(0);
                        }
                        var5[var14][var5[var14].length] = var12_2;
                        var3_2[var6] = var12_2 as { method_2635: (arg0: unknown[]) => void };
                    }
                    for (let var15 = 0; var15 < var2; var15++) {
                        if (var5[var15] !== undefined) {
                            var3_2[var15].method_2635(var5[var15]);
                        }
                    }
                    var10[arg0] = (
                        InterfaceDefinition as ((arg0: {
                            field_2226: number;
                            field_3760: { method_2635: (arg0: unknown[]) => void }[];
                            field_3761: boolean;
                            field_3762: unknown[];
                        }) => InterfaceDefinition) &
                            typeof InterfaceDefinition
                    )({
                        field_2226: arg0,
                        field_3760: var3_2,
                        field_3761: arg1,
                        field_3762: var5[-1]
                    });
                    return var10[arg0];
                } else {
                    return null;
                }
            } else {
                return var10[arg0];
            }
        };
        this.method_2902 = (arg0: number, arg1: number) => {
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
        this.method_3115 = (arg0: number, arg1: number) => {
            const var1_2 = var1(arg0);
            if (var1_2 === null) {
                return null;
            } else {
                const var2 = (var1_2 as { method_2637: () => unknown }).method_2637();
                if (var2 === null || arg1 >= (var2 as typeof var2 & { length: number }).length) {
                    return undefined;
                } else {
                    return (var2 as typeof var2 & (null | undefined)[])[arg1];
                }
            }
        };
        this.method_1806 = (arg0: number, arg1: unknown) => {
            if (var10![arg0] === undefined) {
                return;
            }
            var10![arg0].method_135(arg1);
            delete var10![arg0];
        };
        const var13 = var12.method_1789;
        var1 = var12.getStaticComponent;
        var2 = var12.method_3115;
    }
}
