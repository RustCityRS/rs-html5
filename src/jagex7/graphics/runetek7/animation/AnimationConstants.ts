import { mat4 } from '../../../glMatrix/mat4';

// 858 obf: bootstrap.is.a
let field_2760: number;

// 858 obf: bootstrap.is.b
// 858 obf: bootstrap.is
export class AnimationConstants {
    private constructor() {}

    // 858 obf: bootstrap.is._xxs
    static readonly field_268: number = 400;

    // 858 obf: bootstrap.is._xxt
    static readonly field_269: number = 400;

    // 858 obf: bootstrap.is._xxu
    static readonly field_270: number = 400;

    // 858 obf: bootstrap.is._xxv
    static readonly MAX_BONECOUNT: number = 56;

    // 858 obf: bootstrap.is._xxx
    static readonly MAX_LABELCOUNT: number = 32;

    // 858 obf: bootstrap.is._xxy
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 858 obf: bootstrap.is._xxz
    static readonly field_271: Float32Array | number[] = mat4.identity();

    // 858 obf: bootstrap.is._xya
    static readonly field_272: Float32Array = new Float32Array(4);

    // 858 obf: bootstrap.is._xyb
    static readonly field_273: number = 8;

    // 858 obf: bootstrap.is._xyc
    static readonly field_274: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 858 obf: bootstrap.is._hy
    static readonly field_275: number = 0;

    // 858 obf: bootstrap.is._ho
    static readonly field_276: number = 1;

    // 858 obf: bootstrap.is._hz
    static readonly field_277: number = 2;

    // 858 obf: bootstrap.is._xyd
    static readonly field_278: number = 0;

    // 858 obf: bootstrap.is._xye
    static readonly field_279: number = 1;

    // 858 obf: bootstrap.is._xyf
    static readonly field_280: number = 2;

    // 858 obf: bootstrap.is._xyg
    static readonly field_281: number = 0;

    // 858 obf: bootstrap.is._xyh
    static readonly field_282: number = 1;

    // 858 obf: bootstrap.is._xyj
    static readonly field_283: number = 2;

    // 858 obf: bootstrap.is._xyl
    static readonly field_284: number = 3;

    // 858 obf: bootstrap.is._xyn
    static field_285: Float32Array;

    // 858 obf: bootstrap.is._mos
    static boneMatrixBuffer: Float32Array;

    // 858 obf: bootstrap.is._ggc
    static field_286: Float32Array;

    // 858 obf: bootstrap.is._ggf
    static field_287: Float32Array;

    // 858 obf: bootstrap.is._mou
    static field_288: Uint8Array;

    // 858 obf: bootstrap.is._xyp
    static field_289: Uint8Array;

    // 858 obf: bootstrap.is._xyr
    static field_290: Uint8Array;
}
// 858 obf: bootstrap.is._xyn
AnimationConstants.field_285 = new Float32Array(12);
AnimationConstants.field_285[0] = 1;
AnimationConstants.field_285[4] = 1;
AnimationConstants.field_285[8] = 1;
// 858 obf: bootstrap.is._mos
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_268 * 12);
for (field_2760 = 0; field_2760 < AnimationConstants.field_268; field_2760++) {
    AnimationConstants.boneMatrixBuffer[field_2760 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_2760 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_2760 * 12 + 8] = 1;
}
// 858 obf: bootstrap.is._ggc
AnimationConstants.field_286 = new Float32Array(AnimationConstants.field_269 * 4);
// 858 obf: bootstrap.is._ggf
AnimationConstants.field_287 = new Float32Array(AnimationConstants.field_270 * AnimationConstants.field_273);
for (field_2760 = 0; field_2760 < AnimationConstants.field_270; field_2760++) {
    AnimationConstants.field_287[field_2760 * AnimationConstants.field_273 + 2] = 1;
    AnimationConstants.field_287[field_2760 * AnimationConstants.field_273 + 3] = 1;
}
// 858 obf: bootstrap.is._mou
AnimationConstants.field_288 = new Uint8Array(AnimationConstants.field_268);
// 858 obf: bootstrap.is._xyp
AnimationConstants.field_289 = new Uint8Array(AnimationConstants.field_269);
// 858 obf: bootstrap.is._xyr
AnimationConstants.field_290 = new Uint8Array(AnimationConstants.field_270);
