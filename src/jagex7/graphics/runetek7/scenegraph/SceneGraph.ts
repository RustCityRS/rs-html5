import type { Frustum } from '../../../math/primitives/Frustum';
import { AABB } from '../../../math/primitives/AABB';
import { GraphNode } from './GraphNode';

// 780 obf: bootstrap.ku.a
// 780 obf: bootstrap.ku
export class SceneGraph {
    // 780 obf: bootstrap.ku._dpc
    readonly method_2792: () => GraphNode | undefined;

    // 780 obf: bootstrap.ku._bkr
    method_179: () => void;

    // 780 obf: bootstrap.ku._dpd
    readonly method_1529: (arg0: unknown, arg1: Frustum, arg2: number, arg3: unknown) => void;

    // 780 obf: bootstrap.ku._dpe
    readonly method_2793: (
        arg0: unknown,
        arg1: { method_1058: (arg0: unknown) => void }[],
        arg2: unknown,
        arg3: number,
        arg4: number
    ) => void;

    // 780 obf: bootstrap.ku._dpf
    readonly method_1030: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => unknown;

    // 780 obf: bootstrap.ku.<init>
    constructor(arg0: unknown) {
        let var1: GraphNode | undefined = undefined;
        this.method_2792 = () => {
            return var1;
        };
        this.method_179 = () => {
            if (var1 !== undefined) {
                var1.method_179();
            }
            var1 = new GraphNode();
        };
        this.method_1529 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
            (var1!.method_1529 as (arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2, arg3_2: typeof arg3) => void)(
                arg0 as number,
                arg1,
                arg2,
                arg3
            );
        };
        this.method_2793 = (arg0: unknown, arg1: { method_1058: (arg0: unknown) => void }[], arg2: unknown, arg3: number, arg4: number) => {
            var4.method_179();
            for (let var1_2 = 0; var1_2 < arg3; var1_2++) {
                arg1[var1_2].method_1058(var5);
                (var4 as { method_1024: (arg0: unknown) => void }).method_1024(var5);
            }
            if (arg2 !== undefined) {
                (var4 as { method_1024(arg0: {} | null): void }).method_1024(arg2);
            }
            var1!.method_1530(arg0 as number, var4, arg4);
        };
        this.method_1030 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => {
            return var1!.method_1030(arg0, arg1, arg2 as number, arg3, arg4);
        };
        const var3 = this.method_179;
        const var4 = AABB(new Float32Array(3), new Float32Array(3));
        const var5 = AABB(new Float32Array(3), new Float32Array(3));

        var3();
    }
}
