import { mat4_ } from '../../../glMatrix/mat4';

// 822 obf: e.ebb.a
let field_7898: number;

// 822 obf: e.ebb.b
// 822 obf: e.ebb
export class AnimationConstants {
    private constructor() {}

    // 822 obf: e.ebb._ssm
    static readonly field_7358: number = 400;

    // 822 obf: e.ebb._ssn
    static readonly field_7359: number = 400;

    // 822 obf: e.ebb._sso
    static readonly field_7360: number = 400;

    // 822 obf: e.ebb._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 822 obf: e.ebb._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 822 obf: e.ebb._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 822 obf: e.ebb._sst
    static readonly field_7361: Float32Array | number[] = mat4_.identity();

    // 822 obf: e.ebb._ssu
    static readonly field_7362: Float32Array = new Float32Array(4);

    // 822 obf: e.ebb._ssw
    static readonly field_7363: number = 8;

    // 822 obf: e.ebb._ssy
    static readonly field_7364: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 822 obf: e.ebb._bvb
    static readonly field_7365: number = 0;

    // 822 obf: e.ebb._npj
    static readonly field_7366: number = 1;

    // 822 obf: e.ebb._sta
    static readonly field_7367: number = 2;

    // 822 obf: e.ebb._stc
    static readonly field_7368: number = 0;

    // 822 obf: e.ebb._std
    static readonly field_7369: number = 1;

    // 822 obf: e.ebb._ste
    static readonly field_7370: number = 2;

    // 822 obf: e.ebb._stg
    static readonly field_7371: number = 0;

    // 822 obf: e.ebb._sti
    static readonly field_7372: number = 1;

    // 822 obf: e.ebb._stk
    static readonly field_7373: number = 2;

    // 822 obf: e.ebb._stm
    static readonly field_7374: number = 3;

    // 822 obf: e.ebb._sto
    static field_7375: Float32Array;

    // 822 obf: e.ebb._rz
    static boneMatrixBuffer: Float32Array;

    // 822 obf: e.ebb._kuy
    static field_7376: Float32Array;

    // 822 obf: e.ebb._kvc
    static field_7377: Float32Array;

    // 822 obf: e.ebb._sd
    static field_7378: Uint8Array;

    // 822 obf: e.ebb._stq
    static field_7379: Uint8Array;

    // 822 obf: e.ebb._stt
    static field_7380: Uint8Array;
}
// 822 obf: e.ebb._sto
AnimationConstants.field_7375 = new Float32Array(12);
AnimationConstants.field_7375[0] = 1;
AnimationConstants.field_7375[4] = 1;
AnimationConstants.field_7375[8] = 1;
// 822 obf: e.ebb._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_7358 * 12);
for (field_7898 = 0; field_7898 < AnimationConstants.field_7358; field_7898++) {
    AnimationConstants.boneMatrixBuffer[field_7898 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_7898 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_7898 * 12 + 8] = 1;
}
// 822 obf: e.ebb._kuy
AnimationConstants.field_7376 = new Float32Array(AnimationConstants.field_7359 * 4);
// 822 obf: e.ebb._kvc
AnimationConstants.field_7377 = new Float32Array(AnimationConstants.field_7360 * AnimationConstants.field_7363);
for (field_7898 = 0; field_7898 < AnimationConstants.field_7360; field_7898++) {
    AnimationConstants.field_7377[field_7898 * AnimationConstants.field_7363 + 2] = 1;
    AnimationConstants.field_7377[field_7898 * AnimationConstants.field_7363 + 3] = 1;
}
// 822 obf: e.ebb._sd
AnimationConstants.field_7378 = new Uint8Array(AnimationConstants.field_7358);
// 822 obf: e.ebb._stq
AnimationConstants.field_7379 = new Uint8Array(AnimationConstants.field_7359);
// 822 obf: e.ebb._stt
AnimationConstants.field_7380 = new Uint8Array(AnimationConstants.field_7360);
