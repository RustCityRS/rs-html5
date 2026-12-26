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

// 822 obf: bootstrap.ber
// 822 obf: bootstrap.ber.a
export class InterfaceList {
    // 822 obf: bootstrap.ber._qv
    readonly method_1107: () => typeof Js5ResourceProvider | null;

    // 822 obf: bootstrap.ber._pv
    method_2454: () => number;

    // 822 obf: bootstrap.ber._pw
    readonly method_2416;

    // 822 obf: bootstrap.ber._ltu
    readonly method_3215: () => LRUCache;

    // 822 obf: bootstrap.ber._ltv
    readonly method_3186: () => LRUCache;

    // 822 obf: bootstrap.ber._ltx
    method_3216: (arg0: number, arg1: unknown) => unknown;

    // 822 obf: bootstrap.ber._ltz
    method_3217: (arg0?: number, arg1?: unknown) => undefined;

    // 822 obf: bootstrap.ber._lub
    readonly method_1814: (arg0: number, arg1: boolean, arg2?: unknown) => { method_150: (arg0: unknown) => void } | null;

    // 822 obf: bootstrap.ber._dhf
    readonly method_3218: (arg0: number, arg1: number) => unknown;

    // 822 obf: bootstrap.ber._ldq
    readonly getStaticComponent: (arg0: number) => unknown;

    // 822 obf: bootstrap.ber._luc
    readonly method_3219: (arg0: number, arg1: number) => null | undefined;

    // 822 obf: bootstrap.ber._lud
    readonly method_1830: (arg0: number, arg1: unknown) => undefined;

    // 822 obf: bootstrap.ber.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
    }) {
        if (arg0.js5ResourceProvider === null || arg0.field_1488 === undefined) {
            throw new Error('1198 ');
        }
        let var1: (arg0: number) => unknown;
        let var2: (arg0: number, arg1: number) => null | undefined;

        const var4 = 0;
        let var5: {} | null = null;
        const var6 = new LRUCache<{
            // 822 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 400,

            // 822 obf: bootstrap.ber._qd
            method_484(arg0: { texture: Texture2D }): void {
                arg0.texture.method_155();
            },

            // 822 obf: bootstrap.ber._qe
            method_483(arg0: { texture: Texture2D }): void {
                arg0.texture.method_156();
            }
        });
        const var7 = new LRUCache<{
            // 822 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 256,

            // 822 obf: bootstrap.ber._qd
            method_484(arg0: { texture: Texture2D }): void {
                arg0.texture.method_155();
            },

            // 822 obf: bootstrap.ber._qe
            method_483(arg0: { texture: Texture2D }): void {
                arg0.texture.method_156();
            }
        });
        const var8 = new LRUCache({ cacheSize: 8 });
        const var9 = new LRUCache({ cacheSize: 4 });
        let var10: InterfaceDefinition[] | null = null;

        const var3 = arg0.js5ResourceProvider;
        var5 = arg0.field_1488;

        const method_7901 = () => {
            if (!var3.method_144(Js5Archive.field_566)) {
                return;
            }
            var10 = new Array(var3.method_146(Js5Archive.field_566)!.method_1286());
        };
        const var12: InterfaceList = this;
        this.method_1107 = () => {
            return var3;
        };
        this.method_2454 = (): number => {
            return var4;
        };
        this.method_2416 = () => {
            return var5;
        };
        this.method_3215 = () => {
            return var6;
        };
        this.method_3186 = () => {
            return var7;
        };
        this.method_3216 = (arg0: number, arg1: unknown) => {
            let var1 = undefined;
            const selector = arg0;
            if (selector === ComponentType.field_3122) {
                var1 = Layer;
            } else if (selector === ComponentType.field_464) {
                var1 = Line;
            } else if (selector === ComponentType.field_2921) {
                var1 = IfModel;
            } else if (selector === ComponentType.field_3123) {
                var1 = Rectangle;
            } else if (selector === ComponentType.field_3125) {
                var1 = Sprite;
            } else if (selector === ComponentType.field_3124) {
                var1 = Text;
            } else {
                throw new Error('1199 ' + arg0 + '1199 ' + arg1);
            }
            return var1;
        };
        this.method_3217 = (arg0?: number, arg1?: unknown) => {
            return undefined;
        };
        this.method_1814 = (arg0: number, arg1: boolean, arg2?: unknown) => {
            let var1: unknown = undefined;

            if (var10 === null) {
                method_7901();
            }
            if (var10 === null) {
                return null;
            }
            if (var10[arg0] === undefined) {
                if (var3.method_145(Js5Archive.field_566, arg0, Priority.field_559)) {
                    const var2 = var3.method_146(Js5Archive.field_566)!.method_147(arg0);
                    const var3_2 = new Array<{ method_3052: (arg0: unknown[]) => void }>(var2);
                    const var4 = {};
                    const var5 = new Array<unknown[]>(var2);
                    for (let var6 = 0; var6 < var2; var6++) {
                        const var7 = var3.getFile(Js5Archive.field_566, arg0, var6, Js5FetchPriority.COPY, Priority.field_559);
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
                            var1 = var7!.method_841();
                        }
                        const var10_2 = var7!.method_116();
                        const var11_2 = var12.method_3216(var9, var10_2);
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
                        const var13 = var12.method_3217(var9, var10_2);
                        if (var13 !== undefined) {
                            (var13 as (arg0: unknown) => void)(var12_2);
                        }
                        const var14 = (var12_2 as { getLayerID: () => number }).getLayerID();
                        if (var5[var14] === undefined) {
                            var5[var14] = new Array<unknown>(0);
                        }
                        var5[var14][var5[var14].length] = var12_2;
                        var3_2[var6] = var12_2 as { method_3052: (arg0: unknown[]) => void };
                    }
                    for (let var15 = 0; var15 < var2; var15++) {
                        if (var5[var15] !== undefined) {
                            var3_2[var15].method_3052(var5[var15]);
                        }
                    }
                    var10[arg0] = (
                        InterfaceDefinition as ((arg0: {
                            field_3182: number;
                            field_3418: { method_3052: (arg0: unknown[]) => void }[];
                            field_3419: boolean;
                            field_3420: unknown[];
                        }) => InterfaceDefinition) &
                            typeof InterfaceDefinition
                    )({
                        field_3182: arg0,
                        field_3418: var3_2,
                        field_3419: arg1,
                        field_3420: var5[-1]
                    });
                    return var10[arg0];
                } else {
                    return null;
                }
            } else {
                return var10[arg0];
            }
        };
        this.method_3218 = (arg0: number, arg1: number) => {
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
        this.method_3219 = (arg0: number, arg1: number) => {
            const var1_2 = var1(arg0);
            if (var1_2 === null) {
                return null;
            } else {
                const var2 = (var1_2 as { method_3054: () => unknown }).method_3054();
                if (var2 === null || arg1 >= (var2 as typeof var2 & { length: number }).length) {
                    return undefined;
                } else {
                    return (var2 as typeof var2 & (null | undefined)[])[arg1];
                }
            }
        };
        this.method_1830 = (arg0: number, arg1: unknown) => {
            if (var10![arg0] === undefined) {
                return;
            }
            var10![arg0].method_150(arg1);
            delete var10![arg0];
        };
        const var13 = var12.method_1814;
        var1 = var12.getStaticComponent;
        var2 = var12.method_3219;
    }
}
