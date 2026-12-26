import { mat4 } from '../../../glMatrix/mat4';

// 822 obf: bootstrap.bnh.b
let field_4441: number;

// 822 obf: bootstrap.bnh.a
// 822 obf: bootstrap.bnh
export class AnimationConstants {
    private constructor() {}

    // 822 obf: bootstrap.bnh._xjg
    static readonly field_413: number = 400;

    // 822 obf: bootstrap.bnh._xji
    static readonly field_414: number = 400;

    // 822 obf: bootstrap.bnh._xjj
    static readonly field_415: number = 400;

    // 822 obf: bootstrap.bnh._xjk
    static readonly field_416: number = 56;

    // 822 obf: bootstrap.bnh._xjl
    static readonly field_417: number = 32;

    // 822 obf: bootstrap.bnh._xjm
    static readonly field_418: number = 10;

    // 822 obf: bootstrap.bnh._xjn
    static readonly field_419: Float32Array | number[] = mat4.method_225();

    // 822 obf: bootstrap.bnh._xjp
    static readonly field_420: Float32Array = new Float32Array(4);

    // 822 obf: bootstrap.bnh._xjq
    static readonly field_421: number = 8;

    // 822 obf: bootstrap.bnh._xjs
    static readonly field_422: Float32Array = new Float32Array([0, 0, 1, 1, 0, 0, 0, 0]);

    // 822 obf: bootstrap.bnh._ij
    static readonly field_423: number = 0;

    // 822 obf: bootstrap.bnh._hw
    static readonly field_424: number = 1;

    // 822 obf: bootstrap.bnh._il
    static readonly field_425: number = 2;

    // 822 obf: bootstrap.bnh._xjt
    static readonly field_426: number = 0;

    // 822 obf: bootstrap.bnh._xju
    static readonly field_427: number = 1;

    // 822 obf: bootstrap.bnh._xjw
    static readonly field_428: number = 2;

    // 822 obf: bootstrap.bnh._xjy
    static readonly field_429: number = 0;

    // 822 obf: bootstrap.bnh._xka
    static readonly field_430: number = 1;

    // 822 obf: bootstrap.bnh._xkb
    static readonly field_431: number = 2;

    // 822 obf: bootstrap.bnh._xkd
    static readonly field_432: number = 3;

    // 822 obf: bootstrap.bnh._xke
    static field_433: Float32Array;

    // 822 obf: bootstrap.bnh._mka
    static boneMatrixBuffer: Float32Array;

    // 822 obf: bootstrap.bnh._gij
    static field_434: Float32Array;

    // 822 obf: bootstrap.bnh._gim
    static field_435: Float32Array;

    // 822 obf: bootstrap.bnh._mkc
    static field_436: Uint8Array;

    // 822 obf: bootstrap.bnh._xkg
    static field_437: Uint8Array;

    // 822 obf: bootstrap.bnh._xki
    static field_438: Uint8Array;
}
// 822 obf: bootstrap.bnh._xke
AnimationConstants.field_433 = new Float32Array(12);
AnimationConstants.field_433[0] = 1;
AnimationConstants.field_433[4] = 1;
AnimationConstants.field_433[8] = 1;
// 822 obf: bootstrap.bnh._mka
AnimationConstants.boneMatrixBuffer = new Float32Array(AnimationConstants.field_413 * 12);
for (field_4441 = 0; field_4441 < AnimationConstants.field_413; field_4441++) {
    AnimationConstants.boneMatrixBuffer[field_4441 * 12] = 1;
    AnimationConstants.boneMatrixBuffer[field_4441 * 12 + 4] = 1;
    AnimationConstants.boneMatrixBuffer[field_4441 * 12 + 8] = 1;
}
// 822 obf: bootstrap.bnh._gij
AnimationConstants.field_434 = new Float32Array(AnimationConstants.field_414 * 4);
// 822 obf: bootstrap.bnh._gim
AnimationConstants.field_435 = new Float32Array(AnimationConstants.field_415 * AnimationConstants.field_421);
for (field_4441 = 0; field_4441 < AnimationConstants.field_415; field_4441++) {
    AnimationConstants.field_435[field_4441 * AnimationConstants.field_421 + 2] = 1;
    AnimationConstants.field_435[field_4441 * AnimationConstants.field_421 + 3] = 1;
}
// 822 obf: bootstrap.bnh._mkc
AnimationConstants.field_436 = new Uint8Array(AnimationConstants.field_413);
// 822 obf: bootstrap.bnh._xkg
AnimationConstants.field_437 = new Uint8Array(AnimationConstants.field_414);
// 822 obf: bootstrap.bnh._xki
AnimationConstants.field_438 = new Uint8Array(AnimationConstants.field_415);
