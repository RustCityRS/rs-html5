import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { vec3 } from '../../glMatrix/vec3';
import { AnimationConstants } from '../../graphics/runetek7/animation/AnimationConstants';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SpotAnimation } from './entities/SpotAnimation';

// 780 obf: bootstrap.bsk.d
// 780 obf: bootstrap.bsk
export class SpotAnimationList {
    // 780 obf: bootstrap.bsk.a
    static #field_5881: {
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._ckk
        sceneManager: { method_1518: () => { method_1548: () => unknown } };
        // 780 obf: bootstrap._ib
        field_1427: {
            method_1446: (
                arg0: number,
                arg1: unknown
            ) => { method_2076: () => boolean } | { method_1484: () => unknown } | { method_1142: () => unknown };
        };
    };

    // 780 obf: bootstrap.bsk.h
    static readonly #field_5882 = new IndexedList();

    // 780 obf: bootstrap.bsk.f
    static readonly #field_5883 = vec3.create();

    private constructor() {}

    // 780 obf: bootstrap.bsk.i
    // 780 obf: bootstrap.bsk._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._ckk
        sceneManager: { method_1518: () => { method_1548: () => unknown } };
        // 780 obf: bootstrap._ib
        field_1427: {
            method_1446: (
                arg0: number,
                arg1: unknown
            ) => { method_2076: () => boolean } | { method_1484: () => unknown } | { method_1142: () => unknown };
        };
    }): void {
        SpotAnimationList.#field_5881 = arg0;
    }

    // 780 obf: bootstrap.bsk.b
    // 780 obf: bootstrap.bsk._can
    static method_1549(arg0?: unknown, arg1?: unknown): void {
        let var1 = SpotAnimationList.#field_5882.method_382();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_607: () => void }).method_607();
            var1 = SpotAnimationList.#field_5882.method_383();
        }
        SpotAnimationList.#field_5882.method_179();
    }

    // 780 obf: bootstrap.bsk._ij
    static mainDraw(): void {
        const var1 = SpotAnimationList.#field_5881.field_1459.method_1480();
        let var2 = SpotAnimationList.#field_5882.method_382();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_1470: (arg0: unknown) => void }).method_1470(var1);
            if ((var2 as typeof var2 & { method_1139: () => unknown }).method_1139()) {
                (var2 as typeof var2 & { method_607: () => void }).method_607();
                SpotAnimationList.#field_5882.remove();
            }
            var2 = SpotAnimationList.#field_5882.method_383();
        }
    }

    // 780 obf: bootstrap.bsk.add
    static add(arg0: {
        // 780 obf: bootstrap._eyc
        entity: { method_1100: () => unknown; method_3017: (arg0: unknown, arg1: unknown) => void };
        // 780 obf: bootstrap._he
        field_1462: number;
        // 780 obf: bootstrap._hf
        field_1469: number;
        // 780 obf: bootstrap._hh
        field_1695: unknown;
        // 780 obf: bootstrap._hj
        field_1470: number;
        // 780 obf: bootstrap._hoc
        field_1696: unknown;
        // 780 obf: bootstrap._hk
        field_1127: unknown;
        // 780 obf: bootstrap.level
        level: unknown;
        // 780 obf: bootstrap._hm
        field_1420: unknown;
        // 780 obf: bootstrap.slotID
        slotID: unknown;
        // 780 obf: bootstrap._hd
        field_1457: {
            field_1459: { method_1480: () => unknown };
            sceneManager: { method_1518: () => { method_1548: unknown } };
            field_1427: {
                method_1446: (
                    arg0: number,
                    arg1: unknown
                ) => { method_2076: unknown } | { method_1484: unknown } | { method_1142: unknown };
            };
        };
        // 780 obf: bootstrap.parent
        parent: { method_1100: () => unknown; method_3017: (arg0: unknown, arg1: unknown) => void };
        // 780 obf: bootstrap._csx
        world: { method_1548: () => unknown };
        // 780 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_1462 === undefined || arg0.field_1469 === undefined || arg0.field_1695 === undefined || arg0.field_1470 === undefined || arg0.field_1696 === undefined || arg0.field_1127 === undefined || arg0.level === undefined || arg0.field_1420 === undefined || (arg0.entity !== null && arg0.slotID === undefined)) {
            throw new Error('1106 ');
        }
        let var1: {
            // 780 obf: bootstrap._grs
            method_1092: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = SpotAnimationList.#field_5881.sceneManager.method_1518();
        if (arg0.entity === null) {
            if (var3 !== null) {
                var1 = var3.method_1548() as {
                    // 780 obf: bootstrap._grs
                    method_1092: (arg0: GraphNode) => void;
                } | null;
            }
        } else {
            var1 = arg0.entity.method_1100() as {
                // 780 obf: bootstrap._grs
                method_1092: (arg0: GraphNode) => void;
            } | null;
        }
        var1!.method_1092(var2);
        arg0.field_1457 = SpotAnimationList.#field_5881;
        arg0.parent = arg0.entity;
        arg0.world = var3;
        arg0.node = var2;
        const var4 = (SpotAnimation as ((arg0_2: typeof arg0) => {}) & typeof SpotAnimation)(arg0);
        var2.method_1537(var4);
        if (arg0.entity === null) {
            SpotAnimationList.#field_5882.method_473(var4);
        } else {
            arg0.entity.method_3017(var4, arg0.slotID);
        }
    }

    // 780 obf: bootstrap.bsk._mdl
    static method_3205(arg0: {
        // 780 obf: bootstrap._eyc
        entity: {
            method_3016: (arg0: unknown) => {
                method_3201: () => number;
                method_1801: () => number;
                method_3204: () => { method_1142: unknown };
                method_607: () => void;
            };
            method_3017: (arg0: number | undefined, arg1: unknown) => void;
            method_1100: () => unknown;
        };
        // 780 obf: bootstrap._he
        field_1462: number;
        // 780 obf: bootstrap._hf
        field_1469: number;
        // 780 obf: bootstrap._hh
        field_1695: unknown;
        // 780 obf: bootstrap._hj
        field_1470: number;
        // 780 obf: bootstrap._hoc
        field_1696: unknown;
        // 780 obf: bootstrap._hk
        field_1127: unknown;
        // 780 obf: bootstrap.level
        level: unknown;
        // 780 obf: bootstrap._hm
        field_1420: unknown;
        // 780 obf: bootstrap.slotID
        slotID: unknown;
        // 780 obf: bootstrap._hd
        field_1457: {
            field_1459: { method_1480: () => unknown };
            sceneManager: { method_1518: () => { method_1548: unknown } };
            field_1427: {
                method_1446: (
                    arg0: number,
                    arg1: unknown
                ) => { method_2076: unknown } | { method_1484: unknown } | { method_1142: unknown };
            };
        };
        // 780 obf: bootstrap.parent
        parent: { method_1100: () => unknown; method_3017: (arg0: unknown, arg1: unknown) => void };
        // 780 obf: bootstrap._csx
        world: { method_1548: () => unknown };
        // 780 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_1462 === undefined || arg0.field_1469 === undefined || arg0.field_1695 === undefined || arg0.field_1470 === undefined || arg0.field_1696 === undefined || arg0.field_1127 === undefined || arg0.level === undefined || arg0.field_1420 === undefined || arg0.slotID === undefined) {
            throw new Error('1107 ');
        }
        let var1 = true;
        const var2 = arg0.entity.method_3016(arg0.slotID);
        if (var2 !== undefined && arg0.field_1462 !== -1) {
            if (var2.method_3201() === arg0.field_1462) {
                const var3 = SpotAnimationList.#field_5881.field_1427.method_1446(Js5ConfigGroup_.field_340.field_327, arg0.field_1462);
                if (var3 !== null && (var3 as typeof var3 & { method_2076: () => unknown }).method_2076()) {
                    if (var2.method_1801() === AnimationConstants.field_488 || var2.method_1801() === AnimationConstants.field_490) {
                        var1 = false;
                    }
                }
            } else {
                const var4 = SpotAnimationList.#field_5881.field_1427.method_1446(Js5ConfigGroup_.field_340.field_327, arg0.field_1462);
                if (var4 !== null) {
                    const var5 = SpotAnimationList.#field_5881.field_1427.method_1446(
                        Js5ConfigGroup_.field_339.field_327,
                        (var4 as typeof var4 & { method_1484: () => unknown }).method_1484()
                    );
                    const var6 = var2.method_3204();
                    if (var5 !== null && var6 !== null) {
                        if ((var6.method_1142 as () => number)() > ((var5 as typeof var5 & { method_1142: () => number }).method_1142() as number)) {
                            var1 = false;
                        }
                    }
                }
            }
        }
        if (var1) {
            if (var2 !== undefined) {
                var2.method_607();
                arg0.entity.method_3017(undefined, arg0.slotID);
            }
            if (arg0.field_1462 !== -1) {
                (method_4651 as ((arg0_2: typeof arg0) => void) & typeof method_4651)(arg0);
            }
        }
    }

    // 780 obf: bootstrap.bsk._mdn
    static method_3083(
        arg0: number,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: {
            // 780 obf: bootstrap._fqn
            method_1394: () => unknown;

            // 780 obf: bootstrap._uxq
            method_3016: (arg0: unknown) => {
                method_3201: () => number;
                method_1801: () => number;
                method_3204: () => { method_1142: () => unknown };
                method_607: () => void;
            };

            // 780 obf: bootstrap._uxs
            method_3017: (arg0: number | undefined, arg1: unknown) => void;

            // 780 obf: bootstrap._fqg
            method_1100: () => unknown;
        },
        arg7: unknown,
        arg8: unknown
    ): void {
        (
            method_4652 as ((arg0: {
                field_1462: number;
                field_1420: unknown;
                field_1469: number;
                field_1470: number;
                field_1695: unknown;
                level: unknown;
                field_1127: unknown;
                field_1696: unknown;
                entity: {
                    // 780 obf: bootstrap._fqn
                    method_1394: () => unknown;

                    // 780 obf: bootstrap._uxq
                    method_3016: (arg0: unknown) => {
                        method_3201: () => number;
                        method_1801: () => number;
                        method_3204: () => { method_1142: () => unknown };
                        method_607: () => void;
                    };

                    // 780 obf: bootstrap._uxs
                    method_3017: (arg0: number | undefined, arg1: unknown) => void;

                    // 780 obf: bootstrap._fqg
                    method_1100: () => unknown;
                };
                slotID: unknown;
                field_1428: unknown;
            }) => void) &
                typeof method_4652
        )({
            field_1462: arg0,
            field_1420: arg2,
            field_1469: 0,
            field_1470: 0,
            field_1695: arg1,
            level: arg6.method_1394(),
            field_1127: arg3,
            field_1696: arg5,
            entity: arg6,
            slotID: arg7,
            field_1428: arg8
        });
    }

    // 780 obf: bootstrap.bsk._mdp
    static method_3206(arg0: number, arg1: number): {} | null {
        let var1 = SpotAnimationList.#field_5882.method_382();
        while (var1 !== undefined) {
            if ((var1 as typeof var1 & { method_3202: () => unknown }).method_3202()) {
                (var1 as typeof var1 & { method_1100: () => { method_46: (arg0: Float32Array<ArrayBufferLike>) => void } })
                    .method_1100()
                    .method_46(SpotAnimationList.#field_5883);
                if (SpotAnimationList.#field_5883[0] === arg0 && SpotAnimationList.#field_5883[2] === arg1) {
                    return var1;
                }
            }
            var1 = SpotAnimationList.#field_5882.method_383();
        }
        return null;
    }

    // 780 obf: bootstrap.bsk._mdr
    static method_1522(arg0: number, arg1: number): void {
        const var1 = method_4653(arg0, arg1);
        if (var1 !== null) {
            (var1 as { method_607: () => void }).method_607();
            SpotAnimationList.#field_5882.remove();
        }
    }
}

// 780 obf: bootstrap.bsk.g
const method_4651 = SpotAnimationList.add;

// 780 obf: bootstrap.bsk.e
const method_4652 = SpotAnimationList.method_3205;

// 780 obf: bootstrap.bsk.c
const method_4653 = SpotAnimationList.method_3206;
