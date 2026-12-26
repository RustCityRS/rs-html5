import { mat4_ } from '../../../glMatrix/mat4';

// 783 obf: g.elr.a
let field_9078: number;

// 783 obf: g.elr.b
// 783 obf: g.elr
export class AnimationConstants {
    private constructor() {}

    // 783 obf: g.elr._ssm
    static readonly field_8484: number = 400;

    // 783 obf: g.elr._ssn
    static readonly field_8485: number = 400;

    // 783 obf: g.elr._sso
    static readonly field_8486: number = 400;

    // 783 obf: g.elr._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 783 obf: g.elr._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 783 obf: g.elr._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 783 obf: g.elr._sst
    static readonly field_8487: Float32Array | number[] = mat4_.identity();

    // 783 obf: g.elr._ssu
    static readonly field_8488: Float32Array = new Float32Array(4);

    // 783 obf: g.elr._ssw
    static readonly field_8489: number = 8;

    // 783 obf: g.elr._ssy
    static readonly field_8490: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 783 obf: g.elr._bvb
    static readonly field_8491: number = 0;

    // 783 obf: g.elr._npj
    static readonly field_8492: number = 1;

    // 783 obf: g.elr._sta
    static readonly field_8493: number = 2;

    // 783 obf: g.elr._stc
    static readonly field_8494: number = 0;

    // 783 obf: g.elr._std
    static readonly field_8495: number = 1;

    // 783 obf: g.elr._ste
    static readonly field_8496: number = 2;

    // 783 obf: g.elr._stg
    static readonly field_8497: number = 0;

    // 783 obf: g.elr._sti
    static readonly field_8498: number = 1;

    // 783 obf: g.elr._stk
    static readonly field_8499: number = 2;

    // 783 obf: g.elr._stm
    static readonly field_8500: number = 3;

    // 783 obf: g.elr._sto
    static field_8501: Float32Array;

    // 783 obf: g.elr._rz
    static boneMatrixBuffer: Float32Array;

    // 783 obf: g.elr._kuy
    static field_8502: Float32Array;

    // 783 obf: g.elr._kvc
    static field_8503: Float32Array;

    // 783 obf: g.elr._sd
    static field_8504: Uint8Array;

    // 783 obf: g.elr._stq
    static field_8505: Uint8Array;

    // 783 obf: g.elr._stt
    static field_8506: Uint8Array;
}
// 783 obf: g.elr._sto
AnimationConstants.field_8501 = new Float32Array(12);
AnimationConstants.field_8501[0] = 1;
AnimationConstants.field_8501[4] = 1;
AnimationConstants.field_8501[8] = 1;
// 783 obf: g.elr._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_8484 * 12);
for (field_9078 = 0; field_9078 < AnimationConstants.field_8484; field_9078++) {
    AnimationConstants.boneMatrixBuffer[field_9078 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_9078 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_9078 * 12 + 8] = 1;
}
// 783 obf: g.elr._kuy
AnimationConstants.field_8502 = new Float32Array(AnimationConstants.field_8485 * 4);
// 783 obf: g.elr._kvc
AnimationConstants.field_8503 = new Float32Array(AnimationConstants.field_8486 * AnimationConstants.field_8489);
for (field_9078 = 0; field_9078 < AnimationConstants.field_8486; field_9078++) {
    AnimationConstants.field_8503[field_9078 * AnimationConstants.field_8489 + 2] = 1;
    AnimationConstants.field_8503[field_9078 * AnimationConstants.field_8489 + 3] = 1;
}
// 783 obf: g.elr._sd
AnimationConstants.field_8504 = new Uint8Array(AnimationConstants.field_8484);
// 783 obf: g.elr._stq
AnimationConstants.field_8505 = new Uint8Array(AnimationConstants.field_8485);
// 783 obf: g.elr._stt
AnimationConstants.field_8506 = new Uint8Array(AnimationConstants.field_8486);
