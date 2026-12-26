import { mat4_ } from '../../../glMatrix/mat4';

// 858 obf: g.elr.a
let field_7675: number;

// 858 obf: g.elr.b
// 858 obf: g.elr
export class AnimationConstants {
    private constructor() {}

    // 858 obf: g.elr._ssm
    static readonly field_7076: number = 400;

    // 858 obf: g.elr._ssn
    static readonly field_7077: number = 400;

    // 858 obf: g.elr._sso
    static readonly field_7078: number = 400;

    // 858 obf: g.elr._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 858 obf: g.elr._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 858 obf: g.elr._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 858 obf: g.elr._sst
    static readonly field_7079: Float32Array | number[] = mat4_.identity();

    // 858 obf: g.elr._ssu
    static readonly field_7080: Float32Array = new Float32Array(4);

    // 858 obf: g.elr._ssw
    static readonly field_7081: number = 8;

    // 858 obf: g.elr._ssy
    static readonly field_7082: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 858 obf: g.elr._bvb
    static readonly field_7083: number = 0;

    // 858 obf: g.elr._npj
    static readonly field_7084: number = 1;

    // 858 obf: g.elr._sta
    static readonly field_7085: number = 2;

    // 858 obf: g.elr._stc
    static readonly field_7086: number = 0;

    // 858 obf: g.elr._std
    static readonly field_7087: number = 1;

    // 858 obf: g.elr._ste
    static readonly field_7088: number = 2;

    // 858 obf: g.elr._stg
    static readonly field_7089: number = 0;

    // 858 obf: g.elr._sti
    static readonly field_7090: number = 1;

    // 858 obf: g.elr._stk
    static readonly field_7091: number = 2;

    // 858 obf: g.elr._stm
    static readonly field_7092: number = 3;

    // 858 obf: g.elr._sto
    static field_7093: Float32Array;

    // 858 obf: g.elr._rz
    static boneMatrixBuffer: Float32Array;

    // 858 obf: g.elr._kuy
    static field_7094: Float32Array;

    // 858 obf: g.elr._kvc
    static field_7095: Float32Array;

    // 858 obf: g.elr._sd
    static field_7096: Uint8Array;

    // 858 obf: g.elr._stq
    static field_7097: Uint8Array;

    // 858 obf: g.elr._stt
    static field_7098: Uint8Array;
}
// 858 obf: g.elr._sto
AnimationConstants.field_7093 = new Float32Array(12);
AnimationConstants.field_7093[0] = 1;
AnimationConstants.field_7093[4] = 1;
AnimationConstants.field_7093[8] = 1;
// 858 obf: g.elr._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_7076 * 12);
for (field_7675 = 0; field_7675 < AnimationConstants.field_7076; field_7675++) {
    AnimationConstants.boneMatrixBuffer[field_7675 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_7675 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_7675 * 12 + 8] = 1;
}
// 858 obf: g.elr._kuy
AnimationConstants.field_7094 = new Float32Array(AnimationConstants.field_7077 * 4);
// 858 obf: g.elr._kvc
AnimationConstants.field_7095 = new Float32Array(AnimationConstants.field_7078 * AnimationConstants.field_7081);
for (field_7675 = 0; field_7675 < AnimationConstants.field_7078; field_7675++) {
    AnimationConstants.field_7095[field_7675 * AnimationConstants.field_7081 + 2] = 1;
    AnimationConstants.field_7095[field_7675 * AnimationConstants.field_7081 + 3] = 1;
}
// 858 obf: g.elr._sd
AnimationConstants.field_7096 = new Uint8Array(AnimationConstants.field_7076);
// 858 obf: g.elr._stq
AnimationConstants.field_7097 = new Uint8Array(AnimationConstants.field_7077);
// 858 obf: g.elr._stt
AnimationConstants.field_7098 = new Uint8Array(AnimationConstants.field_7078);
