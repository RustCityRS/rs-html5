import type { GameStateManager } from '../GameStateManager';
import { IndexedList } from '../../datastructure/IndexedList';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { vec3 } from '../../glMatrix/vec3';
import { AnimationConstants } from '../../graphics/runetek7/animation/AnimationConstants';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SpotAnimation } from './entities/SpotAnimation';

// 783 obf: bootstrap.bnr.c
// 783 obf: bootstrap.bnr
export class SpotAnimationList {
    // 783 obf: bootstrap.bnr.g
    static #field_6466: {
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._cjz
        sceneManager: { method_1745: () => { method_2437: () => unknown } };
        // 783 obf: bootstrap._ie
        field_2052: {
            method_2019: (
                arg0: number,
                arg1: unknown
            ) => { method_3739: () => boolean } | { method_2207: () => unknown } | { method_1353: () => unknown };
        };
    };

    // 783 obf: bootstrap.bnr.i
    static readonly #field_6467 = new IndexedList();

    // 783 obf: bootstrap.bnr.d
    static readonly #field_6468 = vec3.create();

    private constructor() {}

    // 783 obf: bootstrap.bnr.a
    // 783 obf: bootstrap.bnr._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._cjz
        sceneManager: { method_1745: () => { method_2437: () => unknown } };
        // 783 obf: bootstrap._ie
        field_2052: {
            method_2019: (
                arg0: number,
                arg1: unknown
            ) => { method_3739: () => boolean } | { method_2207: () => unknown } | { method_1353: () => unknown };
        };
    }): void {
        SpotAnimationList.#field_6466 = arg0;
    }

    // 783 obf: bootstrap.bnr.e
    // 783 obf: bootstrap.bnr._cag
    static method_2501(arg0?: unknown, arg1?: unknown): void {
        let var1 = SpotAnimationList.#field_6467.method_386();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { method_68: () => void }).method_68();
            var1 = SpotAnimationList.#field_6467.method_387();
        }
        SpotAnimationList.#field_6467.method_388();
    }

    // 783 obf: bootstrap.bnr._io
    static mainDraw(): void {
        const var1 = SpotAnimationList.#field_6466.field_1693.method_1746();
        let var2 = SpotAnimationList.#field_6467.method_386();
        while (var2 !== undefined) {
            (var2 as typeof var2 & { method_2043: (arg0: unknown) => void }).method_2043(var1);
            if ((var2 as typeof var2 & { method_1350: () => unknown }).method_1350()) {
                (var2 as typeof var2 & { method_68: () => void }).method_68();
                SpotAnimationList.#field_6467.remove();
            }
            var2 = SpotAnimationList.#field_6467.method_387();
        }
    }

    // 783 obf: bootstrap.bnr.add
    static add(arg0: {
        // 783 obf: bootstrap._exp
        entity: { method_1337: () => unknown; method_2403: (arg0: unknown, arg1: unknown) => void };
        // 783 obf: bootstrap._hm
        field_3235: number;
        // 783 obf: bootstrap._hn
        field_3242: number;
        // 783 obf: bootstrap._ho
        field_3247: unknown;
        // 783 obf: bootstrap._hp
        field_3243: number;
        // 783 obf: bootstrap._hnh
        field_3248: unknown;
        // 783 obf: bootstrap._hq
        field_1387: unknown;
        // 783 obf: bootstrap.level
        level: unknown;
        // 783 obf: bootstrap._hs
        field_2260: unknown;
        // 783 obf: bootstrap.slotID
        slotID: unknown;
        // 783 obf: bootstrap._hk
        field_2814: {
            field_1693: { method_1746: () => unknown };
            sceneManager: { method_1745: () => { method_2437: unknown } };
            field_2052: {
                method_2019: (
                    arg0: number,
                    arg1: unknown
                ) => { method_3739: unknown } | { method_2207: unknown } | { method_1353: unknown };
            };
        };
        // 783 obf: bootstrap.parent
        parent: { method_1337: () => unknown; method_2403: (arg0: unknown, arg1: unknown) => void };
        // 783 obf: bootstrap._csr
        world: { method_2437: () => unknown };
        // 783 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_3235 === undefined || arg0.field_3242 === undefined || arg0.field_3247 === undefined || arg0.field_3243 === undefined || arg0.field_3248 === undefined || arg0.field_1387 === undefined || arg0.level === undefined || arg0.field_2260 === undefined || (arg0.entity !== null && arg0.slotID === undefined)) {
            throw new Error('1383 ');
        }
        let var1: {
            // 783 obf: bootstrap._gri
            method_1444: (arg0: GraphNode) => void;
        } | null = null;
        const var2 = new GraphNode();
        const var3 = SpotAnimationList.#field_6466.sceneManager.method_1745();
        if (arg0.entity === null) {
            if (var3 !== null) {
                var1 = var3.method_2437() as {
                    // 783 obf: bootstrap._gri
                    method_1444: (arg0: GraphNode) => void;
                } | null;
            }
        } else {
            var1 = arg0.entity.method_1337() as {
                // 783 obf: bootstrap._gri
                method_1444: (arg0: GraphNode) => void;
            } | null;
        }
        var1!.method_1444(var2);
        arg0.field_2814 = SpotAnimationList.#field_6466;
        arg0.parent = arg0.entity;
        arg0.world = var3;
        arg0.node = var2;
        const var4 = (SpotAnimation as ((arg0_2: typeof arg0) => {}) & typeof SpotAnimation)(arg0);
        var2.method_1440(var4);
        if (arg0.entity === null) {
            SpotAnimationList.#field_6467.method_384(var4);
        } else {
            arg0.entity.method_2403(var4, arg0.slotID);
        }
    }

    // 783 obf: bootstrap.bnr._mcq
    static method_2893(arg0: {
        // 783 obf: bootstrap._exp
        entity: {
            method_2402: (arg0: unknown) => {
                method_3809: () => number;
                method_2444: () => number;
                method_3812: () => { method_1353: unknown };
                method_68: () => void;
            };
            method_2403: (arg0: number | undefined, arg1: unknown) => void;
            method_1337: () => unknown;
        };
        // 783 obf: bootstrap._hm
        field_3235: number;
        // 783 obf: bootstrap._hn
        field_3242: number;
        // 783 obf: bootstrap._ho
        field_3247: unknown;
        // 783 obf: bootstrap._hp
        field_3243: number;
        // 783 obf: bootstrap._hnh
        field_3248: unknown;
        // 783 obf: bootstrap._hq
        field_1387: unknown;
        // 783 obf: bootstrap.level
        level: unknown;
        // 783 obf: bootstrap._hs
        field_2260: unknown;
        // 783 obf: bootstrap.slotID
        slotID: unknown;
        // 783 obf: bootstrap._hk
        field_2814: {
            field_1693: { method_1746: () => unknown };
            sceneManager: { method_1745: () => { method_2437: unknown } };
            field_2052: {
                method_2019: (
                    arg0: number,
                    arg1: unknown
                ) => { method_3739: unknown } | { method_2207: unknown } | { method_1353: unknown };
            };
        };
        // 783 obf: bootstrap.parent
        parent: { method_1337: () => unknown; method_2403: (arg0: unknown, arg1: unknown) => void };
        // 783 obf: bootstrap._csr
        world: { method_2437: () => unknown };
        // 783 obf: bootstrap.node
        node: GraphNode;
    }): void {
        if (arg0.entity === undefined || arg0.field_3235 === undefined || arg0.field_3242 === undefined || arg0.field_3247 === undefined || arg0.field_3243 === undefined || arg0.field_3248 === undefined || arg0.field_1387 === undefined || arg0.level === undefined || arg0.field_2260 === undefined || arg0.slotID === undefined) {
            throw new Error('1384 ');
        }
        let var1 = true;
        const var2 = arg0.entity.method_2402(arg0.slotID);
        if (var2 !== undefined && arg0.field_3235 !== -1) {
            if (var2.method_3809() === arg0.field_3235) {
                const var3 = SpotAnimationList.#field_6466.field_2052.method_2019(Js5ConfigGroup_.field_1129.field_634, arg0.field_3235);
                if (var3 !== null && (var3 as typeof var3 & { method_3739: () => unknown }).method_3739()) {
                    if (var2.method_2444() === AnimationConstants.field_864 || var2.method_2444() === AnimationConstants.field_866) {
                        var1 = false;
                    }
                }
            } else {
                const var4 = SpotAnimationList.#field_6466.field_2052.method_2019(Js5ConfigGroup_.field_1129.field_634, arg0.field_3235);
                if (var4 !== null) {
                    const var5 = SpotAnimationList.#field_6466.field_2052.method_2019(
                        Js5ConfigGroup_.field_1128.field_634,
                        (var4 as typeof var4 & { method_2207: () => unknown }).method_2207()
                    );
                    const var6 = var2.method_3812();
                    if (var5 !== null && var6 !== null) {
                        if ((var6.method_1353 as () => number)() > ((var5 as typeof var5 & { method_1353: () => number }).method_1353() as number)) {
                            var1 = false;
                        }
                    }
                }
            }
        }
        if (var1) {
            if (var2 !== undefined) {
                var2.method_68();
                arg0.entity.method_2403(undefined, arg0.slotID);
            }
            if (arg0.field_3235 !== -1) {
                (method_5076 as ((arg0_2: typeof arg0) => void) & typeof method_5076)(arg0);
            }
        }
    }

    // 783 obf: bootstrap.bnr._mcs
    static method_2497(
        arg0: number,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: {
            // 783 obf: bootstrap._fqj
            method_1628: () => unknown;

            // 783 obf: bootstrap._uyu
            method_2402: (arg0: unknown) => {
                method_3809: () => number;
                method_2444: () => number;
                method_3812: () => { method_1353: () => unknown };
                method_68: () => void;
            };

            // 783 obf: bootstrap._uyw
            method_2403: (arg0: number | undefined, arg1: unknown) => void;

            // 783 obf: bootstrap._fqd
            method_1337: () => unknown;
        },
        arg7: unknown,
        arg8: unknown
    ): void {
        (
            method_5077 as ((arg0: {
                field_3235: number;
                field_2260: unknown;
                field_3242: number;
                field_3243: number;
                field_3247: unknown;
                level: unknown;
                field_1387: unknown;
                field_3248: unknown;
                entity: {
                    // 783 obf: bootstrap._fqj
                    method_1628: () => unknown;

                    // 783 obf: bootstrap._uyu
                    method_2402: (arg0: unknown) => {
                        method_3809: () => number;
                        method_2444: () => number;
                        method_3812: () => { method_1353: () => unknown };
                        method_68: () => void;
                    };

                    // 783 obf: bootstrap._uyw
                    method_2403: (arg0: number | undefined, arg1: unknown) => void;

                    // 783 obf: bootstrap._fqd
                    method_1337: () => unknown;
                };
                slotID: unknown;
                field_2507: unknown;
            }) => void) &
                typeof method_5077
        )({
            field_3235: arg0,
            field_2260: arg2,
            field_3242: 0,
            field_3243: 0,
            field_3247: arg1,
            level: arg6.method_1628(),
            field_1387: arg3,
            field_3248: arg5,
            entity: arg6,
            slotID: arg7,
            field_2507: arg8
        });
    }

    // 783 obf: bootstrap.bnr._mcu
    static method_3813(arg0: number, arg1: number): {} | null {
        let var1 = SpotAnimationList.#field_6467.method_386();
        while (var1 !== undefined) {
            if ((var1 as typeof var1 & { method_3810: () => unknown }).method_3810()) {
                (var1 as typeof var1 & { method_1337: () => { method_615: (arg0: Float32Array<ArrayBufferLike>) => void } })
                    .method_1337()
                    .method_615(SpotAnimationList.#field_6468);
                if (SpotAnimationList.#field_6468[0] === arg0 && SpotAnimationList.#field_6468[2] === arg1) {
                    return var1;
                }
            }
            var1 = SpotAnimationList.#field_6467.method_387();
        }
        return null;
    }

    // 783 obf: bootstrap.bnr._mcw
    static method_2892(arg0: number, arg1: number): void {
        const var1 = method_5078(arg0, arg1);
        if (var1 !== null) {
            (var1 as { method_68: () => void }).method_68();
            SpotAnimationList.#field_6467.remove();
        }
    }
}

// 783 obf: bootstrap.bnr.h
const method_5076 = SpotAnimationList.add;

// 783 obf: bootstrap.bnr.f
const method_5077 = SpotAnimationList.method_2893;

// 783 obf: bootstrap.bnr.b
const method_5078 = SpotAnimationList.method_3813;
