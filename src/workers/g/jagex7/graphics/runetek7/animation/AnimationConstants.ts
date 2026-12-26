import { mat4_ } from '../../../glMatrix/mat4';

// 822 obf: g.elr.a
let field_9418: number;

// 822 obf: g.elr.b
// 822 obf: g.elr
export class AnimationConstants {
    private constructor() {}

    // 822 obf: g.elr._ssm
    static readonly field_8819: number = 400;

    // 822 obf: g.elr._ssn
    static readonly field_8820: number = 400;

    // 822 obf: g.elr._sso
    static readonly field_8821: number = 400;

    // 822 obf: g.elr._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 822 obf: g.elr._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 822 obf: g.elr._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 822 obf: g.elr._sst
    static readonly field_8822: Float32Array | number[] = mat4_.identity();

    // 822 obf: g.elr._ssu
    static readonly field_8823: Float32Array = new Float32Array(4);

    // 822 obf: g.elr._ssw
    static readonly field_8824: number = 8;

    // 822 obf: g.elr._ssy
    static readonly field_8825: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 822 obf: g.elr._bvb
    static readonly field_8826: number = 0;

    // 822 obf: g.elr._npj
    static readonly field_8827: number = 1;

    // 822 obf: g.elr._sta
    static readonly field_8828: number = 2;

    // 822 obf: g.elr._stc
    static readonly field_8829: number = 0;

    // 822 obf: g.elr._std
    static readonly field_8830: number = 1;

    // 822 obf: g.elr._ste
    static readonly field_8831: number = 2;

    // 822 obf: g.elr._stg
    static readonly field_8832: number = 0;

    // 822 obf: g.elr._sti
    static readonly field_8833: number = 1;

    // 822 obf: g.elr._stk
    static readonly field_8834: number = 2;

    // 822 obf: g.elr._stm
    static readonly field_8835: number = 3;

    // 822 obf: g.elr._sto
    static field_8836: Float32Array;

    // 822 obf: g.elr._rz
    static boneMatrixBuffer: Float32Array;

    // 822 obf: g.elr._kuy
    static field_8837: Float32Array;

    // 822 obf: g.elr._kvc
    static field_8838: Float32Array;

    // 822 obf: g.elr._sd
    static field_8839: Uint8Array;

    // 822 obf: g.elr._stq
    static field_8840: Uint8Array;

    // 822 obf: g.elr._stt
    static field_8841: Uint8Array;
}
// 822 obf: g.elr._sto
AnimationConstants.field_8836 = new Float32Array(12);
AnimationConstants.field_8836[0] = 1;
AnimationConstants.field_8836[4] = 1;
AnimationConstants.field_8836[8] = 1;
// 822 obf: g.elr._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_8819 * 12);
for (field_9418 = 0; field_9418 < AnimationConstants.field_8819; field_9418++) {
    AnimationConstants.boneMatrixBuffer[field_9418 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_9418 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_9418 * 12 + 8] = 1;
}
// 822 obf: g.elr._kuy
AnimationConstants.field_8837 = new Float32Array(AnimationConstants.field_8820 * 4);
// 822 obf: g.elr._kvc
AnimationConstants.field_8838 = new Float32Array(AnimationConstants.field_8821 * AnimationConstants.field_8824);
for (field_9418 = 0; field_9418 < AnimationConstants.field_8821; field_9418++) {
    AnimationConstants.field_8838[field_9418 * AnimationConstants.field_8824 + 2] = 1;
    AnimationConstants.field_8838[field_9418 * AnimationConstants.field_8824 + 3] = 1;
}
// 822 obf: g.elr._sd
AnimationConstants.field_8839 = new Uint8Array(AnimationConstants.field_8819);
// 822 obf: g.elr._stq
AnimationConstants.field_8840 = new Uint8Array(AnimationConstants.field_8820);
// 822 obf: g.elr._stt
AnimationConstants.field_8841 = new Uint8Array(AnimationConstants.field_8821);
