import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { vec3 } from '../../glMatrix/vec3';
import { AnimationConstants } from '../../graphics/runetek7/animation/AnimationConstants';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SpotAnimation } from './entities/SpotAnimation';

// 854 obf: bootstrap.bhl.d
// 854 obf: bootstrap.bhl
export class SpotAnimationList {
    // 854 obf: bootstrap.bhl.g
    static #field_6834: {
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._clo
        sceneManager: { method_2308: () => { method_2193: () => unknown } };
        // 854 obf: bootstrap._iv
        field_1662: {
            method_1522: (
                arg0: number,
                arg1: unknown
            ) => { method_2433: () => boolean } | { method_1805: () => unknown } | { method_976: () => unknown };
        };
    };

    // 854 obf: bootstrap.bhl.j
    static readonly #field_6835 = new IndexedList();

    // 854 obf: bootstrap.bhl.e
    static readonly #field_6836 = vec3.create();

    private constructor() {}

    // 854 obf: bootstrap.bhl.a
    // 854 obf: bootstrap.bhl._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._clo
        sceneManager: { method_2308: () => { method_2193: () => unknown } };
        // 854 obf: bootstrap._iv
        field_1662: {
            method_1522: (
                arg0: number,
                arg1: unknown
            ) => { method_2433: () => boolean } | { method_1805: () => unknown } | { method_976: () => unknown };
        };
    }): void {
        SpotAnimationList.#field_6834 = arg0;
    }

    // 854 obf: bootstrap.bhl.h
    // 854 obf: bootstrap.bhl._cau
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        let var1 = SpotAnimationList.#field_6835.method_517();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_302: () => void }).method_302();
            var1 = SpotAnimationList.#field_6835.method_518();
        }
        SpotAnimationList.#field_6835.method_64();
    }

    // 854 obf: bootstrap.bhl._jg
    static mainDraw(): void {
        const var1 = SpotAnimationList.#field_6834.field_2329.method_2107();
        let var2 = SpotAnimationList.#field_6835.method_517();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_1616: (arg0: unknown) => void }).method_1616(var1);
            if ((var2 as typeof var2 & { method_789: () => unknown }).method_789()) {
                (var2 as typeof var2 & { method_302: () => void }).method_302();
                SpotAnimationList.#field_6835.remove();
            }
            var2 = SpotAnimationList.#field_6835.method_518();
        }
    }

    // 854 obf: bootstrap.bhl.add
    static add(arg0: {
        // 854 obf: bootstrap._fau
        entity: { method_1079: () => unknown; method_3838: (arg0: unknown, arg1: unknown) => void };
        // 854 obf: bootstrap._hr
        field_2814: number;
        // 854 obf: bootstrap._ht
        field_2821: number;
        // 854 obf: bootstrap._hv
        field_2827: unknown;
        // 854 obf: bootstrap._hw
        field_2822: number;
        // 854 obf: bootstrap._hyc
        field_2828: unknown;
        // 854 obf: bootstrap._hy
        field_51: unknown;
        // 854 obf: bootstrap.level
        level: unknown;
        // 854 obf: bootstrap._ia
        field_1655: unknown;
        // 854 obf: bootstrap.slotID
        slotID: unknown;
        // 854 obf: bootstrap._hq
        field_2833: {
            field_2329: { method_2107: () => unknown };
            sceneManager: { method_2308: () => { method_2193: unknown } };
            field_1662: {
                method_1522: (arg0: number, arg1: unknown) => { method_2433: unknown } | { method_1805: unknown } | { method_976: unknown };
            };
        };
        // 854 obf: bootstrap.parent
        parent: { method_1079: () => unknown; method_3838: (arg0: unknown, arg1: unknown) => void };
        // 854 obf: bootstrap._cku
        world: { method_2193: () => unknown };
        // 854 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_2814 === undefined || arg0.field_2821 === undefined || arg0.field_2827 === undefined || arg0.field_2822 === undefined || arg0.field_2828 === undefined || arg0.field_51 === undefined || arg0.level === undefined || arg0.field_1655 === undefined || (arg0.entity !== null && arg0.slotID === undefined)) {
            throw new Error('1490 ');
        }
        let var1: {
            // 854 obf: bootstrap._gyg
            method_854: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = SpotAnimationList.#field_6834.sceneManager.method_2308();
        if (arg0.entity === null) {
            if (var3 !== null) {
                var1 = var3.method_2193() as {
                    // 854 obf: bootstrap._gyg
                    method_854: (arg0: GraphNode) => void;
                } | null;
            }
        } else {
            var1 = arg0.entity.method_1079() as {
                // 854 obf: bootstrap._gyg
                method_854: (arg0: GraphNode) => void;
            } | null;
        }
        var1!.method_854(var2);
        arg0.field_2833 = SpotAnimationList.#field_6834;
        arg0.parent = arg0.entity;
        arg0.world = var3;
        arg0.node = var2;
        const var4 = (SpotAnimation as ((arg0_2: typeof arg0) => {}) & typeof SpotAnimation)(arg0);
        var2.method_1761(var4);
        if (arg0.entity === null) {
            SpotAnimationList.#field_6835.method_842(var4);
        } else {
            arg0.entity.method_3838(var4, arg0.slotID);
        }
    }

    // 854 obf: bootstrap.bhl._mrp
    static method_3966(arg0: {
        // 854 obf: bootstrap._fau
        entity: {
            method_3837: (arg0: unknown) => {
                method_3220: () => number;
                method_3224: () => number;
                method_3223: () => { method_976: unknown };
                method_302: () => void;
            };
            method_3838: (arg0: number | undefined, arg1: unknown) => void;
            method_1079: () => unknown;
        };
        // 854 obf: bootstrap._hr
        field_2814: number;
        // 854 obf: bootstrap._ht
        field_2821: number;
        // 854 obf: bootstrap._hv
        field_2827: unknown;
        // 854 obf: bootstrap._hw
        field_2822: number;
        // 854 obf: bootstrap._hyc
        field_2828: unknown;
        // 854 obf: bootstrap._hy
        field_51: unknown;
        // 854 obf: bootstrap.level
        level: unknown;
        // 854 obf: bootstrap._ia
        field_1655: unknown;
        // 854 obf: bootstrap.slotID
        slotID: unknown;
        // 854 obf: bootstrap._hq
        field_2833: {
            field_2329: { method_2107: () => unknown };
            sceneManager: { method_2308: () => { method_2193: unknown } };
            field_1662: {
                method_1522: (arg0: number, arg1: unknown) => { method_2433: unknown } | { method_1805: unknown } | { method_976: unknown };
            };
        };
        // 854 obf: bootstrap.parent
        parent: { method_1079: () => unknown; method_3838: (arg0: unknown, arg1: unknown) => void };
        // 854 obf: bootstrap._cku
        world: { method_2193: () => unknown };
        // 854 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_2814 === undefined || arg0.field_2821 === undefined || arg0.field_2827 === undefined || arg0.field_2822 === undefined || arg0.field_2828 === undefined || arg0.field_51 === undefined || arg0.level === undefined || arg0.field_1655 === undefined || arg0.slotID === undefined) {
            throw new Error('1491 ');
        }
        let var1 = true;
        const var2 = arg0.entity.method_3837(arg0.slotID);
        if (var2 !== undefined && arg0.field_2814 !== -1) {
            if (var2.method_3220() === arg0.field_2814) {
                const var3 = SpotAnimationList.#field_6834.field_1662.method_1522(Js5ConfigGroup_.field_600.field_587, arg0.field_2814);
                if (var3 !== null && (var3 as typeof var3 & { method_2433: () => unknown }).method_2433()) {
                    if (var2.method_3224() === AnimationConstants.field_356 || var2.method_3224() === AnimationConstants.field_358) {
                        var1 = false;
                    }
                }
            } else {
                const var4 = SpotAnimationList.#field_6834.field_1662.method_1522(Js5ConfigGroup_.field_600.field_587, arg0.field_2814);
                if (var4 !== null) {
                    const var5 = SpotAnimationList.#field_6834.field_1662.method_1522(
                        Js5ConfigGroup_.field_599.field_587,
                        (var4 as typeof var4 & { method_1805: () => unknown }).method_1805()
                    );
                    const var6 = var2.method_3223();
                    if (var5 !== null && var6 !== null) {
                        if ((var6.method_976 as () => number)() > ((var5 as typeof var5 & { method_976: () => number }).method_976() as number)) {
                            var1 = false;
                        }
                    }
                }
            }
        }
        if (var1) {
            if (var2 !== undefined) {
                var2.method_302();
                arg0.entity.method_3838(undefined, arg0.slotID);
            }
            if (arg0.field_2814 !== -1) {
                (method_5295 as ((arg0_2: typeof arg0) => void) & typeof method_5295)(arg0);
            }
        }
    }

    // 854 obf: bootstrap.bhl._mrq
    static method_3890(
        arg0: number,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: {
            // 854 obf: bootstrap._fuk
            method_1446: () => unknown;

            // 854 obf: bootstrap._wom
            method_3837: (arg0: unknown) => {
                method_3220: () => number;
                method_3224: () => number;
                method_3223: () => { method_976: () => unknown };
                method_302: () => void;
            };

            // 854 obf: bootstrap._won
            method_3838: (arg0: number | undefined, arg1: unknown) => void;

            // 854 obf: bootstrap._fue
            method_1079: () => unknown;
        },
        arg7: unknown,
        arg8: unknown
    ): void {
        (
            method_5296 as ((arg0: {
                field_2814: number;
                field_1655: unknown;
                field_2821: number;
                field_2822: number;
                field_2827: unknown;
                level: unknown;
                field_51: unknown;
                field_2828: unknown;
                entity: {
                    // 854 obf: bootstrap._fuk
                    method_1446: () => unknown;

                    // 854 obf: bootstrap._wom
                    method_3837: (arg0: unknown) => {
                        method_3220: () => number;
                        method_3224: () => number;
                        method_3223: () => { method_976: () => unknown };
                        method_302: () => void;
                    };

                    // 854 obf: bootstrap._won
                    method_3838: (arg0: number | undefined, arg1: unknown) => void;

                    // 854 obf: bootstrap._fue
                    method_1079: () => unknown;
                };
                slotID: unknown;
                field_1663: unknown;
            }) => void) &
                typeof method_5296
        )({
            field_2814: arg0,
            field_1655: arg2,
            field_2821: 0,
            field_2822: 0,
            field_2827: arg1,
            level: arg6.method_1446(),
            field_51: arg3,
            field_2828: arg5,
            entity: arg6,
            slotID: arg7,
            field_1663: arg8
        });
    }

    // 854 obf: bootstrap.bhl._mrr
    static method_3975(arg0: number, arg1: number): {} | null {
        let var1 = SpotAnimationList.#field_6835.method_517();
        while (var1 !== undefined) {
            if ((var1 as typeof var1 & { method_3221: () => unknown }).method_3221()) {
                (var1 as typeof var1 & { method_1079: () => { method_48: (arg0: Float32Array<ArrayBufferLike>) => void } })
                    .method_1079()
                    .method_48(SpotAnimationList.#field_6836);
                if (SpotAnimationList.#field_6836[0] === arg0 && SpotAnimationList.#field_6836[2] === arg1) {
                    return var1;
                }
            }
            var1 = SpotAnimationList.#field_6835.method_518();
        }
        return null;
    }

    // 854 obf: bootstrap.bhl._mrs
    static method_2310(arg0: number, arg1: number): void {
        const var1 = method_5297(arg0, arg1);
        if (var1 !== null) {
            (var1 as { method_302: () => void }).method_302();
            SpotAnimationList.#field_6835.remove();
        }
    }
}

// 854 obf: bootstrap.bhl.i
const method_5295 = SpotAnimationList.add;

// 854 obf: bootstrap.bhl.c
const method_5296 = SpotAnimationList.method_3966;

// 854 obf: bootstrap.bhl.b
const method_5297 = SpotAnimationList.method_3975;
