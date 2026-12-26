import { mat4_ } from '../../../glMatrix/mat4';

// 831 obf: d.ebb.a
let field_7942: number;

// 831 obf: d.ebb.b
// 831 obf: d.ebb
export class AnimationConstants {
    private constructor() {}

    // 831 obf: d.ebb._ssm
    static readonly field_7403: number = 400;

    // 831 obf: d.ebb._ssn
    static readonly field_7404: number = 400;

    // 831 obf: d.ebb._sso
    static readonly field_7405: number = 400;

    // 831 obf: d.ebb._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 831 obf: d.ebb._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 831 obf: d.ebb._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 831 obf: d.ebb._sst
    static readonly field_7406: Float32Array | number[] = mat4_.identity();

    // 831 obf: d.ebb._ssu
    static readonly field_7407: Float32Array = new Float32Array(4);

    // 831 obf: d.ebb._ssw
    static readonly field_7408: number = 8;

    // 831 obf: d.ebb._ssy
    static readonly field_7409: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 831 obf: d.ebb._bvb
    static readonly field_7410: number = 0;

    // 831 obf: d.ebb._npj
    static readonly field_7411: number = 1;

    // 831 obf: d.ebb._sta
    static readonly field_7412: number = 2;

    // 831 obf: d.ebb._stc
    static readonly field_7413: number = 0;

    // 831 obf: d.ebb._std
    static readonly field_7414: number = 1;

    // 831 obf: d.ebb._ste
    static readonly field_7415: number = 2;

    // 831 obf: d.ebb._stg
    static readonly field_7416: number = 0;

    // 831 obf: d.ebb._sti
    static readonly field_7417: number = 1;

    // 831 obf: d.ebb._stk
    static readonly field_7418: number = 2;

    // 831 obf: d.ebb._stm
    static readonly field_7419: number = 3;

    // 831 obf: d.ebb._sto
    static field_7420: Float32Array;

    // 831 obf: d.ebb._rz
    static boneMatrixBuffer: Float32Array;

    // 831 obf: d.ebb._kuy
    static field_7421: Float32Array;

    // 831 obf: d.ebb._kvc
    static field_7422: Float32Array;

    // 831 obf: d.ebb._sd
    static field_7423: Uint8Array;

    // 831 obf: d.ebb._stq
    static field_7424: Uint8Array;

    // 831 obf: d.ebb._stt
    static field_7425: Uint8Array;
}
// 831 obf: d.ebb._sto
AnimationConstants.field_7420 = new Float32Array(12);
AnimationConstants.field_7420[0] = 1;
AnimationConstants.field_7420[4] = 1;
AnimationConstants.field_7420[8] = 1;
// 831 obf: d.ebb._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_7403 * 12);
for (field_7942 = 0; field_7942 < AnimationConstants.field_7403; field_7942++) {
    AnimationConstants.boneMatrixBuffer[field_7942 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_7942 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_7942 * 12 + 8] = 1;
}
// 831 obf: d.ebb._kuy
AnimationConstants.field_7421 = new Float32Array(AnimationConstants.field_7404 * 4);
// 831 obf: d.ebb._kvc
AnimationConstants.field_7422 = new Float32Array(AnimationConstants.field_7405 * AnimationConstants.field_7408);
for (field_7942 = 0; field_7942 < AnimationConstants.field_7405; field_7942++) {
    AnimationConstants.field_7422[field_7942 * AnimationConstants.field_7408 + 2] = 1;
    AnimationConstants.field_7422[field_7942 * AnimationConstants.field_7408 + 3] = 1;
}
// 831 obf: d.ebb._sd
AnimationConstants.field_7423 = new Uint8Array(AnimationConstants.field_7403);
// 831 obf: d.ebb._stq
AnimationConstants.field_7424 = new Uint8Array(AnimationConstants.field_7404);
// 831 obf: d.ebb._stt
AnimationConstants.field_7425 = new Uint8Array(AnimationConstants.field_7405);
