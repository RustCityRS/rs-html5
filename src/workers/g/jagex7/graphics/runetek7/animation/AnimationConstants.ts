import { mat4_ } from '../../../glMatrix/mat4';

// 854 obf: g.elr.a
let field_9397: number;

// 854 obf: g.elr.b
// 854 obf: g.elr
export class AnimationConstants {
    private constructor() {}

    // 854 obf: g.elr._ssm
    static readonly field_8798: number = 400;

    // 854 obf: g.elr._ssn
    static readonly field_8799: number = 400;

    // 854 obf: g.elr._sso
    static readonly field_8800: number = 400;

    // 854 obf: g.elr._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 854 obf: g.elr._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 854 obf: g.elr._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 854 obf: g.elr._sst
    static readonly field_8801: Float32Array | number[] = mat4_.identity();

    // 854 obf: g.elr._ssu
    static readonly field_8802: Float32Array = new Float32Array(4);

    // 854 obf: g.elr._ssw
    static readonly field_8803: number = 8;

    // 854 obf: g.elr._ssy
    static readonly field_8804: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 854 obf: g.elr._bvb
    static readonly field_8805: number = 0;

    // 854 obf: g.elr._npj
    static readonly field_8806: number = 1;

    // 854 obf: g.elr._sta
    static readonly field_8807: number = 2;

    // 854 obf: g.elr._stc
    static readonly field_8808: number = 0;

    // 854 obf: g.elr._std
    static readonly field_8809: number = 1;

    // 854 obf: g.elr._ste
    static readonly field_8810: number = 2;

    // 854 obf: g.elr._stg
    static readonly field_8811: number = 0;

    // 854 obf: g.elr._sti
    static readonly field_8812: number = 1;

    // 854 obf: g.elr._stk
    static readonly field_8813: number = 2;

    // 854 obf: g.elr._stm
    static readonly field_8814: number = 3;

    // 854 obf: g.elr._sto
    static field_8815: Float32Array;

    // 854 obf: g.elr._rz
    static boneMatrixBuffer: Float32Array;

    // 854 obf: g.elr._kuy
    static field_8816: Float32Array;

    // 854 obf: g.elr._kvc
    static field_8817: Float32Array;

    // 854 obf: g.elr._sd
    static field_8818: Uint8Array;

    // 854 obf: g.elr._stq
    static field_8819: Uint8Array;

    // 854 obf: g.elr._stt
    static field_8820: Uint8Array;
}
// 854 obf: g.elr._sto
AnimationConstants.field_8815 = new Float32Array(12);
AnimationConstants.field_8815[0] = 1;
AnimationConstants.field_8815[4] = 1;
AnimationConstants.field_8815[8] = 1;
// 854 obf: g.elr._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_8798 * 12);
for (field_9397 = 0; field_9397 < AnimationConstants.field_8798; field_9397++) {
    AnimationConstants.boneMatrixBuffer[field_9397 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_9397 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_9397 * 12 + 8] = 1;
}
// 854 obf: g.elr._kuy
AnimationConstants.field_8816 = new Float32Array(AnimationConstants.field_8799 * 4);
// 854 obf: g.elr._kvc
AnimationConstants.field_8817 = new Float32Array(AnimationConstants.field_8800 * AnimationConstants.field_8803);
for (field_9397 = 0; field_9397 < AnimationConstants.field_8800; field_9397++) {
    AnimationConstants.field_8817[field_9397 * AnimationConstants.field_8803 + 2] = 1;
    AnimationConstants.field_8817[field_9397 * AnimationConstants.field_8803 + 3] = 1;
}
// 854 obf: g.elr._sd
AnimationConstants.field_8818 = new Uint8Array(AnimationConstants.field_8798);
// 854 obf: g.elr._stq
AnimationConstants.field_8819 = new Uint8Array(AnimationConstants.field_8799);
// 854 obf: g.elr._stt
AnimationConstants.field_8820 = new Uint8Array(AnimationConstants.field_8800);
