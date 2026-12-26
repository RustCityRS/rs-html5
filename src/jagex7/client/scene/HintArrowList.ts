import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintArrowType } from './HintArrowType';
import { HintArrow } from './entities/HintArrow';
import { HintArrowPointer } from './entities/HintArrowPointer';

// Candidate method: _car = changeMainState
// Candidate method: _rt = mainLogic
// Candidate method: _xfo = forEachHintArrow

// 822 obf: bootstrap.yi.b
let field_7034: {
    // 822 obf: bootstrap._cke
    method_1809: () => { method_1608: () => { method_1630: () => number; method_1355: () => unknown } };
    // 822 obf: bootstrap._cla
    sceneManager: { method_1810: () => { method_1811: () => unknown } };
    // 822 obf: bootstrap._cnc
    field_1592: { method_1608: (arg0: unknown) => { method_1355: () => unknown } };
    // 822 obf: bootstrap._oe
    field_1591: { method_1617: (arg0: unknown) => { method_1355: () => unknown } };
};

// 822 obf: bootstrap.yi.c
// 822 obf: bootstrap.yi
export class HintArrowList {
    // 822 obf: bootstrap.yi.a
    static readonly #field_7035 = new Array<HintArrow | undefined>(8);

    // 822 obf: bootstrap.yi.d
    static readonly #field_7036 = new Array<HintArrowPointer | undefined>(8);

    private constructor() {}

    // 822 obf: bootstrap.yi._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cke
        method_1809: () => { method_1608: () => { method_1630: () => number; method_1355: () => unknown } };
        // 822 obf: bootstrap._cla
        sceneManager: { method_1810: () => { method_1811: () => unknown } };
        // 822 obf: bootstrap._cnc
        field_1592: { method_1608: (arg0: unknown) => { method_1355: () => unknown } };
        // 822 obf: bootstrap._oe
        field_1591: { method_1617: (arg0: unknown) => { method_1355: () => unknown } };
    }): void {
        field_7034 = arg0;
    }

    // 822 obf: bootstrap.yi._car
    static method_2255(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintArrowList.#field_7035.length; var1++) {
            if (HintArrowList.#field_7035[var1] !== undefined) {
                HintArrowList.#field_7035[var1]!.method_150();
                HintArrowList.#field_7035[var1] = undefined;
            }
            if (HintArrowList.#field_7036[var1] !== undefined) {
                HintArrowList.#field_7036[var1]!.method_150();
                HintArrowList.#field_7036[var1] = undefined;
            }
        }
    }

    // 822 obf: bootstrap.yi._xfo
    static method_2968(arg0: (arg0: HintArrow | undefined) => void): void {
        for (let var1 = 0; var1 < HintArrowList.#field_7035.length; var1++) {
            const var2 = HintArrowList.#field_7035[var1];
            if (var2 !== undefined) {
                arg0(var2);
            }
        }
    }

    // 822 obf: bootstrap.yi._xfq
    static method_3479(arg0: {
        // 822 obf: bootstrap._ilr
        method_1737: () => number;
    }): boolean {
        for (let var1 = 0; var1 < HintArrowList.#field_7035.length; var1++) {
            const var2 = HintArrowList.#field_7035[var1];
            if (var2 !== undefined && var2.method_4035() === arg0.method_1737()) {
                return true;
            }
        }
        return false;
    }

    // 822 obf: bootstrap.yi.add
    static add(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number | undefined,
        arg5: number | undefined,
        arg6: {
            // 822 obf: bootstrap.level
            level: number;
        },
        arg7: number | undefined
    ): boolean {
        let var1:
            | {
                  // 822 obf: bootstrap._gyc
                  method_1237: (arg0: GraphNode) => void;
              }
            | undefined;

        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1669 ');
        }
        const var2 = field_7034.method_1809().method_1608();
        if (var2 === undefined) {
            return false;
        }
        const var3 = new GraphNode();
        const var4 = field_7034.sceneManager.method_1810();

        if (arg1 === HintArrowType.field_3084) {
            const var5 = field_7034.field_1592.method_1608(arg4);
            if (var5 === undefined) {
                return false;
            }
            var1 = var5.method_1355() as {
                // 822 obf: bootstrap._gyc
                method_1237: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_3082) {
            const var6 = field_7034.field_1591.method_1617(arg4);
            if (var6 === undefined) {
                return false;
            }
            var1 = var6.method_1355() as {
                // 822 obf: bootstrap._gyc
                method_1237: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_3083) {
            if (var4 === null) {
                return false;
            }
            var1 = var4.method_1811() as {
                // 822 obf: bootstrap._gyc
                method_1237: (arg0: GraphNode) => void;
            };
        }

        var1!.method_1237(var3);
        let var7 = var2.method_1630();
        if (arg6 !== undefined) {
            var7 = arg6.level;
        }
        const var8 = new (
            HintArrow as (new (
                arg0: typeof field_7034,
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
        )(field_7034, var3, var1, var4, var7, arg1, arg2, arg4, arg5, arg6, arg7);
        var3.method_1872(var8);
        HintArrowList.#field_7035[arg0] = var8;
        if (arg3 !== -1) {
            if (HintArrowList.#field_7036[arg0] !== undefined) {
                HintArrowList.#field_7036[arg0].method_150();
            }
            var1 = var2.method_1355() as {
                // 822 obf: bootstrap._gyc
                method_1237: (arg0: GraphNode) => void;
            };
            const var9 = new GraphNode();
            var1.method_1237(var9);
            HintArrowList.#field_7036[arg0] = new (
                HintArrowPointer as (new (
                    arg0: typeof field_7034,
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
            )(field_7034, var9, var1, var4, var7, arg1, arg3, arg4, arg6, arg7);
            var9.method_1872(HintArrowList.#field_7036[arg0]);
            HintArrowList.#field_7036[arg0].method_1529();
        }
        return true;
    }

    // 822 obf: bootstrap.yi._jf
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_7035.length; var1++) {
            if (HintArrowList.#field_7036[var1] !== undefined) {
                HintArrowList.#field_7036[var1]!.method_1529();
            }
        }
    }

    // 822 obf: bootstrap.yi._rt
    static method_196(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_7035.length; var1++) {
            if (HintArrowList.#field_7035[var1] !== undefined) {
                HintArrowList.#field_7035[var1]!.method_196();
            }
            if (HintArrowList.#field_7036[var1] !== undefined) {
                HintArrowList.#field_7036[var1]!.method_2647();
            }
        }
    }

    // 822 obf: bootstrap.yi.remove
    static remove(arg0: number): void {
        if (HintArrowList.#field_7035[arg0] !== undefined) {
            HintArrowList.#field_7035[arg0].method_150();
        }
        HintArrowList.#field_7035[arg0] = undefined;
        if (HintArrowList.#field_7036[arg0] !== undefined) {
            HintArrowList.#field_7036[arg0].method_150();
        }
        HintArrowList.#field_7036[arg0] = undefined;
    }

    // 822 obf: bootstrap.yi._lgv
    static method_3067(arg0: number): boolean {
        return HintArrowList.#field_7035[arg0] !== undefined;
    }
}
