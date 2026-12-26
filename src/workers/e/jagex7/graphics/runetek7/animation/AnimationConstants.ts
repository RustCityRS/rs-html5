import { mat4_ } from '../../../glMatrix/mat4';

// 783 obf: e.ebb.a
let field_7562: number;

// 783 obf: e.ebb.b
// 783 obf: e.ebb
export class AnimationConstants {
    private constructor() {}

    // 783 obf: e.ebb._ssm
    static readonly field_7021: number = 400;

    // 783 obf: e.ebb._ssn
    static readonly field_7022: number = 400;

    // 783 obf: e.ebb._sso
    static readonly field_7023: number = 400;

    // 783 obf: e.ebb._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 783 obf: e.ebb._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 783 obf: e.ebb._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 783 obf: e.ebb._sst
    static readonly field_7024: Float32Array | number[] = mat4_.identity();

    // 783 obf: e.ebb._ssu
    static readonly field_7025: Float32Array = new Float32Array(4);

    // 783 obf: e.ebb._ssw
    static readonly field_7026: number = 8;

    // 783 obf: e.ebb._ssy
    static readonly field_7027: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 783 obf: e.ebb._bvb
    static readonly field_7028: number = 0;

    // 783 obf: e.ebb._npj
    static readonly field_7029: number = 1;

    // 783 obf: e.ebb._sta
    static readonly field_7030: number = 2;

    // 783 obf: e.ebb._stc
    static readonly field_7031: number = 0;

    // 783 obf: e.ebb._std
    static readonly field_7032: number = 1;

    // 783 obf: e.ebb._ste
    static readonly field_7033: number = 2;

    // 783 obf: e.ebb._stg
    static readonly field_7034: number = 0;

    // 783 obf: e.ebb._sti
    static readonly field_7035: number = 1;

    // 783 obf: e.ebb._stk
    static readonly field_7036: number = 2;

    // 783 obf: e.ebb._stm
    static readonly field_7037: number = 3;

    // 783 obf: e.ebb._sto
    static field_7038: Float32Array;

    // 783 obf: e.ebb._rz
    static boneMatrixBuffer: Float32Array;

    // 783 obf: e.ebb._kuy
    static field_7039: Float32Array;

    // 783 obf: e.ebb._kvc
    static field_7040: Float32Array;

    // 783 obf: e.ebb._sd
    static field_7041: Uint8Array;

    // 783 obf: e.ebb._stq
    static field_7042: Uint8Array;

    // 783 obf: e.ebb._internal_stt
    static _internal_stt: Uint8Array;
}
// 783 obf: e.ebb._sto
AnimationConstants.field_7038 = new Float32Array(12);
AnimationConstants.field_7038[0] = 1;
AnimationConstants.field_7038[4] = 1;
AnimationConstants.field_7038[8] = 1;
// 783 obf: e.ebb._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_7021 * 12);
for (field_7562 = 0; field_7562 < AnimationConstants.field_7021; field_7562++) {
    AnimationConstants.boneMatrixBuffer[field_7562 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_7562 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_7562 * 12 + 8] = 1;
}
// 783 obf: e.ebb._kuy
AnimationConstants.field_7039 = new Float32Array(AnimationConstants.field_7022 * 4);
// 783 obf: e.ebb._kvc
AnimationConstants.field_7040 = new Float32Array(AnimationConstants.field_7023 * AnimationConstants.field_7026);
for (field_7562 = 0; field_7562 < AnimationConstants.field_7023; field_7562++) {
    AnimationConstants.field_7040[field_7562 * AnimationConstants.field_7026 + 2] = 1;
    AnimationConstants.field_7040[field_7562 * AnimationConstants.field_7026 + 3] = 1;
}
// 783 obf: e.ebb._sd
AnimationConstants.field_7041 = new Uint8Array(AnimationConstants.field_7021);
// 783 obf: e.ebb._stq
AnimationConstants.field_7042 = new Uint8Array(AnimationConstants.field_7022);
// 783 obf: e.ebb._internal_stt
AnimationConstants._internal_stt = new Uint8Array(AnimationConstants.field_7023);
