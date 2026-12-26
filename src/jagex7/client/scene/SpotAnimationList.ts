import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { vec3 } from '../../glMatrix/vec3';
import { AnimationConstants } from '../../graphics/runetek7/animation/AnimationConstants';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SpotAnimation } from './entities/SpotAnimation';

// 858 obf: bootstrap.rf.e
// 858 obf: bootstrap.rf
export class SpotAnimationList {
    // 858 obf: bootstrap.rf.b
    static #field_4869: {
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap._cmi
        sceneManager: { getActiveWorld: () => { getSceneRootNode: () => unknown } };
        // 858 obf: bootstrap._ib
        configProvider: {
            getConfigType: (
                arg0: number,
                arg1: unknown
            ) => { method_2106: () => boolean } | { getSeq: () => unknown } | { getPriority: () => unknown };
        };
    };

    // 858 obf: bootstrap.rf.j
    static readonly #field_4870 = new IndexedList();

    // 858 obf: bootstrap.rf.g
    static readonly #field_4871 = vec3.create();

    private constructor() {}

    // 858 obf: bootstrap.rf.c
    // 858 obf: bootstrap.rf._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap._cmi
        sceneManager: { getActiveWorld: () => { getSceneRootNode: () => unknown } };
        // 858 obf: bootstrap._ib
        configProvider: {
            getConfigType: (
                arg0: number,
                arg1: unknown
            ) => { method_2106: () => boolean } | { getSeq: () => unknown } | { getPriority: () => unknown };
        };
    }): void {
        SpotAnimationList.#field_4869 = arg0;
    }

    // 858 obf: bootstrap.rf.h
    // 858 obf: bootstrap.rf._cbq
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        let var1 = SpotAnimationList.#field_4870.getFirst();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { destroy: () => void }).destroy();
            var1 = SpotAnimationList.#field_4870.getNext();
        }
        SpotAnimationList.#field_4870.reset();
    }

    // 858 obf: bootstrap.rf._il
    static mainDraw(): void {
        const var1 = SpotAnimationList.#field_4869.field_1434.method_1634();
        let var2 = SpotAnimationList.#field_4870.getFirst();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { build: (arg0: unknown) => void }).build(var1);
            if ((var2 as typeof var2 & { method_587: () => unknown }).method_587()) {
                (var2 as typeof var2 & { destroy: () => void }).destroy();
                SpotAnimationList.#field_4870.remove();
            }
            var2 = SpotAnimationList.#field_4870.getNext();
        }
    }

    // 858 obf: bootstrap.rf.add
    static add(arg0: {
        // 858 obf: bootstrap._ezz
        entity: { getNode: () => unknown; method_1892: (arg0: unknown, arg1: unknown) => void };
        // 858 obf: bootstrap._hg
        field_1495: number;
        // 858 obf: bootstrap._hh
        field_1502: number;
        // 858 obf: bootstrap._hj
        field_1507: unknown;
        // 858 obf: bootstrap._hk
        field_1503: number;
        // 858 obf: bootstrap._hyd
        field_1508: unknown;
        // 858 obf: bootstrap._hl
        field_548: unknown;
        // 858 obf: bootstrap.level
        level: unknown;
        // 858 obf: bootstrap._hm
        field_1159: unknown;
        // 858 obf: bootstrap.slotID
        slotID: unknown;
        // 858 obf: bootstrap._hf
        field_1686: {
            field_1434: { method_1634: () => unknown };
            sceneManager: { getActiveWorld: () => { getSceneRootNode: unknown } };
            configProvider: {
                getConfigType: (arg0: number, arg1: unknown) => { method_2106: unknown } | { getSeq: unknown } | { getPriority: unknown };
            };
        };
        // 858 obf: bootstrap.parent
        parent: { getNode: () => unknown; method_1892: (arg0: unknown, arg1: unknown) => void };
        // 858 obf: bootstrap._clq
        world: { getSceneRootNode: () => unknown };
        // 858 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_1495 === undefined || arg0.field_1502 === undefined || arg0.field_1507 === undefined || arg0.field_1503 === undefined || arg0.field_1508 === undefined || arg0.field_548 === undefined || arg0.level === undefined || arg0.field_1159 === undefined || (arg0.entity !== null && arg0.slotID === undefined)) {
            throw new Error('1354 ');
        }
        let var1: {
            // 858 obf: bootstrap._gxh
            addChild: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = SpotAnimationList.#field_4869.sceneManager.getActiveWorld();
        if (arg0.entity === null) {
            if (var3 !== null) {
                var1 = var3.getSceneRootNode() as {
                    // 858 obf: bootstrap._gxh
                    addChild: (arg0: GraphNode) => void;
                } | null;
            }
        } else {
            var1 = arg0.entity.getNode() as {
                // 858 obf: bootstrap._gxh
                addChild: (arg0: GraphNode) => void;
            } | null;
        }
        var1!.addChild(var2);
        arg0.field_1686 = SpotAnimationList.#field_4869;
        arg0.parent = arg0.entity;
        arg0.world = var3;
        arg0.node = var2;
        const var4 = (SpotAnimation as ((arg0_2: typeof arg0) => {}) & typeof SpotAnimation)(arg0);
        var2.setEntity(var4);
        if (arg0.entity === null) {
            SpotAnimationList.#field_4870.method_499(var4);
        } else {
            arg0.entity.method_1892(var4, arg0.slotID);
        }
    }

    // 858 obf: bootstrap.rf._mru
    static method_1461(arg0: {
        // 858 obf: bootstrap._ezz
        entity: {
            method_1891: (arg0: unknown) => {
                method_2104: () => number;
                method_631: () => number;
                method_2109: () => { getPriority: unknown };
                destroy: () => void;
            };
            method_1892: (arg0: number | undefined, arg1: unknown) => void;
            getNode: () => unknown;
        };
        // 858 obf: bootstrap._hg
        field_1495: number;
        // 858 obf: bootstrap._hh
        field_1502: number;
        // 858 obf: bootstrap._hj
        field_1507: unknown;
        // 858 obf: bootstrap._hk
        field_1503: number;
        // 858 obf: bootstrap._hyd
        field_1508: unknown;
        // 858 obf: bootstrap._hl
        field_548: unknown;
        // 858 obf: bootstrap.level
        level: unknown;
        // 858 obf: bootstrap._hm
        field_1159: unknown;
        // 858 obf: bootstrap.slotID
        slotID: unknown;
        // 858 obf: bootstrap._hf
        field_1686: {
            field_1434: { method_1634: () => unknown };
            sceneManager: { getActiveWorld: () => { getSceneRootNode: unknown } };
            configProvider: {
                getConfigType: (arg0: number, arg1: unknown) => { method_2106: unknown } | { getSeq: unknown } | { getPriority: unknown };
            };
        };
        // 858 obf: bootstrap.parent
        parent: { getNode: () => unknown; method_1892: (arg0: unknown, arg1: unknown) => void };
        // 858 obf: bootstrap._clq
        world: { getSceneRootNode: () => unknown };
        // 858 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_1495 === undefined || arg0.field_1502 === undefined || arg0.field_1507 === undefined || arg0.field_1503 === undefined || arg0.field_1508 === undefined || arg0.field_548 === undefined || arg0.level === undefined || arg0.field_1159 === undefined || arg0.slotID === undefined) {
            throw new Error('1355 ');
        }
        let var1 = true;
        const var2 = arg0.entity.method_1891(arg0.slotID);
        if (var2 !== undefined && arg0.field_1495 !== -1) {
            if (var2.method_2104() === arg0.field_1495) {
                const var3 = SpotAnimationList.#field_4869.configProvider.getConfigType(Js5ConfigGroup_.SPOTTYPE.groupId, arg0.field_1495);
                if (var3 !== null && (var3 as typeof var3 & { method_2106: () => unknown }).method_2106()) {
                    if (var2.method_631() === AnimationConstants.field_278 || var2.method_631() === AnimationConstants.field_280) {
                        var1 = false;
                    }
                }
            } else {
                const var4 = SpotAnimationList.#field_4869.configProvider.getConfigType(Js5ConfigGroup_.SPOTTYPE.groupId, arg0.field_1495);
                if (var4 !== null) {
                    const var5 = SpotAnimationList.#field_4869.configProvider.getConfigType(
                        Js5ConfigGroup_.SEQTYPE.groupId,
                        (var4 as typeof var4 & { getSeq: () => unknown }).getSeq()
                    );
                    const var6 = var2.method_2109();
                    if (var5 !== null && var6 !== null) {
                        if ((var6.getPriority as () => number)() > ((var5 as typeof var5 & { getPriority: () => number }).getPriority() as number)) {
                            var1 = false;
                        }
                    }
                }
            }
        }
        if (var1) {
            if (var2 !== undefined) {
                var2.destroy();
                arg0.entity.method_1892(undefined, arg0.slotID);
            }
            if (arg0.field_1495 !== -1) {
                (method_4050 as ((arg0_2: typeof arg0) => void) & typeof method_4050)(arg0);
            }
        }
    }

    // 858 obf: bootstrap.rf._mrv
    static method_1971(
        arg0: number,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: {
            // 858 obf: bootstrap._ftz
            getLevel: () => unknown;

            // 858 obf: bootstrap._wnq
            method_1891: (arg0: unknown) => {
                method_2104: () => number;
                method_631: () => number;
                method_2109: () => { getPriority: () => unknown };
                destroy: () => void;
            };

            // 858 obf: bootstrap._wns
            method_1892: (arg0: number | undefined, arg1: unknown) => void;

            // 858 obf: bootstrap._fts
            getNode: () => unknown;
        },
        arg7: unknown,
        arg8: unknown
    ): void {
        (
            method_4051 as ((arg0: {
                field_1495: number;
                field_1159: unknown;
                field_1502: number;
                field_1503: number;
                field_1507: unknown;
                level: unknown;
                field_548: unknown;
                field_1508: unknown;
                entity: {
                    // 858 obf: bootstrap._ftz
                    getLevel: () => unknown;

                    // 858 obf: bootstrap._wnq
                    method_1891: (arg0: unknown) => {
                        method_2104: () => number;
                        method_631: () => number;
                        method_2109: () => { getPriority: () => unknown };
                        destroy: () => void;
                    };

                    // 858 obf: bootstrap._wns
                    method_1892: (arg0: number | undefined, arg1: unknown) => void;

                    // 858 obf: bootstrap._fts
                    getNode: () => unknown;
                };
                slotID: unknown;
                field_1172: unknown;
            }) => void) &
                typeof method_4051
        )({
            field_1495: arg0,
            field_1159: arg2,
            field_1502: 0,
            field_1503: 0,
            field_1507: arg1,
            level: arg6.getLevel(),
            field_548: arg3,
            field_1508: arg5,
            entity: arg6,
            slotID: arg7,
            field_1172: arg8
        });
    }

    // 858 obf: bootstrap.rf._mrx
    static method_2710(arg0: number, arg1: number): {} | null {
        let var1 = SpotAnimationList.#field_4870.getFirst();
        while (var1 !== undefined) {
            if ((var1 as typeof var1 & { method_2105: () => unknown }).method_2105()) {
                (var1 as typeof var1 & { getNode: () => { getTranslation: (arg0: Float32Array<ArrayBuffer>) => void } })
                    .getNode()
                    .getTranslation(SpotAnimationList.#field_4871);
                if (SpotAnimationList.#field_4871[0] === arg0 && SpotAnimationList.#field_4871[2] === arg1) {
                    return var1;
                }
            }
            var1 = SpotAnimationList.#field_4870.getNext();
        }
        return null;
    }

    // 858 obf: bootstrap.rf._mrz
    static method_1460(arg0: number, arg1: number): void {
        const var1 = method_4052(arg0, arg1);
        if (var1 !== null) {
            (var1 as { destroy: () => void }).destroy();
            SpotAnimationList.#field_4870.remove();
        }
    }
}

// 858 obf: bootstrap.rf.i
const method_4050 = SpotAnimationList.add;

// 858 obf: bootstrap.rf.d
const method_4051 = SpotAnimationList.method_1461;

// 858 obf: bootstrap.rf.a
const method_4052 = SpotAnimationList.method_2710;
