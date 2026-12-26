import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintArrowType } from './HintArrowType';
import { HintArrow } from './entities/HintArrow';
import { HintArrowPointer } from './entities/HintArrowPointer';

// Candidate method: _cag = changeMainState
// Candidate method: _rq = mainLogic
// Candidate method: _vzz = forEachHintArrow

// 783 obf: bootstrap.baz.b
let field_6743: {
    // 783 obf: bootstrap._cjd
    method_1744: () => { method_1748: () => { method_1628: () => number; method_1337: () => unknown } };
    // 783 obf: bootstrap._cjz
    sceneManager: { method_1745: () => { method_2437: () => unknown } };
    // 783 obf: bootstrap._clx
    field_2702: { method_1748: (arg0: unknown) => { method_1337: () => unknown } };
    // 783 obf: bootstrap._od
    field_2701: { method_2343: (arg0: unknown) => { method_1337: () => unknown } };
};

// 783 obf: bootstrap.baz.c
// 783 obf: bootstrap.baz
export class HintArrowList {
    // 783 obf: bootstrap.baz.a
    static readonly #field_6744 = new Array<HintArrow | undefined>(8);

    // 783 obf: bootstrap.baz.d
    static readonly #field_6745 = new Array<HintArrowPointer | undefined>(8);

    private constructor() {}

    // 783 obf: bootstrap.baz._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cjd
        method_1744: () => { method_1748: () => { method_1628: () => number; method_1337: () => unknown } };
        // 783 obf: bootstrap._cjz
        sceneManager: { method_1745: () => { method_2437: () => unknown } };
        // 783 obf: bootstrap._clx
        field_2702: { method_1748: (arg0: unknown) => { method_1337: () => unknown } };
        // 783 obf: bootstrap._od
        field_2701: { method_2343: (arg0: unknown) => { method_1337: () => unknown } };
    }): void {
        field_6743 = arg0;
    }

    // 783 obf: bootstrap.baz._cag
    static method_2501(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6744.length; var1++) {
            if (HintArrowList.#field_6744[var1] !== undefined) {
                HintArrowList.#field_6744[var1]!.method_68();
                HintArrowList.#field_6744[var1] = undefined;
            }
            if (HintArrowList.#field_6745[var1] !== undefined) {
                HintArrowList.#field_6745[var1]!.method_68();
                HintArrowList.#field_6745[var1] = undefined;
            }
        }
    }

    // 783 obf: bootstrap.baz._vzz
    static method_3438(arg0: (arg0: HintArrow | undefined) => void): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6744.length; var1++) {
            const var2 = HintArrowList.#field_6744[var1];
            if (var2 !== undefined) {
                arg0(var2);
            }
        }
    }

    // 783 obf: bootstrap.baz._waa
    static method_3829(arg0: {
        // 783 obf: bootstrap._iep
        method_2373: () => number;
    }): boolean {
        for (let var1 = 0; var1 < HintArrowList.#field_6744.length; var1++) {
            const var2 = HintArrowList.#field_6744[var1];
            if (var2 !== undefined && var2.method_3793() === arg0.method_2373()) {
                return true;
            }
        }
        return false;
    }

    // 783 obf: bootstrap.baz.add
    static add(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number | undefined,
        arg5: number | undefined,
        arg6: {
            // 783 obf: bootstrap.level
            level: number;
        },
        arg7: number | undefined
    ): boolean {
        let var1:
            | {
                  // 783 obf: bootstrap._gri
                  method_1444: (arg0: GraphNode) => void;
              }
            | undefined;

        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1810 ');
        }
        const var2 = field_6743.method_1744().method_1748();
        if (var2 === undefined) {
            return false;
        }
        const var3 = new GraphNode();
        const var4 = field_6743.sceneManager.method_1745();

        if (arg1 === HintArrowType.field_3508) {
            const var5 = field_6743.field_2702.method_1748(arg4);
            if (var5 === undefined) {
                return false;
            }
            var1 = var5.method_1337() as {
                // 783 obf: bootstrap._gri
                method_1444: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_3506) {
            const var6 = field_6743.field_2701.method_2343(arg4);
            if (var6 === undefined) {
                return false;
            }
            var1 = var6.method_1337() as {
                // 783 obf: bootstrap._gri
                method_1444: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_3507) {
            if (var4 === null) {
                return false;
            }
            var1 = var4.method_2437() as {
                // 783 obf: bootstrap._gri
                method_1444: (arg0: GraphNode) => void;
            };
        }

        var1!.method_1444(var3);
        let var7 = var2.method_1628();
        if (arg6 !== undefined) {
            var7 = arg6.level;
        }
        const var8 = new (
            HintArrow as (new (
                arg0: typeof field_6743,
                arg1: typeof var3,
                arg2_2: typeof var1,
                arg3: typeof var4,
                arg4_2: typeof var7,
                arg5_2: number,
                arg6_2: typeof arg2,
                arg7_2: typeof arg4,
                arg8: typeof arg5,
                arg9: typeof arg6,
                arg10: typeof arg7
            ) => HintArrow) &
                typeof HintArrow
        )(field_6743, var3, var1, var4, var7, arg1, arg2, arg4, arg5, arg6, arg7);
        var3.method_1440(var8);
        HintArrowList.#field_6744[arg0] = var8;
        if (arg3 !== -1) {
            if (HintArrowList.#field_6745[arg0] !== undefined) {
                HintArrowList.#field_6745[arg0].method_68();
            }
            var1 = var2.method_1337() as {
                // 783 obf: bootstrap._gri
                method_1444: (arg0: GraphNode) => void;
            };
            const var9 = new GraphNode();
            var1.method_1444(var9);
            HintArrowList.#field_6745[arg0] = new (
                HintArrowPointer as (new (
                    arg0: typeof field_6743,
                    arg1: typeof var9,
                    arg2: typeof var1,
                    arg3: typeof var4,
                    arg4_2: typeof var7,
                    arg5: number,
                    arg6_2: number,
                    arg7_2: typeof arg4,
                    arg8: typeof arg6,
                    arg9: typeof arg7
                ) => HintArrowPointer) &
                    typeof HintArrowPointer
            )(field_6743, var9, var1, var4, var7, arg1, arg3, arg4, arg6, arg7);
            var9.method_1440(HintArrowList.#field_6745[arg0]);
            HintArrowList.#field_6745[arg0].method_2043();
        }
        return true;
    }

    // 783 obf: bootstrap.baz._io
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6744.length; var1++) {
            if (HintArrowList.#field_6745[var1] !== undefined) {
                HintArrowList.#field_6745[var1]!.method_2043();
            }
        }
    }

    // 783 obf: bootstrap.baz._rq
    static method_698(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6744.length; var1++) {
            if (HintArrowList.#field_6744[var1] !== undefined) {
                HintArrowList.#field_6744[var1]!.method_698();
            }
            if (HintArrowList.#field_6745[var1] !== undefined) {
                HintArrowList.#field_6745[var1]!.method_3446();
            }
        }
    }

    // 783 obf: bootstrap.baz.remove
    static remove(arg0: number): void {
        if (HintArrowList.#field_6744[arg0] !== undefined) {
            HintArrowList.#field_6744[arg0].method_68();
        }
        HintArrowList.#field_6744[arg0] = undefined;
        if (HintArrowList.#field_6745[arg0] !== undefined) {
            HintArrowList.#field_6745[arg0].method_68();
        }
        HintArrowList.#field_6745[arg0] = undefined;
    }

    // 783 obf: bootstrap.baz._kxp
    static method_3239(arg0: number): boolean {
        return HintArrowList.#field_6744[arg0] !== undefined;
    }
}
