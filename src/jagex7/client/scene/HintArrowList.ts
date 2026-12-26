import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintArrowType } from './HintArrowType';
import { HintArrow } from './entities/HintArrow';
import { HintArrowPointer } from './entities/HintArrowPointer';

// Candidate method: _rw = mainLogic
// Candidate method: _xum = forEachHintArrow

// 855 obf: bootstrap.btr.b
let field_6797: {
    // 855 obf: bootstrap._cka
    method_1149: () => { method_1150: () => { method_1151: () => number; method_1336: () => unknown } };
    // 855 obf: bootstrap._ckv
    sceneManager: { method_1323: () => { method_2376: () => unknown } };
    // 855 obf: bootstrap._cmw
    field_1583: { method_1150: (arg0: unknown) => { method_1336: () => unknown } };
    // 855 obf: bootstrap._ol
    field_2318: { method_2010: (arg0: unknown) => { method_1336: () => unknown } };
};

// 855 obf: bootstrap.btr.c
// 855 obf: bootstrap.btr
export class HintArrowList {
    // 855 obf: bootstrap.btr.a
    static readonly #field_6798 = new Array<HintArrow | undefined>(8);

    // 855 obf: bootstrap.btr.d
    static readonly #field_6799 = new Array<HintArrowPointer | undefined>(8);

    private constructor() {}

    // 855 obf: bootstrap.btr._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cka
        method_1149: () => { method_1150: () => { method_1151: () => number; method_1336: () => unknown } };
        // 855 obf: bootstrap._ckv
        sceneManager: { method_1323: () => { method_2376: () => unknown } };
        // 855 obf: bootstrap._cmw
        field_1583: { method_1150: (arg0: unknown) => { method_1336: () => unknown } };
        // 855 obf: bootstrap._ol
        field_2318: { method_2010: (arg0: unknown) => { method_1336: () => unknown } };
    }): void {
        field_6797 = arg0;
    }

    // 855 obf: bootstrap.btr._cag
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6798.length; var1++) {
            if (HintArrowList.#field_6798[var1] !== undefined) {
                HintArrowList.#field_6798[var1]!.method_93();
                HintArrowList.#field_6798[var1] = undefined;
            }
            if (HintArrowList.#field_6799[var1] !== undefined) {
                HintArrowList.#field_6799[var1]!.method_93();
                HintArrowList.#field_6799[var1] = undefined;
            }
        }
    }

    // 855 obf: bootstrap.btr._xum
    static method_3956(arg0: (arg0: HintArrow | undefined) => void): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6798.length; var1++) {
            const var2 = HintArrowList.#field_6798[var1];
            if (var2 !== undefined) {
                arg0(var2);
            }
        }
    }

    // 855 obf: bootstrap.btr._xun
    static method_3419(arg0: {
        // 855 obf: bootstrap._ipt
        method_1153: () => number;
    }): boolean {
        for (let var1 = 0; var1 < HintArrowList.#field_6798.length; var1++) {
            const var2 = HintArrowList.#field_6798[var1];
            if (var2 !== undefined && var2.method_3954() === arg0.method_1153()) {
                return true;
            }
        }
        return false;
    }

    // 855 obf: bootstrap.btr.add
    static add(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number | undefined,
        arg5: number | undefined,
        arg6: {
            // 855 obf: bootstrap.level
            level: number;
        },
        arg7: number | undefined
    ): boolean {
        let var1:
            | {
                  // 855 obf: bootstrap._gyl
                  method_1022: (arg0: GraphNode) => void;
              }
            | undefined;

        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1739 ');
        }
        const var2 = field_6797.method_1149().method_1150();
        if (var2 === undefined) {
            return false;
        }
        const var3 = new GraphNode();
        const var4 = field_6797.sceneManager.method_1323();

        if (arg1 === HintArrowType.field_3668) {
            const var5 = field_6797.field_1583.method_1150(arg4);
            if (var5 === undefined) {
                return false;
            }
            var1 = var5.method_1336() as {
                // 855 obf: bootstrap._gyl
                method_1022: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_3666) {
            const var6 = field_6797.field_2318.method_2010(arg4);
            if (var6 === undefined) {
                return false;
            }
            var1 = var6.method_1336() as {
                // 855 obf: bootstrap._gyl
                method_1022: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_3667) {
            if (var4 === null) {
                return false;
            }
            var1 = var4.method_2376() as {
                // 855 obf: bootstrap._gyl
                method_1022: (arg0: GraphNode) => void;
            };
        }

        var1!.method_1022(var3);
        let var7 = var2.method_1151();
        if (arg6 !== undefined) {
            var7 = arg6.level;
        }
        const var8 = new (
            HintArrow as (new (
                arg0: typeof field_6797,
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
        )(field_6797, var3, var1, var4, var7, arg1, arg2, arg4, arg5, arg6, arg7);
        var3.method_2190(var8);
        HintArrowList.#field_6798[arg0] = var8;
        if (arg3 !== -1) {
            if (HintArrowList.#field_6799[arg0] !== undefined) {
                HintArrowList.#field_6799[arg0].method_93();
            }
            var1 = var2.method_1336() as {
                // 855 obf: bootstrap._gyl
                method_1022: (arg0: GraphNode) => void;
            };
            const var9 = new GraphNode();
            var1.method_1022(var9);
            HintArrowList.#field_6799[arg0] = new (
                HintArrowPointer as (new (
                    arg0: typeof field_6797,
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
            )(field_6797, var9, var1, var4, var7, arg1, arg3, arg4, arg6, arg7);
            var9.method_2190(HintArrowList.#field_6799[arg0]);
            HintArrowList.#field_6799[arg0].method_1712();
        }
        return true;
    }

    // 855 obf: bootstrap.btr._iu
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6798.length; var1++) {
            if (HintArrowList.#field_6799[var1] !== undefined) {
                HintArrowList.#field_6799[var1]!.method_1712();
            }
        }
    }

    // 855 obf: bootstrap.btr._rw
    static method_124(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6798.length; var1++) {
            if (HintArrowList.#field_6798[var1] !== undefined) {
                HintArrowList.#field_6798[var1]!.method_124();
            }
            if (HintArrowList.#field_6799[var1] !== undefined) {
                HintArrowList.#field_6799[var1]!.method_3952();
            }
        }
    }

    // 855 obf: bootstrap.btr.remove
    static remove(arg0: number): void {
        if (HintArrowList.#field_6798[arg0] !== undefined) {
            HintArrowList.#field_6798[arg0].method_93();
        }
        HintArrowList.#field_6798[arg0] = undefined;
        if (HintArrowList.#field_6799[arg0] !== undefined) {
            HintArrowList.#field_6799[arg0].method_93();
        }
        HintArrowList.#field_6799[arg0] = undefined;
    }

    // 855 obf: bootstrap.btr._llv
    static method_3649(arg0: number): boolean {
        return HintArrowList.#field_6798[arg0] !== undefined;
    }
}
