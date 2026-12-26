import type { class_139 } from '../../../../unidentified/class_139';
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

// 780 obf: bootstrap.btr
// 780 obf: bootstrap.btr.a
export class InterfaceList {
    // 780 obf: bootstrap.btr._qt
    readonly method_1983: () => typeof Js5ResourceProvider | null;

    // 780 obf: bootstrap.btr._pv
    method_1806: () => number;

    // 780 obf: bootstrap.btr._pw
    readonly method_1920;

    // 780 obf: bootstrap.btr._lkx
    readonly method_2665: () => LRUCache;

    // 780 obf: bootstrap.btr._lkz
    readonly method_2566: () => LRUCache;

    // 780 obf: bootstrap.btr._llb
    method_2666: (arg0: number, arg1: unknown) => unknown;

    // 780 obf: bootstrap.btr._llc
    method_2667: (arg0?: number, arg1?: unknown) => undefined;

    // 780 obf: bootstrap.btr._lld
    readonly method_2668: (arg0: number, arg1: boolean, arg2?: unknown) => { method_607: (arg0: unknown) => void } | null;

    // 780 obf: bootstrap.btr._dfg
    readonly method_2503: (arg0: number, arg1: number) => unknown;

    // 780 obf: bootstrap.btr._kvi
    readonly getStaticComponent: (arg0: number) => unknown;

    // 780 obf: bootstrap.btr._llf
    readonly method_2669: (arg0: number, arg1: number) => null | undefined;

    // 780 obf: bootstrap.btr._llg
    readonly method_2670: (arg0: number, arg1: unknown) => undefined;

    // 780 obf: bootstrap.btr.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bo
        js5ResourceProvider: unknown;
        // 780 obf: bootstrap._ib
        field_1427: unknown;
    }) {
        if (arg0.js5ResourceProvider === null || arg0.field_1427 === undefined) {
            throw new Error('1076 ');
        }
        let var1: (arg0: number) => unknown;
        let var2: (arg0: number, arg1: number) => null | undefined;
        let var3: {
            // 780 obf: bootstrap._srb
            method_536: (arg0: class_139 | undefined) => boolean;

            // 780 obf: bootstrap._srd
            method_537: (arg0: class_139) => { method_490: () => number } | { method_492: (arg0: number) => number };

            // 780 obf: bootstrap._sri
            method_541: (arg0: class_139, arg1: number, arg2: number) => boolean | undefined;

            // 780 obf: bootstrap.getFile
            getFile: (
                arg0: class_139,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number
            ) => { g1: () => number; method_315: () => string; method_69: () => string };
        } | null = null;
        const var4 = 0;
        let var5: {} | null = null;
        const var6 = new LRUCache<{
            // 780 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 400,

            // 780 obf: bootstrap.btr._qd
            method_527(arg0: { texture: Texture2D }): void {
                arg0.texture.method_574();
            },

            // 780 obf: bootstrap.btr._qe
            method_526(arg0: { texture: Texture2D }): void {
                arg0.texture.method_582();
            }
        });
        const var7 = new LRUCache<{
            // 780 obf: bootstrap.texture
            texture: Texture2D;
        }>({
            cacheSize: 256,

            // 780 obf: bootstrap.btr._qd
            method_527(arg0: { texture: Texture2D }): void {
                arg0.texture.method_574();
            },

            // 780 obf: bootstrap.btr._qe
            method_526(arg0: { texture: Texture2D }): void {
                arg0.texture.method_582();
            }
        });
        const var8 = new LRUCache({ cacheSize: 8 });
        const var9 = new LRUCache({ cacheSize: 4 });
        let var10: InterfaceDefinition[] | null = null;

        (var3 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.field_1427;

        const method_7648 = () => {
            if (!var3!.method_536(Js5Archive.field_874)) {
                return;
            }
            var10 = new Array(
                (
                    var3!.method_537(Js5Archive.field_874) as ({ method_490: () => number } | { method_492: (arg0: number) => number }) & {
                        method_490: () => number;
                    }
                ).method_490()
            );
        };
        const var12: InterfaceList = this;
        this.method_1983 = () => {
            return var3;
        };
        this.method_1806 = (): number => {
            return var4;
        };
        this.method_1920 = () => {
            return var5;
        };
        this.method_2665 = () => {
            return var6;
        };
        this.method_2566 = () => {
            return var7;
        };
        this.method_2666 = (arg0: number, arg1: unknown) => {
            let var1 = undefined;
            const selector = arg0;
            if (selector === ComponentType.field_2121) {
                var1 = Layer;
            } else if (selector === ComponentType.field_781) {
                var1 = Line;
            } else if (selector === ComponentType.field_2125) {
                var1 = IfModel;
            } else if (selector === ComponentType.field_2122) {
                var1 = Rectangle;
            } else if (selector === ComponentType.field_2124) {
                var1 = Sprite;
            } else if (selector === ComponentType.field_2123) {
                var1 = Text;
            } else {
                throw new Error('1077 ' + arg0 + '1077 ' + arg1);
            }
            return var1;
        };
        this.method_2667 = (arg0?: number, arg1?: unknown) => {
            return undefined;
        };
        this.method_2668 = (arg0: number, arg1: boolean, arg2?: unknown) => {
            let var1: unknown = undefined;

            if (var10 === null) {
                method_7648();
            }
            if (var10 === null) {
                return null;
            }
            if (var10[arg0] === undefined) {
                if (var3!.method_541(Js5Archive.field_874, arg0, Priority.field_325)) {
                    const var2 = (
                        var3!.method_537(Js5Archive.field_874) as (
                            { method_490: () => number } | { method_492: (arg0: number) => number }
                        ) & {
                            method_492: (arg0: number) => number;
                        }
                    ).method_492(arg0);
                    const var3_2 = new Array<{ method_2412: (arg0: unknown[]) => void }>(var2);
                    const var4 = {};
                    const var5 = new Array<unknown[]>(var2);
                    for (let var6 = 0; var6 < var2; var6++) {
                        const var7 = var3!.getFile(Js5Archive.field_874, arg0, var6, Js5FetchPriority.COPY, Priority.field_325);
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
                            var1 = var7.method_315();
                        }
                        const var10_2 = var7.method_69();
                        const var11_2 = var12.method_2666(var9, var10_2);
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
                        const var13 = var12.method_2667(var9, var10_2);
                        if (var13 !== undefined) {
                            (var13 as (arg0: unknown) => void)(var12_2);
                        }
                        const var14 = (var12_2 as { getLayerID: () => number }).getLayerID();
                        if (var5[var14] === undefined) {
                            var5[var14] = new Array<unknown>(0);
                        }
                        var5[var14][var5[var14].length] = var12_2;
                        var3_2[var6] = var12_2 as { method_2412: (arg0: unknown[]) => void };
                    }
                    for (let var15 = 0; var15 < var2; var15++) {
                        if (var5[var15] !== undefined) {
                            var3_2[var15].method_2412(var5[var15]);
                        }
                    }
                    var10[arg0] = (
                        InterfaceDefinition as ((arg0: {
                            field_2128: number;
                            field_3098: { method_2412: (arg0: unknown[]) => void }[];
                            field_3099: boolean;
                            field_3100: unknown[];
                        }) => InterfaceDefinition) &
                            typeof InterfaceDefinition
                    )({
                        field_2128: arg0,
                        field_3098: var3_2,
                        field_3099: arg1,
                        field_3100: var5[-1]
                    });
                    return var10[arg0];
                } else {
                    return null;
                }
            } else {
                return var10[arg0];
            }
        };
        this.method_2503 = (arg0: number, arg1: number) => {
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
        this.method_2669 = (arg0: number, arg1: number) => {
            const var1_2 = var1(arg0);
            if (var1_2 === null) {
                return null;
            } else {
                const var2 = (var1_2 as { method_2414: () => unknown }).method_2414();
                if (var2 === null || arg1 >= (var2 as typeof var2 & { length: number }).length) {
                    return undefined;
                } else {
                    return (var2 as typeof var2 & (null | undefined)[])[arg1];
                }
            }
        };
        this.method_2670 = (arg0: number, arg1: unknown) => {
            if (var10![arg0] === undefined) {
                return;
            }
            var10![arg0].method_607(arg1);
            delete var10![arg0];
        };
        const var13 = var12.method_2668;
        var1 = var12.getStaticComponent;
        var2 = var12.method_2669;
    }
}
