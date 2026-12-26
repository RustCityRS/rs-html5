import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { vec3 } from '../../glMatrix/vec3';
import { AnimationConstants } from '../../graphics/runetek7/animation/AnimationConstants';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SpotAnimation } from './entities/SpotAnimation';

// 822 obf: bootstrap.bqa.c
// 822 obf: bootstrap.bqa
export class SpotAnimationList {
    // 822 obf: bootstrap.bqa.g
    static #field_5875: {
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._cla
        sceneManager: { method_1810: () => { method_1811: () => unknown } };
        // 822 obf: bootstrap._ir
        field_1488: {
            method_1505: (
                arg0: number,
                arg1: unknown
            ) => { method_2490: () => boolean } | { method_2121: () => unknown } | { method_1058: () => unknown };
        };
    };

    // 822 obf: bootstrap.bqa.j
    static readonly #field_5876 = new IndexedList();

    // 822 obf: bootstrap.bqa.e
    static readonly #field_5877 = vec3.create();

    private constructor() {}

    // 822 obf: bootstrap.bqa.b
    // 822 obf: bootstrap.bqa._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._cla
        sceneManager: { method_1810: () => { method_1811: () => unknown } };
        // 822 obf: bootstrap._ir
        field_1488: {
            method_1505: (
                arg0: number,
                arg1: unknown
            ) => { method_2490: () => boolean } | { method_2121: () => unknown } | { method_1058: () => unknown };
        };
    }): void {
        SpotAnimationList.#field_5875 = arg0;
    }

    // 822 obf: bootstrap.bqa.a
    // 822 obf: bootstrap.bqa._car
    static method_2255(arg0?: unknown, arg1?: unknown): void {
        let var1 = SpotAnimationList.#field_5876.method_474();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_150: () => void }).method_150();
            var1 = SpotAnimationList.#field_5876.method_475();
        }
        SpotAnimationList.#field_5876.method_33();
    }

    // 822 obf: bootstrap.bqa._jf
    static mainDraw(): void {
        const var1 = SpotAnimationList.#field_5875.field_1612.method_1681();
        let var2 = SpotAnimationList.#field_5876.method_474();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_1529: (arg0: unknown) => void }).method_1529(var1);
            if ((var2 as typeof var2 & { method_1044: () => unknown }).method_1044()) {
                (var2 as typeof var2 & { method_150: () => void }).method_150();
                SpotAnimationList.#field_5876.remove();
            }
            var2 = SpotAnimationList.#field_5876.method_475();
        }
    }

    // 822 obf: bootstrap.bqa.add
    static add(arg0: {
        // 822 obf: bootstrap._fdl
        entity: { method_1355: () => unknown; method_1773: (arg0: unknown, arg1: unknown) => void };
        // 822 obf: bootstrap._hp
        field_2992: number;
        // 822 obf: bootstrap._hq
        field_2993: number;
        // 822 obf: bootstrap._hr
        field_2994: unknown;
        // 822 obf: bootstrap._hs
        field_2995: number;
        // 822 obf: bootstrap._hug
        field_2996: unknown;
        // 822 obf: bootstrap._ht
        field_711: unknown;
        // 822 obf: bootstrap.level
        level: unknown;
        // 822 obf: bootstrap._hv
        field_1062: unknown;
        // 822 obf: bootstrap.slotID
        slotID: unknown;
        // 822 obf: bootstrap._hn
        field_1611: {
            field_1612: { method_1681: () => unknown };
            sceneManager: { method_1810: () => { method_1811: unknown } };
            field_1488: {
                method_1505: (
                    arg0: number,
                    arg1: unknown
                ) => { method_2490: unknown } | { method_2121: unknown } | { method_1058: unknown };
            };
        };
        // 822 obf: bootstrap.parent
        parent: { method_1355: () => unknown; method_1773: (arg0: unknown, arg1: unknown) => void };
        // 822 obf: bootstrap._cue
        world: { method_1811: () => unknown };
        // 822 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_2992 === undefined || arg0.field_2993 === undefined || arg0.field_2994 === undefined || arg0.field_2995 === undefined || arg0.field_2996 === undefined || arg0.field_711 === undefined || arg0.level === undefined || arg0.field_1062 === undefined || (arg0.entity !== null && arg0.slotID === undefined)) {
            throw new Error('1226 ');
        }
        let var1: {
            // 822 obf: bootstrap._gyc
            method_1237: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = SpotAnimationList.#field_5875.sceneManager.method_1810();
        if (arg0.entity === null) {
            if (var3 !== null) {
                var1 = var3.method_1811() as {
                    // 822 obf: bootstrap._gyc
                    method_1237: (arg0: GraphNode) => void;
                } | null;
            }
        } else {
            var1 = arg0.entity.method_1355() as {
                // 822 obf: bootstrap._gyc
                method_1237: (arg0: GraphNode) => void;
            } | null;
        }
        var1!.method_1237(var2);
        arg0.field_1611 = SpotAnimationList.#field_5875;
        arg0.parent = arg0.entity;
        arg0.world = var3;
        arg0.node = var2;
        const var4 = (SpotAnimation as ((arg0_2: typeof arg0) => {}) & typeof SpotAnimation)(arg0);
        var2.method_1872(var4);
        if (arg0.entity === null) {
            SpotAnimationList.#field_5876.method_914(var4);
        } else {
            arg0.entity.method_1773(var4, arg0.slotID);
        }
    }

    // 822 obf: bootstrap.bqa._mmx
    static method_2502(arg0: {
        // 822 obf: bootstrap._fdl
        entity: {
            method_1772: (arg0: unknown) => {
                method_2488: () => number;
                method_1829: () => number;
                method_2494: () => { method_1058: unknown };
                method_150: () => void;
            };
            method_1773: (arg0: number | undefined, arg1: unknown) => void;
            method_1355: () => unknown;
        };
        // 822 obf: bootstrap._hp
        field_2992: number;
        // 822 obf: bootstrap._hq
        field_2993: number;
        // 822 obf: bootstrap._hr
        field_2994: unknown;
        // 822 obf: bootstrap._hs
        field_2995: number;
        // 822 obf: bootstrap._hug
        field_2996: unknown;
        // 822 obf: bootstrap._ht
        field_711: unknown;
        // 822 obf: bootstrap.level
        level: unknown;
        // 822 obf: bootstrap._hv
        field_1062: unknown;
        // 822 obf: bootstrap.slotID
        slotID: unknown;
        // 822 obf: bootstrap._hn
        field_1611: {
            field_1612: { method_1681: () => unknown };
            sceneManager: { method_1810: () => { method_1811: unknown } };
            field_1488: {
                method_1505: (
                    arg0: number,
                    arg1: unknown
                ) => { method_2490: unknown } | { method_2121: unknown } | { method_1058: unknown };
            };
        };
        // 822 obf: bootstrap.parent
        parent: { method_1355: () => unknown; method_1773: (arg0: unknown, arg1: unknown) => void };
        // 822 obf: bootstrap._cue
        world: { method_1811: () => unknown };
        // 822 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_2992 === undefined || arg0.field_2993 === undefined || arg0.field_2994 === undefined || arg0.field_2995 === undefined || arg0.field_2996 === undefined || arg0.field_711 === undefined || arg0.level === undefined || arg0.field_1062 === undefined || arg0.slotID === undefined) {
            throw new Error('1227 ');
        }
        let var1 = true;
        const var2 = arg0.entity.method_1772(arg0.slotID);
        if (var2 !== undefined && arg0.field_2992 !== -1) {
            if (var2.method_2488() === arg0.field_2992) {
                const var3 = SpotAnimationList.#field_5875.field_1488.method_1505(Js5ConfigGroup_.field_627.field_614, arg0.field_2992);
                if (var3 !== null && (var3 as typeof var3 & { method_2490: () => unknown }).method_2490()) {
                    if (var2.method_1829() === AnimationConstants.field_426 || var2.method_1829() === AnimationConstants.field_428) {
                        var1 = false;
                    }
                }
            } else {
                const var4 = SpotAnimationList.#field_5875.field_1488.method_1505(Js5ConfigGroup_.field_627.field_614, arg0.field_2992);
                if (var4 !== null) {
                    const var5 = SpotAnimationList.#field_5875.field_1488.method_1505(
                        Js5ConfigGroup_.field_626.field_614,
                        (var4 as typeof var4 & { method_2121: () => unknown }).method_2121()
                    );
                    const var6 = var2.method_2494();
                    if (var5 !== null && var6 !== null) {
                        if ((var6.method_1058 as () => number)() > ((var5 as typeof var5 & { method_1058: () => number }).method_1058() as number)) {
                            var1 = false;
                        }
                    }
                }
            }
        }
        if (var1) {
            if (var2 !== undefined) {
                var2.method_150();
                arg0.entity.method_1773(undefined, arg0.slotID);
            }
            if (arg0.field_2992 !== -1) {
                (method_4764 as ((arg0_2: typeof arg0) => void) & typeof method_4764)(arg0);
            }
        }
    }

    // 822 obf: bootstrap.bqa._mmy
    static method_1860(
        arg0: number,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: {
            // 822 obf: bootstrap._fwe
            method_1630: () => unknown;

            // 822 obf: bootstrap._war
            method_1772: (arg0: unknown) => {
                method_2488: () => number;
                method_1829: () => number;
                method_2494: () => { method_1058: () => unknown };
                method_150: () => void;
            };

            // 822 obf: bootstrap._wat
            method_1773: (arg0: number | undefined, arg1: unknown) => void;

            // 822 obf: bootstrap._fvx
            method_1355: () => unknown;
        },
        arg7: unknown,
        arg8: unknown
    ): void {
        (
            method_4765 as ((arg0: {
                field_2992: number;
                field_1062: unknown;
                field_2993: number;
                field_2995: number;
                field_2994: unknown;
                level: unknown;
                field_711: unknown;
                field_2996: unknown;
                entity: {
                    // 822 obf: bootstrap._fwe
                    method_1630: () => unknown;

                    // 822 obf: bootstrap._war
                    method_1772: (arg0: unknown) => {
                        method_2488: () => number;
                        method_1829: () => number;
                        method_2494: () => { method_1058: () => unknown };
                        method_150: () => void;
                    };

                    // 822 obf: bootstrap._wat
                    method_1773: (arg0: number | undefined, arg1: unknown) => void;

                    // 822 obf: bootstrap._fvx
                    method_1355: () => unknown;
                };
                slotID: unknown;
                field_1489: unknown;
            }) => void) &
                typeof method_4765
        )({
            field_2992: arg0,
            field_1062: arg2,
            field_2993: 0,
            field_2995: 0,
            field_2994: arg1,
            level: arg6.method_1630(),
            field_711: arg3,
            field_2996: arg5,
            entity: arg6,
            slotID: arg7,
            field_1489: arg8
        });
    }

    // 822 obf: bootstrap.bqa._mna
    static method_2503(arg0: number, arg1: number): {} | null {
        let var1 = SpotAnimationList.#field_5876.method_474();
        while (var1 !== undefined) {
            if ((var1 as typeof var1 & { method_2489: () => unknown }).method_2489()) {
                (var1 as typeof var1 & { method_1355: () => { method_251: (arg0: Float32Array<ArrayBufferLike>) => void } })
                    .method_1355()
                    .method_251(SpotAnimationList.#field_5877);
                if (SpotAnimationList.#field_5877[0] === arg0 && SpotAnimationList.#field_5877[2] === arg1) {
                    return var1;
                }
            }
            var1 = SpotAnimationList.#field_5876.method_475();
        }
        return null;
    }

    // 822 obf: bootstrap.bqa._mnb
    static method_2500(arg0: number, arg1: number): void {
        const var1 = method_4766(arg0, arg1);
        if (var1 !== null) {
            (var1 as { method_150: () => void }).method_150();
            SpotAnimationList.#field_5876.remove();
        }
    }
}

// 822 obf: bootstrap.bqa.i
const method_4764 = SpotAnimationList.add;

// 822 obf: bootstrap.bqa.h
const method_4765 = SpotAnimationList.method_2502;

// 822 obf: bootstrap.bqa.d
const method_4766 = SpotAnimationList.method_2503;
