import type { Frustum } from '../../../math/primitives/Frustum';
import { AABB } from '../../../math/primitives/AABB';
import { GraphNode } from './GraphNode';

// 831 obf: bootstrap.byc.a
// 831 obf: bootstrap.byc
export class SceneGraph {
    // 831 obf: bootstrap.byc._dqx
    readonly getRootNode: () => GraphNode | undefined;

    // 831 obf: bootstrap.byc._bfn
    method_154: () => void;

    // 831 obf: bootstrap.byc._dqz
    readonly visibilityTest2: (arg0: unknown, arg1: Frustum, arg2: number, arg3: unknown) => void;

    // 831 obf: bootstrap.byc._drb
    readonly visibilityTestFrustums: (
        arg0: unknown,
        arg1: { method_1024: (arg0: unknown) => void }[],
        arg2: unknown,
        arg3: number,
        arg4: number
    ) => void;

    // 831 obf: bootstrap.byc._drd
    readonly intersectLine: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => unknown;

    // 831 obf: bootstrap.byc.<init>
    constructor(arg0: unknown) {
        let var1: GraphNode | undefined = undefined;
        this.getRootNode = () => {
            return var1;
        };
        this.method_154 = () => {
            if (var1 !== undefined) {
                var1.method_154();
            }
            var1 = new GraphNode();
        };
        this.visibilityTest2 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
            (var1!.visibilityTest2 as (arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2, arg3_2: typeof arg3) => void)(
                arg0 as number,
                arg1,
                arg2,
                arg3
            );
        };
        this.visibilityTestFrustums = (
            arg0: unknown,
            arg1: { method_1024: (arg0: unknown) => void }[],
            arg2: unknown,
            arg3: number,
            arg4: number
        ) => {
            var4.method_154();
            for (let var1_2 = 0; var1_2 < arg3; var1_2++) {
                arg1[var1_2].method_1024(var5);
                (var4 as { method_994: (arg0: unknown) => void }).method_994(var5);
            }
            if (arg2 !== undefined) {
                (var4 as { method_994(arg0: {} | null): void }).method_994(arg2);
            }
            var1!.method_1880(arg0 as number, var4, arg4);
        };
        this.intersectLine = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => {
            return var1!.intersectLine(arg0, arg1, arg2 as number, arg3, arg4);
        };
        const var3 = this.method_154;
        const var4 = AABB(new Float32Array(3), new Float32Array(3));
        const var5 = AABB(new Float32Array(3), new Float32Array(3));

        var3();
    }
}
