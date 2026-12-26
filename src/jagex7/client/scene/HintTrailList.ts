import type { Packet } from '../../bytepacking/Packet';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintTrail } from './entities/HintTrail';

// 854 obf: bootstrap.oc.a
let field_6528: {
    // 854 obf: bootstrap._ckq
    method_2311: () => { method_2315: () => { method_1446: () => unknown } };
    // 854 obf: bootstrap._clo
    sceneManager: { method_2308: () => { method_2193: () => { method_854: unknown } } };
};

// 854 obf: bootstrap.oc.c
// 854 obf: bootstrap.oc
export class HintTrailList {
    // 854 obf: bootstrap.oc.b
    static readonly #field_6529 = new Array<HintTrail | undefined>(8);

    private constructor() {}

    // 854 obf: bootstrap.oc._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._ckq
        method_2311: () => { method_2315: () => { method_1446: () => unknown } };
        // 854 obf: bootstrap._clo
        sceneManager: { method_2308: () => { method_2193: () => { method_854: unknown } } };
    }): void {
        field_6528 = arg0;
    }

    // 854 obf: bootstrap.oc._cau
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintTrailList.#field_6529.length; var1++) {
            if (HintTrailList.#field_6529[var1] !== undefined) {
                HintTrailList.#field_6529[var1]!.method_302();
                HintTrailList.#field_6529[var1] = undefined;
            }
        }
    }

    // 854 obf: bootstrap.oc._jg
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintTrailList.#field_6529.length; var1++) {
            if (HintTrailList.#field_6529[var1] !== undefined) {
                HintTrailList.#field_6529[var1]!.method_1616();
            }
        }
    }

    // 854 obf: bootstrap.oc.d
    // 854 obf: bootstrap.oc.add
    static add(arg0: Packet, arg1: number, arg2: number): boolean {
        const var1 = field_6528.method_2311().method_2315();
        if (var1 === undefined) {
            return true;
        }
        const var2 = field_6528.sceneManager.method_2308();
        if (var2 === null) {
            return true;
        }
        const var3 = arg1;
        const var4 = arg2;
        const var5 = arg0.method_83();
        const var6 = new Array<unknown>(var5);
        const var7 = new Array<unknown>(var5);
        const var8 = arg0.method_112();
        const var9 = arg0.method_112();
        for (let var10 = 0; var10 < var5; var10++) {
            var6[var10] = var8 + arg0.method_113();
            var7[var10] = var9 + arg0.method_113();
        }
        if (HintTrailList.#field_6529[var3] === undefined || !HintTrailList.#field_6529[var3].method_1079().method_1708()) {
            const var11 = new GraphNode();
            const var12 = var2.method_2193();
            (var12.method_854 as (arg0: GraphNode) => void)(var11);
            const var13 = new (
                HintTrail as (new (
                    arg0: typeof field_6528,
                    arg1: typeof var11,
                    arg2: typeof var12,
                    arg3: typeof var2,
                    arg4: unknown
                ) => HintTrail) &
                    typeof HintTrail
            )(field_6528, var11, var12, var2, var1.method_1446());
            var11.method_1761(var13);
            HintTrailList.#field_6529[var3] = var13;
        }
        (HintTrailList.#field_6529[var3].method_3717 as (arg0: typeof var4, arg1: number, arg2: number[], arg3: typeof var7) => void)(
            var4,
            var5,
            var6 as number[],
            var7
        );
        HintTrailList.#field_6529[var3].method_1616();
        return false;
    }

    // 854 obf: bootstrap.oc.remove
    static remove(arg0: number): void {
        HintTrailList.#field_6529[arg0]!.method_302();
        HintTrailList.#field_6529[arg0] = undefined;
    }

    // 854 obf: bootstrap.oc._llq
    static method_2323(arg0: number): boolean {
        return HintTrailList.#field_6529[arg0] !== undefined;
    }
}
