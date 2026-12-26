import type { Packet } from '../../bytepacking/Packet';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintTrail } from './entities/HintTrail';

// Candidate method: _cav = changeMainState

// 789 obf: bootstrap.bpg.b
let field_5571: {
    // 789 obf: bootstrap._ckb
    method_1784: () => { method_1629: () => { method_1393: () => unknown } };
    // 789 obf: bootstrap._ckr
    sceneManager: { method_1785: () => { method_1786: () => { method_437: unknown } } };
};

// 789 obf: bootstrap.bpg.c
// 789 obf: bootstrap.bpg
export class HintTrailList {
    // 789 obf: bootstrap.bpg.a
    static readonly #field_5572 = new Array<HintTrail | undefined>(8);

    private constructor() {}

    // 789 obf: bootstrap.bpg._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._ckb
        method_1784: () => { method_1629: () => { method_1393: () => unknown } };
        // 789 obf: bootstrap._ckr
        sceneManager: { method_1785: () => { method_1786: () => { method_437: unknown } } };
    }): void {
        field_5571 = arg0;
    }

    // 789 obf: bootstrap.bpg._cav
    static method_1923(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintTrailList.#field_5572.length; var1++) {
            if (HintTrailList.#field_5572[var1] !== undefined) {
                HintTrailList.#field_5572[var1]!.method_135();
                HintTrailList.#field_5572[var1] = undefined;
            }
        }
    }

    // 789 obf: bootstrap.bpg._it
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintTrailList.#field_5572.length; var1++) {
            if (HintTrailList.#field_5572[var1] !== undefined) {
                HintTrailList.#field_5572[var1]!.method_1537();
            }
        }
    }

    // 789 obf: bootstrap.bpg.d
    // 789 obf: bootstrap.bpg.add
    static add(arg0: Packet, arg1: number, arg2: number): boolean {
        const var1 = field_5571.method_1784().method_1629();
        if (var1 === undefined) {
            return true;
        }
        const var2 = field_5571.sceneManager.method_1785();
        if (var2 === null) {
            return true;
        }
        const var3 = arg1;
        const var4 = arg2;
        const var5 = arg0.method_298();
        const var6 = new Array<unknown>(var5);
        const var7 = new Array<unknown>(var5);
        const var8 = arg0.method_46();
        const var9 = arg0.method_46();
        for (let var10 = 0; var10 < var5; var10++) {
            var6[var10] = var8 + arg0.method_48();
            var7[var10] = var9 + arg0.method_48();
        }
        if (HintTrailList.#field_5572[var3] === undefined || !HintTrailList.#field_5572[var3].method_1266().method_1798()) {
            const var11 = new GraphNode();
            const var12 = var2.method_1786();
            (var12.method_437 as (arg0: GraphNode) => void)(var11);
            const var13 = new (
                HintTrail as (new (
                    arg0: typeof field_5571,
                    arg1: typeof var11,
                    arg2: typeof var12,
                    arg3: typeof var2,
                    arg4: unknown
                ) => HintTrail) &
                    typeof HintTrail
            )(field_5571, var11, var12, var2, var1.method_1393());
            var11.method_1951(var13);
            HintTrailList.#field_5572[var3] = var13;
        }
        (HintTrailList.#field_5572[var3].method_2312 as (arg0: typeof var4, arg1: number, arg2: number[], arg3: typeof var7) => void)(
            var4,
            var5,
            var6 as number[],
            var7
        );
        HintTrailList.#field_5572[var3].method_1537();
        return false;
    }

    // 789 obf: bootstrap.bpg.remove
    static remove(arg0: number): void {
        HintTrailList.#field_5572[arg0]!.method_135();
        HintTrailList.#field_5572[arg0] = undefined;
    }

    // 789 obf: bootstrap.bpg._lce
    static method_2314(arg0: number): boolean {
        return HintTrailList.#field_5572[arg0] !== undefined;
    }
}
