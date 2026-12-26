import type { Frustum } from '../../../math/primitives/Frustum';
import { AABB } from '../../../math/primitives/AABB';
import { GraphNode } from './GraphNode';

// 858 obf: bootstrap.bi.a
// 858 obf: bootstrap.bi
export class SceneGraph {
    // 858 obf: bootstrap.bi._dow
    readonly getRootNode: () => GraphNode | undefined;

    // 858 obf: bootstrap.bi._bff
    reset: () => void;

    // 858 obf: bootstrap.bi._doy
    readonly visibilityTest2: (arg0: unknown, arg1: Frustum, arg2: number, arg3: unknown) => void;

    // 858 obf: bootstrap.bi._doz
    readonly visibilityTestFrustums: (
        arg0: unknown,
        arg1: { getAABB: (arg0: unknown) => void }[],
        arg2: unknown,
        arg3: number,
        arg4: number
    ) => void;

    // 858 obf: bootstrap.bi._dpb
    readonly intersectLine: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => unknown;

    // 858 obf: bootstrap.bi.<init>
    constructor(arg0: unknown) {
        let var1: GraphNode | undefined = undefined;
        this.getRootNode = () => {
            return var1;
        };
        this.reset = () => {
            if (var1 !== undefined) {
                var1.reset();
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
            arg1: { getAABB: (arg0: unknown) => void }[],
            arg2: unknown,
            arg3: number,
            arg4: number
        ) => {
            var4.reset();
            for (let var1_2 = 0; var1_2 < arg3; var1_2++) {
                arg1[var1_2].getAABB(var5);
                (var4 as { addBox: (arg0: unknown) => void }).addBox(var5);
            }
            if (arg2 !== undefined) {
                (var4 as { addBox(arg0: {} | null): void }).addBox(arg2);
            }
            var1!.visibilityTest(arg0 as number, var4, arg4);
        };
        this.intersectLine = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => {
            return var1!.intersectLine(arg0, arg1, arg2 as number, arg3, arg4);
        };
        const var3 = this.reset;
        const var4 = AABB(new Float32Array(3), new Float32Array(3));
        const var5 = AABB(new Float32Array(3), new Float32Array(3));

        var3();
    }
}
