import { mat4_ } from '../../../glMatrix/mat4';

// 780 obf: g.elr.a
let field_9049: number;

// 780 obf: g.elr.b
// 780 obf: g.elr
export class AnimationConstants {
    private constructor() {}

    // 780 obf: g.elr._ssm
    static readonly field_8456: number = 400;

    // 780 obf: g.elr._ssn
    static readonly field_8457: number = 400;

    // 780 obf: g.elr._sso
    static readonly field_8458: number = 400;

    // 780 obf: g.elr._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 780 obf: g.elr._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 780 obf: g.elr._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 780 obf: g.elr._sst
    static readonly field_8459: Float32Array | number[] = mat4_.identity();

    // 780 obf: g.elr._ssu
    static readonly field_8460: Float32Array = new Float32Array(4);

    // 780 obf: g.elr._ssw
    static readonly field_8461: number = 8;

    // 780 obf: g.elr._ssy
    static readonly field_8462: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 780 obf: g.elr._bvb
    static readonly field_8463: number = 0;

    // 780 obf: g.elr._npj
    static readonly field_8464: number = 1;

    // 780 obf: g.elr._sta
    static readonly field_8465: number = 2;

    // 780 obf: g.elr._stc
    static readonly field_8466: number = 0;

    // 780 obf: g.elr._std
    static readonly field_8467: number = 1;

    // 780 obf: g.elr._ste
    static readonly field_8468: number = 2;

    // 780 obf: g.elr._stg
    static readonly field_8469: number = 0;

    // 780 obf: g.elr._sti
    static readonly field_8470: number = 1;

    // 780 obf: g.elr._stk
    static readonly field_8471: number = 2;

    // 780 obf: g.elr._stm
    static readonly field_8472: number = 3;

    // 780 obf: g.elr._sto
    static field_8473: Float32Array;

    // 780 obf: g.elr._rz
    static boneMatrixBuffer: Float32Array;

    // 780 obf: g.elr._kuy
    static field_8474: Float32Array;

    // 780 obf: g.elr._kvc
    static field_8475: Float32Array;

    // 780 obf: g.elr._sd
    static field_8476: Uint8Array;

    // 780 obf: g.elr._stq
    static field_8477: Uint8Array;

    // 780 obf: g.elr._stt
    static field_8478: Uint8Array;
}
// 780 obf: g.elr._sto
AnimationConstants.field_8473 = new Float32Array(12);
AnimationConstants.field_8473[0] = 1;
AnimationConstants.field_8473[4] = 1;
AnimationConstants.field_8473[8] = 1;
// 780 obf: g.elr._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_8456 * 12);
for (field_9049 = 0; field_9049 < AnimationConstants.field_8456; field_9049++) {
    AnimationConstants.boneMatrixBuffer[field_9049 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_9049 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_9049 * 12 + 8] = 1;
}
// 780 obf: g.elr._kuy
AnimationConstants.field_8474 = new Float32Array(AnimationConstants.field_8457 * 4);
// 780 obf: g.elr._kvc
AnimationConstants.field_8475 = new Float32Array(AnimationConstants.field_8458 * AnimationConstants.field_8461);
for (field_9049 = 0; field_9049 < AnimationConstants.field_8458; field_9049++) {
    AnimationConstants.field_8475[field_9049 * AnimationConstants.field_8461 + 2] = 1;
    AnimationConstants.field_8475[field_9049 * AnimationConstants.field_8461 + 3] = 1;
}
// 780 obf: g.elr._sd
AnimationConstants.field_8476 = new Uint8Array(AnimationConstants.field_8456);
// 780 obf: g.elr._stq
AnimationConstants.field_8477 = new Uint8Array(AnimationConstants.field_8457);
// 780 obf: g.elr._stt
AnimationConstants.field_8478 = new Uint8Array(AnimationConstants.field_8458);
