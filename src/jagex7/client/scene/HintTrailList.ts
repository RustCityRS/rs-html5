import type { Packet } from '../../bytepacking/Packet';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintTrail } from './entities/HintTrail';

// 855 obf: bootstrap.bfh.a
let field_6810: {
    // 855 obf: bootstrap._cka
    method_1149: () => { method_1150: () => { method_1151: () => unknown } };
    // 855 obf: bootstrap._ckv
    sceneManager: { method_1323: () => { method_2376: () => { method_1022: unknown } } };
};

// 855 obf: bootstrap.bfh.c
// 855 obf: bootstrap.bfh
export class HintTrailList {
    // 855 obf: bootstrap.bfh.b
    static readonly #field_6811 = new Array<HintTrail | undefined>(8);

    private constructor() {}

    // 855 obf: bootstrap.bfh._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cka
        method_1149: () => { method_1150: () => { method_1151: () => unknown } };
        // 855 obf: bootstrap._ckv
        sceneManager: { method_1323: () => { method_2376: () => { method_1022: unknown } } };
    }): void {
        field_6810 = arg0;
    }

    // 855 obf: bootstrap.bfh._cag
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintTrailList.#field_6811.length; var1++) {
            if (HintTrailList.#field_6811[var1] !== undefined) {
                HintTrailList.#field_6811[var1]!.method_93();
                HintTrailList.#field_6811[var1] = undefined;
            }
        }
    }

    // 855 obf: bootstrap.bfh._iu
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintTrailList.#field_6811.length; var1++) {
            if (HintTrailList.#field_6811[var1] !== undefined) {
                HintTrailList.#field_6811[var1]!.method_1712();
            }
        }
    }

    // 855 obf: bootstrap.bfh.d
    // 855 obf: bootstrap.bfh.add
    static add(arg0: Packet, arg1: number, arg2: number): boolean {
        const var1 = field_6810.method_1149().method_1150();
        if (var1 === undefined) {
            return true;
        }
        const var2 = field_6810.sceneManager.method_1323();
        if (var2 === null) {
            return true;
        }
        const var3 = arg1;
        const var4 = arg2;
        const var5 = arg0.method_654();
        const var6 = new Array<unknown>(var5);
        const var7 = new Array<unknown>(var5);
        const var8 = arg0.method_142();
        const var9 = arg0.method_142();
        for (let var10 = 0; var10 < var5; var10++) {
            var6[var10] = var8 + arg0.method_145();
            var7[var10] = var9 + arg0.method_145();
        }
        if (HintTrailList.#field_6811[var3] === undefined || !HintTrailList.#field_6811[var3].method_1336().method_1901()) {
            const var11 = new GraphNode();
            const var12 = var2.method_2376();
            (var12.method_1022 as (arg0: GraphNode) => void)(var11);
            const var13 = new (
                HintTrail as (new (
                    arg0: typeof field_6810,
                    arg1: typeof var11,
                    arg2: typeof var12,
                    arg3: typeof var2,
                    arg4: unknown
                ) => HintTrail) &
                    typeof HintTrail
            )(field_6810, var11, var12, var2, var1.method_1151());
            var11.method_2190(var13);
            HintTrailList.#field_6811[var3] = var13;
        }
        (HintTrailList.#field_6811[var3].method_3958 as (arg0: typeof var4, arg1: number, arg2: number[], arg3: typeof var7) => void)(
            var4,
            var5,
            var6 as number[],
            var7
        );
        HintTrailList.#field_6811[var3].method_1712();
        return false;
    }

    // 855 obf: bootstrap.bfh.remove
    static remove(arg0: number): void {
        HintTrailList.#field_6811[arg0]!.method_93();
        HintTrailList.#field_6811[arg0] = undefined;
    }

    // 855 obf: bootstrap.bfh._llv
    static method_3649(arg0: number): boolean {
        return HintTrailList.#field_6811[arg0] !== undefined;
    }
}
