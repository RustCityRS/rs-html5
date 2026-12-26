import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintArrowType } from './HintArrowType';
import { HintArrow } from './entities/HintArrow';
import { HintArrowPointer } from './entities/HintArrowPointer';

// Candidate method: _can = changeMainState
// Candidate method: _rn = mainLogic
// Candidate method: _vzi = forEachHintArrow

// 780 obf: bootstrap.bil.a
let field_6579: {
    // 780 obf: bootstrap._cjq
    method_1523: () => { method_1481: () => { method_1394: () => number; method_1100: () => unknown } };
    // 780 obf: bootstrap._ckk
    sceneManager: { method_1518: () => { method_1548: () => unknown } };
    // 780 obf: bootstrap._cmm
    field_1460: { method_1481: (arg0: unknown) => { method_1100: () => unknown } };
    // 780 obf: bootstrap._nv
    field_1461: { method_1482: (arg0: unknown) => { method_1100: () => unknown } };
};

// 780 obf: bootstrap.bil.c
// 780 obf: bootstrap.bil
export class HintArrowList {
    // 780 obf: bootstrap.bil.b
    static readonly #field_6580 = new Array<HintArrow | undefined>(8);

    // 780 obf: bootstrap.bil.d
    static readonly #field_6581 = new Array<HintArrowPointer | undefined>(8);

    private constructor() {}

    // 780 obf: bootstrap.bil._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cjq
        method_1523: () => { method_1481: () => { method_1394: () => number; method_1100: () => unknown } };
        // 780 obf: bootstrap._ckk
        sceneManager: { method_1518: () => { method_1548: () => unknown } };
        // 780 obf: bootstrap._cmm
        field_1460: { method_1481: (arg0: unknown) => { method_1100: () => unknown } };
        // 780 obf: bootstrap._nv
        field_1461: { method_1482: (arg0: unknown) => { method_1100: () => unknown } };
    }): void {
        field_6579 = arg0;
    }

    // 780 obf: bootstrap.bil._can
    static method_1549(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6580.length; var1++) {
            if (HintArrowList.#field_6580[var1] !== undefined) {
                HintArrowList.#field_6580[var1]!.method_607();
                HintArrowList.#field_6580[var1] = undefined;
            }
            if (HintArrowList.#field_6581[var1] !== undefined) {
                HintArrowList.#field_6581[var1]!.method_607();
                HintArrowList.#field_6581[var1] = undefined;
            }
        }
    }

    // 780 obf: bootstrap.bil._vzi
    static method_3087(arg0: (arg0: HintArrow | undefined) => void): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6580.length; var1++) {
            const var2 = HintArrowList.#field_6580[var1];
            if (var2 !== undefined) {
                arg0(var2);
            }
        }
    }

    // 780 obf: bootstrap.bil._vzk
    static method_3084(arg0: {
        // 780 obf: bootstrap._iff
        method_1524: () => number;
    }): boolean {
        for (let var1 = 0; var1 < HintArrowList.#field_6580.length; var1++) {
            const var2 = HintArrowList.#field_6580[var1];
            if (var2 !== undefined && var2.method_3797() === arg0.method_1524()) {
                return true;
            }
        }
        return false;
    }

    // 780 obf: bootstrap.bil.add
    static add(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number | undefined,
        arg5: number | undefined,
        arg6: {
            // 780 obf: bootstrap.level
            level: number;
        },
        arg7: number | undefined
    ): boolean {
        let var1:
            | {
                  // 780 obf: bootstrap._grs
                  method_1092: (arg0: GraphNode) => void;
              }
            | undefined;

        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1525 ');
        }
        const var2 = field_6579.method_1523().method_1481();
        if (var2 === undefined) {
            return false;
        }
        const var3 = new GraphNode();
        const var4 = field_6579.sceneManager.method_1518();

        if (arg1 === HintArrowType.field_3527) {
            const var5 = field_6579.field_1460.method_1481(arg4);
            if (var5 === undefined) {
                return false;
            }
            var1 = var5.method_1100() as {
                // 780 obf: bootstrap._grs
                method_1092: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_3525) {
            const var6 = field_6579.field_1461.method_1482(arg4);
            if (var6 === undefined) {
                return false;
            }
            var1 = var6.method_1100() as {
                // 780 obf: bootstrap._grs
                method_1092: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_3526) {
            if (var4 === null) {
                return false;
            }
            var1 = var4.method_1548() as {
                // 780 obf: bootstrap._grs
                method_1092: (arg0: GraphNode) => void;
            };
        }

        var1!.method_1092(var3);
        let var7 = var2.method_1394();
        if (arg6 !== undefined) {
            var7 = arg6.level;
        }
        const var8 = new (
            HintArrow as (new (
                arg0: typeof field_6579,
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
        )(field_6579, var3, var1, var4, var7, arg1, arg2, arg4, arg5, arg6, arg7);
        var3.method_1537(var8);
        HintArrowList.#field_6580[arg0] = var8;
        if (arg1 === HintArrowType.field_3526 && arg3 !== -1) {
            if (HintArrowList.#field_6581[arg0] !== undefined) {
                HintArrowList.#field_6581[arg0].method_607();
            }
            var1 = var2.method_1100() as {
                // 780 obf: bootstrap._grs
                method_1092: (arg0: GraphNode) => void;
            };
            const var9 = new GraphNode();
            var1.method_1092(var9);
            HintArrowList.#field_6581[arg0] = new (
                HintArrowPointer as (new (
                    arg0: typeof field_6579,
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
            )(field_6579, var9, var1, var4, var7, arg1, arg3, arg4, arg6, arg7);
            var9.method_1537(HintArrowList.#field_6581[arg0]);
            HintArrowList.#field_6581[arg0].method_1470();
        }
        return true;
    }

    // 780 obf: bootstrap.bil._ij
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6580.length; var1++) {
            if (HintArrowList.#field_6581[var1] !== undefined) {
                HintArrowList.#field_6581[var1]!.method_1470();
            }
        }
    }

    // 780 obf: bootstrap.bil._rn
    static method_567(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6580.length; var1++) {
            if (HintArrowList.#field_6580[var1] !== undefined) {
                HintArrowList.#field_6580[var1]!.method_567();
            }
            if (HintArrowList.#field_6581[var1] !== undefined) {
                HintArrowList.#field_6581[var1]!.method_1485();
            }
        }
    }

    // 780 obf: bootstrap.bil.remove
    static remove(arg0: number): void {
        if (HintArrowList.#field_6580[arg0] !== undefined) {
            HintArrowList.#field_6580[arg0].method_607();
        }
        HintArrowList.#field_6580[arg0] = undefined;
        if (HintArrowList.#field_6581[arg0] !== undefined) {
            HintArrowList.#field_6581[arg0].method_607();
        }
        HintArrowList.#field_6581[arg0] = undefined;
    }

    // 780 obf: bootstrap.bil._kyd
    static method_3182(arg0: number): boolean {
        return HintArrowList.#field_6580[arg0] !== undefined;
    }
}
