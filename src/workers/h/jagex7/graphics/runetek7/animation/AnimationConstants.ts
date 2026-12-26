import { mat4_ } from '../../../glMatrix/mat4';

// 855 obf: h.elr.a
let field_9391: number;

// 855 obf: h.elr.b
// 855 obf: h.elr
export class AnimationConstants {
    private constructor() {}

    // 855 obf: h.elr._ssm
    static readonly field_8792: number = 400;

    // 855 obf: h.elr._ssn
    static readonly field_8793: number = 400;

    // 855 obf: h.elr._sso
    static readonly field_8794: number = 400;

    // 855 obf: h.elr._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 855 obf: h.elr._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 855 obf: h.elr._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 855 obf: h.elr._sst
    static readonly field_8795: Float32Array | number[] = mat4_.identity();

    // 855 obf: h.elr._ssu
    static readonly field_8796: Float32Array = new Float32Array(4);

    // 855 obf: h.elr._ssw
    static readonly field_8797: number = 8;

    // 855 obf: h.elr._ssy
    static readonly field_8798: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 855 obf: h.elr._bvb
    static readonly field_8799: number = 0;

    // 855 obf: h.elr._npj
    static readonly field_8800: number = 1;

    // 855 obf: h.elr._sta
    static readonly field_8801: number = 2;

    // 855 obf: h.elr._stc
    static readonly field_8802: number = 0;

    // 855 obf: h.elr._std
    static readonly field_8803: number = 1;

    // 855 obf: h.elr._ste
    static readonly field_8804: number = 2;

    // 855 obf: h.elr._stg
    static readonly field_8805: number = 0;

    // 855 obf: h.elr._sti
    static readonly field_8806: number = 1;

    // 855 obf: h.elr._stk
    static readonly field_8807: number = 2;

    // 855 obf: h.elr._stm
    static readonly field_8808: number = 3;

    // 855 obf: h.elr._sto
    static field_8809: Float32Array;

    // 855 obf: h.elr._rz
    static boneMatrixBuffer: Float32Array;

    // 855 obf: h.elr._kuy
    static field_8810: Float32Array;

    // 855 obf: h.elr._kvc
    static field_8811: Float32Array;

    // 855 obf: h.elr._sd
    static field_8812: Uint8Array;

    // 855 obf: h.elr._stq
    static field_8813: Uint8Array;

    // 855 obf: h.elr._stt
    static field_8814: Uint8Array;
}
// 855 obf: h.elr._sto
AnimationConstants.field_8809 = new Float32Array(12);
AnimationConstants.field_8809[0] = 1;
AnimationConstants.field_8809[4] = 1;
AnimationConstants.field_8809[8] = 1;
// 855 obf: h.elr._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_8792 * 12);
for (field_9391 = 0; field_9391 < AnimationConstants.field_8792; field_9391++) {
    AnimationConstants.boneMatrixBuffer[field_9391 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_9391 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_9391 * 12 + 8] = 1;
}
// 855 obf: h.elr._kuy
AnimationConstants.field_8810 = new Float32Array(AnimationConstants.field_8793 * 4);
// 855 obf: h.elr._kvc
AnimationConstants.field_8811 = new Float32Array(AnimationConstants.field_8794 * AnimationConstants.field_8797);
for (field_9391 = 0; field_9391 < AnimationConstants.field_8794; field_9391++) {
    AnimationConstants.field_8811[field_9391 * AnimationConstants.field_8797 + 2] = 1;
    AnimationConstants.field_8811[field_9391 * AnimationConstants.field_8797 + 3] = 1;
}
// 855 obf: h.elr._sd
AnimationConstants.field_8812 = new Uint8Array(AnimationConstants.field_8792);
// 855 obf: h.elr._stq
AnimationConstants.field_8813 = new Uint8Array(AnimationConstants.field_8793);
// 855 obf: h.elr._stt
AnimationConstants.field_8814 = new Uint8Array(AnimationConstants.field_8794);
