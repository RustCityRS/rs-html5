import { AnimFrame } from '../../../../../graphics/runetek5/AnimFrame';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { AnimationManager } from '../../../../../graphics/runetek7/animation/AnimationManager';

// 858 obf: f.dmn
export interface BuildAnimationWorker {
    // 858 obf: f.dmn.name
    name: string;

    // 858 obf: f.dmn._hnl
    method_4880: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;

    // 858 obf: f.dmn._hnm
    method_4881: (arg0?: unknown) => void;

    // 858 obf: f.dmn._qf
    service: (arg0?: unknown, arg1?: unknown) => { field_5887: unknown; field_5888: unknown[] };
}

// 858 obf: f.dmn
export const BuildAnimationWorker = (arg0: {
    // 858 obf: f.request
    request: { animationMesh: unknown; animationFrames: unknown[]; frameDurations: unknown };
}) => {
    const var1 = {} as BuildAnimationWorker;
    let var2: Model;
    let var3: AnimFrame[];
    let var4: unknown;
    if (arg0.request.animationMesh !== undefined && arg0.request.animationFrames !== undefined && arg0.request.frameDurations !== undefined) {
        var2 = new (Model as (new (arg0: undefined, arg1: undefined, arg2: {} | null) => Model) & typeof Model)(
            undefined,
            undefined,
            arg0.request.animationMesh
        );
        var3 = new Array<AnimFrame>(arg0.request.animationFrames.length);
        for (let var5 = 0; var5 < var3.length; var5++) {
            var3[var5] = new (AnimFrame as (new (arg0: undefined, arg1: undefined, arg2: unknown) => AnimFrame) & typeof AnimFrame)(
                undefined,
                undefined,
                arg0.request.animationFrames[var5]
            );
        }
        var4 = arg0.request.frameDurations;
        {
            var1.name = '';
        }
    } else {
        throw new Error('1840 ');
    }
    const method_6851 = (arg0?: unknown, arg1?: unknown, arg2?: unknown): void => {};
    var1.method_4880 = method_6851;
    const method_6852 = (arg0?: unknown): void => {};
    var1.method_4881 = method_6852;
    const method_6853 = (arg0?: unknown, arg1?: unknown) => {
        var2.method_4879();
        const var1 = AnimationManager.method_4841(var3, var4, var2);
        const var2_2 = new Array<unknown>(0);
        const var3_2 = var1.serialize(var2_2);
        return {
            field_5887: var3_2,
            field_5888: var2_2
        };
    };
    var1.service = method_6853;
    return var1;
};
