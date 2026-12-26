import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { vec3 } from '../../glMatrix/vec3';
import { AnimationConstants } from '../../graphics/runetek7/animation/AnimationConstants';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SpotAnimation } from './entities/SpotAnimation';

// 855 obf: bootstrap.bag.d
// 855 obf: bootstrap.bag
export class SpotAnimationList {
    // 855 obf: bootstrap.bag.h
    static #field_6950: {
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._ckv
        sceneManager: { method_1323: () => { method_2376: () => unknown } };
        // 855 obf: bootstrap._il
        field_1634: {
            method_1317: (
                arg0: number,
                arg1: unknown
            ) => { method_3883: () => boolean } | { method_2608: () => unknown } | { method_235: () => unknown };
        };
    };

    // 855 obf: bootstrap.bag.j
    static readonly #field_6951 = new IndexedList();

    // 855 obf: bootstrap.bag.e
    static readonly #field_6952 = vec3.create();

    private constructor() {}

    // 855 obf: bootstrap.bag.b
    // 855 obf: bootstrap.bag._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._ckv
        sceneManager: { method_1323: () => { method_2376: () => unknown } };
        // 855 obf: bootstrap._il
        field_1634: {
            method_1317: (
                arg0: number,
                arg1: unknown
            ) => { method_3883: () => boolean } | { method_2608: () => unknown } | { method_235: () => unknown };
        };
    }): void {
        SpotAnimationList.#field_6950 = arg0;
    }

    // 855 obf: bootstrap.bag.g
    // 855 obf: bootstrap.bag._cag
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        let var1 = SpotAnimationList.#field_6951.getFirst();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_93: () => void }).method_93();
            var1 = SpotAnimationList.#field_6951.getNext();
        }
        SpotAnimationList.#field_6951.method_380();
    }

    // 855 obf: bootstrap.bag._iu
    static mainDraw(): void {
        const var1 = SpotAnimationList.#field_6950.field_1322.method_2287();
        let var2 = SpotAnimationList.#field_6951.getFirst();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_1712: (arg0: unknown) => void }).method_1712(var1);
            if ((var2 as typeof var2 & { method_1053: () => unknown }).method_1053()) {
                (var2 as typeof var2 & { method_93: () => void }).method_93();
                SpotAnimationList.#field_6951.remove();
            }
            var2 = SpotAnimationList.#field_6951.getNext();
        }
    }

    // 855 obf: bootstrap.bag.add
    static add(arg0: {
        // 855 obf: bootstrap._ezx
        entity: { method_1336: () => unknown; method_3014: (arg0: unknown, arg1: unknown) => void };
        // 855 obf: bootstrap._hp
        field_3338: number;
        // 855 obf: bootstrap._hq
        field_3345: number;
        // 855 obf: bootstrap._hr
        field_3350: unknown;
        // 855 obf: bootstrap._hs
        field_3346: number;
        // 855 obf: bootstrap._hyj
        field_3351: unknown;
        // 855 obf: bootstrap._ht
        field_1002: unknown;
        // 855 obf: bootstrap.level
        level: unknown;
        // 855 obf: bootstrap._hv
        field_1811: unknown;
        // 855 obf: bootstrap.slotID
        slotID: unknown;
        // 855 obf: bootstrap._hn
        field_3189: {
            field_1322: { method_2287: () => unknown };
            sceneManager: { method_1323: () => { method_2376: unknown } };
            field_1634: {
                method_1317: (arg0: number, arg1: unknown) => { method_3883: unknown } | { method_2608: unknown } | { method_235: unknown };
            };
        };
        // 855 obf: bootstrap.parent
        parent: { method_1336: () => unknown; method_3014: (arg0: unknown, arg1: unknown) => void };
        // 855 obf: bootstrap._ckf
        world: { method_2376: () => unknown };
        // 855 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_3338 === undefined || arg0.field_3345 === undefined || arg0.field_3350 === undefined || arg0.field_3346 === undefined || arg0.field_3351 === undefined || arg0.field_1002 === undefined || arg0.level === undefined || arg0.field_1811 === undefined || (arg0.entity !== null && arg0.slotID === undefined)) {
            throw new Error('1281 ');
        }
        let var1: {
            // 855 obf: bootstrap._gyl
            method_1022: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = SpotAnimationList.#field_6950.sceneManager.method_1323();
        if (arg0.entity === null) {
            if (var3 !== null) {
                var1 = var3.method_2376() as {
                    // 855 obf: bootstrap._gyl
                    method_1022: (arg0: GraphNode) => void;
                } | null;
            }
        } else {
            var1 = arg0.entity.method_1336() as {
                // 855 obf: bootstrap._gyl
                method_1022: (arg0: GraphNode) => void;
            } | null;
        }
        var1!.method_1022(var2);
        arg0.field_3189 = SpotAnimationList.#field_6950;
        arg0.parent = arg0.entity;
        arg0.world = var3;
        arg0.node = var2;
        const var4 = (SpotAnimation as ((arg0_2: typeof arg0) => {}) & typeof SpotAnimation)(arg0);
        var2.method_2190(var4);
        if (arg0.entity === null) {
            SpotAnimationList.#field_6951.method_872(var4);
        } else {
            arg0.entity.method_3014(var4, arg0.slotID);
        }
    }

    // 855 obf: bootstrap.bag._mrs
    static method_3163(arg0: {
        // 855 obf: bootstrap._ezx
        entity: {
            method_3013: (arg0: unknown) => {
                method_3961: () => number;
                method_3052: () => number;
                method_3964: () => { method_235: unknown };
                method_93: () => void;
            };
            method_3014: (arg0: number | undefined, arg1: unknown) => void;
            method_1336: () => unknown;
        };
        // 855 obf: bootstrap._hp
        field_3338: number;
        // 855 obf: bootstrap._hq
        field_3345: number;
        // 855 obf: bootstrap._hr
        field_3350: unknown;
        // 855 obf: bootstrap._hs
        field_3346: number;
        // 855 obf: bootstrap._hyj
        field_3351: unknown;
        // 855 obf: bootstrap._ht
        field_1002: unknown;
        // 855 obf: bootstrap.level
        level: unknown;
        // 855 obf: bootstrap._hv
        field_1811: unknown;
        // 855 obf: bootstrap.slotID
        slotID: unknown;
        // 855 obf: bootstrap._hn
        field_3189: {
            field_1322: { method_2287: () => unknown };
            sceneManager: { method_1323: () => { method_2376: unknown } };
            field_1634: {
                method_1317: (arg0: number, arg1: unknown) => { method_3883: unknown } | { method_2608: unknown } | { method_235: unknown };
            };
        };
        // 855 obf: bootstrap.parent
        parent: { method_1336: () => unknown; method_3014: (arg0: unknown, arg1: unknown) => void };
        // 855 obf: bootstrap._ckf
        world: { method_2376: () => unknown };
        // 855 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_3338 === undefined || arg0.field_3345 === undefined || arg0.field_3350 === undefined || arg0.field_3346 === undefined || arg0.field_3351 === undefined || arg0.field_1002 === undefined || arg0.level === undefined || arg0.field_1811 === undefined || arg0.slotID === undefined) {
            throw new Error('1282 ');
        }
        let var1 = true;
        const var2 = arg0.entity.method_3013(arg0.slotID);
        if (var2 !== undefined && arg0.field_3338 !== -1) {
            if (var2.method_3961() === arg0.field_3338) {
                const var3 = SpotAnimationList.#field_6950.field_1634.method_1317(Js5ConfigGroup_.field_343.field_330, arg0.field_3338);
                if (var3 !== null && (var3 as typeof var3 & { method_3883: () => unknown }).method_3883()) {
                    if (var2.method_3052() === AnimationConstants.field_679 || var2.method_3052() === AnimationConstants.field_681) {
                        var1 = false;
                    }
                }
            } else {
                const var4 = SpotAnimationList.#field_6950.field_1634.method_1317(Js5ConfigGroup_.field_343.field_330, arg0.field_3338);
                if (var4 !== null) {
                    const var5 = SpotAnimationList.#field_6950.field_1634.method_1317(
                        Js5ConfigGroup_.field_342.field_330,
                        (var4 as typeof var4 & { method_2608: () => unknown }).method_2608()
                    );
                    const var6 = var2.method_3964();
                    if (var5 !== null && var6 !== null) {
                        if ((var6.method_235 as () => number)() > ((var5 as typeof var5 & { method_235: () => number }).method_235() as number)) {
                            var1 = false;
                        }
                    }
                }
            }
        }
        if (var1) {
            if (var2 !== undefined) {
                var2.method_93();
                arg0.entity.method_3014(undefined, arg0.slotID);
            }
            if (arg0.field_3338 !== -1) {
                (method_5379 as ((arg0_2: typeof arg0) => void) & typeof method_5379)(arg0);
            }
        }
    }

    // 855 obf: bootstrap.bag._mru
    static method_3085(
        arg0: number,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: {
            // 855 obf: bootstrap._ful
            method_1151: () => unknown;

            // 855 obf: bootstrap._woa
            method_3013: (arg0: unknown) => {
                method_3961: () => number;
                method_3052: () => number;
                method_3964: () => { method_235: () => unknown };
                method_93: () => void;
            };

            // 855 obf: bootstrap._woc
            method_3014: (arg0: number | undefined, arg1: unknown) => void;

            // 855 obf: bootstrap._fue
            method_1336: () => unknown;
        },
        arg7: unknown,
        arg8: unknown
    ): void {
        (
            method_5380 as ((arg0: {
                field_3338: number;
                field_1811: unknown;
                field_3345: number;
                field_3346: number;
                field_3350: unknown;
                level: unknown;
                field_1002: unknown;
                field_3351: unknown;
                entity: {
                    // 855 obf: bootstrap._ful
                    method_1151: () => unknown;

                    // 855 obf: bootstrap._woa
                    method_3013: (arg0: unknown) => {
                        method_3961: () => number;
                        method_3052: () => number;
                        method_3964: () => { method_235: () => unknown };
                        method_93: () => void;
                    };

                    // 855 obf: bootstrap._woc
                    method_3014: (arg0: number | undefined, arg1: unknown) => void;

                    // 855 obf: bootstrap._fue
                    method_1336: () => unknown;
                };
                slotID: unknown;
                field_1958: unknown;
            }) => void) &
                typeof method_5380
        )({
            field_3338: arg0,
            field_1811: arg2,
            field_3345: 0,
            field_3346: 0,
            field_3350: arg1,
            level: arg6.method_1151(),
            field_1002: arg3,
            field_3351: arg5,
            entity: arg6,
            slotID: arg7,
            field_1958: arg8
        });
    }

    // 855 obf: bootstrap.bag._mrw
    static method_4006(arg0: number, arg1: number): {} | null {
        let var1 = SpotAnimationList.#field_6951.getFirst();
        while (var1 !== undefined) {
            if ((var1 as typeof var1 & { method_3962: () => unknown }).method_3962()) {
                (var1 as typeof var1 & { method_1336: () => { method_343: (arg0: Float32Array<ArrayBufferLike>) => void } })
                    .method_1336()
                    .method_343(SpotAnimationList.#field_6952);
                if (SpotAnimationList.#field_6952[0] === arg0 && SpotAnimationList.#field_6952[2] === arg1) {
                    return var1;
                }
            }
            var1 = SpotAnimationList.#field_6951.getNext();
        }
        return null;
    }

    // 855 obf: bootstrap.bag._mrx
    static method_3162(arg0: number, arg1: number): void {
        const var1 = method_5381(arg0, arg1);
        if (var1 !== null) {
            (var1 as { method_93: () => void }).method_93();
            SpotAnimationList.#field_6951.remove();
        }
    }
}

// 855 obf: bootstrap.bag.i
const method_5379 = SpotAnimationList.add;

// 855 obf: bootstrap.bag.c
const method_5380 = SpotAnimationList.method_3163;

// 855 obf: bootstrap.bag.a
const method_5381 = SpotAnimationList.method_4006;
