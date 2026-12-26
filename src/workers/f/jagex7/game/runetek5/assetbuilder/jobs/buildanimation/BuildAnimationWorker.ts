import { AnimFrame } from '../../../../../graphics/runetek5/AnimFrame';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { AnimationManager } from '../../../../../graphics/runetek7/animation/AnimationManager';

// 855 obf: f.dmn
export interface BuildAnimationWorker {
    // 855 obf: f.dmn.name
    name: string;

    // 855 obf: f.dmn._hnl
    method_6068: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;

    // 855 obf: f.dmn._hnm
    method_6069: (arg0?: unknown) => void;

    // 855 obf: f.dmn._qf
    service: (arg0?: unknown, arg1?: unknown) => { field_7604: unknown; field_7605: unknown[] };
}

// 855 obf: f.dmn
export const BuildAnimationWorker = (arg0: {
    // 855 obf: f.request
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
    const method_8140 = (arg0?: unknown, arg1?: unknown, arg2?: unknown): void => {};
    var1.method_6068 = method_8140;
    const method_8141 = (arg0?: unknown): void => {};
    var1.method_6069 = method_8141;
    const method_8142 = (arg0?: unknown, arg1?: unknown) => {
        var2.method_6067();
        const var1 = AnimationManager.method_6029(var3, var4, var2);
        const var2_2 = new Array<unknown>(0);
        const var3_2 = var1.serialize(var2_2);
        return {
            field_7604: var3_2,
            field_7605: var2_2
        };
    };
    var1.service = method_8142;
    return var1;
};
