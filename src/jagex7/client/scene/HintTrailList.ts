import type { Packet } from '../../bytepacking/Packet';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintTrail } from './entities/HintTrail';

// Candidate method: _cbr = changeMainState

// 831 obf: bootstrap.blt.a
let field_7132: {
    // 831 obf: bootstrap._clb
    method_1810: () => { method_1690: () => { method_1637: () => unknown } };
    // 831 obf: bootstrap._clu
    sceneManager: { method_1811: () => { method_1812: () => { method_1059: unknown } } };
};

// 831 obf: bootstrap.blt.c
// 831 obf: bootstrap.blt
export class HintTrailList {
    // 831 obf: bootstrap.blt.b
    static readonly #field_7133 = new Array<HintTrail | undefined>(8);

    private constructor() {}

    // 831 obf: bootstrap.blt._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._clb
        method_1810: () => { method_1690: () => { method_1637: () => unknown } };
        // 831 obf: bootstrap._clu
        sceneManager: { method_1811: () => { method_1812: () => { method_1059: unknown } } };
    }): void {
        field_7132 = arg0;
    }

    // 831 obf: bootstrap.blt._cbr
    static method_1898(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintTrailList.#field_7133.length; var1++) {
            if (HintTrailList.#field_7133[var1] !== undefined) {
                HintTrailList.#field_7133[var1]!.method_420();
                HintTrailList.#field_7133[var1] = undefined;
            }
        }
    }

    // 831 obf: bootstrap.blt._iv
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintTrailList.#field_7133.length; var1++) {
            if (HintTrailList.#field_7133[var1] !== undefined) {
                HintTrailList.#field_7133[var1]!.method_1507();
            }
        }
    }

    // 831 obf: bootstrap.blt.d
    // 831 obf: bootstrap.blt.add
    static add(arg0: Packet, arg1: number, arg2: number): boolean {
        const var1 = field_7132.method_1810().method_1690();
        if (var1 === undefined) {
            return true;
        }
        const var2 = field_7132.sceneManager.method_1811();
        if (var2 === null) {
            return true;
        }
        const var3 = arg1;
        const var4 = arg2;
        const var5 = arg0.method_234();
        const var6 = new Array<unknown>(var5);
        const var7 = new Array<unknown>(var5);
        const var8 = arg0.method_226();
        const var9 = arg0.method_226();
        for (let var10 = 0; var10 < var5; var10++) {
            var6[var10] = var8 + arg0.method_225();
            var7[var10] = var9 + arg0.method_225();
        }
        if (HintTrailList.#field_7133[var3] === undefined || !HintTrailList.#field_7133[var3].method_1290().method_1824()) {
            const var11 = new GraphNode();
            const var12 = var2.method_1812();
            (var12.method_1059 as (arg0: GraphNode) => void)(var11);
            const var13 = new (
                HintTrail as (new (
                    arg0: typeof field_7132,
                    arg1: typeof var11,
                    arg2: typeof var12,
                    arg3: typeof var2,
                    arg4: unknown
                ) => HintTrail) &
                    typeof HintTrail
            )(field_7132, var11, var12, var2, var1.method_1637());
            var11.method_1886(var13);
            HintTrailList.#field_7133[var3] = var13;
        }
        (HintTrailList.#field_7133[var3].method_3895 as (arg0: typeof var4, arg1: number, arg2: number[], arg3: typeof var7) => void)(
            var4,
            var5,
            var6 as number[],
            var7
        );
        HintTrailList.#field_7133[var3].method_1507();
        return false;
    }

    // 831 obf: bootstrap.blt.remove
    static remove(arg0: number): void {
        HintTrailList.#field_7133[arg0]!.method_420();
        HintTrailList.#field_7133[arg0] = undefined;
    }

    // 831 obf: bootstrap.blt._lmu
    static method_3581(arg0: number): boolean {
        return HintTrailList.#field_7133[arg0] !== undefined;
    }
}
