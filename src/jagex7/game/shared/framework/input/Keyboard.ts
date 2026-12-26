// 831 obf: bootstrap.bxe.j
let method_4061: (arg0: {
    // 831 obf: bootstrap.keyCode
    keyCode: number;

    // 831 obf: bootstrap.preventDefault
    preventDefault: () => void;
    // 831 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 831 obf: bootstrap.bxe.g
let method_4062: (arg0: {
    // 831 obf: bootstrap.keyCode
    keyCode: number;
}) => void;
// 831 obf: bootstrap.bxe.E
let method_4063: (arg0: {
    // 831 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 831 obf: bootstrap.bxe.A
let method_4064: (arg0?: unknown) => void;

// 831 obf: bootstrap.bxe.i
let field_4414 = false;
// 831 obf: bootstrap.bxe.C
let field_4415: number;
// 831 obf: bootstrap.bxe.a
let field_4416 = new Array<boolean | undefined>(512);
// 831 obf: bootstrap.bxe.e
let field_4417 = false;
// 831 obf: bootstrap.bxe.c
let field_4418 = false;
// 831 obf: bootstrap.bxe.d
let field_4419 = false;
// 831 obf: bootstrap.bxe.F
let field_4420 = false;
// 831 obf: bootstrap.bxe.J
const field_4421 = new Array<{ keyCode: number; timeStamp: unknown }>(10);
// 831 obf: bootstrap.bxe.I
let field_4422 = 0;
// 831 obf: bootstrap.bxe.s
let field_4423 = 0;
// 831 obf: bootstrap.bxe.b
const field_4424 = new Array<{
    keyCode: number;
    keyChar: number;
    shiftKey: boolean;
    ctrlKey: boolean;
    altKey: boolean;
    timeStamp: unknown;
}>(10);
// 831 obf: bootstrap.bxe.t
let field_4425 = 0;
// 831 obf: bootstrap.bxe.n
let field_4426 = 0;
// 831 obf: bootstrap.bxe.D
let field_4427 = false;

// 831 obf: bootstrap.bxe.G
// 831 obf: bootstrap.bxe
export class Keyboard {
    private constructor() {}

    // 831 obf: bootstrap.bxe._eqz
    static readonly field_393: number = 13;

    // 831 obf: bootstrap.bxe._erb
    static readonly field_394: number = 1;

    // 831 obf: bootstrap.bxe._erd
    static readonly field_395: number = 2;

    // 831 obf: bootstrap.bxe._erf
    static readonly field_396: number = 3;

    // 831 obf: bootstrap.bxe._erg
    static readonly field_397: number = 4;

    // 831 obf: bootstrap.bxe._erh
    static readonly field_398: number = 5;

    // 831 obf: bootstrap.bxe._erj
    static readonly field_399: number = 6;

    // 831 obf: bootstrap.bxe._erk
    static readonly field_400: number = 7;

    // 831 obf: bootstrap.bxe._erm
    static readonly field_401: number = 8;

    // 831 obf: bootstrap.bxe._ero
    static readonly field_402: number = 9;

    // 831 obf: bootstrap.bxe._erp
    static readonly field_403: number = 10;

    // 831 obf: bootstrap.bxe._ers
    static readonly field_404: number = 11;

    // 831 obf: bootstrap.bxe._ert
    static readonly field_405: number = 12;

    // 831 obf: bootstrap.bxe._erv
    static readonly field_406: number = 16;

    // 831 obf: bootstrap.bxe._erw
    static readonly field_407: number = 17;

    // 831 obf: bootstrap.bxe._erx
    static readonly field_408: number = 18;

    // 831 obf: bootstrap.bxe._ery
    static readonly field_409: number = 19;

    // 831 obf: bootstrap.bxe._esa
    static readonly field_410: number = 20;

    // 831 obf: bootstrap.bxe._esc
    static readonly field_411: number = 21;

    // 831 obf: bootstrap.bxe._ese
    static readonly field_412: number = 22;

    // 831 obf: bootstrap.bxe._esf
    static readonly field_413: number = 23;

    // 831 obf: bootstrap.bxe._esh
    static readonly field_414: number = 24;

    // 831 obf: bootstrap.bxe._esj
    static readonly field_415: number = 25;

    // 831 obf: bootstrap.bxe._esk
    static readonly field_416: number = 26;

    // 831 obf: bootstrap.bxe._esm
    static readonly field_417: number = 27;

    // 831 obf: bootstrap.bxe._esn
    static readonly field_418: number = 32;

    // 831 obf: bootstrap.bxe._eso
    static readonly field_419: number = 33;

    // 831 obf: bootstrap.bxe._esp
    static readonly field_420: number = 34;

    // 831 obf: bootstrap.bxe._esq
    static readonly field_421: number = 35;

    // 831 obf: bootstrap.bxe._ess
    static readonly field_422: number = 36;

    // 831 obf: bootstrap.bxe._esu
    static readonly field_423: number = 37;

    // 831 obf: bootstrap.bxe._esw
    static readonly field_424: number = 38;

    // 831 obf: bootstrap.bxe._esy
    static readonly field_425: number = 39;

    // 831 obf: bootstrap.bxe._eta
    static readonly field_426: number = 40;

    // 831 obf: bootstrap.bxe._etb
    static readonly field_427: number = 41;

    // 831 obf: bootstrap.bxe._etc
    static readonly field_428: number = 42;

    // 831 obf: bootstrap.bxe._ete
    static readonly field_429: number = 43;

    // 831 obf: bootstrap.bxe._etf
    static readonly field_430: number = 48;

    // 831 obf: bootstrap.bxe._eth
    static readonly field_431: number = 49;

    // 831 obf: bootstrap.bxe._etj
    static readonly field_432: number = 50;

    // 831 obf: bootstrap.bxe._etk
    static readonly field_433: number = 51;

    // 831 obf: bootstrap.bxe._etm
    static readonly field_434: number = 52;

    // 831 obf: bootstrap.bxe._eto
    static readonly field_435: number = 53;

    // 831 obf: bootstrap.bxe._etq
    static readonly field_436: number = 54;

    // 831 obf: bootstrap.bxe._etr
    static readonly field_437: number = 55;

    // 831 obf: bootstrap.bxe._ett
    static readonly field_438: number = 56;

    // 831 obf: bootstrap.bxe._etv
    static readonly field_439: number = 57;

    // 831 obf: bootstrap.bxe._etw
    static readonly field_440: number = 58;

    // 831 obf: bootstrap.bxe._ety
    static readonly field_441: number = 64;

    // 831 obf: bootstrap.bxe._etz
    static readonly field_442: number = 65;

    // 831 obf: bootstrap.bxe._eub
    static readonly field_443: number = 66;

    // 831 obf: bootstrap.bxe._eud
    static readonly field_444: number = 67;

    // 831 obf: bootstrap.bxe._eue
    static readonly field_445: number = 68;

    // 831 obf: bootstrap.bxe._eug
    static readonly field_446: number = 69;

    // 831 obf: bootstrap.bxe._euh
    static readonly field_447: number = 70;

    // 831 obf: bootstrap.bxe._eui
    static readonly field_448: number = 71;

    // 831 obf: bootstrap.bxe._euj
    static readonly field_449: number = 72;

    // 831 obf: bootstrap.bxe._euk
    static readonly field_450: number = 73;

    // 831 obf: bootstrap.bxe._eul
    static readonly field_451: number = 80;

    // 831 obf: bootstrap.bxe._eun
    static readonly field_452: number = 81;

    // 831 obf: bootstrap.bxe._eup
    static readonly field_453: number = 82;

    // 831 obf: bootstrap.bxe._eur
    static readonly field_454: number = 83;

    // 831 obf: bootstrap.bxe._eut
    static readonly field_455: number = 84;

    // 831 obf: bootstrap.bxe._euu
    static readonly field_456: number = 85;

    // 831 obf: bootstrap.bxe._euw
    static readonly field_457: number = 86;

    // 831 obf: bootstrap.bxe._euy
    static readonly field_458: number = 59;

    // 831 obf: bootstrap.bxe._eva
    static readonly field_459: number = 74;

    // 831 obf: bootstrap.bxe._evc
    static readonly field_460: number = 28;

    // 831 obf: bootstrap.bxe._evd
    static readonly field_461: number = 87;

    // 831 obf: bootstrap.bxe._eve
    static readonly field_462: number = 88;

    // 831 obf: bootstrap.bxe._evg
    static readonly field_463: number = 89;

    // 831 obf: bootstrap.bxe._evi
    static readonly field_464: number = 90;

    // 831 obf: bootstrap.bxe._evj
    static readonly field_465: number = 91;

    // 831 obf: bootstrap.bxe._evk
    static readonly field_466: number = 96;

    // 831 obf: bootstrap.bxe._evl
    static readonly field_467: number = 97;

    // 831 obf: bootstrap.bxe._evm
    static readonly field_468: number = 98;

    // 831 obf: bootstrap.bxe._evo
    static readonly field_469: number = 99;

    // 831 obf: bootstrap.bxe._evq
    static readonly field_470: number = 100;

    // 831 obf: bootstrap.bxe._evs
    static readonly field_471: number = 101;

    // 831 obf: bootstrap.bxe._evu
    static readonly field_472: number = 102;

    // 831 obf: bootstrap.bxe._evw
    static readonly field_473: number = 103;

    // 831 obf: bootstrap.bxe._evy
    static readonly field_474: number = 104;

    // 831 obf: bootstrap.bxe._ewa
    static readonly field_475: number = 105;

    // 831 obf: bootstrap.bxe._bg
    static method_21: (arg0: string | undefined, arg1: boolean, arg2: boolean) => void;

    // 831 obf: bootstrap.bxe._ewb
    static isKeyHeld: (arg0: number) => boolean;

    // 831 obf: bootstrap.bxe._ewc
    static method_62: () => boolean;

    // 831 obf: bootstrap.bxe._ewe
    static method_63: () => boolean;

    // 831 obf: bootstrap.bxe._ewg
    static method_64: () => boolean;

    // 831 obf: bootstrap.bxe._ewi
    static method_65: () => boolean;

    // 831 obf: bootstrap.bxe._ewj
    static method_66: () => { keyCode: number; timeStamp: unknown } | null;

    // 831 obf: bootstrap.bxe._ewk
    static method_67: () => void;

    // 831 obf: bootstrap.bxe._ewm
    static peekKeyPress: () => {
        keyCode: number;
        keyChar: number;
        shiftKey: boolean;
        ctrlKey: boolean;
        altKey: boolean;
        timeStamp: unknown;
    } | null;

    // 831 obf: bootstrap.bxe._ewo
    static method_68: () => void;

    // 831 obf: bootstrap.bxe._ewp
    static method_69: () => number;
}
// 831 obf: bootstrap.bxe.u
const field_4429 = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_456,
    Keyboard.field_451,
    Keyboard.field_455,
    0,
    Keyboard.field_465,
    Keyboard.field_455,
    0,
    0,
    Keyboard.field_452,
    Keyboard.field_453,
    Keyboard.field_457,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_393,
    0,
    0,
    0,
    0,
    Keyboard.field_454,
    Keyboard.field_474,
    Keyboard.field_475,
    Keyboard.field_473,
    Keyboard.field_472,
    Keyboard.field_466,
    Keyboard.field_468,
    Keyboard.field_467,
    Keyboard.field_469,
    0,
    0,
    0,
    0,
    Keyboard.field_470,
    Keyboard.field_471,
    0,
    Keyboard.field_415,
    Keyboard.field_406,
    Keyboard.field_407,
    Keyboard.field_408,
    Keyboard.field_409,
    Keyboard.field_410,
    Keyboard.field_411,
    Keyboard.field_412,
    Keyboard.field_413,
    Keyboard.field_414,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_430,
    Keyboard.field_445,
    Keyboard.field_443,
    Keyboard.field_432,
    Keyboard.field_420,
    Keyboard.field_433,
    Keyboard.field_434,
    Keyboard.field_435,
    Keyboard.field_425,
    Keyboard.field_436,
    Keyboard.field_437,
    Keyboard.field_438,
    Keyboard.field_447,
    Keyboard.field_446,
    Keyboard.field_426,
    Keyboard.field_427,
    Keyboard.field_418,
    Keyboard.field_421,
    Keyboard.field_431,
    Keyboard.field_422,
    Keyboard.field_424,
    Keyboard.field_444,
    Keyboard.field_419,
    Keyboard.field_442,
    Keyboard.field_423,
    Keyboard.field_441,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_415,
    Keyboard.field_406,
    Keyboard.field_407,
    Keyboard.field_408,
    Keyboard.field_409,
    Keyboard.field_465,
    Keyboard.field_411,
    Keyboard.field_412,
    Keyboard.field_413,
    Keyboard.field_414,
    Keyboard.field_463,
    Keyboard.field_461,
    0,
    Keyboard.field_462,
    Keyboard.field_471,
    Keyboard.field_464,
    Keyboard.field_394,
    Keyboard.field_395,
    Keyboard.field_396,
    Keyboard.field_397,
    Keyboard.field_398,
    Keyboard.field_399,
    Keyboard.field_400,
    Keyboard.field_401,
    Keyboard.field_402,
    Keyboard.field_403,
    Keyboard.field_404,
    Keyboard.field_405,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_439,
    Keyboard.field_417,
    Keyboard.field_448,
    Keyboard.field_416,
    Keyboard.field_449,
    Keyboard.field_450,
    Keyboard.field_460,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_428,
    Keyboard.field_459,
    Keyboard.field_429,
    Keyboard.field_440,
    Keyboard.field_460,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_458
];

// 831 obf: bootstrap.bxe.H
const method_4065 = (arg0: string | undefined, arg1: boolean, arg2: boolean): void => {
    let var1 = document;
    if (arg0 !== undefined) {
        (var1 as Document | HTMLElement | null) = document.getElementById(arg0);
    }
    if (var1 === undefined) {
        throw new Error('143 ' + arg0);
    }
    field_4427 = arg1;
    field_4414 = arg2;
    var1.onkeydown = method_4061;
    var1.onkeyup = method_4062;
    var1.onkeypress = method_4063;
    window.onblur = method_4064;
};
// 831 obf: bootstrap.bxe._bg
Keyboard.method_21 = method_4065;

// 831 obf: bootstrap.bxe.z
const method_4066 = (arg0: number) => {
    if (field_4416[arg0] !== undefined) {
        return true;
    } else {
        return false;
    }
};
// 831 obf: bootstrap.bxe._ewb
Keyboard.isKeyHeld = method_4066;

// 831 obf: bootstrap.bxe.y
const method_4067 = (): boolean => field_4417;
// 831 obf: bootstrap.bxe._ewc
Keyboard.method_62 = method_4067;

// 831 obf: bootstrap.bxe.x
const method_4068 = (): boolean => field_4418;
// 831 obf: bootstrap.bxe._ewe
Keyboard.method_63 = method_4068;

// 831 obf: bootstrap.bxe.v
const method_4069 = (): boolean => field_4419;
// 831 obf: bootstrap.bxe._ewg
Keyboard.method_64 = method_4069;

// 831 obf: bootstrap.bxe.r
const method_4070 = (): boolean => {
    return field_4420;
};
// 831 obf: bootstrap.bxe._ewi
Keyboard.method_65 = method_4070;

// 831 obf: bootstrap.bxe.q
const method_4071 = () => {
    if (field_4422 === field_4423) {
        return null;
    } else {
        return field_4421[field_4422];
    }
};
// 831 obf: bootstrap.bxe._ewj
Keyboard.method_66 = method_4071;

// 831 obf: bootstrap.bxe.o
const method_4072 = (): void => {
    if (field_4422 !== field_4423) {
        field_4422++;
        if (field_4422 >= field_4421.length) {
            field_4422 = 0;
        }
    }
};
// 831 obf: bootstrap.bxe._ewk
Keyboard.method_67 = method_4072;

// 831 obf: bootstrap.bxe.m
const method_4073 = () => {
    if (field_4425 === field_4426) {
        return null;
    } else {
        return field_4424[field_4425];
    }
};
// 831 obf: bootstrap.bxe._ewm
Keyboard.peekKeyPress = method_4073;

// 831 obf: bootstrap.bxe.k
const method_4074 = (): void => {
    if (field_4425 !== field_4426) {
        field_4425++;
        if (field_4425 >= field_4424.length) {
            field_4425 = 0;
        }
    }
};
// 831 obf: bootstrap.bxe._ewo
Keyboard.method_68 = method_4074;
// 831 obf: bootstrap.bxe.B
let field_4430 = 0;

// 831 obf: bootstrap.bxe.h
const method_4075 = (): number => field_4430;
// 831 obf: bootstrap.bxe._ewp
Keyboard.method_69 = method_4075;

// 831 obf: bootstrap.bxe.j
method_4061 = (arg0) => {
    if (field_4414) {
        if (arg0.keyCode === 8) {
            arg0.preventDefault();
        }
        if (arg0.keyCode === 9) {
            arg0.preventDefault();
        }
        if (arg0.keyCode === 190) {
            arg0.preventDefault();
        }
        if (arg0.keyCode >= 112 && arg0.keyCode <= 121) {
            arg0.preventDefault();
        }
        if (arg0.keyCode === 123) {
            arg0.preventDefault();
        }
    }
    if (arg0.keyCode === 16) {
        field_4417 = true;
    } else if (arg0.keyCode === 17) {
        field_4419 = true;
    } else if (arg0.keyCode === 18) {
        field_4418 = true;
    } else if (arg0.keyCode === 32) {
        field_4420 = true;
    }

    let var1 = arg0.keyCode;
    if (field_4427) {
        var1 = field_4429[var1];
    }
    if (var1 === 0) {
        return;
    }
    field_4415 = var1;
    if (field_4416[var1] === undefined) {
        field_4430++;
    }
    field_4416[var1] = true;
    field_4421[field_4423] = {
        keyCode: var1,
        timeStamp: Date.now()
    };
    field_4423++;
    if (field_4423 >= field_4421.length) {
        field_4423 = 0;
    }
    if (field_4423 === field_4422) {
        field_4422++;
        if (field_4422 >= field_4421.length) {
            field_4422 = 0;
        }
    }
    if (arg0.keyCode >= 33 && arg0.keyCode <= 40) {
        method_4063(arg0);
    }
    if (arg0.keyCode === 46 || arg0.keyCode === 8 || arg0.keyCode === 9 || arg0.keyCode === 27) {
        method_4063(arg0);
    }
    if (arg0.keyCode >= 112 && arg0.keyCode <= 123) {
        method_4063(arg0);
    }
    if (arg0.keyCode === 190) {
        method_4063({ charCode: 46 });
    }
};

// 831 obf: bootstrap.bxe.g
method_4062 = (arg0) => {
    if (arg0.keyCode === 16) {
        field_4417 = false;
    } else if (arg0.keyCode === 17) {
        field_4419 = false;
    } else if (arg0.keyCode === 18) {
        field_4418 = false;
    } else if (arg0.keyCode === 32) {
        field_4420 = false;
    }

    let var1 = arg0.keyCode;
    if (field_4427) {
        var1 = field_4429[var1];
    }
    if (var1 === 0) {
        return;
    }
    if (field_4416[var1] !== undefined) {
        field_4430--;
    }
    field_4416[var1] = undefined;
};

// 831 obf: bootstrap.bxe.E
method_4063 = (arg0): void => {
    field_4424[field_4426] = {
        keyCode: field_4415,
        keyChar: arg0.charCode,
        shiftKey: field_4417,
        ctrlKey: field_4419,
        altKey: field_4418,
        timeStamp: Date.now()
    };
    field_4426++;
    if (field_4426 >= field_4424.length) {
        field_4426 = 0;
    }
    if (field_4426 === field_4425) {
        field_4425++;
        if (field_4425 >= field_4424.length) {
            field_4425 = 0;
        }
    }
};

// 831 obf: bootstrap.bxe.A
method_4064 = (arg0?: unknown): void => {
    field_4417 = false;
    field_4418 = false;
    field_4419 = false;
    field_4416 = new Array<boolean | undefined>(512);
    field_4430 = 0;
    field_4422 = field_4423 = 0;
    field_4425 = field_4426 = 0;
};
