// 783 obf: bootstrap.xf.i
let method_3905: (arg0: {
    // 783 obf: bootstrap.keyCode
    keyCode: number;

    // 783 obf: bootstrap.preventDefault
    preventDefault: () => void;
    // 783 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 783 obf: bootstrap.xf.f
let method_3906: (arg0: {
    // 783 obf: bootstrap.keyCode
    keyCode: number;
}) => void;
// 783 obf: bootstrap.xf.A
let method_3907: (arg0: {
    // 783 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 783 obf: bootstrap.xf.v
let method_3908: (arg0?: unknown) => void;

// 783 obf: bootstrap.xf.h
let field_4171 = false;
// 783 obf: bootstrap.xf.y
let field_4172: number;
// 783 obf: bootstrap.xf.b
let field_4173 = new Array<boolean | undefined>(512);
// 783 obf: bootstrap.xf.I
let field_4174 = false;
// 783 obf: bootstrap.xf.F
let field_4175 = false;
// 783 obf: bootstrap.xf.H
let field_4176 = false;
// 783 obf: bootstrap.xf.B
let field_4177 = false;
// 783 obf: bootstrap.xf.G
const field_4178 = new Array<{ keyCode: number; timeStamp: unknown }>(10);
// 783 obf: bootstrap.xf.E
let field_4179 = 0;
// 783 obf: bootstrap.xf.r
let field_4180 = 0;
// 783 obf: bootstrap.xf.c
const field_4181 = new Array<{
    keyCode: number;
    keyChar: number;
    shiftKey: boolean;
    ctrlKey: boolean;
    altKey: boolean;
    timeStamp: unknown;
}>(10);
// 783 obf: bootstrap.xf.s
let field_4182 = 0;
// 783 obf: bootstrap.xf.m
let field_4183 = 0;
// 783 obf: bootstrap.xf.z
let field_4184 = false;

// 783 obf: bootstrap.xf.C
// 783 obf: bootstrap.xf
export class Keyboard {
    private constructor() {}

    // 783 obf: bootstrap.xf._ele
    static readonly field_429: number = 13;

    // 783 obf: bootstrap.xf._elf
    static readonly field_430: number = 1;

    // 783 obf: bootstrap.xf._elh
    static readonly field_431: number = 2;

    // 783 obf: bootstrap.xf._elj
    static readonly field_432: number = 3;

    // 783 obf: bootstrap.xf._elk
    static readonly field_433: number = 4;

    // 783 obf: bootstrap.xf._elm
    static readonly field_434: number = 5;

    // 783 obf: bootstrap.xf._elo
    static readonly field_435: number = 6;

    // 783 obf: bootstrap.xf._elq
    static readonly field_436: number = 7;

    // 783 obf: bootstrap.xf._elr
    static readonly field_437: number = 8;

    // 783 obf: bootstrap.xf._elt
    static readonly field_438: number = 9;

    // 783 obf: bootstrap.xf._elu
    static readonly field_439: number = 10;

    // 783 obf: bootstrap.xf._elw
    static readonly field_440: number = 11;

    // 783 obf: bootstrap.xf._elx
    static readonly field_441: number = 12;

    // 783 obf: bootstrap.xf._ely
    static readonly field_442: number = 16;

    // 783 obf: bootstrap.xf._ema
    static readonly field_443: number = 17;

    // 783 obf: bootstrap.xf._emc
    static readonly field_444: number = 18;

    // 783 obf: bootstrap.xf._emd
    static readonly field_445: number = 19;

    // 783 obf: bootstrap.xf._eme
    static readonly field_446: number = 20;

    // 783 obf: bootstrap.xf._emf
    static readonly field_447: number = 21;

    // 783 obf: bootstrap.xf._emg
    static readonly field_448: number = 22;

    // 783 obf: bootstrap.xf._emh
    static readonly field_449: number = 23;

    // 783 obf: bootstrap.xf._emi
    static readonly field_450: number = 24;

    // 783 obf: bootstrap.xf._emk
    static readonly field_451: number = 25;

    // 783 obf: bootstrap.xf._emm
    static readonly field_452: number = 26;

    // 783 obf: bootstrap.xf._emo
    static readonly field_453: number = 27;

    // 783 obf: bootstrap.xf._emp
    static readonly field_454: number = 32;

    // 783 obf: bootstrap.xf._emq
    static readonly field_455: number = 33;

    // 783 obf: bootstrap.xf._ems
    static readonly field_456: number = 34;

    // 783 obf: bootstrap.xf._emu
    static readonly field_457: number = 35;

    // 783 obf: bootstrap.xf._emw
    static readonly field_458: number = 36;

    // 783 obf: bootstrap.xf._emy
    static readonly field_459: number = 37;

    // 783 obf: bootstrap.xf._emz
    static readonly field_460: number = 38;

    // 783 obf: bootstrap.xf._enb
    static readonly field_461: number = 39;

    // 783 obf: bootstrap.xf._enf
    static readonly field_462: number = 40;

    // 783 obf: bootstrap.xf._enh
    static readonly field_463: number = 41;

    // 783 obf: bootstrap.xf._eni
    static readonly field_464: number = 42;

    // 783 obf: bootstrap.xf._enk
    static readonly field_465: number = 43;

    // 783 obf: bootstrap.xf._enm
    static readonly field_466: number = 48;

    // 783 obf: bootstrap.xf._eno
    static readonly field_467: number = 49;

    // 783 obf: bootstrap.xf._enq
    static readonly field_468: number = 50;

    // 783 obf: bootstrap.xf._ens
    static readonly field_469: number = 51;

    // 783 obf: bootstrap.xf._enu
    static readonly field_470: number = 52;

    // 783 obf: bootstrap.xf._env
    static readonly field_471: number = 53;

    // 783 obf: bootstrap.xf._enx
    static readonly field_472: number = 54;

    // 783 obf: bootstrap.xf._eny
    static readonly field_473: number = 55;

    // 783 obf: bootstrap.xf._eoa
    static readonly field_474: number = 56;

    // 783 obf: bootstrap.xf._eob
    static readonly field_475: number = 57;

    // 783 obf: bootstrap.xf._eod
    static readonly field_476: number = 58;

    // 783 obf: bootstrap.xf._eog
    static readonly field_477: number = 64;

    // 783 obf: bootstrap.xf._eoh
    static readonly field_478: number = 65;

    // 783 obf: bootstrap.xf._eoi
    static readonly field_479: number = 66;

    // 783 obf: bootstrap.xf._eoj
    static readonly field_480: number = 67;

    // 783 obf: bootstrap.xf._eol
    static readonly field_481: number = 68;

    // 783 obf: bootstrap.xf._eom
    static readonly field_482: number = 69;

    // 783 obf: bootstrap.xf._eoo
    static readonly field_483: number = 70;

    // 783 obf: bootstrap.xf._eop
    static readonly field_484: number = 71;

    // 783 obf: bootstrap.xf._eoq
    static readonly field_485: number = 72;

    // 783 obf: bootstrap.xf._eor
    static readonly field_486: number = 73;

    // 783 obf: bootstrap.xf._eos
    static readonly field_487: number = 80;

    // 783 obf: bootstrap.xf._eot
    static readonly field_488: number = 81;

    // 783 obf: bootstrap.xf._eov
    static readonly field_489: number = 82;

    // 783 obf: bootstrap.xf._eow
    static readonly field_490: number = 83;

    // 783 obf: bootstrap.xf._eoy
    static readonly field_491: number = 84;

    // 783 obf: bootstrap.xf._epa
    static readonly field_492: number = 85;

    // 783 obf: bootstrap.xf._epb
    static readonly field_493: number = 86;

    // 783 obf: bootstrap.xf._epc
    static readonly field_494: number = 59;

    // 783 obf: bootstrap.xf._epe
    static readonly field_495: number = 74;

    // 783 obf: bootstrap.xf._epf
    static readonly field_496: number = 28;

    // 783 obf: bootstrap.xf._epg
    static readonly field_497: number = 87;

    // 783 obf: bootstrap.xf._epi
    static readonly field_498: number = 88;

    // 783 obf: bootstrap.xf._epk
    static readonly field_499: number = 89;

    // 783 obf: bootstrap.xf._epm
    static readonly field_500: number = 90;

    // 783 obf: bootstrap.xf._epo
    static readonly field_501: number = 91;

    // 783 obf: bootstrap.xf._epp
    static readonly field_502: number = 96;

    // 783 obf: bootstrap.xf._epr
    static readonly field_503: number = 97;

    // 783 obf: bootstrap.xf._eps
    static readonly field_504: number = 98;

    // 783 obf: bootstrap.xf._epu
    static readonly field_505: number = 99;

    // 783 obf: bootstrap.xf._epv
    static readonly field_506: number = 100;

    // 783 obf: bootstrap.xf._epw
    static readonly field_507: number = 101;

    // 783 obf: bootstrap.xf._epx
    static readonly field_508: number = 102;

    // 783 obf: bootstrap.xf._epz
    static readonly field_509: number = 103;

    // 783 obf: bootstrap.xf._eqb
    static readonly field_510: number = 104;

    // 783 obf: bootstrap.xf._eqd
    static readonly field_511: number = 105;

    // 783 obf: bootstrap.xf._bg
    static method_1: (arg0: string | undefined, arg1: boolean, arg2: boolean) => void;

    // 783 obf: bootstrap.xf._eqe
    static isKeyHeld: (arg0: number) => boolean;

    // 783 obf: bootstrap.xf._eqf
    static method_320: () => boolean;

    // 783 obf: bootstrap.xf._eqg
    static method_321: () => boolean;

    // 783 obf: bootstrap.xf._eqi
    static method_322: () => boolean;

    // 783 obf: bootstrap.xf._eqk
    static method_323: () => boolean;

    // 783 obf: bootstrap.xf._eqm
    static method_324: () => { keyCode: number; timeStamp: unknown } | null;

    // 783 obf: bootstrap.xf._eqn
    static method_325: () => void;

    // 783 obf: bootstrap.xf._eqp
    static peekKeyPress: () => {
        keyCode: number;
        keyChar: number;
        shiftKey: boolean;
        ctrlKey: boolean;
        altKey: boolean;
        timeStamp: unknown;
    } | null;

    // 783 obf: bootstrap.xf._eqr
    static method_326: () => void;

    // 783 obf: bootstrap.xf._eqt
    static method_327: () => number;
}
// 783 obf: bootstrap.xf.t
const field_4186 = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_492,
    Keyboard.field_487,
    Keyboard.field_491,
    0,
    Keyboard.field_501,
    Keyboard.field_491,
    0,
    0,
    Keyboard.field_488,
    Keyboard.field_489,
    Keyboard.field_493,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_429,
    0,
    0,
    0,
    0,
    Keyboard.field_490,
    Keyboard.field_510,
    Keyboard.field_511,
    Keyboard.field_509,
    Keyboard.field_508,
    Keyboard.field_502,
    Keyboard.field_504,
    Keyboard.field_503,
    Keyboard.field_505,
    0,
    0,
    0,
    0,
    Keyboard.field_506,
    Keyboard.field_507,
    0,
    Keyboard.field_451,
    Keyboard.field_442,
    Keyboard.field_443,
    Keyboard.field_444,
    Keyboard.field_445,
    Keyboard.field_446,
    Keyboard.field_447,
    Keyboard.field_448,
    Keyboard.field_449,
    Keyboard.field_450,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_466,
    Keyboard.field_481,
    Keyboard.field_479,
    Keyboard.field_468,
    Keyboard.field_456,
    Keyboard.field_469,
    Keyboard.field_470,
    Keyboard.field_471,
    Keyboard.field_461,
    Keyboard.field_472,
    Keyboard.field_473,
    Keyboard.field_474,
    Keyboard.field_483,
    Keyboard.field_482,
    Keyboard.field_462,
    Keyboard.field_463,
    Keyboard.field_454,
    Keyboard.field_457,
    Keyboard.field_467,
    Keyboard.field_458,
    Keyboard.field_460,
    Keyboard.field_480,
    Keyboard.field_455,
    Keyboard.field_478,
    Keyboard.field_459,
    Keyboard.field_477,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_451,
    Keyboard.field_442,
    Keyboard.field_443,
    Keyboard.field_444,
    Keyboard.field_445,
    Keyboard.field_501,
    Keyboard.field_447,
    Keyboard.field_448,
    Keyboard.field_449,
    Keyboard.field_450,
    Keyboard.field_499,
    Keyboard.field_497,
    0,
    Keyboard.field_498,
    Keyboard.field_507,
    Keyboard.field_500,
    Keyboard.field_430,
    Keyboard.field_431,
    Keyboard.field_432,
    Keyboard.field_433,
    Keyboard.field_434,
    Keyboard.field_435,
    Keyboard.field_436,
    Keyboard.field_437,
    Keyboard.field_438,
    Keyboard.field_439,
    Keyboard.field_440,
    Keyboard.field_441,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_475,
    Keyboard.field_453,
    Keyboard.field_484,
    Keyboard.field_452,
    Keyboard.field_485,
    Keyboard.field_486,
    Keyboard.field_496,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_464,
    Keyboard.field_495,
    Keyboard.field_465,
    Keyboard.field_476,
    Keyboard.field_496,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_494
];

// 783 obf: bootstrap.xf.D
const method_3909 = (arg0: string | undefined, arg1: boolean, arg2: boolean): void => {
    let var1 = document;
    if (arg0 !== undefined) {
        (var1 as Document | HTMLElement | null) = document.getElementById(arg0);
    }
    if (var1 === undefined) {
        throw new Error('1038 ' + arg0);
    }
    field_4184 = arg1;
    field_4171 = arg2;
    var1.onkeydown = method_3905;
    var1.onkeyup = method_3906;
    var1.onkeypress = method_3907;
    window.onblur = method_3908;
};
// 783 obf: bootstrap.xf._bg
Keyboard.method_1 = method_3909;

// 783 obf: bootstrap.xf.u
const method_3910 = (arg0: number) => {
    if (field_4173[arg0] !== undefined) {
        return true;
    } else {
        return false;
    }
};
// 783 obf: bootstrap.xf._eqe
Keyboard.isKeyHeld = method_3910;

// 783 obf: bootstrap.xf.q
const method_3911 = (): boolean => field_4174;
// 783 obf: bootstrap.xf._eqf
Keyboard.method_320 = method_3911;

// 783 obf: bootstrap.xf.o
const method_3912 = (): boolean => field_4175;
// 783 obf: bootstrap.xf._eqg
Keyboard.method_321 = method_3912;

// 783 obf: bootstrap.xf.n
const method_3913 = (): boolean => field_4176;
// 783 obf: bootstrap.xf._eqi
Keyboard.method_322 = method_3913;

// 783 obf: bootstrap.xf.k
const method_3914 = (): boolean => {
    return field_4177;
};
// 783 obf: bootstrap.xf._eqk
Keyboard.method_323 = method_3914;

// 783 obf: bootstrap.xf.j
const method_3915 = () => {
    if (field_4179 === field_4180) {
        return null;
    } else {
        return field_4178[field_4179];
    }
};
// 783 obf: bootstrap.xf._eqm
Keyboard.method_324 = method_3915;

// 783 obf: bootstrap.xf.g
const method_3916 = (): void => {
    if (field_4179 !== field_4180) {
        field_4179++;
        if (field_4179 >= field_4178.length) {
            field_4179 = 0;
        }
    }
};
// 783 obf: bootstrap.xf._eqn
Keyboard.method_325 = method_3916;

// 783 obf: bootstrap.xf.e
const method_3917 = () => {
    if (field_4182 === field_4183) {
        return null;
    } else {
        return field_4181[field_4182];
    }
};
// 783 obf: bootstrap.xf._eqp
Keyboard.peekKeyPress = method_3917;

// 783 obf: bootstrap.xf.d
const method_3918 = (): void => {
    if (field_4182 !== field_4183) {
        field_4182++;
        if (field_4182 >= field_4181.length) {
            field_4182 = 0;
        }
    }
};
// 783 obf: bootstrap.xf._eqr
Keyboard.method_326 = method_3918;
// 783 obf: bootstrap.xf.x
let field_4187 = 0;

// 783 obf: bootstrap.xf.a
const method_3919 = (): number => field_4187;
// 783 obf: bootstrap.xf._eqt
Keyboard.method_327 = method_3919;

// 783 obf: bootstrap.xf.i
method_3905 = (arg0) => {
    if (field_4171) {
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
        field_4174 = true;
    } else if (arg0.keyCode === 17) {
        field_4176 = true;
    } else if (arg0.keyCode === 18) {
        field_4175 = true;
    } else if (arg0.keyCode === 32) {
        field_4177 = true;
    }

    let var1 = arg0.keyCode;
    if (field_4184) {
        var1 = field_4186[var1];
    }
    if (var1 === 0) {
        return;
    }
    field_4172 = var1;
    if (field_4173[var1] === undefined) {
        field_4187++;
    }
    field_4173[var1] = true;
    field_4178[field_4180] = {
        keyCode: var1,
        timeStamp: Date.now()
    };
    field_4180++;
    if (field_4180 >= field_4178.length) {
        field_4180 = 0;
    }
    if (field_4180 === field_4179) {
        field_4179++;
        if (field_4179 >= field_4178.length) {
            field_4179 = 0;
        }
    }
    if (arg0.keyCode >= 33 && arg0.keyCode <= 40) {
        method_3907(arg0);
    }
    if (arg0.keyCode === 46 || arg0.keyCode === 8 || arg0.keyCode === 9 || arg0.keyCode === 27) {
        method_3907(arg0);
    }
    if (arg0.keyCode >= 112 && arg0.keyCode <= 123) {
        method_3907(arg0);
    }
    if (arg0.keyCode === 190) {
        method_3907({ charCode: 46 });
    }
};

// 783 obf: bootstrap.xf.f
method_3906 = (arg0) => {
    if (arg0.keyCode === 16) {
        field_4174 = false;
    } else if (arg0.keyCode === 17) {
        field_4176 = false;
    } else if (arg0.keyCode === 18) {
        field_4175 = false;
    } else if (arg0.keyCode === 32) {
        field_4177 = false;
    }

    let var1 = arg0.keyCode;
    if (field_4184) {
        var1 = field_4186[var1];
    }
    if (var1 === 0) {
        return;
    }
    if (field_4173[var1] !== undefined) {
        field_4187--;
    }
    field_4173[var1] = undefined;
};

// 783 obf: bootstrap.xf.A
method_3907 = (arg0): void => {
    field_4181[field_4183] = {
        keyCode: field_4172,
        keyChar: arg0.charCode,
        shiftKey: field_4174,
        ctrlKey: field_4176,
        altKey: field_4175,
        timeStamp: Date.now()
    };
    field_4183++;
    if (field_4183 >= field_4181.length) {
        field_4183 = 0;
    }
    if (field_4183 === field_4182) {
        field_4182++;
        if (field_4182 >= field_4181.length) {
            field_4182 = 0;
        }
    }
};

// 783 obf: bootstrap.xf.v
method_3908 = (arg0?: unknown): void => {
    field_4174 = false;
    field_4175 = false;
    field_4176 = false;
    field_4173 = new Array<boolean | undefined>(512);
    field_4187 = 0;
    field_4179 = field_4180 = 0;
    field_4182 = field_4183 = 0;
};
