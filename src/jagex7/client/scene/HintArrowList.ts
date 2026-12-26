import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintArrowType } from './HintArrowType';
import { HintArrow } from './entities/HintArrow';
import { HintArrowPointer } from './entities/HintArrowPointer';

// Candidate method: _cav = changeMainState
// Candidate method: _rm = mainLogic
// Candidate method: _wnu = forEachHintArrow

// 789 obf: bootstrap.rc.b
let field_6729: {
    // 789 obf: bootstrap._ckb
    method_1784: () => { method_1629: () => { method_1393: () => number; method_1266: () => unknown } };
    // 789 obf: bootstrap._ckr
    sceneManager: { method_1785: () => { method_1786: () => unknown } };
    // 789 obf: bootstrap._cms
    field_1663: { method_1629: (arg0: unknown) => { method_1266: () => unknown } };
    // 789 obf: bootstrap._oc
    field_1662: { method_1638: (arg0: unknown) => { method_1266: () => unknown } };
};

// 789 obf: bootstrap.rc.c
// 789 obf: bootstrap.rc
export class HintArrowList {
    // 789 obf: bootstrap.rc.a
    static readonly #field_6730 = new Array<HintArrow | undefined>(8);

    // 789 obf: bootstrap.rc.d
    static readonly #field_6731 = new Array<HintArrowPointer | undefined>(8);

    private constructor() {}

    // 789 obf: bootstrap.rc._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._ckb
        method_1784: () => { method_1629: () => { method_1393: () => number; method_1266: () => unknown } };
        // 789 obf: bootstrap._ckr
        sceneManager: { method_1785: () => { method_1786: () => unknown } };
        // 789 obf: bootstrap._cms
        field_1663: { method_1629: (arg0: unknown) => { method_1266: () => unknown } };
        // 789 obf: bootstrap._oc
        field_1662: { method_1638: (arg0: unknown) => { method_1266: () => unknown } };
    }): void {
        field_6729 = arg0;
    }

    // 789 obf: bootstrap.rc._cav
    static method_1923(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6730.length; var1++) {
            if (HintArrowList.#field_6730[var1] !== undefined) {
                HintArrowList.#field_6730[var1]!.method_135();
                HintArrowList.#field_6730[var1] = undefined;
            }
            if (HintArrowList.#field_6731[var1] !== undefined) {
                HintArrowList.#field_6731[var1]!.method_135();
                HintArrowList.#field_6731[var1] = undefined;
            }
        }
    }

    // 789 obf: bootstrap.rc._wnu
    static method_3880(arg0: (arg0: HintArrow | undefined) => void): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6730.length; var1++) {
            const var2 = HintArrowList.#field_6730[var1];
            if (var2 !== undefined) {
                arg0(var2);
            }
        }
    }

    // 789 obf: bootstrap.rc._wnw
    static method_3936(arg0: {
        // 789 obf: bootstrap._igq
        method_1712: () => number;
    }): boolean {
        for (let var1 = 0; var1 < HintArrowList.#field_6730.length; var1++) {
            const var2 = HintArrowList.#field_6730[var1];
            if (var2 !== undefined && var2.method_3198() === arg0.method_1712()) {
                return true;
            }
        }
        return false;
    }

    // 789 obf: bootstrap.rc.add
    static add(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number | undefined,
        arg5: number | undefined,
        arg6: {
            // 789 obf: bootstrap.level
            level: number;
        },
        arg7: number | undefined
    ): boolean {
        let var1:
            | {
                  // 789 obf: bootstrap._gtv
                  method_437: (arg0: GraphNode) => void;
              }
            | undefined;

        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1351 ');
        }
        const var2 = field_6729.method_1784().method_1629();
        if (var2 === undefined) {
            return false;
        }
        const var3 = new GraphNode();
        const var4 = field_6729.sceneManager.method_1785();

        if (arg1 === HintArrowType.field_3543) {
            const var5 = field_6729.field_1663.method_1629(arg4);
            if (var5 === undefined) {
                return false;
            }
            var1 = var5.method_1266() as {
                // 789 obf: bootstrap._gtv
                method_437: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_3541) {
            const var6 = field_6729.field_1662.method_1638(arg4);
            if (var6 === undefined) {
                return false;
            }
            var1 = var6.method_1266() as {
                // 789 obf: bootstrap._gtv
                method_437: (arg0: GraphNode) => void;
            };
        } else if (arg1 === HintArrowType.field_3542) {
            if (var4 === null) {
                return false;
            }
            var1 = var4.method_1786() as {
                // 789 obf: bootstrap._gtv
                method_437: (arg0: GraphNode) => void;
            };
        }

        var1!.method_437(var3);
        let var7 = var2.method_1393();
        if (arg6 !== undefined) {
            var7 = arg6.level;
        }
        const var8 = new (
            HintArrow as (new (
                arg0: typeof field_6729,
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
        )(field_6729, var3, var1, var4, var7, arg1, arg2, arg4, arg5, arg6, arg7);
        var3.method_1951(var8);
        HintArrowList.#field_6730[arg0] = var8;
        if (arg3 !== -1) {
            if (HintArrowList.#field_6731[arg0] !== undefined) {
                HintArrowList.#field_6731[arg0].method_135();
            }
            var1 = var2.method_1266() as {
                // 789 obf: bootstrap._gtv
                method_437: (arg0: GraphNode) => void;
            };
            const var9 = new GraphNode();
            var1.method_437(var9);
            HintArrowList.#field_6731[arg0] = new (
                HintArrowPointer as (new (
                    arg0: typeof field_6729,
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
            )(field_6729, var9, var1, var4, var7, arg1, arg3, arg4, arg6, arg7);
            var9.method_1951(HintArrowList.#field_6731[arg0]);
            HintArrowList.#field_6731[arg0].method_1537();
        }
        return true;
    }

    // 789 obf: bootstrap.rc._it
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6730.length; var1++) {
            if (HintArrowList.#field_6731[var1] !== undefined) {
                HintArrowList.#field_6731[var1]!.method_1537();
            }
        }
    }

    // 789 obf: bootstrap.rc._rm
    static method_142(): void {
        for (let var1 = 0; var1 < HintArrowList.#field_6730.length; var1++) {
            if (HintArrowList.#field_6730[var1] !== undefined) {
                HintArrowList.#field_6730[var1]!.method_142();
            }
            if (HintArrowList.#field_6731[var1] !== undefined) {
                HintArrowList.#field_6731[var1]!.method_3201();
            }
        }
    }

    // 789 obf: bootstrap.rc.remove
    static remove(arg0: number): void {
        if (HintArrowList.#field_6730[arg0] !== undefined) {
            HintArrowList.#field_6730[arg0].method_135();
        }
        HintArrowList.#field_6730[arg0] = undefined;
        if (HintArrowList.#field_6731[arg0] !== undefined) {
            HintArrowList.#field_6731[arg0].method_135();
        }
        HintArrowList.#field_6731[arg0] = undefined;
    }

    // 789 obf: bootstrap.rc._lce
    static method_2314(arg0: number): boolean {
        return HintArrowList.#field_6730[arg0] !== undefined;
    }
}
