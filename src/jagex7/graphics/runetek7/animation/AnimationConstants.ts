import { mat4 } from '../../../glMatrix/mat4';

// 854 obf: bootstrap.wu.b
let field_4428: number;

// 854 obf: bootstrap.wu.a
// 854 obf: bootstrap.wu
export class AnimationConstants {
    private constructor() {}

    // 854 obf: bootstrap.wu._xxi
    static readonly field_343: number = 400;

    // 854 obf: bootstrap.wu._xxj
    static readonly field_344: number = 400;

    // 854 obf: bootstrap.wu._xxk
    static readonly field_345: number = 400;

    // 854 obf: bootstrap.wu._xxm
    static readonly field_346: number = 56;

    // 854 obf: bootstrap.wu._xxo
    static readonly field_347: number = 32;

    // 854 obf: bootstrap.wu._xxp
    static readonly field_348: number = 10;

    // 854 obf: bootstrap.wu._xxq
    static readonly field_349: Float32Array | number[] = mat4.method_22();

    // 854 obf: bootstrap.wu._xxs
    static readonly field_350: Float32Array = new Float32Array(4);

    // 854 obf: bootstrap.wu._xxt
    static readonly field_351: number = 8;

    // 854 obf: bootstrap.wu._xxu
    static readonly field_352: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 854 obf: bootstrap.wu._it
    static readonly field_353: number = 0;

    // 854 obf: bootstrap.wu._ic
    static readonly field_354: number = 1;

    // 854 obf: bootstrap.wu._iu
    static readonly field_355: number = 2;

    // 854 obf: bootstrap.wu._xxw
    static readonly field_356: number = 0;

    // 854 obf: bootstrap.wu._xxy
    static readonly field_357: number = 1;

    // 854 obf: bootstrap.wu._xxz
    static readonly field_358: number = 2;

    // 854 obf: bootstrap.wu._xya
    static readonly field_359: number = 0;

    // 854 obf: bootstrap.wu._xyc
    static readonly field_360: number = 1;

    // 854 obf: bootstrap.wu._xye
    static readonly field_361: number = 2;

    // 854 obf: bootstrap.wu._xyf
    static readonly field_362: number = 3;

    // 854 obf: bootstrap.wu._xyh
    static field_363: Float32Array;

    // 854 obf: bootstrap.wu._moo
    static boneMatrixBuffer: Float32Array;

    // 854 obf: bootstrap.wu._ghl
    static field_364: Float32Array;

    // 854 obf: bootstrap.wu._ghn
    static field_365: Float32Array;

    // 854 obf: bootstrap.wu._moq
    static field_366: Uint8Array;

    // 854 obf: bootstrap.wu._xyi
    static field_367: Uint8Array;

    // 854 obf: bootstrap.wu._xyj
    static field_368: Uint8Array;
}
// 854 obf: bootstrap.wu._xyh
AnimationConstants.field_363 = new Float32Array(12);
AnimationConstants.field_363[0] = 1;
AnimationConstants.field_363[4] = 1;
AnimationConstants.field_363[8] = 1;
// 854 obf: bootstrap.wu._moo
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_343 * 12);
for (field_4428 = 0; field_4428 < AnimationConstants.field_343; field_4428++) {
    AnimationConstants.boneMatrixBuffer[field_4428 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_4428 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_4428 * 12 + 8] = 1;
}
// 854 obf: bootstrap.wu._ghl
AnimationConstants.field_364 = new Float32Array(AnimationConstants.field_344 * 4);
// 854 obf: bootstrap.wu._ghn
AnimationConstants.field_365 = new Float32Array(AnimationConstants.field_345 * AnimationConstants.field_351);
for (field_4428 = 0; field_4428 < AnimationConstants.field_345; field_4428++) {
    AnimationConstants.field_365[field_4428 * AnimationConstants.field_351 + 2] = 1;
    AnimationConstants.field_365[field_4428 * AnimationConstants.field_351 + 3] = 1;
}
// 854 obf: bootstrap.wu._moq
AnimationConstants.field_366 = new Uint8Array(AnimationConstants.field_343);
// 854 obf: bootstrap.wu._xyi
AnimationConstants.field_367 = new Uint8Array(AnimationConstants.field_344);
// 854 obf: bootstrap.wu._xyj
AnimationConstants.field_368 = new Uint8Array(AnimationConstants.field_345);
