// 855 obf: bootstrap.cr.j
let method_4094: (arg0: {
    // 855 obf: bootstrap.keyCode
    keyCode: number;

    // 855 obf: bootstrap.preventDefault
    preventDefault: () => void;
    // 855 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 855 obf: bootstrap.cr.h
let method_4095: (arg0: {
    // 855 obf: bootstrap.keyCode
    keyCode: number;
}) => void;
// 855 obf: bootstrap.cr.u
let method_4096: (arg0: {
    // 855 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 855 obf: bootstrap.cr.q
let method_4097: (arg0?: unknown) => void;

// 855 obf: bootstrap.cr.i
let field_4431 = false;
// 855 obf: bootstrap.cr.s
let field_4432: number;
// 855 obf: bootstrap.cr.b
let field_4433 = new Array<boolean | undefined>(512);
// 855 obf: bootstrap.cr.C
let field_4434 = false;
// 855 obf: bootstrap.cr.A
let field_4435 = false;
// 855 obf: bootstrap.cr.B
let field_4436 = false;
// 855 obf: bootstrap.cr.v
let field_4437 = false;
// 855 obf: bootstrap.cr.I
const field_4438 = new Array<{ keyCode: number; timeStamp: unknown }>(10);
// 855 obf: bootstrap.cr.z
let field_4439 = 0;
// 855 obf: bootstrap.cr.m
let field_4440 = 0;
// 855 obf: bootstrap.cr.c
const field_4441 = new Array<{
    keyCode: number;
    keyChar: number;
    shiftKey: boolean;
    ctrlKey: boolean;
    altKey: boolean;
    timeStamp: unknown;
}>(10);
// 855 obf: bootstrap.cr.n
let field_4442 = 0;
// 855 obf: bootstrap.cr.k
let field_4443 = 0;
// 855 obf: bootstrap.cr.t
let field_4444 = false;

// 855 obf: bootstrap.cr.x
// 855 obf: bootstrap.cr
export class Keyboard {
    private constructor() {}

    // 855 obf: bootstrap.cr._enh
    static readonly field_497: number = 13;

    // 855 obf: bootstrap.cr._eni
    static readonly field_498: number = 1;

    // 855 obf: bootstrap.cr._enj
    static readonly field_499: number = 2;

    // 855 obf: bootstrap.cr._enk
    static readonly field_500: number = 3;

    // 855 obf: bootstrap.cr._enl
    static readonly field_501: number = 4;

    // 855 obf: bootstrap.cr._enm
    static readonly field_502: number = 5;

    // 855 obf: bootstrap.cr._enn
    static readonly field_503: number = 6;

    // 855 obf: bootstrap.cr._eno
    static readonly field_504: number = 7;

    // 855 obf: bootstrap.cr._enp
    static readonly field_505: number = 8;

    // 855 obf: bootstrap.cr._enr
    static readonly field_506: number = 9;

    // 855 obf: bootstrap.cr._ens
    static readonly field_507: number = 10;

    // 855 obf: bootstrap.cr._enu
    static readonly field_508: number = 11;

    // 855 obf: bootstrap.cr._env
    static readonly field_509: number = 12;

    // 855 obf: bootstrap.cr._enw
    static readonly field_510: number = 16;

    // 855 obf: bootstrap.cr._enx
    static readonly field_511: number = 17;

    // 855 obf: bootstrap.cr._eny
    static readonly field_512: number = 18;

    // 855 obf: bootstrap.cr._enz
    static readonly field_513: number = 19;

    // 855 obf: bootstrap.cr._eob
    static readonly field_514: number = 20;

    // 855 obf: bootstrap.cr._eoc
    static readonly field_515: number = 21;

    // 855 obf: bootstrap.cr._eoe
    static readonly field_516: number = 22;

    // 855 obf: bootstrap.cr._eog
    static readonly field_517: number = 23;

    // 855 obf: bootstrap.cr._eoi
    static readonly field_518: number = 24;

    // 855 obf: bootstrap.cr._eoj
    static readonly field_519: number = 25;

    // 855 obf: bootstrap.cr._eol
    static readonly field_520: number = 26;

    // 855 obf: bootstrap.cr._eon
    static readonly field_521: number = 27;

    // 855 obf: bootstrap.cr._eoo
    static readonly field_522: number = 32;

    // 855 obf: bootstrap.cr._eoq
    static readonly field_523: number = 33;

    // 855 obf: bootstrap.cr._eos
    static readonly field_524: number = 34;

    // 855 obf: bootstrap.cr._eou
    static readonly field_525: number = 35;

    // 855 obf: bootstrap.cr._eov
    static readonly field_526: number = 36;

    // 855 obf: bootstrap.cr._eow
    static readonly field_527: number = 37;

    // 855 obf: bootstrap.cr._eox
    static readonly field_528: number = 38;

    // 855 obf: bootstrap.cr._eoz
    static readonly field_529: number = 39;

    // 855 obf: bootstrap.cr._epa
    static readonly field_530: number = 40;

    // 855 obf: bootstrap.cr._epb
    static readonly field_531: number = 41;

    // 855 obf: bootstrap.cr._epd
    static readonly field_532: number = 42;

    // 855 obf: bootstrap.cr._epf
    static readonly field_533: number = 43;

    // 855 obf: bootstrap.cr._epg
    static readonly field_534: number = 48;

    // 855 obf: bootstrap.cr._eph
    static readonly field_535: number = 49;

    // 855 obf: bootstrap.cr._epi
    static readonly field_536: number = 50;

    // 855 obf: bootstrap.cr._epj
    static readonly field_537: number = 51;

    // 855 obf: bootstrap.cr._epk
    static readonly field_538: number = 52;

    // 855 obf: bootstrap.cr._epl
    static readonly field_539: number = 53;

    // 855 obf: bootstrap.cr._epn
    static readonly field_540: number = 54;

    // 855 obf: bootstrap.cr._epp
    static readonly field_541: number = 55;

    // 855 obf: bootstrap.cr._epq
    static readonly field_542: number = 56;

    // 855 obf: bootstrap.cr._epr
    static readonly field_543: number = 57;

    // 855 obf: bootstrap.cr._eps
    static readonly field_544: number = 58;

    // 855 obf: bootstrap.cr._epu
    static readonly field_545: number = 64;

    // 855 obf: bootstrap.cr._epw
    static readonly field_546: number = 65;

    // 855 obf: bootstrap.cr._epy
    static readonly field_547: number = 66;

    // 855 obf: bootstrap.cr._eqa
    static readonly field_548: number = 67;

    // 855 obf: bootstrap.cr._eqc
    static readonly field_549: number = 68;

    // 855 obf: bootstrap.cr._eqe
    static readonly field_550: number = 69;

    // 855 obf: bootstrap.cr._eqf
    static readonly field_551: number = 70;

    // 855 obf: bootstrap.cr._eqg
    static readonly field_552: number = 71;

    // 855 obf: bootstrap.cr._eqh
    static readonly field_553: number = 72;

    // 855 obf: bootstrap.cr._eqj
    static readonly field_554: number = 73;

    // 855 obf: bootstrap.cr._eqk
    static readonly field_555: number = 80;

    // 855 obf: bootstrap.cr._eql
    static readonly field_556: number = 81;

    // 855 obf: bootstrap.cr._eqn
    static readonly field_557: number = 82;

    // 855 obf: bootstrap.cr._eqp
    static readonly field_558: number = 83;

    // 855 obf: bootstrap.cr._eqq
    static readonly field_559: number = 84;

    // 855 obf: bootstrap.cr._eqs
    static readonly field_560: number = 85;

    // 855 obf: bootstrap.cr._equ
    static readonly field_561: number = 86;

    // 855 obf: bootstrap.cr._eqv
    static readonly field_562: number = 59;

    // 855 obf: bootstrap.cr._eqx
    static readonly field_563: number = 74;

    // 855 obf: bootstrap.cr._eqz
    static readonly field_564: number = 28;

    // 855 obf: bootstrap.cr._erb
    static readonly field_565: number = 87;

    // 855 obf: bootstrap.cr._erd
    static readonly field_566: number = 88;

    // 855 obf: bootstrap.cr._ere
    static readonly field_567: number = 89;

    // 855 obf: bootstrap.cr._erf
    static readonly field_568: number = 90;

    // 855 obf: bootstrap.cr._erh
    static readonly field_569: number = 91;

    // 855 obf: bootstrap.cr._erj
    static readonly field_570: number = 96;

    // 855 obf: bootstrap.cr._erk
    static readonly field_571: number = 97;

    // 855 obf: bootstrap.cr._erm
    static readonly field_572: number = 98;

    // 855 obf: bootstrap.cr._ero
    static readonly field_573: number = 99;

    // 855 obf: bootstrap.cr._erq
    static readonly field_574: number = 100;

    // 855 obf: bootstrap.cr._ert
    static readonly field_575: number = 101;

    // 855 obf: bootstrap.cr._erv
    static readonly field_576: number = 102;

    // 855 obf: bootstrap.cr._erx
    static readonly field_577: number = 103;

    // 855 obf: bootstrap.cr._ery
    static readonly field_578: number = 104;

    // 855 obf: bootstrap.cr._erz
    static readonly field_579: number = 105;

    // 855 obf: bootstrap.cr._bg
    static method_1: (arg0: string | undefined, arg1: boolean, arg2: boolean) => void;

    // 855 obf: bootstrap.cr._esa
    static isKeyHeld: (arg0: number) => boolean;

    // 855 obf: bootstrap.cr._esb
    static method_282: () => boolean;

    // 855 obf: bootstrap.cr._esc
    static method_283: () => boolean;

    // 855 obf: bootstrap.cr._ese
    static method_284: () => boolean;

    // 855 obf: bootstrap.cr._esg
    static method_285: () => boolean;

    // 855 obf: bootstrap.cr._esi
    static method_286: () => { keyCode: number; timeStamp: unknown } | null;

    // 855 obf: bootstrap.cr._esk
    static method_287: () => void;

    // 855 obf: bootstrap.cr._esl
    static peekKeyPress: () => {
        keyCode: number;
        keyChar: number;
        shiftKey: boolean;
        ctrlKey: boolean;
        altKey: boolean;
        timeStamp: unknown;
    } | null;

    // 855 obf: bootstrap.cr._esm
    static method_288: () => void;

    // 855 obf: bootstrap.cr._esn
    static method_289: () => number;
}
// 855 obf: bootstrap.cr.o
const field_4446 = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_560,
    Keyboard.field_555,
    Keyboard.field_559,
    0,
    Keyboard.field_569,
    Keyboard.field_559,
    0,
    0,
    Keyboard.field_556,
    Keyboard.field_557,
    Keyboard.field_561,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_497,
    0,
    0,
    0,
    0,
    Keyboard.field_558,
    Keyboard.field_578,
    Keyboard.field_579,
    Keyboard.field_577,
    Keyboard.field_576,
    Keyboard.field_570,
    Keyboard.field_572,
    Keyboard.field_571,
    Keyboard.field_573,
    0,
    0,
    0,
    0,
    Keyboard.field_574,
    Keyboard.field_575,
    0,
    Keyboard.field_519,
    Keyboard.field_510,
    Keyboard.field_511,
    Keyboard.field_512,
    Keyboard.field_513,
    Keyboard.field_514,
    Keyboard.field_515,
    Keyboard.field_516,
    Keyboard.field_517,
    Keyboard.field_518,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_534,
    Keyboard.field_549,
    Keyboard.field_547,
    Keyboard.field_536,
    Keyboard.field_524,
    Keyboard.field_537,
    Keyboard.field_538,
    Keyboard.field_539,
    Keyboard.field_529,
    Keyboard.field_540,
    Keyboard.field_541,
    Keyboard.field_542,
    Keyboard.field_551,
    Keyboard.field_550,
    Keyboard.field_530,
    Keyboard.field_531,
    Keyboard.field_522,
    Keyboard.field_525,
    Keyboard.field_535,
    Keyboard.field_526,
    Keyboard.field_528,
    Keyboard.field_548,
    Keyboard.field_523,
    Keyboard.field_546,
    Keyboard.field_527,
    Keyboard.field_545,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_519,
    Keyboard.field_510,
    Keyboard.field_511,
    Keyboard.field_512,
    Keyboard.field_513,
    Keyboard.field_569,
    Keyboard.field_515,
    Keyboard.field_516,
    Keyboard.field_517,
    Keyboard.field_518,
    Keyboard.field_567,
    Keyboard.field_565,
    0,
    Keyboard.field_566,
    Keyboard.field_575,
    Keyboard.field_568,
    Keyboard.field_498,
    Keyboard.field_499,
    Keyboard.field_500,
    Keyboard.field_501,
    Keyboard.field_502,
    Keyboard.field_503,
    Keyboard.field_504,
    Keyboard.field_505,
    Keyboard.field_506,
    Keyboard.field_507,
    Keyboard.field_508,
    Keyboard.field_509,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_543,
    Keyboard.field_521,
    Keyboard.field_552,
    Keyboard.field_520,
    Keyboard.field_553,
    Keyboard.field_554,
    Keyboard.field_564,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_532,
    Keyboard.field_563,
    Keyboard.field_533,
    Keyboard.field_544,
    Keyboard.field_564,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_562
];

// 855 obf: bootstrap.cr.y
const method_4098 = (arg0: string | undefined, arg1: boolean, arg2: boolean): void => {
    let var1 = document;
    if (arg0 !== undefined) {
        (var1 as Document | HTMLElement | null) = document.getElementById(arg0);
    }
    if (var1 === undefined) {
        throw new Error('934 ' + arg0);
    }
    field_4444 = arg1;
    field_4431 = arg2;
    var1.onkeydown = method_4094;
    var1.onkeyup = method_4095;
    var1.onkeypress = method_4096;
    window.onblur = method_4097;
};
// 855 obf: bootstrap.cr._bg
Keyboard.method_1 = method_4098;

// 855 obf: bootstrap.cr.g
const method_4099 = (arg0: number) => {
    if (field_4433[arg0] !== undefined) {
        return true;
    } else {
        return false;
    }
};
// 855 obf: bootstrap.cr._esa
Keyboard.isKeyHeld = method_4099;

// 855 obf: bootstrap.cr.e
const method_4100 = (): boolean => field_4434;
// 855 obf: bootstrap.cr._esb
Keyboard.method_282 = method_4100;

// 855 obf: bootstrap.cr.d
const method_4101 = (): boolean => field_4435;
// 855 obf: bootstrap.cr._esc
Keyboard.method_283 = method_4101;

// 855 obf: bootstrap.cr.a
const method_4102 = (): boolean => field_4436;
// 855 obf: bootstrap.cr._ese
Keyboard.method_284 = method_4102;

// 855 obf: bootstrap.cr.J
const method_4103 = (): boolean => {
    return field_4437;
};
// 855 obf: bootstrap.cr._esg
Keyboard.method_285 = method_4103;

// 855 obf: bootstrap.cr.H
const method_4104 = () => {
    if (field_4439 === field_4440) {
        return null;
    } else {
        return field_4438[field_4439];
    }
};
// 855 obf: bootstrap.cr._esi
Keyboard.method_286 = method_4104;

// 855 obf: bootstrap.cr.G
const method_4105 = (): void => {
    if (field_4439 !== field_4440) {
        field_4439++;
        if (field_4439 >= field_4438.length) {
            field_4439 = 0;
        }
    }
};
// 855 obf: bootstrap.cr._esk
Keyboard.method_287 = method_4105;

// 855 obf: bootstrap.cr.F
const method_4106 = () => {
    if (field_4442 === field_4443) {
        return null;
    } else {
        return field_4441[field_4442];
    }
};
// 855 obf: bootstrap.cr._esl
Keyboard.peekKeyPress = method_4106;

// 855 obf: bootstrap.cr.E
const method_4107 = (): void => {
    if (field_4442 !== field_4443) {
        field_4442++;
        if (field_4442 >= field_4441.length) {
            field_4442 = 0;
        }
    }
};
// 855 obf: bootstrap.cr._esm
Keyboard.method_288 = method_4107;
// 855 obf: bootstrap.cr.r
let field_4447 = 0;

// 855 obf: bootstrap.cr.D
const method_4108 = (): number => field_4447;
// 855 obf: bootstrap.cr._esn
Keyboard.method_289 = method_4108;

// 855 obf: bootstrap.cr.j
method_4094 = (arg0) => {
    if (field_4431) {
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
        field_4434 = true;
    } else if (arg0.keyCode === 17) {
        field_4436 = true;
    } else if (arg0.keyCode === 18) {
        field_4435 = true;
    } else if (arg0.keyCode === 32) {
        field_4437 = true;
    }

    let var1 = arg0.keyCode;
    if (field_4444) {
        var1 = field_4446[var1];
    }
    if (var1 === 0) {
        return;
    }
    field_4432 = var1;
    if (field_4433[var1] === undefined) {
        field_4447++;
    }
    field_4433[var1] = true;
    field_4438[field_4440] = {
        keyCode: var1,
        timeStamp: Date.now()
    };
    field_4440++;
    if (field_4440 >= field_4438.length) {
        field_4440 = 0;
    }
    if (field_4440 === field_4439) {
        field_4439++;
        if (field_4439 >= field_4438.length) {
            field_4439 = 0;
        }
    }
    if (arg0.keyCode >= 33 && arg0.keyCode <= 40) {
        method_4096(arg0);
    }
    if (arg0.keyCode === 46 || arg0.keyCode === 8 || arg0.keyCode === 9 || arg0.keyCode === 27) {
        method_4096(arg0);
    }
    if (arg0.keyCode >= 112 && arg0.keyCode <= 123) {
        method_4096(arg0);
    }
    if (arg0.keyCode === 190) {
        method_4096({ charCode: 46 });
    }
};

// 855 obf: bootstrap.cr.h
method_4095 = (arg0) => {
    if (arg0.keyCode === 16) {
        field_4434 = false;
    } else if (arg0.keyCode === 17) {
        field_4436 = false;
    } else if (arg0.keyCode === 18) {
        field_4435 = false;
    } else if (arg0.keyCode === 32) {
        field_4437 = false;
    }

    let var1 = arg0.keyCode;
    if (field_4444) {
        var1 = field_4446[var1];
    }
    if (var1 === 0) {
        return;
    }
    if (field_4433[var1] !== undefined) {
        field_4447--;
    }
    field_4433[var1] = undefined;
};

// 855 obf: bootstrap.cr.u
method_4096 = (arg0): void => {
    field_4441[field_4443] = {
        keyCode: field_4432,
        keyChar: arg0.charCode,
        shiftKey: field_4434,
        ctrlKey: field_4436,
        altKey: field_4435,
        timeStamp: Date.now()
    };
    field_4443++;
    if (field_4443 >= field_4441.length) {
        field_4443 = 0;
    }
    if (field_4443 === field_4442) {
        field_4442++;
        if (field_4442 >= field_4441.length) {
            field_4442 = 0;
        }
    }
};

// 855 obf: bootstrap.cr.q
method_4097 = (arg0?: unknown): void => {
    field_4434 = false;
    field_4435 = false;
    field_4436 = false;
    field_4433 = new Array<boolean | undefined>(512);
    field_4447 = 0;
    field_4439 = field_4440 = 0;
    field_4442 = field_4443 = 0;
};
