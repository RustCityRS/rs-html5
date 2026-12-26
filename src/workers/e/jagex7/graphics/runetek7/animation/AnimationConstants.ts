import { mat4_ } from '../../../glMatrix/mat4';

// 780 obf: e.ebb.a
let field_7534: number;

// 780 obf: e.ebb.b
// 780 obf: e.ebb
export class AnimationConstants {
    private constructor() {}

    // 780 obf: e.ebb._ssm
    static readonly field_6994: number = 400;

    // 780 obf: e.ebb._ssn
    static readonly field_6995: number = 400;

    // 780 obf: e.ebb._internal_sso
    static readonly _internal_sso: number = 400;

    // 780 obf: e.ebb._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 780 obf: e.ebb._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 780 obf: e.ebb._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 780 obf: e.ebb._internal_sst
    static readonly _internal_sst: Float32Array | number[] = mat4_.identity();

    // 780 obf: e.ebb._ssu
    static readonly field_6996: Float32Array = new Float32Array(4);

    // 780 obf: e.ebb._ssw
    static readonly field_6997: number = 8;

    // 780 obf: e.ebb._ssy
    static readonly field_6998: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 780 obf: e.ebb._bvb
    static readonly field_6999: number = 0;

    // 780 obf: e.ebb._npj
    static readonly field_7000: number = 1;

    // 780 obf: e.ebb._sta
    static readonly field_7001: number = 2;

    // 780 obf: e.ebb._stc
    static readonly field_7002: number = 0;

    // 780 obf: e.ebb._std
    static readonly field_7003: number = 1;

    // 780 obf: e.ebb._ste
    static readonly field_7004: number = 2;

    // 780 obf: e.ebb._stg
    static readonly field_7005: number = 0;

    // 780 obf: e.ebb._sti
    static readonly field_7006: number = 1;

    // 780 obf: e.ebb._stk
    static readonly field_7007: number = 2;

    // 780 obf: e.ebb._stm
    static readonly field_7008: number = 3;

    // 780 obf: e.ebb._sto
    static field_7009: Float32Array;

    // 780 obf: e.ebb._rz
    static boneMatrixBuffer: Float32Array;

    // 780 obf: e.ebb._kuy
    static field_7010: Float32Array;

    // 780 obf: e.ebb._kvc
    static field_7011: Float32Array;

    // 780 obf: e.ebb._sd
    static field_7012: Uint8Array;

    // 780 obf: e.ebb._stq
    static field_7013: Uint8Array;

    // 780 obf: e.ebb._stt
    static field_7014: Uint8Array;
}
// 780 obf: e.ebb._sto
AnimationConstants.field_7009 = new Float32Array(12);
AnimationConstants.field_7009[0] = 1;
AnimationConstants.field_7009[4] = 1;
AnimationConstants.field_7009[8] = 1;
// 780 obf: e.ebb._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_6994 * 12);
for (field_7534 = 0; field_7534 < AnimationConstants.field_6994; field_7534++) {
    AnimationConstants.boneMatrixBuffer[field_7534 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_7534 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_7534 * 12 + 8] = 1;
}
// 780 obf: e.ebb._kuy
AnimationConstants.field_7010 = new Float32Array(AnimationConstants.field_6995 * 4);
// 780 obf: e.ebb._kvc
AnimationConstants.field_7011 = new Float32Array(AnimationConstants._internal_sso * AnimationConstants.field_6997);
for (field_7534 = 0; field_7534 < AnimationConstants._internal_sso; field_7534++) {
    AnimationConstants.field_7011[field_7534 * AnimationConstants.field_6997 + 2] = 1;
    AnimationConstants.field_7011[field_7534 * AnimationConstants.field_6997 + 3] = 1;
}
// 780 obf: e.ebb._sd
AnimationConstants.field_7012 = new Uint8Array(AnimationConstants.field_6994);
// 780 obf: e.ebb._stq
AnimationConstants.field_7013 = new Uint8Array(AnimationConstants.field_6995);
// 780 obf: e.ebb._stt
AnimationConstants.field_7014 = new Uint8Array(AnimationConstants._internal_sso);
