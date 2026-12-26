import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintArrowType } from './HintArrowType';
import { HintArrow } from './entities/HintArrow';
import { HintArrowPointer } from './entities/HintArrowPointer';

// Candidate method: _cbr = changeMainState
// Candidate method: _sg = mainLogic
// Candidate method: _xpt = forEachHintArrow

// 831 obf: bootstrap.bsj.b
let field_6401: {
    // 831 obf: bootstrap._clb
    method_1810: () => { method_1690: () => { method_1637: () => number; method_1290: () => unknown } };
    // 831 obf: bootstrap._clu
    sceneManager: { method_1811: () => { method_1812: () => unknown } };
    // 831 obf: bootstrap._cnv
    field_2178: { method_1690: (arg0: unknown) => { method_1290: () => unknown } };
    // 831 obf: bootstrap._om
    field_2177: { method_1699: (arg0: unknown) => { method_1290: () => unknown } };
};

// 831 obf: bootstrap.bsj.c
// 831 obf: bootstrap.bsj
export class HintArrowList {
    // 831 obf: bootstrap.bsj.a
    static readonly #field_6402 = new Array<HintArrow | undefined>(8);

    // 831 obf: bootstrap.bsj.d
    static readonly #field_6403 = new Array<HintArrowPointer | undefined>(8);

    private constructor() {}

    // 831 obf: bootstrap.bsj._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._clb
        method_1810: () => { method_1690: () => { method_1637: () => number; method_1290: () => unknown } };
        // 831 obf: bootstrap._clu
        sceneManager: { method_1811: () => { method_1812: () => unknown } };
        // 831 obf: bootstrap._cnv
        field_2178: { method_1690: (arg0: unknown) => { method_1290: () => unknown } };
        // 831 obf: bootstrap._om
        field_2177: { method_1699: (arg0: unknown) => { method_1290: () => unknown } };
    }): void {
        field_6401 = arg0;
    }

    // 831 obf: bootstrap.bsj._cbr
    static method_1898(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6402.length; var1++) {
            if (HintArrowList.#field_6402[var1] !== undefined) {
                HintArrowList.#field_6402[var1]!.method_420();
                HintArrowList.#field_6402[var1] = undefined;
            }
            if (HintArrowList.#field_6403[var1] !== undefined) {
                HintArrowList.#field_6403[var1]!.method_420();
                HintArrowList.#field_6403[var1] = undefined;
            }
        }
    }

    // 831 obf: bootstrap.bsj._xpt
    static method_3248(arg0: (arg0: HintArrow | undefined) => void): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6402.length; var1++) {
            const var2 = HintArrowList.#field_6402[var1];
            if (var2 !== undefined) {
                arg0(var2);
            }
        }
    }

    // 831 obf: bootstrap.bsj._xpu
    static method_3580(arg0: {
        // 831 obf: bootstrap._iro
        method_1734: () => number;
    }): boolean {
        for (let var1 = 0; var1 < HintArrowList.#field_6402.length; var1++) {
            const var2 = HintArrowList.#field_6402[var1];
            if (var2 !== undefined && var2.method_2804() === arg0.method_1734()) {
                return true;
            }
        }
        return false;
    }

    // 831 obf: bootstrap.bsj.add
    static add(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number | undefined,
        arg5: number | undefined,
        arg6: {
            // 831 obf: bootstrap.level
            level: number;
        },
        arg7: number | undefined
    ): boolean {
        let var1:
            | {
                  // 831 obf: bootstrap._had
                  method_1059: (arg0: GraphNode) => void;
              }
            | undefined;

        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('931 ');
        }
        const var2 = field_6401.method_1810().method_1690();
        if (var2 === undefined) {
            return false;
        }
        const var3 = new GraphNode();
        const var4 = field_6401.sceneManager.method_1811();

        if (arg1 === HintArrowType.field_3373) {
            const var5 = field_6401.field_2178.method_1690(arg4);
            if (var5 === undefined) {
                return false;
            }
            var1 = var5.method_1290() as {
                // 831 obf: bootstrap._had
                method_1059: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_3371) {
            const var6 = field_6401.field_2177.method_1699(arg4);
            if (var6 === undefined) {
                return false;
            }
            var1 = var6.method_1290() as {
                // 831 obf: bootstrap._had
                method_1059: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_3372) {
            if (var4 === null) {
                return false;
            }
            var1 = var4.method_1812() as {
                // 831 obf: bootstrap._had
                method_1059: (arg0: GraphNode) => void;
            };
        }

        var1!.method_1059(var3);
        let var7 = var2.method_1637();
        if (arg6 !== undefined) {
            var7 = arg6.level;
        }
        const var8 = new (
            HintArrow as (new (
                arg0: typeof field_6401,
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
        )(field_6401, var3, var1, var4, var7, arg1, arg2, arg4, arg5, arg6, arg7);
        var3.method_1886(var8);
        HintArrowList.#field_6402[arg0] = var8;
        if (arg3 !== -1) {
            if (HintArrowList.#field_6403[arg0] !== undefined) {
                HintArrowList.#field_6403[arg0].method_420();
            }
            var1 = var2.method_1290() as {
                // 831 obf: bootstrap._had
                method_1059: (arg0: GraphNode) => void;
            };
            const var9 = new GraphNode();
            var1.method_1059(var9);
            HintArrowList.#field_6403[arg0] = new (
                HintArrowPointer as (new (
                    arg0: typeof field_6401,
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
            )(field_6401, var9, var1, var4, var7, arg1, arg3, arg4, arg6, arg7);
            var9.method_1886(HintArrowList.#field_6403[arg0]);
            HintArrowList.#field_6403[arg0].method_1507();
        }
        return true;
    }

    // 831 obf: bootstrap.bsj._iv
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6402.length; var1++) {
            if (HintArrowList.#field_6403[var1] !== undefined) {
                HintArrowList.#field_6403[var1]!.method_1507();
            }
        }
    }

    // 831 obf: bootstrap.bsj._sg
    static method_434(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6402.length; var1++) {
            if (HintArrowList.#field_6402[var1] !== undefined) {
                HintArrowList.#field_6402[var1]!.method_434();
            }
            if (HintArrowList.#field_6403[var1] !== undefined) {
                HintArrowList.#field_6403[var1]!.method_3560();
            }
        }
    }

    // 831 obf: bootstrap.bsj.remove
    static remove(arg0: number): void {
        if (HintArrowList.#field_6402[arg0] !== undefined) {
            HintArrowList.#field_6402[arg0].method_420();
        }
        HintArrowList.#field_6402[arg0] = undefined;
        if (HintArrowList.#field_6403[arg0] !== undefined) {
            HintArrowList.#field_6403[arg0].method_420();
        }
        HintArrowList.#field_6403[arg0] = undefined;
    }

    // 831 obf: bootstrap.bsj._lmu
    static method_3581(arg0: number): boolean {
        return HintArrowList.#field_6402[arg0] !== undefined;
    }
}
