import { mat4 } from '../../../glMatrix/mat4';

// 789 obf: bootstrap.bqo.b
let field_4508: number;

// 789 obf: bootstrap.bqo.a
// 789 obf: bootstrap.bqo
export class AnimationConstants {
    private constructor() {}

    // 789 obf: bootstrap.bqo._wrk
    static readonly field_634: number = 400;

    // 789 obf: bootstrap.bqo._wrl
    static readonly field_635: number = 400;

    // 789 obf: bootstrap.bqo._wrn
    static readonly field_636: number = 400;

    // 789 obf: bootstrap.bqo._wro
    static readonly field_637: number = 56;

    // 789 obf: bootstrap.bqo._wrp
    static readonly field_638: number = 32;

    // 789 obf: bootstrap.bqo._wrr
    static readonly field_639: number = 10;

    // 789 obf: bootstrap.bqo._wrs
    static readonly field_640: Float32Array | number[] = mat4.method_369();

    // 789 obf: bootstrap.bqo._wrt
    static readonly field_641: Float32Array = new Float32Array(4);

    // 789 obf: bootstrap.bqo._wru
    static readonly field_642: number = 8;

    // 789 obf: bootstrap.bqo._wrw
    static readonly field_643: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 789 obf: bootstrap.bqo._ie
    static readonly field_644: number = 0;

    // 789 obf: bootstrap.bqo._hu
    static readonly field_645: number = 1;

    // 789 obf: bootstrap.bqo._ig
    static readonly field_646: number = 2;

    // 789 obf: bootstrap.bqo._wrx
    static readonly field_647: number = 0;

    // 789 obf: bootstrap.bqo._wrz
    static readonly field_648: number = 1;

    // 789 obf: bootstrap.bqo._wsa
    static readonly field_649: number = 2;

    // 789 obf: bootstrap.bqo._wsb
    static readonly field_650: number = 0;

    // 789 obf: bootstrap.bqo._wsd
    static readonly field_651: number = 1;

    // 789 obf: bootstrap.bqo._wse
    static readonly field_652: number = 2;

    // 789 obf: bootstrap.bqo._wsf
    static readonly field_653: number = 3;

    // 789 obf: bootstrap.bqo._wsh
    static field_654: Float32Array;

    // 789 obf: bootstrap.bqo._mev
    static boneMatrixBuffer: Float32Array;

    // 789 obf: bootstrap.bqo._geq
    static field_655: Float32Array;

    // 789 obf: bootstrap.bqo._ges
    static field_656: Float32Array;

    // 789 obf: bootstrap.bqo._mey
    static field_657: Uint8Array;

    // 789 obf: bootstrap.bqo._wsi
    static field_658: Uint8Array;

    // 789 obf: bootstrap.bqo._wsj
    static field_659: Uint8Array;
}
// 789 obf: bootstrap.bqo._wsh
AnimationConstants.field_654 = new Float32Array(12);
AnimationConstants.field_654[0] = 1;
AnimationConstants.field_654[4] = 1;
AnimationConstants.field_654[8] = 1;
// 789 obf: bootstrap.bqo._mev
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_634 * 12);
for (field_4508 = 0; field_4508 < AnimationConstants.field_634; field_4508++) {
    AnimationConstants.boneMatrixBuffer[field_4508 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_4508 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_4508 * 12 + 8] = 1;
}
// 789 obf: bootstrap.bqo._geq
AnimationConstants.field_655 = new Float32Array(AnimationConstants.field_635 * 4);
// 789 obf: bootstrap.bqo._ges
AnimationConstants.field_656 = new Float32Array(AnimationConstants.field_636 * AnimationConstants.field_642);
for (field_4508 = 0; field_4508 < AnimationConstants.field_636; field_4508++) {
    AnimationConstants.field_656[field_4508 * AnimationConstants.field_642 + 2] = 1;
    AnimationConstants.field_656[field_4508 * AnimationConstants.field_642 + 3] = 1;
}
// 789 obf: bootstrap.bqo._mey
AnimationConstants.field_657 = new Uint8Array(AnimationConstants.field_634);
// 789 obf: bootstrap.bqo._wsi
AnimationConstants.field_658 = new Uint8Array(AnimationConstants.field_635);
// 789 obf: bootstrap.bqo._wsj
AnimationConstants.field_659 = new Uint8Array(AnimationConstants.field_636);
