import { mat4_ } from '../../../glMatrix/mat4';

// 831 obf: f.elr.a
let field_9461: number;

// 831 obf: f.elr.b
// 831 obf: f.elr
export class AnimationConstants {
    private constructor() {}

    // 831 obf: f.elr._ssm
    static readonly field_8862: number = 400;

    // 831 obf: f.elr._ssn
    static readonly field_8863: number = 400;

    // 831 obf: f.elr._sso
    static readonly field_8864: number = 400;

    // 831 obf: f.elr._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 831 obf: f.elr._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 831 obf: f.elr._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 831 obf: f.elr._sst
    static readonly field_8865: Float32Array | number[] = mat4_.identity();

    // 831 obf: f.elr._ssu
    static readonly field_8866: Float32Array = new Float32Array(4);

    // 831 obf: f.elr._ssw
    static readonly field_8867: number = 8;

    // 831 obf: f.elr._ssy
    static readonly field_8868: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 831 obf: f.elr._bvb
    static readonly field_8869: number = 0;

    // 831 obf: f.elr._npj
    static readonly field_8870: number = 1;

    // 831 obf: f.elr._sta
    static readonly field_8871: number = 2;

    // 831 obf: f.elr._stc
    static readonly field_8872: number = 0;

    // 831 obf: f.elr._std
    static readonly field_8873: number = 1;

    // 831 obf: f.elr._ste
    static readonly field_8874: number = 2;

    // 831 obf: f.elr._stg
    static readonly field_8875: number = 0;

    // 831 obf: f.elr._sti
    static readonly field_8876: number = 1;

    // 831 obf: f.elr._stk
    static readonly field_8877: number = 2;

    // 831 obf: f.elr._stm
    static readonly field_8878: number = 3;

    // 831 obf: f.elr._sto
    static field_8879: Float32Array;

    // 831 obf: f.elr._rz
    static boneMatrixBuffer: Float32Array;

    // 831 obf: f.elr._kuy
    static field_8880: Float32Array;

    // 831 obf: f.elr._kvc
    static field_8881: Float32Array;

    // 831 obf: f.elr._sd
    static field_8882: Uint8Array;

    // 831 obf: f.elr._stq
    static field_8883: Uint8Array;

    // 831 obf: f.elr._stt
    static field_8884: Uint8Array;
}
// 831 obf: f.elr._sto
AnimationConstants.field_8879 = new Float32Array(12);
AnimationConstants.field_8879[0] = 1;
AnimationConstants.field_8879[4] = 1;
AnimationConstants.field_8879[8] = 1;
// 831 obf: f.elr._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_8862 * 12);
for (field_9461 = 0; field_9461 < AnimationConstants.field_8862; field_9461++) {
    AnimationConstants.boneMatrixBuffer[field_9461 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_9461 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_9461 * 12 + 8] = 1;
}
// 831 obf: f.elr._kuy
AnimationConstants.field_8880 = new Float32Array(AnimationConstants.field_8863 * 4);
// 831 obf: f.elr._kvc
AnimationConstants.field_8881 = new Float32Array(AnimationConstants.field_8864 * AnimationConstants.field_8867);
for (field_9461 = 0; field_9461 < AnimationConstants.field_8864; field_9461++) {
    AnimationConstants.field_8881[field_9461 * AnimationConstants.field_8867 + 2] = 1;
    AnimationConstants.field_8881[field_9461 * AnimationConstants.field_8867 + 3] = 1;
}
// 831 obf: f.elr._sd
AnimationConstants.field_8882 = new Uint8Array(AnimationConstants.field_8862);
// 831 obf: f.elr._stq
AnimationConstants.field_8883 = new Uint8Array(AnimationConstants.field_8863);
// 831 obf: f.elr._stt
AnimationConstants.field_8884 = new Uint8Array(AnimationConstants.field_8864);
