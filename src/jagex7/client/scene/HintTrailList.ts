import type { Packet } from '../../bytepacking/Packet';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintTrail } from './entities/HintTrail';

// Candidate method: _can = changeMainState

// 780 obf: bootstrap.bde.a
let field_6576: {
    // 780 obf: bootstrap._cjq
    method_1523: () => { method_1481: () => { method_1394: () => unknown } };
    // 780 obf: bootstrap._ckk
    sceneManager: { method_1518: () => { method_1548: () => { method_1092: unknown } } };
};

// 780 obf: bootstrap.bde.c
// 780 obf: bootstrap.bde
export class HintTrailList {
    // 780 obf: bootstrap.bde.b
    static readonly #field_6577 = new Array<HintTrail | undefined>(8);

    private constructor() {}

    // 780 obf: bootstrap.bde._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cjq
        method_1523: () => { method_1481: () => { method_1394: () => unknown } };
        // 780 obf: bootstrap._ckk
        sceneManager: { method_1518: () => { method_1548: () => { method_1092: unknown } } };
    }): void {
        field_6576 = arg0;
    }

    // 780 obf: bootstrap.bde._can
    static method_1549(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintTrailList.#field_6577.length; var1++) {
            if (HintTrailList.#field_6577[var1] !== undefined) {
                HintTrailList.#field_6577[var1]!.method_607();
                HintTrailList.#field_6577[var1] = undefined;
            }
        }
    }

    // 780 obf: bootstrap.bde._ij
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintTrailList.#field_6577.length; var1++) {
            if (HintTrailList.#field_6577[var1] !== undefined) {
                HintTrailList.#field_6577[var1]!.method_1470();
            }
        }
    }

    // 780 obf: bootstrap.bde.d
    // 780 obf: bootstrap.bde.add
    static add(arg0: Packet, arg1: number, arg2: number): boolean {
        const var1 = field_6576.method_1523().method_1481();
        if (var1 === undefined) {
            return true;
        }
        const var2 = field_6576.sceneManager.method_1518();
        if (var2 === null) {
            return true;
        }
        const var3 = arg1;
        const var4 = arg2;
        const var5 = arg0.method_308();
        const var6 = new Array<unknown>(var5);
        const var7 = new Array<unknown>(var5);
        const var8 = arg0.method_69();
        const var9 = arg0.method_69();
        for (let var10 = 0; var10 < var5; var10++) {
            var6[var10] = var8 + arg0.method_70();
            var7[var10] = var9 + arg0.method_70();
        }
        if (HintTrailList.#field_6577[var3] === undefined || !HintTrailList.#field_6577[var3].method_1100().method_1540()) {
            const var11 = new GraphNode();
            const var12 = var2.method_1548();
            (var12.method_1092 as (arg0: GraphNode) => void)(var11);
            const var13 = new (
                HintTrail as (new (
                    arg0: typeof field_6576,
                    arg1: typeof var11,
                    arg2: typeof var12,
                    arg3: typeof var2,
                    arg4: unknown
                ) => HintTrail) &
                    typeof HintTrail
            )(field_6576, var11, var12, var2, var1.method_1394());
            var11.method_1537(var13);
            HintTrailList.#field_6577[var3] = var13;
        }
        (HintTrailList.#field_6577[var3].method_3799 as (arg0: typeof var4, arg1: number, arg2: number[], arg3: typeof var7) => void)(
            var4,
            var5,
            var6 as number[],
            var7
        );
        HintTrailList.#field_6577[var3].method_1470();
        return false;
    }

    // 780 obf: bootstrap.bde.remove
    static remove(arg0: number): void {
        HintTrailList.#field_6577[arg0]!.method_607();
        HintTrailList.#field_6577[arg0] = undefined;
    }

    // 780 obf: bootstrap.bde._kyd
    static method_3182(arg0: number): boolean {
        return HintTrailList.#field_6577[arg0] !== undefined;
    }
}
