import { mat4_ } from '../../../glMatrix/mat4';

// 854 obf: f.ebb.a
let field_7878: number;

// 854 obf: f.ebb.b
// 854 obf: f.ebb
export class AnimationConstants {
    private constructor() {}

    // 854 obf: f.ebb._ssm
    static readonly field_7335: number = 400;

    // 854 obf: f.ebb._ssn
    static readonly field_7336: number = 400;

    // 854 obf: f.ebb._sso
    static readonly field_7337: number = 400;

    // 854 obf: f.ebb._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 854 obf: f.ebb._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 854 obf: f.ebb._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 854 obf: f.ebb._sst
    static readonly field_7338: Float32Array | number[] = mat4_.identity();

    // 854 obf: f.ebb._ssu
    static readonly field_7339: Float32Array = new Float32Array(4);

    // 854 obf: f.ebb._ssw
    static readonly field_7340: number = 8;

    // 854 obf: f.ebb._ssy
    static readonly field_7341: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 854 obf: f.ebb._bvb
    static readonly field_7342: number = 0;

    // 854 obf: f.ebb._npj
    static readonly field_7343: number = 1;

    // 854 obf: f.ebb._sta
    static readonly field_7344: number = 2;

    // 854 obf: f.ebb._stc
    static readonly field_7345: number = 0;

    // 854 obf: f.ebb._std
    static readonly field_7346: number = 1;

    // 854 obf: f.ebb._ste
    static readonly field_7347: number = 2;

    // 854 obf: f.ebb._stg
    static readonly field_7348: number = 0;

    // 854 obf: f.ebb._sti
    static readonly field_7349: number = 1;

    // 854 obf: f.ebb._stk
    static readonly field_7350: number = 2;

    // 854 obf: f.ebb._stm
    static readonly field_7351: number = 3;

    // 854 obf: f.ebb._sto
    static field_7352: Float32Array;

    // 854 obf: f.ebb._rz
    static boneMatrixBuffer: Float32Array;

    // 854 obf: f.ebb._kuy
    static field_7353: Float32Array;

    // 854 obf: f.ebb._kvc
    static field_7354: Float32Array;

    // 854 obf: f.ebb._sd
    static field_7355: Uint8Array;

    // 854 obf: f.ebb._stq
    static field_7356: Uint8Array;

    // 854 obf: f.ebb._stt
    static field_7357: Uint8Array;
}
// 854 obf: f.ebb._sto
AnimationConstants.field_7352 = new Float32Array(12);
AnimationConstants.field_7352[0] = 1;
AnimationConstants.field_7352[4] = 1;
AnimationConstants.field_7352[8] = 1;
// 854 obf: f.ebb._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_7335 * 12);
for (field_7878 = 0; field_7878 < AnimationConstants.field_7335; field_7878++) {
    AnimationConstants.boneMatrixBuffer[field_7878 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_7878 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_7878 * 12 + 8] = 1;
}
// 854 obf: f.ebb._kuy
AnimationConstants.field_7353 = new Float32Array(AnimationConstants.field_7336 * 4);
// 854 obf: f.ebb._kvc
AnimationConstants.field_7354 = new Float32Array(AnimationConstants.field_7337 * AnimationConstants.field_7340);
for (field_7878 = 0; field_7878 < AnimationConstants.field_7337; field_7878++) {
    AnimationConstants.field_7354[field_7878 * AnimationConstants.field_7340 + 2] = 1;
    AnimationConstants.field_7354[field_7878 * AnimationConstants.field_7340 + 3] = 1;
}
// 854 obf: f.ebb._sd
AnimationConstants.field_7355 = new Uint8Array(AnimationConstants.field_7335);
// 854 obf: f.ebb._stq
AnimationConstants.field_7356 = new Uint8Array(AnimationConstants.field_7336);
// 854 obf: f.ebb._stt
AnimationConstants.field_7357 = new Uint8Array(AnimationConstants.field_7337);
