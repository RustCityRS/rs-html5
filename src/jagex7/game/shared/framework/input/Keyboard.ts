// 780 obf: bootstrap.bzp.e
let method_4035: (arg0: {
    // 780 obf: bootstrap.keyCode
    keyCode: number;

    // 780 obf: bootstrap.preventDefault
    preventDefault: () => void;
    // 780 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 780 obf: bootstrap.bzp.c
let method_4036: (arg0: {
    // 780 obf: bootstrap.keyCode
    keyCode: number;
}) => void;
// 780 obf: bootstrap.bzp.q
let method_4037: (arg0: {
    // 780 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 780 obf: bootstrap.bzp.j
let method_4038: (arg0?: unknown) => void;

// 780 obf: bootstrap.bzp.d
let field_4328 = false;
// 780 obf: bootstrap.bzp.o
let field_4329: number;
// 780 obf: bootstrap.bzp.a
let field_4330 = new Array<boolean | undefined>(512);
// 780 obf: bootstrap.bzp.r
let field_4331 = false;
// 780 obf: bootstrap.bzp.k
let field_4332 = false;
// 780 obf: bootstrap.bzp.m
let field_4333 = false;
// 780 obf: bootstrap.bzp.t
let field_4334 = false;
// 780 obf: bootstrap.bzp.H
const field_4335 = new Array<{ keyCode: number; timeStamp: unknown }>(10);
// 780 obf: bootstrap.bzp.E
let field_4336 = 0;
// 780 obf: bootstrap.bzp.g
let field_4337 = 0;
// 780 obf: bootstrap.bzp.b
const field_4338 = new Array<{
    keyCode: number;
    keyChar: number;
    shiftKey: boolean;
    ctrlKey: boolean;
    altKey: boolean;
    timeStamp: unknown;
}>(10);
// 780 obf: bootstrap.bzp.h
let field_4339 = 0;
// 780 obf: bootstrap.bzp.f
let field_4340 = 0;
// 780 obf: bootstrap.bzp.p
let field_4341 = false;

// 780 obf: bootstrap.bzp.B
// 780 obf: bootstrap.bzp
export class Keyboard {
    private constructor() {}

    // 780 obf: bootstrap.bzp._elz
    static readonly field_576: number = 13;

    // 780 obf: bootstrap.bzp._ema
    static readonly field_577: number = 1;

    // 780 obf: bootstrap.bzp._emc
    static readonly field_578: number = 2;

    // 780 obf: bootstrap.bzp._emd
    static readonly field_579: number = 3;

    // 780 obf: bootstrap.bzp._eme
    static readonly field_580: number = 4;

    // 780 obf: bootstrap.bzp._emf
    static readonly field_581: number = 5;

    // 780 obf: bootstrap.bzp._emh
    static readonly field_582: number = 6;

    // 780 obf: bootstrap.bzp._emi
    static readonly field_583: number = 7;

    // 780 obf: bootstrap.bzp._emk
    static readonly field_584: number = 8;

    // 780 obf: bootstrap.bzp._eml
    static readonly field_585: number = 9;

    // 780 obf: bootstrap.bzp._emn
    static readonly field_586: number = 10;

    // 780 obf: bootstrap.bzp._emp
    static readonly field_587: number = 11;

    // 780 obf: bootstrap.bzp._emq
    static readonly field_588: number = 12;

    // 780 obf: bootstrap.bzp._ems
    static readonly field_589: number = 16;

    // 780 obf: bootstrap.bzp._emt
    static readonly field_590: number = 17;

    // 780 obf: bootstrap.bzp._emv
    static readonly field_591: number = 18;

    // 780 obf: bootstrap.bzp._emw
    static readonly field_592: number = 19;

    // 780 obf: bootstrap.bzp._emy
    static readonly field_593: number = 20;

    // 780 obf: bootstrap.bzp._emz
    static readonly field_594: number = 21;

    // 780 obf: bootstrap.bzp._enb
    static readonly field_595: number = 22;

    // 780 obf: bootstrap.bzp._enc
    static readonly field_596: number = 23;

    // 780 obf: bootstrap.bzp._ene
    static readonly field_597: number = 24;

    // 780 obf: bootstrap.bzp._eng
    static readonly field_598: number = 25;

    // 780 obf: bootstrap.bzp._eni
    static readonly field_599: number = 26;

    // 780 obf: bootstrap.bzp._enj
    static readonly field_600: number = 27;

    // 780 obf: bootstrap.bzp._enk
    static readonly field_601: number = 32;

    // 780 obf: bootstrap.bzp._enm
    static readonly field_602: number = 33;

    // 780 obf: bootstrap.bzp._enn
    static readonly field_603: number = 34;

    // 780 obf: bootstrap.bzp._enp
    static readonly field_604: number = 35;

    // 780 obf: bootstrap.bzp._enr
    static readonly field_605: number = 36;

    // 780 obf: bootstrap.bzp._ent
    static readonly field_606: number = 37;

    // 780 obf: bootstrap.bzp._env
    static readonly field_607: number = 38;

    // 780 obf: bootstrap.bzp._enx
    static readonly field_608: number = 39;

    // 780 obf: bootstrap.bzp._enz
    static readonly field_609: number = 40;

    // 780 obf: bootstrap.bzp._eob
    static readonly field_610: number = 41;

    // 780 obf: bootstrap.bzp._eod
    static readonly field_611: number = 42;

    // 780 obf: bootstrap.bzp._eog
    static readonly field_612: number = 43;

    // 780 obf: bootstrap.bzp._eoh
    static readonly field_613: number = 48;

    // 780 obf: bootstrap.bzp._eoj
    static readonly field_614: number = 49;

    // 780 obf: bootstrap.bzp._eol
    static readonly field_615: number = 50;

    // 780 obf: bootstrap.bzp._eom
    static readonly field_616: number = 51;

    // 780 obf: bootstrap.bzp._eon
    static readonly field_617: number = 52;

    // 780 obf: bootstrap.bzp._eoo
    static readonly field_618: number = 53;

    // 780 obf: bootstrap.bzp._eop
    static readonly field_619: number = 54;

    // 780 obf: bootstrap.bzp._eor
    static readonly field_620: number = 55;

    // 780 obf: bootstrap.bzp._eot
    static readonly field_621: number = 56;

    // 780 obf: bootstrap.bzp._eou
    static readonly field_622: number = 57;

    // 780 obf: bootstrap.bzp._eow
    static readonly field_623: number = 58;

    // 780 obf: bootstrap.bzp._eox
    static readonly field_624: number = 64;

    // 780 obf: bootstrap.bzp._eoz
    static readonly field_625: number = 65;

    // 780 obf: bootstrap.bzp._epa
    static readonly field_626: number = 66;

    // 780 obf: bootstrap.bzp._epb
    static readonly field_627: number = 67;

    // 780 obf: bootstrap.bzp._epc
    static readonly field_628: number = 68;

    // 780 obf: bootstrap.bzp._epd
    static readonly field_629: number = 69;

    // 780 obf: bootstrap.bzp._epe
    static readonly field_630: number = 70;

    // 780 obf: bootstrap.bzp._epg
    static readonly field_631: number = 71;

    // 780 obf: bootstrap.bzp._epi
    static readonly field_632: number = 72;

    // 780 obf: bootstrap.bzp._epk
    static readonly field_633: number = 73;

    // 780 obf: bootstrap.bzp._epl
    static readonly field_634: number = 80;

    // 780 obf: bootstrap.bzp._epn
    static readonly field_635: number = 81;

    // 780 obf: bootstrap.bzp._epp
    static readonly field_636: number = 82;

    // 780 obf: bootstrap.bzp._epq
    static readonly field_637: number = 83;

    // 780 obf: bootstrap.bzp._epr
    static readonly field_638: number = 84;

    // 780 obf: bootstrap.bzp._ept
    static readonly field_639: number = 85;

    // 780 obf: bootstrap.bzp._epv
    static readonly field_640: number = 86;

    // 780 obf: bootstrap.bzp._epw
    static readonly field_641: number = 59;

    // 780 obf: bootstrap.bzp._epy
    static readonly field_642: number = 74;

    // 780 obf: bootstrap.bzp._eqa
    static readonly field_643: number = 28;

    // 780 obf: bootstrap.bzp._eqc
    static readonly field_644: number = 87;

    // 780 obf: bootstrap.bzp._eqd
    static readonly field_645: number = 88;

    // 780 obf: bootstrap.bzp._eqe
    static readonly field_646: number = 89;

    // 780 obf: bootstrap.bzp._eqf
    static readonly field_647: number = 90;

    // 780 obf: bootstrap.bzp._eqg
    static readonly field_648: number = 91;

    // 780 obf: bootstrap.bzp._eqi
    static readonly field_649: number = 96;

    // 780 obf: bootstrap.bzp._eqj
    static readonly field_650: number = 97;

    // 780 obf: bootstrap.bzp._eql
    static readonly field_651: number = 98;

    // 780 obf: bootstrap.bzp._eqn
    static readonly field_652: number = 99;

    // 780 obf: bootstrap.bzp._eqp
    static readonly field_653: number = 100;

    // 780 obf: bootstrap.bzp._eqq
    static readonly field_654: number = 101;

    // 780 obf: bootstrap.bzp._eqs
    static readonly field_655: number = 102;

    // 780 obf: bootstrap.bzp._eqt
    static readonly field_656: number = 103;

    // 780 obf: bootstrap.bzp._equ
    static readonly field_657: number = 104;

    // 780 obf: bootstrap.bzp._eqw
    static readonly field_658: number = 105;

    // 780 obf: bootstrap.bzp._bi
    static method_7: (arg0: string | undefined, arg1: boolean, arg2: boolean) => void;

    // 780 obf: bootstrap.bzp._eqy
    static isKeyHeld: (arg0: number) => boolean;

    // 780 obf: bootstrap.bzp._eqz
    static method_388: () => boolean;

    // 780 obf: bootstrap.bzp._erb
    static method_389: () => boolean;

    // 780 obf: bootstrap.bzp._erc
    static method_390: () => boolean;

    // 780 obf: bootstrap.bzp._erd
    static method_391: () => boolean;

    // 780 obf: bootstrap.bzp._ere
    static method_392: () => { keyCode: number; timeStamp: unknown } | null;

    // 780 obf: bootstrap.bzp._erf
    static method_393: () => void;

    // 780 obf: bootstrap.bzp._erg
    static peekKeyPress: () => {
        keyCode: number;
        keyChar: number;
        shiftKey: boolean;
        ctrlKey: boolean;
        altKey: boolean;
        timeStamp: unknown;
    } | null;

    // 780 obf: bootstrap.bzp._erh
    static method_394: () => void;

    // 780 obf: bootstrap.bzp._eri
    static method_395: () => number;
}
// 780 obf: bootstrap.bzp.i
const field_4343 = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_639,
    Keyboard.field_634,
    Keyboard.field_638,
    0,
    Keyboard.field_648,
    Keyboard.field_638,
    0,
    0,
    Keyboard.field_635,
    Keyboard.field_636,
    Keyboard.field_640,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_576,
    0,
    0,
    0,
    0,
    Keyboard.field_637,
    Keyboard.field_657,
    Keyboard.field_658,
    Keyboard.field_656,
    Keyboard.field_655,
    Keyboard.field_649,
    Keyboard.field_651,
    Keyboard.field_650,
    Keyboard.field_652,
    0,
    0,
    0,
    0,
    Keyboard.field_653,
    Keyboard.field_654,
    0,
    Keyboard.field_598,
    Keyboard.field_589,
    Keyboard.field_590,
    Keyboard.field_591,
    Keyboard.field_592,
    Keyboard.field_593,
    Keyboard.field_594,
    Keyboard.field_595,
    Keyboard.field_596,
    Keyboard.field_597,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_613,
    Keyboard.field_628,
    Keyboard.field_626,
    Keyboard.field_615,
    Keyboard.field_603,
    Keyboard.field_616,
    Keyboard.field_617,
    Keyboard.field_618,
    Keyboard.field_608,
    Keyboard.field_619,
    Keyboard.field_620,
    Keyboard.field_621,
    Keyboard.field_630,
    Keyboard.field_629,
    Keyboard.field_609,
    Keyboard.field_610,
    Keyboard.field_601,
    Keyboard.field_604,
    Keyboard.field_614,
    Keyboard.field_605,
    Keyboard.field_607,
    Keyboard.field_627,
    Keyboard.field_602,
    Keyboard.field_625,
    Keyboard.field_606,
    Keyboard.field_624,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_598,
    Keyboard.field_589,
    Keyboard.field_590,
    Keyboard.field_591,
    Keyboard.field_592,
    Keyboard.field_648,
    Keyboard.field_594,
    Keyboard.field_595,
    Keyboard.field_596,
    Keyboard.field_597,
    Keyboard.field_646,
    Keyboard.field_644,
    0,
    Keyboard.field_645,
    Keyboard.field_654,
    Keyboard.field_647,
    Keyboard.field_577,
    Keyboard.field_578,
    Keyboard.field_579,
    Keyboard.field_580,
    Keyboard.field_581,
    Keyboard.field_582,
    Keyboard.field_583,
    Keyboard.field_584,
    Keyboard.field_585,
    Keyboard.field_586,
    Keyboard.field_587,
    Keyboard.field_588,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_622,
    Keyboard.field_600,
    Keyboard.field_631,
    Keyboard.field_599,
    Keyboard.field_632,
    Keyboard.field_633,
    Keyboard.field_643,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_611,
    Keyboard.field_642,
    Keyboard.field_612,
    Keyboard.field_623,
    Keyboard.field_643,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_641
];

// 780 obf: bootstrap.bzp.z
const method_4039 = (arg0: string | undefined, arg1: boolean, arg2: boolean): void => {
    let var1 = document;
    if (arg0 !== undefined) {
        (var1 as Document | HTMLElement | null) = document.getElementById(arg0);
    }
    if (var1 === undefined) {
        throw new Error('762 ' + arg0);
    }
    field_4341 = arg1;
    field_4328 = arg2;
    var1.onkeydown = method_4035;
    var1.onkeyup = method_4036;
    var1.onkeypress = method_4037;
    window.onblur = method_4038;
};
// 780 obf: bootstrap.bzp._bi
Keyboard.method_7 = method_4039;

// 780 obf: bootstrap.bzp.G
const method_4040 = (arg0: number) => {
    if (field_4330[arg0] !== undefined) {
        return true;
    } else {
        return false;
    }
};
// 780 obf: bootstrap.bzp._eqy
Keyboard.isKeyHeld = method_4040;

// 780 obf: bootstrap.bzp.F
const method_4041 = (): boolean => field_4331;
// 780 obf: bootstrap.bzp._eqz
Keyboard.method_388 = method_4041;

// 780 obf: bootstrap.bzp.D
const method_4042 = (): boolean => field_4332;
// 780 obf: bootstrap.bzp._erb
Keyboard.method_389 = method_4042;

// 780 obf: bootstrap.bzp.C
const method_4043 = (): boolean => field_4333;
// 780 obf: bootstrap.bzp._erc
Keyboard.method_390 = method_4043;

// 780 obf: bootstrap.bzp.A
const method_4044 = (): boolean => {
    return field_4334;
};
// 780 obf: bootstrap.bzp._erd
Keyboard.method_391 = method_4044;

// 780 obf: bootstrap.bzp.y
const method_4045 = () => {
    if (field_4336 === field_4337) {
        return null;
    } else {
        return field_4335[field_4336];
    }
};
// 780 obf: bootstrap.bzp._ere
Keyboard.method_392 = method_4045;

// 780 obf: bootstrap.bzp.x
const method_4046 = (): void => {
    if (field_4336 !== field_4337) {
        field_4336++;
        if (field_4336 >= field_4335.length) {
            field_4336 = 0;
        }
    }
};
// 780 obf: bootstrap.bzp._erf
Keyboard.method_393 = method_4046;

// 780 obf: bootstrap.bzp.v
const method_4047 = () => {
    if (field_4339 === field_4340) {
        return null;
    } else {
        return field_4338[field_4339];
    }
};
// 780 obf: bootstrap.bzp._erg
Keyboard.peekKeyPress = method_4047;

// 780 obf: bootstrap.bzp.u
const method_4048 = (): void => {
    if (field_4339 !== field_4340) {
        field_4339++;
        if (field_4339 >= field_4338.length) {
            field_4339 = 0;
        }
    }
};
// 780 obf: bootstrap.bzp._erh
Keyboard.method_394 = method_4048;
// 780 obf: bootstrap.bzp.n
let field_4344 = 0;

// 780 obf: bootstrap.bzp.s
const method_4049 = (): number => field_4344;
// 780 obf: bootstrap.bzp._eri
Keyboard.method_395 = method_4049;

// 780 obf: bootstrap.bzp.e
method_4035 = (arg0) => {
    if (field_4328) {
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
        field_4331 = true;
    } else if (arg0.keyCode === 17) {
        field_4333 = true;
    } else if (arg0.keyCode === 18) {
        field_4332 = true;
    } else if (arg0.keyCode === 32) {
        field_4334 = true;
    }

    let var1 = arg0.keyCode;
    if (field_4341) {
        var1 = field_4343[var1];
    }
    if (var1 === 0) {
        return;
    }
    field_4329 = var1;
    if (field_4330[var1] === undefined) {
        field_4344++;
    }
    field_4330[var1] = true;
    field_4335[field_4337] = {
        keyCode: var1,
        timeStamp: Date.now()
    };
    field_4337++;
    if (field_4337 >= field_4335.length) {
        field_4337 = 0;
    }
    if (field_4337 === field_4336) {
        field_4336++;
        if (field_4336 >= field_4335.length) {
            field_4336 = 0;
        }
    }
    if (arg0.keyCode >= 33 && arg0.keyCode <= 40) {
        method_4037(arg0);
    }
    if (arg0.keyCode === 46 || arg0.keyCode === 8 || arg0.keyCode === 9 || arg0.keyCode === 27) {
        method_4037(arg0);
    }
    if (arg0.keyCode >= 112 && arg0.keyCode <= 123) {
        method_4037(arg0);
    }
    if (arg0.keyCode === 190) {
        method_4037({ charCode: 46 });
    }
};

// 780 obf: bootstrap.bzp.c
method_4036 = (arg0) => {
    if (arg0.keyCode === 16) {
        field_4331 = false;
    } else if (arg0.keyCode === 17) {
        field_4333 = false;
    } else if (arg0.keyCode === 18) {
        field_4332 = false;
    } else if (arg0.keyCode === 32) {
        field_4334 = false;
    }

    let var1 = arg0.keyCode;
    if (field_4341) {
        var1 = field_4343[var1];
    }
    if (var1 === 0) {
        return;
    }
    if (field_4330[var1] !== undefined) {
        field_4344--;
    }
    field_4330[var1] = undefined;
};

// 780 obf: bootstrap.bzp.q
method_4037 = (arg0): void => {
    field_4338[field_4340] = {
        keyCode: field_4329,
        keyChar: arg0.charCode,
        shiftKey: field_4331,
        ctrlKey: field_4333,
        altKey: field_4332,
        timeStamp: Date.now()
    };
    field_4340++;
    if (field_4340 >= field_4338.length) {
        field_4340 = 0;
    }
    if (field_4340 === field_4339) {
        field_4339++;
        if (field_4339 >= field_4338.length) {
            field_4339 = 0;
        }
    }
};

// 780 obf: bootstrap.bzp.j
method_4038 = (arg0?: unknown): void => {
    field_4331 = false;
    field_4332 = false;
    field_4333 = false;
    field_4330 = new Array<boolean | undefined>(512);
    field_4344 = 0;
    field_4336 = field_4337 = 0;
    field_4339 = field_4340 = 0;
};
