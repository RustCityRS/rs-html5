import type { class_136 } from '../../../../unidentified/class_136';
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

// 783 obf: bootstrap.bzl
// 783 obf: bootstrap.bzl.a
export class InterfaceList {
    // 783 obf: bootstrap.bzl._qu
    readonly method_1844: () => typeof Js5ResourceProvider | null;

    // 783 obf: bootstrap.bzl._pu
    method_1892: () => number;

    // 783 obf: bootstrap.bzl._pw
    readonly method_1838;

    // 783 obf: bootstrap.bzl._lku
    readonly method_3542: () => LRUCache;

    // 783 obf: bootstrap.bzl._lkw
    readonly method_3014: () => LRUCache;

    // 783 obf: bootstrap.bzl._lky
    method_3543: (arg0: number, arg1: unknown) => unknown;

    // 783 obf: bootstrap.bzl._lla
    method_3544: (arg0?: number, arg1?: unknown) => undefined;

    // 783 obf: bootstrap.bzl._llc
    readonly method_2439: (arg0: number, arg1: boolean, arg2?: unknown) => { method_68: (arg0: unknown) => void } | null;

    // 783 obf: bootstrap.bzl._dey
    readonly method_2523: (arg0: number, arg1: number) => unknown;

    // 783 obf: bootstrap.bzl._kux
    readonly getStaticComponent: (arg0: number) => unknown;

    // 783 obf: bootstrap.bzl._lle
    readonly method_3429: (arg0: number, arg1: number) => null | undefined;

    // 783 obf: bootstrap.bzl._llf
    readonly method_2445: (arg0: number, arg1: unknown) => undefined;

    // 783 obf: bootstrap.bzl.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bi
        js5ResourceProvider: unknown;
        // 783 obf: bootstrap._ie
        field_2052: unknown;
    }) {
        if (arg0.js5ResourceProvider === null || arg0.field_2052 === undefined) {
            throw new Error('1353 ');
        }
        let var1: (arg0: number) => unknown;
        let var2: (arg0: number, arg1: number) => null | undefined;
        let var3: {
            // 783 obf: bootstrap._srz
            method_307: (arg0: class_136 | undefined) => boolean;

            // 783 obf: bootstrap._ssb
            method_309: (arg0: class_136) => { method_553: () => number } | { method_310: (arg0: number) => number };

            // 783 obf: bootstrap._ssh
            method_308: (arg0: class_136, arg1: number, arg2: number) => boolean | undefined;

            // 783 obf: bootstrap.getFile
            getFile: (
                arg0: class_136,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number
            ) => { g1: () => number; method_190: () => string; method_171: () => string };
        } | null = null;
        const var4 = 0;
        let var5: {} | null = null;
        const var6 = new LRUCache<{
            // 783 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 400,

            // 783 obf: bootstrap.bzl._qc
            method_432(arg0: { texture: Texture2D }): void {
                arg0.texture.method_65();
            },

            // 783 obf: bootstrap.bzl._qd
            method_431(arg0: { texture: Texture2D }): void {
                arg0.texture.method_66();
            }
        });
        const var7 = new LRUCache<{
            // 783 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 256,

            // 783 obf: bootstrap.bzl._qc
            method_432(arg0: { texture: Texture2D }): void {
                arg0.texture.method_65();
            },

            // 783 obf: bootstrap.bzl._qd
            method_431(arg0: { texture: Texture2D }): void {
                arg0.texture.method_66();
            }
        });
        const var8 = new LRUCache({ cacheSize: 8 });
        const var9 = new LRUCache({ cacheSize: 4 });
        let var10: InterfaceDefinition[] | null = null;

        (var3 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.field_2052;

        const method_7676 = () => {
            if (!var3!.method_307(Js5Archive.field_994)) {
                return;
            }
            var10 = new Array(
                (
                    var3!.method_309(Js5Archive.field_994) as ({ method_553: () => number } | { method_310: (arg0: number) => number }) & {
                        method_553: () => number;
                    }
                ).method_553()
            );
        };
        const var12: InterfaceList = this;
        this.method_1844 = () => {
            return var3;
        };
        this.method_1892 = (): number => {
            return var4;
        };
        this.method_1838 = () => {
            return var5;
        };
        this.method_3542 = () => {
            return var6;
        };
        this.method_3014 = () => {
            return var7;
        };
        this.method_3543 = (arg0: number, arg1: unknown) => {
            let var1 = undefined;
            const selector = arg0;
            if (selector === ComponentType.field_72) {
                var1 = Layer;
            } else if (selector === ComponentType.field_77) {
                var1 = Line;
            } else if (selector === ComponentType.field_76) {
                var1 = IfModel;
            } else if (selector === ComponentType.field_73) {
                var1 = Rectangle;
            } else if (selector === ComponentType.field_75) {
                var1 = Sprite;
            } else if (selector === ComponentType.field_74) {
                var1 = Text;
            } else {
                throw new Error('1354 ' + arg0 + '1354 ' + arg1);
            }
            return var1;
        };
        this.method_3544 = (arg0?: number, arg1?: unknown) => {
            return undefined;
        };
        this.method_2439 = (arg0: number, arg1: boolean, arg2?: unknown) => {
            let var1: unknown = undefined;

            if (var10 === null) {
                method_7676();
            }
            if (var10 === null) {
                return null;
            }
            if (var10[arg0] === undefined) {
                if (var3!.method_308(Js5Archive.field_994, arg0, Priority.field_588)) {
                    const var2 = (
                        var3!.method_309(Js5Archive.field_994) as (
                            { method_553: () => number } | { method_310: (arg0: number) => number }
                        ) & {
                            method_310: (arg0: number) => number;
                        }
                    ).method_310(arg0);
                    const var3_2 = new Array<{ method_285: (arg0: unknown[]) => void }>(var2);
                    const var4 = {};
                    const var5 = new Array<unknown[]>(var2);
                    for (let var6 = 0; var6 < var2; var6++) {
                        const var7 = var3!.getFile(Js5Archive.field_994, arg0, var6, Js5FetchPriority.COPY, Priority.field_588);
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
                            var1 = var7.method_190();
                        }
                        const var10_2 = var7.method_171();
                        const var11_2 = var12.method_3543(var9, var10_2);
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
                        const var13 = var12.method_3544(var9, var10_2);
                        if (var13 !== undefined) {
                            (var13 as (arg0: unknown) => void)(var12_2);
                        }
                        const var14 = (var12_2 as { getLayerID: () => number }).getLayerID();
                        if (var5[var14] === undefined) {
                            var5[var14] = new Array<unknown>(0);
                        }
                        var5[var14][var5[var14].length] = var12_2;
                        var3_2[var6] = var12_2 as { method_285: (arg0: unknown[]) => void };
                    }
                    for (let var15 = 0; var15 < var2; var15++) {
                        if (var5[var15] !== undefined) {
                            var3_2[var15].method_285(var5[var15]);
                        }
                    }
                    var10[arg0] = (
                        InterfaceDefinition as ((arg0: {
                            field_170: number;
                            field_3700: { method_285: (arg0: unknown[]) => void }[];
                            field_3701: boolean;
                            field_3702: unknown[];
                        }) => InterfaceDefinition) &
                            typeof InterfaceDefinition
                    )({
                        field_170: arg0,
                        field_3700: var3_2,
                        field_3701: arg1,
                        field_3702: var5[-1]
                    });
                    return var10[arg0];
                } else {
                    return null;
                }
            } else {
                return var10[arg0];
            }
        };
        this.method_2523 = (arg0: number, arg1: number) => {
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
        this.method_3429 = (arg0: number, arg1: number) => {
            const var1_2 = var1(arg0);
            if (var1_2 === null) {
                return null;
            } else {
                const var2 = (var1_2 as { method_287: () => unknown }).method_287();
                if (var2 === null || arg1 >= (var2 as typeof var2 & { length: number }).length) {
                    return undefined;
                } else {
                    return (var2 as typeof var2 & (null | undefined)[])[arg1];
                }
            }
        };
        this.method_2445 = (arg0: number, arg1: unknown) => {
            if (var10![arg0] === undefined) {
                return;
            }
            var10![arg0].method_68(arg1);
            delete var10![arg0];
        };
        const var13 = var12.method_2439;
        var1 = var12.getStaticComponent;
        var2 = var12.method_3429;
    }
}
