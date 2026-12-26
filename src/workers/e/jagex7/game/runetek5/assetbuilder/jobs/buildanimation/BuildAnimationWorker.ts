import { AnimFrame } from '../../../../../graphics/runetek5/AnimFrame';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { AnimationManager } from '../../../../../graphics/runetek7/animation/AnimationManager';

// 822 obf: e.dmn
export interface BuildAnimationWorker {
    // 822 obf: e.dmn.name
    name: string;

    // 822 obf: e.dmn._hnl
    method_6079: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;

    // 822 obf: e.dmn._hnm
    method_6080: (arg0?: unknown) => void;

    // 822 obf: e.dmn._qf
    service: (arg0?: unknown, arg1?: unknown) => { field_7631: unknown; field_7632: unknown[] };
}

// 822 obf: e.dmn
export const BuildAnimationWorker = (arg0: {
    // 822 obf: e.request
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
    const method_8149 = (arg0?: unknown, arg1?: unknown, arg2?: unknown): void => {};
    var1.method_6079 = method_8149;
    const method_8150 = (arg0?: unknown): void => {};
    var1.method_6080 = method_8150;
    const method_8151 = (arg0?: unknown, arg1?: unknown) => {
        var2.method_6078();
        const var1 = AnimationManager._internal_ciw(var3, var4, var2);
        const var2_2 = new Array<unknown>(0);
        const var3_2 = var1.serialize(var2_2);
        return {
            field_7631: var3_2,
            field_7632: var2_2
        };
    };
    var1.service = method_8151;
    return var1;
};
