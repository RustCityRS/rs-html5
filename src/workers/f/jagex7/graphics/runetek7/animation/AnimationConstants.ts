import { mat4_ } from '../../../glMatrix/mat4';

// 855 obf: f.ebb.a
let field_7870: number;

// 855 obf: f.ebb.b
// 855 obf: f.ebb
export class AnimationConstants {
    private constructor() {}

    // 855 obf: f.ebb._ssm
    static readonly field_7326: number = 400;

    // 855 obf: f.ebb._ssn
    static readonly field_7327: number = 400;

    // 855 obf: f.ebb._sso
    static readonly field_7328: number = 400;

    // 855 obf: f.ebb._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 855 obf: f.ebb._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 855 obf: f.ebb._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 855 obf: f.ebb._sst
    static readonly field_7329: Float32Array | number[] = mat4_.identity();

    // 855 obf: f.ebb._ssu
    static readonly field_7330: Float32Array = new Float32Array(4);

    // 855 obf: f.ebb._ssw
    static readonly field_7331: number = 8;

    // 855 obf: f.ebb._ssy
    static readonly field_7332: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 855 obf: f.ebb._bvb
    static readonly field_7333: number = 0;

    // 855 obf: f.ebb._npj
    static readonly field_7334: number = 1;

    // 855 obf: f.ebb._sta
    static readonly field_7335: number = 2;

    // 855 obf: f.ebb._stc
    static readonly field_7336: number = 0;

    // 855 obf: f.ebb._std
    static readonly field_7337: number = 1;

    // 855 obf: f.ebb._ste
    static readonly field_7338: number = 2;

    // 855 obf: f.ebb._stg
    static readonly field_7339: number = 0;

    // 855 obf: f.ebb._sti
    static readonly field_7340: number = 1;

    // 855 obf: f.ebb._stk
    static readonly field_7341: number = 2;

    // 855 obf: f.ebb._stm
    static readonly field_7342: number = 3;

    // 855 obf: f.ebb._sto
    static field_7343: Float32Array;

    // 855 obf: f.ebb._rz
    static boneMatrixBuffer: Float32Array;

    // 855 obf: f.ebb._kuy
    static field_7344: Float32Array;

    // 855 obf: f.ebb._kvc
    static field_7345: Float32Array;

    // 855 obf: f.ebb._sd
    static field_7346: Uint8Array;

    // 855 obf: f.ebb._stq
    static field_7347: Uint8Array;

    // 855 obf: f.ebb._stt
    static field_7348: Uint8Array;
}
// 855 obf: f.ebb._sto
AnimationConstants.field_7343 = new Float32Array(12);
AnimationConstants.field_7343[0] = 1;
AnimationConstants.field_7343[4] = 1;
AnimationConstants.field_7343[8] = 1;
// 855 obf: f.ebb._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_7326 * 12);
for (field_7870 = 0; field_7870 < AnimationConstants.field_7326; field_7870++) {
    AnimationConstants.boneMatrixBuffer[field_7870 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_7870 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_7870 * 12 + 8] = 1;
}
// 855 obf: f.ebb._kuy
AnimationConstants.field_7344 = new Float32Array(AnimationConstants.field_7327 * 4);
// 855 obf: f.ebb._kvc
AnimationConstants.field_7345 = new Float32Array(AnimationConstants.field_7328 * AnimationConstants.field_7331);
for (field_7870 = 0; field_7870 < AnimationConstants.field_7328; field_7870++) {
    AnimationConstants.field_7345[field_7870 * AnimationConstants.field_7331 + 2] = 1;
    AnimationConstants.field_7345[field_7870 * AnimationConstants.field_7331 + 3] = 1;
}
// 855 obf: f.ebb._sd
AnimationConstants.field_7346 = new Uint8Array(AnimationConstants.field_7326);
// 855 obf: f.ebb._stq
AnimationConstants.field_7347 = new Uint8Array(AnimationConstants.field_7327);
// 855 obf: f.ebb._stt
AnimationConstants.field_7348 = new Uint8Array(AnimationConstants.field_7328);
