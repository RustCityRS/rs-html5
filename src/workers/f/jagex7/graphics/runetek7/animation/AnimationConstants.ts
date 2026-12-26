import { mat4_ } from '../../../glMatrix/mat4';

// 858 obf: f.ebb.a
let field_6154: number;

// 858 obf: f.ebb.b
// 858 obf: f.ebb
export class AnimationConstants {
    private constructor() {}

    // 858 obf: f.ebb._ssm
    static readonly field_5607: number = 400;

    // 858 obf: f.ebb._ssn
    static readonly field_5608: number = 400;

    // 858 obf: f.ebb._sso
    static readonly field_5609: number = 400;

    // 858 obf: f.ebb._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 858 obf: f.ebb._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 858 obf: f.ebb._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 858 obf: f.ebb._sst
    static readonly field_5610: Float32Array | number[] = mat4_.identity();

    // 858 obf: f.ebb._ssu
    static readonly field_5611: Float32Array = new Float32Array(4);

    // 858 obf: f.ebb._ssw
    static readonly field_5612: number = 8;

    // 858 obf: f.ebb._ssy
    static readonly field_5613: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 858 obf: f.ebb._bvb
    static readonly field_5614: number = 0;

    // 858 obf: f.ebb._npj
    static readonly field_5615: number = 1;

    // 858 obf: f.ebb._sta
    static readonly field_5616: number = 2;

    // 858 obf: f.ebb._stc
    static readonly field_5617: number = 0;

    // 858 obf: f.ebb._std
    static readonly field_5618: number = 1;

    // 858 obf: f.ebb._ste
    static readonly field_5619: number = 2;

    // 858 obf: f.ebb._stg
    static readonly field_5620: number = 0;

    // 858 obf: f.ebb._sti
    static readonly field_5621: number = 1;

    // 858 obf: f.ebb._stk
    static readonly field_5622: number = 2;

    // 858 obf: f.ebb._stm
    static readonly field_5623: number = 3;

    // 858 obf: f.ebb._sto
    static field_5624: Float32Array;

    // 858 obf: f.ebb._rz
    static boneMatrixBuffer: Float32Array;

    // 858 obf: f.ebb._kuy
    static field_5625: Float32Array;

    // 858 obf: f.ebb._kvc
    static field_5626: Float32Array;

    // 858 obf: f.ebb._sd
    static field_5627: Uint8Array;

    // 858 obf: f.ebb._stq
    static field_5628: Uint8Array;

    // 858 obf: f.ebb._stt
    static field_5629: Uint8Array;
}
// 858 obf: f.ebb._sto
AnimationConstants.field_5624 = new Float32Array(12);
AnimationConstants.field_5624[0] = 1;
AnimationConstants.field_5624[4] = 1;
AnimationConstants.field_5624[8] = 1;
// 858 obf: f.ebb._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_5607 * 12);
for (field_6154 = 0; field_6154 < AnimationConstants.field_5607; field_6154++) {
    AnimationConstants.boneMatrixBuffer[field_6154 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_6154 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_6154 * 12 + 8] = 1;
}
// 858 obf: f.ebb._kuy
AnimationConstants.field_5625 = new Float32Array(AnimationConstants.field_5608 * 4);
// 858 obf: f.ebb._kvc
AnimationConstants.field_5626 = new Float32Array(AnimationConstants.field_5609 * AnimationConstants.field_5612);
for (field_6154 = 0; field_6154 < AnimationConstants.field_5609; field_6154++) {
    AnimationConstants.field_5626[field_6154 * AnimationConstants.field_5612 + 2] = 1;
    AnimationConstants.field_5626[field_6154 * AnimationConstants.field_5612 + 3] = 1;
}
// 858 obf: f.ebb._sd
AnimationConstants.field_5627 = new Uint8Array(AnimationConstants.field_5607);
// 858 obf: f.ebb._stq
AnimationConstants.field_5628 = new Uint8Array(AnimationConstants.field_5608);
// 858 obf: f.ebb._stt
AnimationConstants.field_5629 = new Uint8Array(AnimationConstants.field_5609);
