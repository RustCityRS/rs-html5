import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintArrowType } from './HintArrowType';
import { HintArrow } from './entities/HintArrow';
import { HintArrowPointer } from './entities/HintArrowPointer';

// Candidate method: _rz = mainLogic
// Candidate method: _xtx = forEachHintArrow

// 854 obf: bootstrap.lg.a
let field_5838: {
    // 854 obf: bootstrap._ckq
    method_2311: () => { method_2315: () => { method_1446: () => number; method_1079: () => unknown } };
    // 854 obf: bootstrap._clo
    sceneManager: { method_2308: () => { method_2193: () => unknown } };
    // 854 obf: bootstrap._cns
    field_2342: { method_2315: (arg0: unknown) => { method_1079: () => unknown } };
    // 854 obf: bootstrap._oi
    field_2341: { method_2314: (arg0: unknown) => { method_1079: () => unknown } };
};

// 854 obf: bootstrap.lg.c
// 854 obf: bootstrap.lg
export class HintArrowList {
    // 854 obf: bootstrap.lg.b
    static readonly #field_5839 = new Array<HintArrow | undefined>(8);

    // 854 obf: bootstrap.lg.d
    static readonly #field_5840 = new Array<HintArrowPointer | undefined>(8);

    private constructor() {}

    // 854 obf: bootstrap.lg._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._ckq
        method_2311: () => { method_2315: () => { method_1446: () => number; method_1079: () => unknown } };
        // 854 obf: bootstrap._clo
        sceneManager: { method_2308: () => { method_2193: () => unknown } };
        // 854 obf: bootstrap._cns
        field_2342: { method_2315: (arg0: unknown) => { method_1079: () => unknown } };
        // 854 obf: bootstrap._oi
        field_2341: { method_2314: (arg0: unknown) => { method_1079: () => unknown } };
    }): void {
        field_5838 = arg0;
    }

    // 854 obf: bootstrap.lg._cau
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintArrowList.#field_5839.length; var1++) {
            if (HintArrowList.#field_5839[var1] !== undefined) {
                HintArrowList.#field_5839[var1]!.method_302();
                HintArrowList.#field_5839[var1] = undefined;
            }
            if (HintArrowList.#field_5840[var1] !== undefined) {
                HintArrowList.#field_5840[var1]!.method_302();
                HintArrowList.#field_5840[var1] = undefined;
            }
        }
    }

    // 854 obf: bootstrap.lg._xtx
    static method_2321(arg0: (arg0: HintArrow | undefined) => void): void {
        for (let var1 = 0; var1 < HintArrowList.#field_5839.length; var1++) {
            const var2 = HintArrowList.#field_5839[var1];
            if (var2 !== undefined) {
                arg0(var2);
            }
        }
    }

    // 854 obf: bootstrap.lg._xty
    static method_2322(arg0: {
        // 854 obf: bootstrap._ipq
        method_2312: () => number;
    }): boolean {
        for (let var1 = 0; var1 < HintArrowList.#field_5839.length; var1++) {
            const var2 = HintArrowList.#field_5839[var1];
            if (var2 !== undefined && var2.method_2319() === arg0.method_2312()) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: bootstrap.lg.add
    static add(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number | undefined,
        arg5: number | undefined,
        arg6: {
            // 854 obf: bootstrap.level
            level: number;
        },
        arg7: number | undefined
    ): boolean {
        let var1:
            | {
                  // 854 obf: bootstrap._gyg
                  method_854: (arg0: GraphNode) => void;
              }
            | undefined;

        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1948 ');
        }
        const var2 = field_5838.method_2311().method_2315();
        if (var2 === undefined) {
            return false;
        }
        const var3 = new GraphNode();
        const var4 = field_5838.sceneManager.method_2308();

        if (arg1 === HintArrowType.field_2832) {
            const var5 = field_5838.field_2342.method_2315(arg4);
            if (var5 === undefined) {
                return false;
            }
            var1 = var5.method_1079() as {
                // 854 obf: bootstrap._gyg
                method_854: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_2830) {
            const var6 = field_5838.field_2341.method_2314(arg4);
            if (var6 === undefined) {
                return false;
            }
            var1 = var6.method_1079() as {
                // 854 obf: bootstrap._gyg
                method_854: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_2831) {
            if (var4 === null) {
                return false;
            }
            var1 = var4.method_2193() as {
                // 854 obf: bootstrap._gyg
                method_854: (arg0: GraphNode) => void;
            };
        }

        var1!.method_854(var3);
        let var7 = var2.method_1446();
        if (arg6 !== undefined) {
            var7 = arg6.level;
        }
        const var8 = new (
            HintArrow as (new (
                arg0: typeof field_5838,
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
        )(field_5838, var3, var1, var4, var7, arg1, arg2, arg4, arg5, arg6, arg7);
        var3.method_1761(var8);
        HintArrowList.#field_5839[arg0] = var8;
        if (arg3 !== -1) {
            if (HintArrowList.#field_5840[arg0] !== undefined) {
                HintArrowList.#field_5840[arg0].method_302();
            }
            var1 = var2.method_1079() as {
                // 854 obf: bootstrap._gyg
                method_854: (arg0: GraphNode) => void;
            };
            const var9 = new GraphNode();
            var1.method_854(var9);
            HintArrowList.#field_5840[arg0] = new (
                HintArrowPointer as (new (
                    arg0: typeof field_5838,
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
            )(field_5838, var9, var1, var4, var7, arg1, arg3, arg4, arg6, arg7);
            var9.method_1761(HintArrowList.#field_5840[arg0]);
            HintArrowList.#field_5840[arg0].method_1616();
        }
        return true;
    }

    // 854 obf: bootstrap.lg._jg
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_5839.length; var1++) {
            if (HintArrowList.#field_5840[var1] !== undefined) {
                HintArrowList.#field_5840[var1]!.method_1616();
            }
        }
    }

    // 854 obf: bootstrap.lg._rz
    static method_291(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_5839.length; var1++) {
            if (HintArrowList.#field_5839[var1] !== undefined) {
                HintArrowList.#field_5839[var1]!.method_291();
            }
            if (HintArrowList.#field_5840[var1] !== undefined) {
                HintArrowList.#field_5840[var1]!.method_2317();
            }
        }
    }

    // 854 obf: bootstrap.lg.remove
    static remove(arg0: number): void {
        if (HintArrowList.#field_5839[arg0] !== undefined) {
            HintArrowList.#field_5839[arg0].method_302();
        }
        HintArrowList.#field_5839[arg0] = undefined;
        if (HintArrowList.#field_5840[arg0] !== undefined) {
            HintArrowList.#field_5840[arg0].method_302();
        }
        HintArrowList.#field_5840[arg0] = undefined;
    }

    // 854 obf: bootstrap.lg._llq
    static method_2323(arg0: number): boolean {
        return HintArrowList.#field_5839[arg0] !== undefined;
    }
}
