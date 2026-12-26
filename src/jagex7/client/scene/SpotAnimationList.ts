import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { vec3 } from '../../glMatrix/vec3';
import { AnimationConstants } from '../../graphics/runetek7/animation/AnimationConstants';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SpotAnimation } from './entities/SpotAnimation';

// 789 obf: bootstrap.blp.a
// 789 obf: bootstrap.blp
export class SpotAnimationList {
    // 789 obf: bootstrap.blp.d
    static #field_6701: {
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._ckr
        sceneManager: { method_1785: () => { method_1786: () => unknown } };
        // 789 obf: bootstrap._ih
        field_1523: {
            method_1493: (
                arg0: number,
                arg1: unknown
            ) => { method_2845: () => boolean } | { method_2291: () => unknown } | { method_1223: () => unknown };
        };
    };

    // 789 obf: bootstrap.blp.h
    static readonly #field_6702 = new IndexedList();

    // 789 obf: bootstrap.blp.b
    static readonly #field_6703 = vec3.create();

    private constructor() {}

    // 789 obf: bootstrap.blp.i
    // 789 obf: bootstrap.blp._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._ckr
        sceneManager: { method_1785: () => { method_1786: () => unknown } };
        // 789 obf: bootstrap._ih
        field_1523: {
            method_1493: (
                arg0: number,
                arg1: unknown
            ) => { method_2845: () => boolean } | { method_2291: () => unknown } | { method_1223: () => unknown };
        };
    }): void {
        SpotAnimationList.#field_6701 = arg0;
    }

    // 789 obf: bootstrap.blp.f
    // 789 obf: bootstrap.blp._cav
    static method_1923(arg0?: unknown, arg1?: unknown): void {
        let var1 = SpotAnimationList.#field_6702.method_150();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_135: () => void }).method_135();
            var1 = SpotAnimationList.#field_6702.method_151();
        }
        SpotAnimationList.#field_6702.method_444();
    }

    // 789 obf: bootstrap.blp._it
    static mainDraw(): void {
        const var1 = SpotAnimationList.#field_6701.field_1482.method_1492();
        let var2 = SpotAnimationList.#field_6702.method_150();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_1537: (arg0: unknown) => void }).method_1537(var1);
            if ((var2 as typeof var2 & { method_1237: () => unknown }).method_1237()) {
                (var2 as typeof var2 & { method_135: () => void }).method_135();
                SpotAnimationList.#field_6702.remove();
            }
            var2 = SpotAnimationList.#field_6702.method_151();
        }
    }

    // 789 obf: bootstrap.blp.add
    static add(arg0: {
        // 789 obf: bootstrap._ezs
        entity: { method_1266: () => unknown; method_1748: (arg0: unknown, arg1: unknown) => void };
        // 789 obf: bootstrap._hl
        field_2694: number;
        // 789 obf: bootstrap._hn
        field_2701: number;
        // 789 obf: bootstrap._ho
        field_2706: unknown;
        // 789 obf: bootstrap._hq
        field_2702: number;
        // 789 obf: bootstrap._hpz
        field_2707: unknown;
        // 789 obf: bootstrap._hr
        field_717: unknown;
        // 789 obf: bootstrap.level
        level: unknown;
        // 789 obf: bootstrap._hs
        field_1528: unknown;
        // 789 obf: bootstrap.slotID
        slotID: unknown;
        // 789 obf: bootstrap._hk
        field_1481: {
            field_1482: { method_1492: () => unknown };
            sceneManager: { method_1785: () => { method_1786: unknown } };
            field_1523: {
                method_1493: (
                    arg0: number,
                    arg1: unknown
                ) => { method_2845: unknown } | { method_2291: unknown } | { method_1223: unknown };
            };
        };
        // 789 obf: bootstrap.parent
        parent: { method_1266: () => unknown; method_1748: (arg0: unknown, arg1: unknown) => void };
        // 789 obf: bootstrap._ctl
        world: { method_1786: () => unknown };
        // 789 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_2694 === undefined || arg0.field_2701 === undefined || arg0.field_2706 === undefined || arg0.field_2702 === undefined || arg0.field_2707 === undefined || arg0.field_717 === undefined || arg0.level === undefined || arg0.field_1528 === undefined || (arg0.entity !== null && arg0.slotID === undefined)) {
            throw new Error('921 ');
        }
        let var1: {
            // 789 obf: bootstrap._gtv
            method_437: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = SpotAnimationList.#field_6701.sceneManager.method_1785();
        if (arg0.entity === null) {
            if (var3 !== null) {
                var1 = var3.method_1786() as {
                    // 789 obf: bootstrap._gtv
                    method_437: (arg0: GraphNode) => void;
                } | null;
            }
        } else {
            var1 = arg0.entity.method_1266() as {
                // 789 obf: bootstrap._gtv
                method_437: (arg0: GraphNode) => void;
            } | null;
        }
        var1!.method_437(var2);
        arg0.field_1481 = SpotAnimationList.#field_6701;
        arg0.parent = arg0.entity;
        arg0.world = var3;
        arg0.node = var2;
        const var4 = (SpotAnimation as ((arg0_2: typeof arg0) => {}) & typeof SpotAnimation)(arg0);
        var2.method_1951(var4);
        if (arg0.entity === null) {
            SpotAnimationList.#field_6702.method_519(var4);
        } else {
            arg0.entity.method_1748(var4, arg0.slotID);
        }
    }

    // 789 obf: bootstrap.blp._mhq
    static method_3589(arg0: {
        // 789 obf: bootstrap._ezs
        entity: {
            method_1747: (arg0: unknown) => {
                method_3567: () => number;
                method_1805: () => number;
                method_3570: () => { method_1223: unknown };
                method_135: () => void;
            };
            method_1748: (arg0: number | undefined, arg1: unknown) => void;
            method_1266: () => unknown;
        };
        // 789 obf: bootstrap._hl
        field_2694: number;
        // 789 obf: bootstrap._hn
        field_2701: number;
        // 789 obf: bootstrap._ho
        field_2706: unknown;
        // 789 obf: bootstrap._hq
        field_2702: number;
        // 789 obf: bootstrap._hpz
        field_2707: unknown;
        // 789 obf: bootstrap._hr
        field_717: unknown;
        // 789 obf: bootstrap.level
        level: unknown;
        // 789 obf: bootstrap._hs
        field_1528: unknown;
        // 789 obf: bootstrap.slotID
        slotID: unknown;
        // 789 obf: bootstrap._hk
        field_1481: {
            field_1482: { method_1492: () => unknown };
            sceneManager: { method_1785: () => { method_1786: unknown } };
            field_1523: {
                method_1493: (
                    arg0: number,
                    arg1: unknown
                ) => { method_2845: unknown } | { method_2291: unknown } | { method_1223: unknown };
            };
        };
        // 789 obf: bootstrap.parent
        parent: { method_1266: () => unknown; method_1748: (arg0: unknown, arg1: unknown) => void };
        // 789 obf: bootstrap._ctl
        world: { method_1786: () => unknown };
        // 789 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_2694 === undefined || arg0.field_2701 === undefined || arg0.field_2706 === undefined || arg0.field_2702 === undefined || arg0.field_2707 === undefined || arg0.field_717 === undefined || arg0.level === undefined || arg0.field_1528 === undefined || arg0.slotID === undefined) {
            throw new Error('922 ');
        }
        let var1 = true;
        const var2 = arg0.entity.method_1747(arg0.slotID);
        if (var2 !== undefined && arg0.field_2694 !== -1) {
            if (var2.method_3567() === arg0.field_2694) {
                const var3 = SpotAnimationList.#field_6701.field_1523.method_1493(Js5ConfigGroup_.field_493.field_480, arg0.field_2694);
                if (var3 !== null && (var3 as typeof var3 & { method_2845: () => unknown }).method_2845()) {
                    if (var2.method_1805() === AnimationConstants.field_647 || var2.method_1805() === AnimationConstants.field_649) {
                        var1 = false;
                    }
                }
            } else {
                const var4 = SpotAnimationList.#field_6701.field_1523.method_1493(Js5ConfigGroup_.field_493.field_480, arg0.field_2694);
                if (var4 !== null) {
                    const var5 = SpotAnimationList.#field_6701.field_1523.method_1493(
                        Js5ConfigGroup_.field_492.field_480,
                        (var4 as typeof var4 & { method_2291: () => unknown }).method_2291()
                    );
                    const var6 = var2.method_3570();
                    if (var5 !== null && var6 !== null) {
                        if ((var6.method_1223 as () => number)() > ((var5 as typeof var5 & { method_1223: () => number }).method_1223() as number)) {
                            var1 = false;
                        }
                    }
                }
            }
        }
        if (var1) {
            if (var2 !== undefined) {
                var2.method_135();
                arg0.entity.method_1748(undefined, arg0.slotID);
            }
            if (arg0.field_2694 !== -1) {
                (method_5218 as ((arg0_2: typeof arg0) => void) & typeof method_5218)(arg0);
            }
        }
    }

    // 789 obf: bootstrap.blp._mhr
    static method_1828(
        arg0: number,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: {
            // 789 obf: bootstrap._fsv
            method_1393: () => unknown;

            // 789 obf: bootstrap._vlk
            method_1747: (arg0: unknown) => {
                method_3567: () => number;
                method_1805: () => number;
                method_3570: () => { method_1223: () => unknown };
                method_135: () => void;
            };

            // 789 obf: bootstrap._vll
            method_1748: (arg0: number | undefined, arg1: unknown) => void;

            // 789 obf: bootstrap._fsp
            method_1266: () => unknown;
        },
        arg7: unknown,
        arg8: unknown
    ): void {
        (
            method_5219 as ((arg0: {
                field_2694: number;
                field_1528: unknown;
                field_2701: number;
                field_2702: number;
                field_2706: unknown;
                level: unknown;
                field_717: unknown;
                field_2707: unknown;
                entity: {
                    // 789 obf: bootstrap._fsv
                    method_1393: () => unknown;

                    // 789 obf: bootstrap._vlk
                    method_1747: (arg0: unknown) => {
                        method_3567: () => number;
                        method_1805: () => number;
                        method_3570: () => { method_1223: () => unknown };
                        method_135: () => void;
                    };

                    // 789 obf: bootstrap._vll
                    method_1748: (arg0: number | undefined, arg1: unknown) => void;

                    // 789 obf: bootstrap._fsp
                    method_1266: () => unknown;
                };
                slotID: unknown;
                field_1545: unknown;
            }) => void) &
                typeof method_5219
        )({
            field_2694: arg0,
            field_1528: arg2,
            field_2701: 0,
            field_2702: 0,
            field_2706: arg1,
            level: arg6.method_1393(),
            field_717: arg3,
            field_2707: arg5,
            entity: arg6,
            slotID: arg7,
            field_1545: arg8
        });
    }

    // 789 obf: bootstrap.blp._mht
    static method_3932(arg0: number, arg1: number): {} | null {
        let var1 = SpotAnimationList.#field_6702.method_150();
        while (var1 !== undefined) {
            if ((var1 as typeof var1 & { method_3568: () => unknown }).method_3568()) {
                (var1 as typeof var1 & { method_1266: () => { method_422: (arg0: Float32Array<ArrayBufferLike>) => void } })
                    .method_1266()
                    .method_422(SpotAnimationList.#field_6703);
                if (SpotAnimationList.#field_6703[0] === arg0 && SpotAnimationList.#field_6703[2] === arg1) {
                    return var1;
                }
            }
            var1 = SpotAnimationList.#field_6702.method_151();
        }
        return null;
    }

    // 789 obf: bootstrap.blp._mhv
    static method_2307(arg0: number, arg1: number): void {
        const var1 = method_5220(arg0, arg1);
        if (var1 !== null) {
            (var1 as { method_135: () => void }).method_135();
            SpotAnimationList.#field_6702.remove();
        }
    }
}

// 789 obf: bootstrap.blp.g
const method_5218 = SpotAnimationList.add;

// 789 obf: bootstrap.blp.e
const method_5219 = SpotAnimationList.method_3589;

// 789 obf: bootstrap.blp.c
const method_5220 = SpotAnimationList.method_3932;
