import type { Frustum } from '../../../math/primitives/Frustum';
import { AABB } from '../../../math/primitives/AABB';
import { GraphNode } from './GraphNode';

// 789 obf: bootstrap.sc.a
// 789 obf: bootstrap.sc
export class SceneGraph {
    // 789 obf: bootstrap.sc._dpk
    readonly method_2841: () => GraphNode | undefined;

    // 789 obf: bootstrap.sc._bkh
    method_444: () => void;

    // 789 obf: bootstrap.sc._dpl
    readonly method_1945: (arg0: unknown, arg1: Frustum, arg2: number, arg3: unknown) => void;

    // 789 obf: bootstrap.sc._dpm
    readonly method_2842: (
        arg0: unknown,
        arg1: { method_1005: (arg0: unknown) => void }[],
        arg2: unknown,
        arg3: number,
        arg4: number
    ) => void;

    // 789 obf: bootstrap.sc._dpn
    readonly method_533: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => unknown;

    // 789 obf: bootstrap.sc.<init>
    constructor(arg0: unknown) {
        let var1: GraphNode | undefined = undefined;
        this.method_2841 = () => {
            return var1;
        };
        this.method_444 = () => {
            if (var1 !== undefined) {
                var1.method_444();
            }
            var1 = new GraphNode();
        };
        this.method_1945 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
            (var1!.method_1945 as (arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2, arg3_2: typeof arg3) => void)(
                arg0 as number,
                arg1,
                arg2,
                arg3
            );
        };
        this.method_2842 = (arg0: unknown, arg1: { method_1005: (arg0: unknown) => void }[], arg2: unknown, arg3: number, arg4: number) => {
            var4.method_444();
            for (let var1_2 = 0; var1_2 < arg3; var1_2++) {
                arg1[var1_2].method_1005(var5);
                (var4 as { method_526: (arg0: unknown) => void }).method_526(var5);
            }
            if (arg2 !== undefined) {
                (var4 as { method_526(arg0: {} | null): void }).method_526(arg2);
            }
            var1!.method_1946(arg0 as number, var4, arg4);
        };
        this.method_533 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => {
            return var1!.method_533(arg0, arg1, arg2 as number, arg3, arg4);
        };
        const var3 = this.method_444;
        const var4 = AABB(new Float32Array(3), new Float32Array(3));
        const var5 = AABB(new Float32Array(3), new Float32Array(3));

        var3();
    }
}
