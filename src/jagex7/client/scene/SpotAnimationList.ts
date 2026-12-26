import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { vec3 } from '../../glMatrix/vec3';
import { AnimationConstants } from '../../graphics/runetek7/animation/AnimationConstants';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SpotAnimation } from './entities/SpotAnimation';

// 831 obf: bootstrap.bwm.c
// 831 obf: bootstrap.bwm
export class SpotAnimationList {
    // 831 obf: bootstrap.bwm.g
    static #field_6712: {
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._clu
        sceneManager: { method_1811: () => { method_1812: () => unknown } };
        // 831 obf: bootstrap._il
        field_1946: {
            method_1483: (
                arg0: number,
                arg1: unknown
            ) => { method_3577: () => boolean } | { method_1950: () => unknown } | { method_1227: () => unknown };
        };
    };

    // 831 obf: bootstrap.bwm.j
    static readonly #field_6713 = new IndexedList();

    // 831 obf: bootstrap.bwm.d
    static readonly #field_6714 = vec3.create();

    private constructor() {}

    // 831 obf: bootstrap.bwm.a
    // 831 obf: bootstrap.bwm._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._clu
        sceneManager: { method_1811: () => { method_1812: () => unknown } };
        // 831 obf: bootstrap._il
        field_1946: {
            method_1483: (
                arg0: number,
                arg1: unknown
            ) => { method_3577: () => boolean } | { method_1950: () => unknown } | { method_1227: () => unknown };
        };
    }): void {
        SpotAnimationList.#field_6712 = arg0;
    }

    // 831 obf: bootstrap.bwm.e
    // 831 obf: bootstrap.bwm._cbr
    static method_1898(arg0?: unknown, arg1?: unknown): void {
        let var1 = SpotAnimationList.#field_6713.getFirst();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_420: () => void }).method_420();
            var1 = SpotAnimationList.#field_6713.getNext();
        }
        SpotAnimationList.#field_6713.method_154();
    }

    // 831 obf: bootstrap.bwm._iv
    static mainDraw(): void {
        const var1 = SpotAnimationList.#field_6712.field_2119.method_1607();
        let var2 = SpotAnimationList.#field_6713.getFirst();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_1507: (arg0: unknown) => void }).method_1507(var1);
            if ((var2 as typeof var2 & { method_1083: () => unknown }).method_1083()) {
                (var2 as typeof var2 & { method_420: () => void }).method_420();
                SpotAnimationList.#field_6713.remove();
            }
            var2 = SpotAnimationList.#field_6713.getNext();
        }
    }

    // 831 obf: bootstrap.bwm.add
    static add(arg0: {
        // 831 obf: bootstrap._fdt
        entity: { method_1290: () => unknown; method_1774: (arg0: unknown, arg1: unknown) => void };
        // 831 obf: bootstrap._ho
        field_2413: number;
        // 831 obf: bootstrap._hp
        field_2420: number;
        // 831 obf: bootstrap._hq
        field_2425: unknown;
        // 831 obf: bootstrap._hs
        field_2421: number;
        // 831 obf: bootstrap._hzx
        field_2426: unknown;
        // 831 obf: bootstrap._hu
        field_1499: unknown;
        // 831 obf: bootstrap.level
        level: unknown;
        // 831 obf: bootstrap._hw
        field_1815: unknown;
        // 831 obf: bootstrap.slotID
        slotID: unknown;
        // 831 obf: bootstrap._hn
        field_2118: {
            field_2119: { method_1607: () => unknown };
            sceneManager: { method_1811: () => { method_1812: unknown } };
            field_1946: {
                method_1483: (
                    arg0: number,
                    arg1: unknown
                ) => { method_3577: unknown } | { method_1950: unknown } | { method_1227: unknown };
            };
        };
        // 831 obf: bootstrap.parent
        parent: { method_1290: () => unknown; method_1774: (arg0: unknown, arg1: unknown) => void };
        // 831 obf: bootstrap._cut
        world: { method_1812: () => unknown };
        // 831 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_2413 === undefined || arg0.field_2420 === undefined || arg0.field_2425 === undefined || arg0.field_2421 === undefined || arg0.field_2426 === undefined || arg0.field_1499 === undefined || arg0.level === undefined || arg0.field_1815 === undefined || (arg0.entity !== null && arg0.slotID === undefined)) {
            throw new Error('489 ');
        }
        let var1: {
            // 831 obf: bootstrap._had
            method_1059: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = SpotAnimationList.#field_6712.sceneManager.method_1811();
        if (arg0.entity === null) {
            if (var3 !== null) {
                var1 = var3.method_1812() as {
                    // 831 obf: bootstrap._had
                    method_1059: (arg0: GraphNode) => void;
                } | null;
            }
        } else {
            var1 = arg0.entity.method_1290() as {
                // 831 obf: bootstrap._had
                method_1059: (arg0: GraphNode) => void;
            } | null;
        }
        var1!.method_1059(var2);
        arg0.field_2118 = SpotAnimationList.#field_6712;
        arg0.parent = arg0.entity;
        arg0.world = var3;
        arg0.node = var2;
        const var4 = (SpotAnimation as ((arg0_2: typeof arg0) => {}) & typeof SpotAnimation)(arg0);
        var2.method_1886(var4);
        if (arg0.entity === null) {
            SpotAnimationList.#field_6713.method_979(var4);
        } else {
            arg0.entity.method_1774(var4, arg0.slotID);
        }
    }

    // 831 obf: bootstrap.bwm._mtg
    static method_1960(arg0: {
        // 831 obf: bootstrap._fdt
        entity: {
            method_1773: (arg0: unknown) => {
                method_3859: () => number;
                method_1830: () => number;
                method_3862: () => { method_1227: unknown };
                method_420: () => void;
            };
            method_1774: (arg0: number | undefined, arg1: unknown) => void;
            method_1290: () => unknown;
        };
        // 831 obf: bootstrap._ho
        field_2413: number;
        // 831 obf: bootstrap._hp
        field_2420: number;
        // 831 obf: bootstrap._hq
        field_2425: unknown;
        // 831 obf: bootstrap._hs
        field_2421: number;
        // 831 obf: bootstrap._hzx
        field_2426: unknown;
        // 831 obf: bootstrap._hu
        field_1499: unknown;
        // 831 obf: bootstrap.level
        level: unknown;
        // 831 obf: bootstrap._hw
        field_1815: unknown;
        // 831 obf: bootstrap.slotID
        slotID: unknown;
        // 831 obf: bootstrap._hn
        field_2118: {
            field_2119: { method_1607: () => unknown };
            sceneManager: { method_1811: () => { method_1812: unknown } };
            field_1946: {
                method_1483: (
                    arg0: number,
                    arg1: unknown
                ) => { method_3577: unknown } | { method_1950: unknown } | { method_1227: unknown };
            };
        };
        // 831 obf: bootstrap.parent
        parent: { method_1290: () => unknown; method_1774: (arg0: unknown, arg1: unknown) => void };
        // 831 obf: bootstrap._cut
        world: { method_1812: () => unknown };
        // 831 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_2413 === undefined || arg0.field_2420 === undefined || arg0.field_2425 === undefined || arg0.field_2421 === undefined || arg0.field_2426 === undefined || arg0.field_1499 === undefined || arg0.level === undefined || arg0.field_1815 === undefined || arg0.slotID === undefined) {
            throw new Error('490 ');
        }
        let var1 = true;
        const var2 = arg0.entity.method_1773(arg0.slotID);
        if (var2 !== undefined && arg0.field_2413 !== -1) {
            if (var2.method_3859() === arg0.field_2413) {
                const var3 = SpotAnimationList.#field_6712.field_1946.method_1483(Js5ConfigGroup_.field_1280.field_1267, arg0.field_2413);
                if (var3 !== null && (var3 as typeof var3 & { method_3577: () => unknown }).method_3577()) {
                    if (var2.method_1830() === AnimationConstants.field_956 || var2.method_1830() === AnimationConstants.field_958) {
                        var1 = false;
                    }
                }
            } else {
                const var4 = SpotAnimationList.#field_6712.field_1946.method_1483(Js5ConfigGroup_.field_1280.field_1267, arg0.field_2413);
                if (var4 !== null) {
                    const var5 = SpotAnimationList.#field_6712.field_1946.method_1483(
                        Js5ConfigGroup_.field_1279.field_1267,
                        (var4 as typeof var4 & { method_1950: () => unknown }).method_1950()
                    );
                    const var6 = var2.method_3862();
                    if (var5 !== null && var6 !== null) {
                        if ((var6.method_1227 as () => number)() > ((var5 as typeof var5 & { method_1227: () => number }).method_1227() as number)) {
                            var1 = false;
                        }
                    }
                }
            }
        }
        if (var1) {
            if (var2 !== undefined) {
                var2.method_420();
                arg0.entity.method_1774(undefined, arg0.slotID);
            }
            if (arg0.field_2413 !== -1) {
                (method_5086 as ((arg0_2: typeof arg0) => void) & typeof method_5086)(arg0);
            }
        }
    }

    // 831 obf: bootstrap.bwm._mti
    static method_1873(
        arg0: number,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: {
            // 831 obf: bootstrap._fxc
            method_1637: () => unknown;

            // 831 obf: bootstrap._wkp
            method_1773: (arg0: unknown) => {
                method_3859: () => number;
                method_1830: () => number;
                method_3862: () => { method_1227: () => unknown };
                method_420: () => void;
            };

            // 831 obf: bootstrap._wkq
            method_1774: (arg0: number | undefined, arg1: unknown) => void;

            // 831 obf: bootstrap._fwu
            method_1290: () => unknown;
        },
        arg7: unknown,
        arg8: unknown
    ): void {
        (
            method_5087 as ((arg0: {
                field_2413: number;
                field_1815: unknown;
                field_2420: number;
                field_2421: number;
                field_2425: unknown;
                level: unknown;
                field_1499: unknown;
                field_2426: unknown;
                entity: {
                    // 831 obf: bootstrap._fxc
                    method_1637: () => unknown;

                    // 831 obf: bootstrap._wkp
                    method_1773: (arg0: unknown) => {
                        method_3859: () => number;
                        method_1830: () => number;
                        method_3862: () => { method_1227: () => unknown };
                        method_420: () => void;
                    };

                    // 831 obf: bootstrap._wkq
                    method_1774: (arg0: number | undefined, arg1: unknown) => void;

                    // 831 obf: bootstrap._fwu
                    method_1290: () => unknown;
                };
                slotID: unknown;
                field_1947: unknown;
            }) => void) &
                typeof method_5087
        )({
            field_2413: arg0,
            field_1815: arg2,
            field_2420: 0,
            field_2421: 0,
            field_2425: arg1,
            level: arg6.method_1637(),
            field_1499: arg3,
            field_2426: arg5,
            entity: arg6,
            slotID: arg7,
            field_1947: arg8
        });
    }

    // 831 obf: bootstrap.bwm._mtj
    static method_3863(arg0: number, arg1: number): {} | null {
        let var1 = SpotAnimationList.#field_6713.getFirst();
        while (var1 !== undefined) {
            if ((var1 as typeof var1 & { method_3860: () => unknown }).method_3860()) {
                (var1 as typeof var1 & { method_1290: () => { method_375: (arg0: Float32Array<ArrayBufferLike>) => void } })
                    .method_1290()
                    .method_375(SpotAnimationList.#field_6714);
                if (SpotAnimationList.#field_6714[0] === arg0 && SpotAnimationList.#field_6714[2] === arg1) {
                    return var1;
                }
            }
            var1 = SpotAnimationList.#field_6713.getNext();
        }
        return null;
    }

    // 831 obf: bootstrap.bwm._mtk
    static method_1959(arg0: number, arg1: number): void {
        const var1 = method_5088(arg0, arg1);
        if (var1 !== null) {
            (var1 as { method_420: () => void }).method_420();
            SpotAnimationList.#field_6713.remove();
        }
    }
}

// 831 obf: bootstrap.bwm.i
const method_5086 = SpotAnimationList.add;

// 831 obf: bootstrap.bwm.b
const method_5087 = SpotAnimationList.method_1960;

// 831 obf: bootstrap.bwm.h
const method_5088 = SpotAnimationList.method_3863;
