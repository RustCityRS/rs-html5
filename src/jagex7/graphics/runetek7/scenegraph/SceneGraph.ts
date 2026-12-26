import type { Frustum } from '../../../math/primitives/Frustum';
import { AABB } from '../../../math/primitives/AABB';
import { GraphNode } from './GraphNode';

// 822 obf: bootstrap.bvv.a
// 822 obf: bootstrap.bvv
export class SceneGraph {
    // 822 obf: bootstrap.bvv._dqy
    readonly method_2402: () => GraphNode | undefined;

    // 822 obf: bootstrap.bvv._bkr
    method_33: () => void;

    // 822 obf: bootstrap.bvv._dqz
    readonly method_1865: (arg0: unknown, arg1: Frustum, arg2: number, arg3: unknown) => void;

    // 822 obf: bootstrap.bvv._dra
    readonly method_2403: (
        arg0: unknown,
        arg1: { method_939: (arg0: unknown) => void }[],
        arg2: unknown,
        arg3: number,
        arg4: number
    ) => void;

    // 822 obf: bootstrap.bvv._drc
    readonly method_631: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => unknown;

    // 822 obf: bootstrap.bvv.<init>
    constructor(arg0: unknown) {
        let var1: GraphNode | undefined = undefined;
        this.method_2402 = () => {
            return var1;
        };
        this.method_33 = () => {
            if (var1 !== undefined) {
                var1.method_33();
            }
            var1 = new GraphNode();
        };
        this.method_1865 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
            (var1!.method_1865 as (arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2, arg3_2: typeof arg3) => void)(
                arg0 as number,
                arg1,
                arg2,
                arg3
            );
        };
        this.method_2403 = (arg0: unknown, arg1: { method_939: (arg0: unknown) => void }[], arg2: unknown, arg3: number, arg4: number) => {
            var4.method_33();
            for (let var1_2 = 0; var1_2 < arg3; var1_2++) {
                arg1[var1_2].method_939(var5);
                (var4 as { method_625: (arg0: unknown) => void }).method_625(var5);
            }
            if (arg2 !== undefined) {
                (var4 as { method_625(arg0: {} | null): void }).method_625(arg2);
            }
            var1!.method_1866(arg0 as number, var4, arg4);
        };
        this.method_631 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => {
            return var1!.method_631(arg0, arg1, arg2 as number, arg3, arg4);
        };
        const var3 = this.method_33;
        const var4 = AABB(new Float32Array(3), new Float32Array(3));
        const var5 = AABB(new Float32Array(3), new Float32Array(3));

        var3();
    }
}
