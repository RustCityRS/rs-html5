import { mat4_ } from '../../../glMatrix/mat4';

// 789 obf: f.elr.a
let field_9189: number;

// 789 obf: f.elr.b
// 789 obf: f.elr
export class AnimationConstants {
    private constructor() {}

    // 789 obf: f.elr._ssm
    static readonly field_8592: number = 400;

    // 789 obf: f.elr._ssn
    static readonly field_8593: number = 400;

    // 789 obf: f.elr._sso
    static readonly field_8594: number = 400;

    // 789 obf: f.elr._ssp
    static readonly MAX_BONECOUNT: number = 56;

    // 789 obf: f.elr._ssr
    static readonly MAX_LABELCOUNT: number = 32;

    // 789 obf: f.elr._sss
    static readonly MAX_BILLBOARDLABELCOUNT: number = 10;

    // 789 obf: f.elr._sst
    static readonly field_8595: Float32Array | number[] = mat4_.identity();

    // 789 obf: f.elr._ssu
    static readonly field_8596: Float32Array = new Float32Array(4);

    // 789 obf: f.elr._ssw
    static readonly field_8597: number = 8;

    // 789 obf: f.elr._ssy
    static readonly field_8598: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 789 obf: f.elr._bvb
    static readonly field_8599: number = 0;

    // 789 obf: f.elr._npj
    static readonly field_8600: number = 1;

    // 789 obf: f.elr._sta
    static readonly field_8601: number = 2;

    // 789 obf: f.elr._stc
    static readonly field_8602: number = 0;

    // 789 obf: f.elr._std
    static readonly field_8603: number = 1;

    // 789 obf: f.elr._ste
    static readonly field_8604: number = 2;

    // 789 obf: f.elr._stg
    static readonly field_8605: number = 0;

    // 789 obf: f.elr._sti
    static readonly field_8606: number = 1;

    // 789 obf: f.elr._stk
    static readonly field_8607: number = 2;

    // 789 obf: f.elr._stm
    static readonly field_8608: number = 3;

    // 789 obf: f.elr._sto
    static field_8609: Float32Array;

    // 789 obf: f.elr._rz
    static boneMatrixBuffer: Float32Array;

    // 789 obf: f.elr._kuy
    static field_8610: Float32Array;

    // 789 obf: f.elr._kvc
    static field_8611: Float32Array;

    // 789 obf: f.elr._sd
    static field_8612: Uint8Array;

    // 789 obf: f.elr._stq
    static field_8613: Uint8Array;

    // 789 obf: f.elr._stt
    static field_8614: Uint8Array;
}
// 789 obf: f.elr._sto
AnimationConstants.field_8609 = new Float32Array(12);
AnimationConstants.field_8609[0] = 1;
AnimationConstants.field_8609[4] = 1;
AnimationConstants.field_8609[8] = 1;
// 789 obf: f.elr._rz
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_8592 * 12);
for (field_9189 = 0; field_9189 < AnimationConstants.field_8592; field_9189++) {
    AnimationConstants.boneMatrixBuffer[field_9189 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_9189 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_9189 * 12 + 8] = 1;
}
// 789 obf: f.elr._kuy
AnimationConstants.field_8610 = new Float32Array(AnimationConstants.field_8593 * 4);
// 789 obf: f.elr._kvc
AnimationConstants.field_8611 = new Float32Array(AnimationConstants.field_8594 * AnimationConstants.field_8597);
for (field_9189 = 0; field_9189 < AnimationConstants.field_8594; field_9189++) {
    AnimationConstants.field_8611[field_9189 * AnimationConstants.field_8597 + 2] = 1;
    AnimationConstants.field_8611[field_9189 * AnimationConstants.field_8597 + 3] = 1;
}
// 789 obf: f.elr._sd
AnimationConstants.field_8612 = new Uint8Array(AnimationConstants.field_8592);
// 789 obf: f.elr._stq
AnimationConstants.field_8613 = new Uint8Array(AnimationConstants.field_8593);
// 789 obf: f.elr._stt
AnimationConstants.field_8614 = new Uint8Array(AnimationConstants.field_8594);
