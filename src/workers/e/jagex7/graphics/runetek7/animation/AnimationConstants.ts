import { mat4_ } from '../../../glMatrix/mat4';

// 789 obf: e.ebb.a
let field_7671: number;

// 789 obf: e.ebb.b
// 789 obf: e.ebb
export class AnimationConstants {
    private constructor() {}

    // 789 obf: e.ebb._ssm
    static readonly field_7135: number = 400;

    // 789 obf: e.ebb._ssn
    static readonly field_7136: number = 400;

    // 789 obf: e.ebb._sso
    static readonly field_7137: number = 400;

    // 789 obf: e.ebb._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 789 obf: e.ebb._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 789 obf: e.ebb._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 789 obf: e.ebb._sst
    static readonly field_7138: Float32Array | number[] = mat4_.identity();

    // 789 obf: e.ebb._ssu
    static readonly field_7139: Float32Array = new Float32Array(4);

    // 789 obf: e.ebb._ssw
    static readonly field_7140: number = 8;

    // 789 obf: e.ebb._ssy
    static readonly field_7141: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 789 obf: e.ebb._bvb
    static readonly field_7142: number = 0;

    // 789 obf: e.ebb._npj
    static readonly field_7143: number = 1;

    // 789 obf: e.ebb._sta
    static readonly field_7144: number = 2;

    // 789 obf: e.ebb._stc
    static readonly field_7145: number = 0;

    // 789 obf: e.ebb._std
    static readonly field_7146: number = 1;

    // 789 obf: e.ebb._ste
    static readonly field_7147: number = 2;

    // 789 obf: e.ebb._stg
    static readonly field_7148: number = 0;

    // 789 obf: e.ebb._sti
    static readonly field_7149: number = 1;

    // 789 obf: e.ebb._stk
    static readonly field_7150: number = 2;

    // 789 obf: e.ebb._stm
    static readonly field_7151: number = 3;

    // 789 obf: e.ebb._sto
    static field_7152: Float32Array;

    // 789 obf: e.ebb._rz
    static boneMatrixBuffer: Float32Array;

    // 789 obf: e.ebb._kuy
    static field_7153: Float32Array;

    // 789 obf: e.ebb._kvc
    static field_7154: Float32Array;

    // 789 obf: e.ebb._sd
    static field_7155: Uint8Array;

    // 789 obf: e.ebb._stq
    static field_7156: Uint8Array;

    // 789 obf: e.ebb._stt
    static field_7157: Uint8Array;
}
// 789 obf: e.ebb._sto
AnimationConstants.field_7152 = new Float32Array(12);
AnimationConstants.field_7152[0] = 1;
AnimationConstants.field_7152[4] = 1;
AnimationConstants.field_7152[8] = 1;
// 789 obf: e.ebb._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_7135 * 12);
for (field_7671 = 0; field_7671 < AnimationConstants.field_7135; field_7671++) {
    AnimationConstants.boneMatrixBuffer[field_7671 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_7671 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_7671 * 12 + 8] = 1;
}
// 789 obf: e.ebb._kuy
AnimationConstants.field_7153 = new Float32Array(AnimationConstants.field_7136 * 4);
// 789 obf: e.ebb._kvc
AnimationConstants.field_7154 = new Float32Array(AnimationConstants.field_7137 * AnimationConstants.field_7140);
for (field_7671 = 0; field_7671 < AnimationConstants.field_7137; field_7671++) {
    AnimationConstants.field_7154[field_7671 * AnimationConstants.field_7140 + 2] = 1;
    AnimationConstants.field_7154[field_7671 * AnimationConstants.field_7140 + 3] = 1;
}
// 789 obf: e.ebb._sd
AnimationConstants.field_7155 = new Uint8Array(AnimationConstants.field_7135);
// 789 obf: e.ebb._stq
AnimationConstants.field_7156 = new Uint8Array(AnimationConstants.field_7136);
// 789 obf: e.ebb._stt
AnimationConstants.field_7157 = new Uint8Array(AnimationConstants.field_7137);
