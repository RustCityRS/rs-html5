import { mat4 } from '../../../glMatrix/mat4';

// 780 obf: bootstrap.pk.b
let field_4253: number;

// 780 obf: bootstrap.pk.a
// 780 obf: bootstrap.pk
export class AnimationConstants {
    private constructor() {}

    // 780 obf: bootstrap.pk._wdi
    static readonly field_475: number = 400;

    // 780 obf: bootstrap.pk._wdj
    static readonly field_476: number = 400;

    // 780 obf: bootstrap.pk._wdk
    static readonly field_477: number = 400;

    // 780 obf: bootstrap.pk._wdm
    static readonly field_478: number = 56;

    // 780 obf: bootstrap.pk._wdn
    static readonly field_479: number = 32;

    // 780 obf: bootstrap.pk._wdp
    static readonly field_480: number = 10;

    // 780 obf: bootstrap.pk._wdq
    static readonly field_481: Float32Array | number[] = mat4.method_22();

    // 780 obf: bootstrap.pk._wds
    static readonly field_482: Float32Array = new Float32Array(4);

    // 780 obf: bootstrap.pk._wdt
    static readonly field_483: number = 8;

    // 780 obf: bootstrap.pk._wdu
    static readonly field_484: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 780 obf: bootstrap.pk._hy
    static readonly field_485: number = 0;

    // 780 obf: bootstrap.pk._ho
    static readonly field_486: number = 1;

    // 780 obf: bootstrap.pk._hz
    static readonly field_487: number = 2;

    // 780 obf: bootstrap.pk._wdw
    static readonly field_488: number = 0;

    // 780 obf: bootstrap.pk._wdy
    static readonly field_489: number = 1;

    // 780 obf: bootstrap.pk._wea
    static readonly field_490: number = 2;

    // 780 obf: bootstrap.pk._web
    static readonly field_491: number = 0;

    // 780 obf: bootstrap.pk._wec
    static readonly field_492: number = 1;

    // 780 obf: bootstrap.pk._wee
    static readonly field_493: number = 2;

    // 780 obf: bootstrap.pk._weg
    static readonly field_494: number = 3;

    // 780 obf: bootstrap.pk._weh
    static field_495: Float32Array;

    // 780 obf: bootstrap.pk._mam
    static boneMatrixBuffer: Float32Array;

    // 780 obf: bootstrap.pk._gbp
    static field_496: Float32Array;

    // 780 obf: bootstrap.pk._gbt
    static field_497: Float32Array;

    // 780 obf: bootstrap.pk._mar
    static field_498: Uint8Array;

    // 780 obf: bootstrap.pk._wei
    static field_499: Uint8Array;

    // 780 obf: bootstrap.pk._wej
    static field_500: Uint8Array;
}
// 780 obf: bootstrap.pk._weh
AnimationConstants.field_495 = new Float32Array(12);
AnimationConstants.field_495[0] = 1;
AnimationConstants.field_495[4] = 1;
AnimationConstants.field_495[8] = 1;
// 780 obf: bootstrap.pk._mam
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_475 * 12);
for (field_4253 = 0; field_4253 < AnimationConstants.field_475; field_4253++) {
    AnimationConstants.boneMatrixBuffer[field_4253 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_4253 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_4253 * 12 + 8] = 1;
}
// 780 obf: bootstrap.pk._gbp
AnimationConstants.field_496 = new Float32Array(AnimationConstants.field_476 * 4);
// 780 obf: bootstrap.pk._gbt
AnimationConstants.field_497 = new Float32Array(AnimationConstants.field_477 * AnimationConstants.field_483);
for (field_4253 = 0; field_4253 < AnimationConstants.field_477; field_4253++) {
    AnimationConstants.field_497[field_4253 * AnimationConstants.field_483 + 2] = 1;
    AnimationConstants.field_497[field_4253 * AnimationConstants.field_483 + 3] = 1;
}
// 780 obf: bootstrap.pk._mar
AnimationConstants.field_498 = new Uint8Array(AnimationConstants.field_475);
// 780 obf: bootstrap.pk._wei
AnimationConstants.field_499 = new Uint8Array(AnimationConstants.field_476);
// 780 obf: bootstrap.pk._wej
AnimationConstants.field_500 = new Uint8Array(AnimationConstants.field_477);
