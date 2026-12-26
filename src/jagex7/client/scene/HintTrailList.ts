import type { Packet } from '../../bytepacking/Packet';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintTrail } from './entities/HintTrail';

// Candidate method: _car = changeMainState

// 822 obf: bootstrap.oh.a
let field_7088: {
    // 822 obf: bootstrap._cke
    method_1809: () => { method_1608: () => { method_1630: () => unknown } };
    // 822 obf: bootstrap._cla
    sceneManager: { method_1810: () => { method_1811: () => { method_1237: unknown } } };
};

// 822 obf: bootstrap.oh.c
// 822 obf: bootstrap.oh
export class HintTrailList {
    // 822 obf: bootstrap.oh.b
    static readonly #field_7089 = new Array<HintTrail | undefined>(8);

    private constructor() {}

    // 822 obf: bootstrap.oh._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cke
        method_1809: () => { method_1608: () => { method_1630: () => unknown } };
        // 822 obf: bootstrap._cla
        sceneManager: { method_1810: () => { method_1811: () => { method_1237: unknown } } };
    }): void {
        field_7088 = arg0;
    }

    // 822 obf: bootstrap.oh._car
    static method_2255(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintTrailList.#field_7089.length; var1++) {
            if (HintTrailList.#field_7089[var1] !== undefined) {
                HintTrailList.#field_7089[var1]!.method_150();
                HintTrailList.#field_7089[var1] = undefined;
            }
        }
    }

    // 822 obf: bootstrap.oh._jf
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintTrailList.#field_7089.length; var1++) {
            if (HintTrailList.#field_7089[var1] !== undefined) {
                HintTrailList.#field_7089[var1]!.method_1529();
            }
        }
    }

    // 822 obf: bootstrap.oh.d
    // 822 obf: bootstrap.oh.add
    static add(arg0: Packet, arg1: number, arg2: number): boolean {
        const var1 = field_7088.method_1809().method_1608();
        if (var1 === undefined) {
            return true;
        }
        const var2 = field_7088.sceneManager.method_1810();
        if (var2 === null) {
            return true;
        }
        const var3 = arg1;
        const var4 = arg2;
        const var5 = arg0.method_640();
        const var6 = new Array<unknown>(var5);
        const var7 = new Array<unknown>(var5);
        const var8 = arg0.method_116();
        const var9 = arg0.method_116();
        for (let var10 = 0; var10 < var5; var10++) {
            var6[var10] = var8 + arg0.method_131();
            var7[var10] = var9 + arg0.method_131();
        }
        if (HintTrailList.#field_7089[var3] === undefined || !HintTrailList.#field_7089[var3].method_1355().method_1823()) {
            const var11 = new GraphNode();
            const var12 = var2.method_1811();
            (var12.method_1237 as (arg0: GraphNode) => void)(var11);
            const var13 = new (
                HintTrail as (new (
                    arg0: typeof field_7088,
                    arg1: typeof var11,
                    arg2: typeof var12,
                    arg3: typeof var2,
                    arg4: unknown
                ) => HintTrail) &
                    typeof HintTrail
            )(field_7088, var11, var12, var2, var1.method_1630());
            var11.method_1872(var13);
            HintTrailList.#field_7089[var3] = var13;
        }
        (HintTrailList.#field_7089[var3].method_3960 as (arg0: typeof var4, arg1: number, arg2: number[], arg3: typeof var7) => void)(
            var4,
            var5,
            var6 as number[],
            var7
        );
        HintTrailList.#field_7089[var3].method_1529();
        return false;
    }

    // 822 obf: bootstrap.oh.remove
    static remove(arg0: number): void {
        HintTrailList.#field_7089[arg0]!.method_150();
        HintTrailList.#field_7089[arg0] = undefined;
    }

    // 822 obf: bootstrap.oh._lgv
    static method_3067(arg0: number): boolean {
        return HintTrailList.#field_7089[arg0] !== undefined;
    }
}
