import { mat4 } from '../../../glMatrix/mat4';

// 831 obf: bootstrap.bbe.a
let field_4626: number;

// 831 obf: bootstrap.bbe.b
// 831 obf: bootstrap.bbe
export class AnimationConstants {
    private constructor() {}

    // 831 obf: bootstrap.bbe._xtr
    static readonly field_943: number = 400;

    // 831 obf: bootstrap.bbe._xtt
    static readonly field_944: number = 400;

    // 831 obf: bootstrap.bbe._xtu
    static readonly field_945: number = 400;

    // 831 obf: bootstrap.bbe._xtw
    static readonly field_946: number = 56;

    // 831 obf: bootstrap.bbe._xty
    static readonly field_947: number = 32;

    // 831 obf: bootstrap.bbe._xua
    static readonly field_948: number = 10;

    // 831 obf: bootstrap.bbe._xub
    static readonly field_949: Float32Array | number[] = mat4.method_168();

    // 831 obf: bootstrap.bbe._xud
    static readonly field_950: Float32Array = new Float32Array(4);

    // 831 obf: bootstrap.bbe._xuf
    static readonly field_951: number = 8;

    // 831 obf: bootstrap.bbe._xug
    static readonly field_952: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 831 obf: bootstrap.bbe._ij
    static readonly field_953: number = 0;

    // 831 obf: bootstrap.bbe._hx
    static readonly field_954: number = 1;

    // 831 obf: bootstrap.bbe._ik
    static readonly field_955: number = 2;

    // 831 obf: bootstrap.bbe._xui
    static readonly field_956: number = 0;

    // 831 obf: bootstrap.bbe._xuk
    static readonly field_957: number = 1;

    // 831 obf: bootstrap.bbe._xum
    static readonly field_958: number = 2;

    // 831 obf: bootstrap.bbe._xuo
    static readonly field_959: number = 0;

    // 831 obf: bootstrap.bbe._xuq
    static readonly field_960: number = 1;

    // 831 obf: bootstrap.bbe._xus
    static readonly field_961: number = 2;

    // 831 obf: bootstrap.bbe._xuu
    static readonly field_962: number = 3;

    // 831 obf: bootstrap.bbe._xuv
    static field_963: Float32Array;

    // 831 obf: bootstrap.bbe._mqe
    static boneMatrixBuffer: Float32Array;

    // 831 obf: bootstrap.bbe._gji
    static field_964: Float32Array;

    // 831 obf: bootstrap.bbe._gjm
    static field_965: Float32Array;

    // 831 obf: bootstrap.bbe._mqi
    static field_966: Uint8Array;

    // 831 obf: bootstrap.bbe._xuw
    static field_967: Uint8Array;

    // 831 obf: bootstrap.bbe._xuy
    static field_968: Uint8Array;
}
// 831 obf: bootstrap.bbe._xuv
AnimationConstants.field_963 = new Float32Array(12);
AnimationConstants.field_963[0] = 1;
AnimationConstants.field_963[4] = 1;
AnimationConstants.field_963[8] = 1;
// 831 obf: bootstrap.bbe._mqe
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_943 * 12);
for (field_4626 = 0; field_4626 < AnimationConstants.field_943; field_4626++) {
    AnimationConstants.boneMatrixBuffer[field_4626 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_4626 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_4626 * 12 + 8] = 1;
}
// 831 obf: bootstrap.bbe._gji
AnimationConstants.field_964 = new Float32Array(AnimationConstants.field_944 * 4);
// 831 obf: bootstrap.bbe._gjm
AnimationConstants.field_965 = new Float32Array(AnimationConstants.field_945 * AnimationConstants.field_951);
for (field_4626 = 0; field_4626 < AnimationConstants.field_945; field_4626++) {
    AnimationConstants.field_965[field_4626 * AnimationConstants.field_951 + 2] = 1;
    AnimationConstants.field_965[field_4626 * AnimationConstants.field_951 + 3] = 1;
}
// 831 obf: bootstrap.bbe._mqi
AnimationConstants.field_966 = new Uint8Array(AnimationConstants.field_943);
// 831 obf: bootstrap.bbe._xuw
AnimationConstants.field_967 = new Uint8Array(AnimationConstants.field_944);
// 831 obf: bootstrap.bbe._xuy
AnimationConstants.field_968 = new Uint8Array(AnimationConstants.field_945);
