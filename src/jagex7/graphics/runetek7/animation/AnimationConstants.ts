import { mat4 } from '../../../glMatrix/mat4';

// 855 obf: bootstrap.bql.a
let field_4529: number;

// 855 obf: bootstrap.bql.b
// 855 obf: bootstrap.bql
export class AnimationConstants {
    private constructor() {}

    // 855 obf: bootstrap.bql._xyh
    static readonly field_666: number = 400;

    // 855 obf: bootstrap.bql._xyj
    static readonly field_667: number = 400;

    // 855 obf: bootstrap.bql._xyl
    static readonly field_668: number = 400;

    // 855 obf: bootstrap.bql._xyn
    static readonly field_669: number = 56;

    // 855 obf: bootstrap.bql._xyp
    static readonly field_670: number = 32;

    // 855 obf: bootstrap.bql._xyq
    static readonly field_671: number = 10;

    // 855 obf: bootstrap.bql._xyr
    static readonly field_672: Float32Array | number[] = mat4.method_316();

    // 855 obf: bootstrap.bql._xyt
    static readonly field_673: Float32Array = new Float32Array(4);

    // 855 obf: bootstrap.bql._xyv
    static readonly field_674: number = 8;

    // 855 obf: bootstrap.bql._xyx
    static readonly field_675: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 855 obf: bootstrap.bql._ig
    static readonly field_676: number = 0;

    // 855 obf: bootstrap.bql._hw
    static readonly field_677: number = 1;

    // 855 obf: bootstrap.bql._ij
    static readonly field_678: number = 2;

    // 855 obf: bootstrap.bql._xyy
    static readonly field_679: number = 0;

    // 855 obf: bootstrap.bql._xyz
    static readonly field_680: number = 1;

    // 855 obf: bootstrap.bql._xzb
    static readonly field_681: number = 2;

    // 855 obf: bootstrap.bql._xzc
    static readonly field_682: number = 0;

    // 855 obf: bootstrap.bql._xze
    static readonly field_683: number = 1;

    // 855 obf: bootstrap.bql._xzf
    static readonly field_684: number = 2;

    // 855 obf: bootstrap.bql._xzg
    static readonly field_685: number = 3;

    // 855 obf: bootstrap.bql._xzi
    static field_686: Float32Array;

    // 855 obf: bootstrap.bql._moz
    static boneMatrixBuffer: Float32Array;

    // 855 obf: bootstrap.bql._ghc
    static field_687: Float32Array;

    // 855 obf: bootstrap.bql._ghg
    static field_688: Float32Array;

    // 855 obf: bootstrap.bql._mpb
    static field_689: Uint8Array;

    // 855 obf: bootstrap.bql._xzj
    static field_690: Uint8Array;

    // 855 obf: bootstrap.bql._xzl
    static field_691: Uint8Array;
}
// 855 obf: bootstrap.bql._xzi
AnimationConstants.field_686 = new Float32Array(12);
AnimationConstants.field_686[0] = 1;
AnimationConstants.field_686[4] = 1;
AnimationConstants.field_686[8] = 1;
// 855 obf: bootstrap.bql._moz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_666 * 12);
for (field_4529 = 0; field_4529 < AnimationConstants.field_666; field_4529++) {
    AnimationConstants.boneMatrixBuffer[field_4529 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_4529 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_4529 * 12 + 8] = 1;
}
// 855 obf: bootstrap.bql._ghc
AnimationConstants.field_687 = new Float32Array(AnimationConstants.field_667 * 4);
// 855 obf: bootstrap.bql._ghg
AnimationConstants.field_688 = new Float32Array(AnimationConstants.field_668 * AnimationConstants.field_674);
for (field_4529 = 0; field_4529 < AnimationConstants.field_668; field_4529++) {
    AnimationConstants.field_688[field_4529 * AnimationConstants.field_674 + 2] = 1;
    AnimationConstants.field_688[field_4529 * AnimationConstants.field_674 + 3] = 1;
}
// 855 obf: bootstrap.bql._mpb
AnimationConstants.field_689 = new Uint8Array(AnimationConstants.field_666);
// 855 obf: bootstrap.bql._xzj
AnimationConstants.field_690 = new Uint8Array(AnimationConstants.field_667);
// 855 obf: bootstrap.bql._xzl
AnimationConstants.field_691 = new Uint8Array(AnimationConstants.field_668);
