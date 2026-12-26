import type { Frustum } from '../../../math/primitives/Frustum';
import { AABB } from '../../../math/primitives/AABB';
import { GraphNode } from './GraphNode';

// 783 obf: bootstrap.ce.a
// 783 obf: bootstrap.ce
export class SceneGraph {
    // 783 obf: bootstrap.ce._doe
    readonly method_3630: () => GraphNode | undefined;

    // 783 obf: bootstrap.ce._bki
    method_388: () => void;

    // 783 obf: bootstrap.ce._dog
    readonly method_1428: (arg0: unknown, arg1: Frustum, arg2: number, arg3: unknown) => void;

    // 783 obf: bootstrap.ce._doh
    readonly method_3631: (
        arg0: unknown,
        arg1: { method_1287: (arg0: unknown) => void }[],
        arg2: unknown,
        arg3: number,
        arg4: number
    ) => void;

    // 783 obf: bootstrap.ce._doj
    readonly method_1253: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => unknown;

    // 783 obf: bootstrap.ce.<init>
    constructor(arg0: unknown) {
        let var1: GraphNode | undefined = undefined;
        this.method_3630 = () => {
            return var1;
        };
        this.method_388 = () => {
            if (var1 !== undefined) {
                var1.method_388();
            }
            var1 = new GraphNode();
        };
        this.method_1428 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
            (var1!.method_1428 as (arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2, arg3_2: typeof arg3) => void)(
                arg0 as number,
                arg1,
                arg2,
                arg3
            );
        };
        this.method_3631 = (arg0: unknown, arg1: { method_1287: (arg0: unknown) => void }[], arg2: unknown, arg3: number, arg4: number) => {
            var4.method_388();
            for (let var1_2 = 0; var1_2 < arg3; var1_2++) {
                arg1[var1_2].method_1287(var5);
                (var4 as { method_1247: (arg0: unknown) => void }).method_1247(var5);
            }
            if (arg2 !== undefined) {
                (var4 as { method_1247(arg0: {} | null): void }).method_1247(arg2);
            }
            var1!.method_1429(arg0 as number, var4, arg4);
        };
        this.method_1253 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => {
            return var1!.method_1253(arg0, arg1, arg2 as number, arg3, arg4);
        };
        const var3 = this.method_388;
        const var4 = AABB(new Float32Array(3), new Float32Array(3));
        const var5 = AABB(new Float32Array(3), new Float32Array(3));

        var3();
    }
}
