import { mat4 } from '../../../glMatrix/mat4';

// 783 obf: bootstrap.bsg.a
let field_4491: number;

// 783 obf: bootstrap.bsg.b
// 783 obf: bootstrap.bsg
export class AnimationConstants {
    private constructor() {}

    // 783 obf: bootstrap.bsg._wdv
    static readonly field_851: number = 400;

    // 783 obf: bootstrap.bsg._wdw
    static readonly field_852: number = 400;

    // 783 obf: bootstrap.bsg._wdy
    static readonly field_853: number = 400;

    // 783 obf: bootstrap.bsg._wdz
    static readonly field_854: number = 56;

    // 783 obf: bootstrap.bsg._web
    static readonly field_855: number = 32;

    // 783 obf: bootstrap.bsg._wec
    static readonly field_856: number = 10;

    // 783 obf: bootstrap.bsg._wed
    static readonly field_857: Float32Array | number[] = mat4.method_590();

    // 783 obf: bootstrap.bsg._wef
    static readonly field_858: Float32Array = new Float32Array(4);

    // 783 obf: bootstrap.bsg._weh
    static readonly field_859: number = 8;

    // 783 obf: bootstrap.bsg._wej
    static readonly field_860: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 783 obf: bootstrap.bsg._ib
    static readonly field_861: number = 0;

    // 783 obf: bootstrap.bsg._hu
    static readonly field_862: number = 1;

    // 783 obf: bootstrap.bsg._ic
    static readonly field_863: number = 2;

    // 783 obf: bootstrap.bsg._wel
    static readonly field_864: number = 0;

    // 783 obf: bootstrap.bsg._wem
    static readonly field_865: number = 1;

    // 783 obf: bootstrap.bsg._wen
    static readonly field_866: number = 2;

    // 783 obf: bootstrap.bsg._wep
    static readonly field_867: number = 0;

    // 783 obf: bootstrap.bsg._weq
    static readonly field_868: number = 1;

    // 783 obf: bootstrap.bsg._wes
    static readonly field_869: number = 2;

    // 783 obf: bootstrap.bsg._wet
    static readonly field_870: number = 3;

    // 783 obf: bootstrap.bsg._wev
    static field_871: Float32Array;

    // 783 obf: bootstrap.bsg._lzp
    static boneMatrixBuffer: Float32Array;

    // 783 obf: bootstrap.bsg._gbl
    static field_872: Float32Array;

    // 783 obf: bootstrap.bsg._gbo
    static field_873: Float32Array;

    // 783 obf: bootstrap.bsg._lzs
    static field_874: Uint8Array;

    // 783 obf: bootstrap.bsg._wex
    static field_875: Uint8Array;

    // 783 obf: bootstrap.bsg._wey
    static field_876: Uint8Array;
}
// 783 obf: bootstrap.bsg._wev
AnimationConstants.field_871 = new Float32Array(12);
AnimationConstants.field_871[0] = 1;
AnimationConstants.field_871[4] = 1;
AnimationConstants.field_871[8] = 1;
// 783 obf: bootstrap.bsg._lzp
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_851 * 12);
for (field_4491 = 0; field_4491 < AnimationConstants.field_851; field_4491++) {
    AnimationConstants.boneMatrixBuffer[field_4491 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_4491 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_4491 * 12 + 8] = 1;
}
// 783 obf: bootstrap.bsg._gbl
AnimationConstants.field_872 = new Float32Array(AnimationConstants.field_852 * 4);
// 783 obf: bootstrap.bsg._gbo
AnimationConstants.field_873 = new Float32Array(AnimationConstants.field_853 * AnimationConstants.field_859);
for (field_4491 = 0; field_4491 < AnimationConstants.field_853; field_4491++) {
    AnimationConstants.field_873[field_4491 * AnimationConstants.field_859 + 2] = 1;
    AnimationConstants.field_873[field_4491 * AnimationConstants.field_859 + 3] = 1;
}
// 783 obf: bootstrap.bsg._lzs
AnimationConstants.field_874 = new Uint8Array(AnimationConstants.field_851);
// 783 obf: bootstrap.bsg._wex
AnimationConstants.field_875 = new Uint8Array(AnimationConstants.field_852);
// 783 obf: bootstrap.bsg._wey
AnimationConstants.field_876 = new Uint8Array(AnimationConstants.field_853);
