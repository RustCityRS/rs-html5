import type { Packet } from '../../bytepacking/Packet';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintTrail } from './entities/HintTrail';

// Candidate method: _cag = changeMainState

// 783 obf: bootstrap.bnx.b
let field_6221: {
    // 783 obf: bootstrap._cjd
    method_1744: () => { method_1748: () => { method_1628: () => unknown } };
    // 783 obf: bootstrap._cjz
    sceneManager: { method_1745: () => { method_2437: () => { method_1444: unknown } } };
};

// 783 obf: bootstrap.bnx.c
// 783 obf: bootstrap.bnx
export class HintTrailList {
    // 783 obf: bootstrap.bnx.a
    static readonly #field_6222 = new Array<HintTrail | undefined>(8);

    private constructor() {}

    // 783 obf: bootstrap.bnx._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cjd
        method_1744: () => { method_1748: () => { method_1628: () => unknown } };
        // 783 obf: bootstrap._cjz
        sceneManager: { method_1745: () => { method_2437: () => { method_1444: unknown } } };
    }): void {
        field_6221 = arg0;
    }

    // 783 obf: bootstrap.bnx._cag
    static method_2501(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < HintTrailList.#field_6222.length; var1++) {
            if (HintTrailList.#field_6222[var1] !== undefined) {
                HintTrailList.#field_6222[var1]!.method_68();
                HintTrailList.#field_6222[var1] = undefined;
            }
        }
    }

    // 783 obf: bootstrap.bnx._io
    static mainDraw(): void {
        for (let var1 = 0; var1 < HintTrailList.#field_6222.length; var1++) {
            if (HintTrailList.#field_6222[var1] !== undefined) {
                HintTrailList.#field_6222[var1]!.method_2043();
            }
        }
    }

    // 783 obf: bootstrap.bnx.d
    // 783 obf: bootstrap.bnx.add
    static add(arg0: Packet, arg1: number, arg2: number): boolean {
        const var1 = field_6221.method_1744().method_1748();
        if (var1 === undefined) {
            return true;
        }
        const var2 = field_6221.sceneManager.method_1745();
        if (var2 === null) {
            return true;
        }
        const var3 = arg1;
        const var4 = arg2;
        const var5 = arg0.method_475();
        const var6 = new Array<unknown>(var5);
        const var7 = new Array<unknown>(var5);
        const var8 = arg0.method_171();
        const var9 = arg0.method_171();
        for (let var10 = 0; var10 < var5; var10++) {
            var6[var10] = var8 + arg0.method_189();
            var7[var10] = var9 + arg0.method_189();
        }
        if (HintTrailList.#field_6222[var3] === undefined || !HintTrailList.#field_6222[var3].method_1337().method_1443()) {
            const var11 = new GraphNode();
            const var12 = var2.method_2437();
            (var12.method_1444 as (arg0: GraphNode) => void)(var11);
            const var13 = new (
                HintTrail as (new (
                    arg0: typeof field_6221,
                    arg1: typeof var11,
                    arg2: typeof var12,
                    arg3: typeof var2,
                    arg4: unknown
                ) => HintTrail) &
                    typeof HintTrail
            )(field_6221, var11, var12, var2, var1.method_1628());
            var11.method_1440(var13);
            HintTrailList.#field_6222[var3] = var13;
        }
        HintTrailList.#field_6222[var3].method_2704(var4, var5, var6, var7);
        HintTrailList.#field_6222[var3].method_2043();
        return false;
    }

    // 783 obf: bootstrap.bnx.remove
    static remove(arg0: number): void {
        HintTrailList.#field_6222[arg0]!.method_68();
        HintTrailList.#field_6222[arg0] = undefined;
    }

    // 783 obf: bootstrap.bnx._kxp
    static method_3239(arg0: number): boolean {
        return HintTrailList.#field_6222[arg0] !== undefined;
    }
}
