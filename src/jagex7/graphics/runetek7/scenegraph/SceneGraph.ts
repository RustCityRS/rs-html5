import type { Frustum } from '../../../math/primitives/Frustum';
import { AABB } from '../../../math/primitives/AABB';
import { GraphNode } from './GraphNode';

// 854 obf: bootstrap.bih.a
// 854 obf: bootstrap.bih
export class SceneGraph {
    // 854 obf: bootstrap.bih._dor
    readonly method_2176: () => GraphNode | undefined;

    // 854 obf: bootstrap.bih._beq
    method_64: () => void;

    // 854 obf: bootstrap.bih._dov
    readonly method_1754: (arg0: unknown, arg1: Frustum, arg2: number, arg3: unknown) => void;

    // 854 obf: bootstrap.bih._dox
    readonly method_2177: (
        arg0: unknown,
        arg1: { method_89: (arg0: unknown) => void }[],
        arg2: unknown,
        arg3: number,
        arg4: number
    ) => void;

    // 854 obf: bootstrap.bih._doz
    readonly method_74: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => unknown;

    // 854 obf: bootstrap.bih.<init>
    constructor(arg0: unknown) {
        let var1: GraphNode | undefined = undefined;
        this.method_2176 = () => {
            return var1;
        };
        this.method_64 = () => {
            if (var1 !== undefined) {
                var1.method_64();
            }
            var1 = new GraphNode();
        };
        this.method_1754 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
            (var1!.method_1754 as (arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2, arg3_2: typeof arg3) => void)(
                arg0 as number,
                arg1,
                arg2,
                arg3
            );
        };
        this.method_2177 = (arg0: unknown, arg1: { method_89: (arg0: unknown) => void }[], arg2: unknown, arg3: number, arg4: number) => {
            var4.method_64();
            for (let var1_2 = 0; var1_2 < arg3; var1_2++) {
                arg1[var1_2].method_89(var5);
                (var4 as { method_67: (arg0: unknown) => void }).method_67(var5);
            }
            if (arg2 !== undefined) {
                (var4 as { method_67(arg0: {} | null): void }).method_67(arg2);
            }
            var1!.method_1755(arg0 as number, var4, arg4);
        };
        this.method_74 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: unknown) => {
            return var1!.method_74(arg0, arg1, arg2 as number, arg3, arg4);
        };
        const var3 = this.method_64;
        const var4 = AABB(new Float32Array(3), new Float32Array(3));
        const var5 = AABB(new Float32Array(3), new Float32Array(3));

        var3();
    }
}
