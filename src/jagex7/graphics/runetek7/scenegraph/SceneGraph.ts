import type { Frustum } from '../../../math/primitives/Frustum';
import { AABB } from '../../../math/primitives/AABB';
import { GraphNode } from './GraphNode';

// 855 obf: bootstrap.ccf.a
// 855 obf: bootstrap.ccf
export class SceneGraph {
    // 855 obf: bootstrap.ccf._dnz
    readonly method_3931: () => GraphNode | undefined;

    // 855 obf: bootstrap.ccf._bel
    method_380: () => void;

    // 855 obf: bootstrap.ccf._dob
    readonly method_2183: (arg0: unknown, arg1: Frustum, arg2: number, arg3: unknown) => void;

    // 855 obf: bootstrap.ccf._doc
    readonly method_3932: (
        arg0: unknown,
        arg1: { method_976: (arg0: unknown) => void }[],
        arg2: unknown,
        arg3: number,
        arg4: number
    ) => void;

    // 855 obf: bootstrap.ccf._doe
    readonly method_934: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => unknown;

    // 855 obf: bootstrap.ccf.<init>
    constructor(arg0: unknown) {
        let var1: GraphNode | undefined = undefined;
        this.method_3931 = () => {
            return var1;
        };
        this.method_380 = () => {
            if (var1 !== undefined) {
                var1.method_380();
            }
            var1 = new GraphNode();
        };
        this.method_2183 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
            (var1!.method_2183 as (arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2, arg3_2: typeof arg3) => void)(
                arg0 as number,
                arg1,
                arg2,
                arg3
            );
        };
        this.method_3932 = (arg0: unknown, arg1: { method_976: (arg0: unknown) => void }[], arg2: unknown, arg3: number, arg4: number) => {
            var4.method_380();
            for (let var1_2 = 0; var1_2 < arg3; var1_2++) {
                arg1[var1_2].method_976(var5);
                (var4 as { method_928: (arg0: unknown) => void }).method_928(var5);
            }
            if (arg2 !== undefined) {
                (var4 as { method_928(arg0: {} | null): void }).method_928(arg2);
            }
            var1!.method_2184(arg0 as number, var4, arg4);
        };
        this.method_934 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => {
            return var1!.method_934(arg0, arg1, arg2 as number, arg3, arg4);
        };
        const var3 = this.method_380;
        const var4 = AABB(new Float32Array(3), new Float32Array(3));
        const var5 = AABB(new Float32Array(3), new Float32Array(3));

        var3();
    }
}
