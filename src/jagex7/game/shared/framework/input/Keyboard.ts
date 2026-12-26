// 858 obf: bootstrap.bcq.e
let method_3119: (arg0: {
    // 858 obf: bootstrap.keyCode
    keyCode: number;

    // 858 obf: bootstrap.preventDefault
    preventDefault: () => void;
    // 858 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 858 obf: bootstrap.bcq.c
let method_3120: (arg0: {
    // 858 obf: bootstrap.keyCode
    keyCode: number;
}) => void;
// 858 obf: bootstrap.bcq.s
let method_3121: (arg0: {
    // 858 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 858 obf: bootstrap.bcq.n
let method_3122: (arg0?: unknown) => void;

// 858 obf: bootstrap.bcq.d
let field_3040 = false;
// 858 obf: bootstrap.bcq.q
let field_3041: number;
// 858 obf: bootstrap.bcq.a
let field_3042 = new Array<boolean | undefined>(512);
// 858 obf: bootstrap.bcq.t
let field_3043 = false;
// 858 obf: bootstrap.bcq.k
let field_3044 = false;
// 858 obf: bootstrap.bcq.m
let field_3045 = false;
// 858 obf: bootstrap.bcq.v
let field_3046 = false;
// 858 obf: bootstrap.bcq.J
const field_3047 = new Array<{ keyCode: number; timeStamp: unknown }>(10);
// 858 obf: bootstrap.bcq.D
let field_3048 = 0;
// 858 obf: bootstrap.bcq.h
let field_3049 = 0;
// 858 obf: bootstrap.bcq.b
const field_3050 = new Array<{
    keyCode: number;
    keyChar: number;
    shiftKey: boolean;
    ctrlKey: boolean;
    altKey: boolean;
    timeStamp: unknown;
}>(10);
// 858 obf: bootstrap.bcq.i
let field_3051 = 0;
// 858 obf: bootstrap.bcq.g
let field_3052 = 0;
// 858 obf: bootstrap.bcq.r
let field_3053 = false;

// 858 obf: bootstrap.bcq.B
// 858 obf: bootstrap.bcq
export class Keyboard {
    private constructor() {}

    // 858 obf: bootstrap.bcq._ens
    static readonly field_639: number = 13;

    // 858 obf: bootstrap.bcq._ent
    static readonly field_640: number = 1;

    // 858 obf: bootstrap.bcq._enu
    static readonly field_641: number = 2;

    // 858 obf: bootstrap.bcq._env
    static readonly field_642: number = 3;

    // 858 obf: bootstrap.bcq._enx
    static readonly field_643: number = 4;

    // 858 obf: bootstrap.bcq._eny
    static readonly field_644: number = 5;

    // 858 obf: bootstrap.bcq._eoa
    static readonly field_645: number = 6;

    // 858 obf: bootstrap.bcq._eoc
    static readonly field_646: number = 7;

    // 858 obf: bootstrap.bcq._eod
    static readonly field_647: number = 8;

    // 858 obf: bootstrap.bcq._eoe
    static readonly field_648: number = 9;

    // 858 obf: bootstrap.bcq._eog
    static readonly field_649: number = 10;

    // 858 obf: bootstrap.bcq._eoh
    static readonly field_650: number = 11;

    // 858 obf: bootstrap.bcq._eoj
    static readonly field_651: number = 12;

    // 858 obf: bootstrap.bcq._eol
    static readonly field_652: number = 16;

    // 858 obf: bootstrap.bcq._eom
    static readonly field_653: number = 17;

    // 858 obf: bootstrap.bcq._eon
    static readonly field_654: number = 18;

    // 858 obf: bootstrap.bcq._eoo
    static readonly field_655: number = 19;

    // 858 obf: bootstrap.bcq._eop
    static readonly field_656: number = 20;

    // 858 obf: bootstrap.bcq._eor
    static readonly field_657: number = 21;

    // 858 obf: bootstrap.bcq._eot
    static readonly field_658: number = 22;

    // 858 obf: bootstrap.bcq._eov
    static readonly field_659: number = 23;

    // 858 obf: bootstrap.bcq._eow
    static readonly field_660: number = 24;

    // 858 obf: bootstrap.bcq._eox
    static readonly field_661: number = 25;

    // 858 obf: bootstrap.bcq._eoy
    static readonly field_662: number = 26;

    // 858 obf: bootstrap.bcq._eoz
    static readonly field_663: number = 27;

    // 858 obf: bootstrap.bcq._epa
    static readonly field_664: number = 32;

    // 858 obf: bootstrap.bcq._epc
    static readonly field_665: number = 33;

    // 858 obf: bootstrap.bcq._epd
    static readonly field_666: number = 34;

    // 858 obf: bootstrap.bcq._epf
    static readonly field_667: number = 35;

    // 858 obf: bootstrap.bcq._epg
    static readonly field_668: number = 36;

    // 858 obf: bootstrap.bcq._epi
    static readonly field_669: number = 37;

    // 858 obf: bootstrap.bcq._epj
    static readonly field_670: number = 38;

    // 858 obf: bootstrap.bcq._epl
    static readonly field_671: number = 39;

    // 858 obf: bootstrap.bcq._epm
    static readonly field_672: number = 40;

    // 858 obf: bootstrap.bcq._epn
    static readonly field_673: number = 41;

    // 858 obf: bootstrap.bcq._epo
    static readonly field_674: number = 42;

    // 858 obf: bootstrap.bcq._epp
    static readonly field_675: number = 43;

    // 858 obf: bootstrap.bcq._epr
    static readonly field_676: number = 48;

    // 858 obf: bootstrap.bcq._eps
    static readonly field_677: number = 49;

    // 858 obf: bootstrap.bcq._ept
    static readonly field_678: number = 50;

    // 858 obf: bootstrap.bcq._epu
    static readonly field_679: number = 51;

    // 858 obf: bootstrap.bcq._epw
    static readonly field_680: number = 52;

    // 858 obf: bootstrap.bcq._epy
    static readonly field_681: number = 53;

    // 858 obf: bootstrap.bcq._epz
    static readonly field_682: number = 54;

    // 858 obf: bootstrap.bcq._eqb
    static readonly field_683: number = 55;

    // 858 obf: bootstrap.bcq._eqd
    static readonly field_684: number = 56;

    // 858 obf: bootstrap.bcq._eqf
    static readonly field_685: number = 57;

    // 858 obf: bootstrap.bcq._eqh
    static readonly field_686: number = 58;

    // 858 obf: bootstrap.bcq._eqj
    static readonly field_687: number = 64;

    // 858 obf: bootstrap.bcq._eqk
    static readonly field_688: number = 65;

    // 858 obf: bootstrap.bcq._eqm
    static readonly field_689: number = 66;

    // 858 obf: bootstrap.bcq._eqo
    static readonly field_690: number = 67;

    // 858 obf: bootstrap.bcq._eqq
    static readonly field_691: number = 68;

    // 858 obf: bootstrap.bcq._eqs
    static readonly field_692: number = 69;

    // 858 obf: bootstrap.bcq._eqt
    static readonly field_693: number = 70;

    // 858 obf: bootstrap.bcq._eqv
    static readonly field_694: number = 71;

    // 858 obf: bootstrap.bcq._eqw
    static readonly field_695: number = 72;

    // 858 obf: bootstrap.bcq._eqx
    static readonly field_696: number = 73;

    // 858 obf: bootstrap.bcq._eqy
    static readonly field_697: number = 80;

    // 858 obf: bootstrap.bcq._eqz
    static readonly field_698: number = 81;

    // 858 obf: bootstrap.bcq._erb
    static readonly field_699: number = 82;

    // 858 obf: bootstrap.bcq._erd
    static readonly field_700: number = 83;

    // 858 obf: bootstrap.bcq._erf
    static readonly field_701: number = 84;

    // 858 obf: bootstrap.bcq._erg
    static readonly field_702: number = 85;

    // 858 obf: bootstrap.bcq._erh
    static readonly field_703: number = 86;

    // 858 obf: bootstrap.bcq._erj
    static readonly field_704: number = 59;

    // 858 obf: bootstrap.bcq._erl
    static readonly field_705: number = 74;

    // 858 obf: bootstrap.bcq._ern
    static readonly field_706: number = 28;

    // 858 obf: bootstrap.bcq._ero
    static readonly field_707: number = 87;

    // 858 obf: bootstrap.bcq._erq
    static readonly field_708: number = 88;

    // 858 obf: bootstrap.bcq._ert
    static readonly field_709: number = 89;

    // 858 obf: bootstrap.bcq._eru
    static readonly field_710: number = 90;

    // 858 obf: bootstrap.bcq._erw
    static readonly field_711: number = 91;

    // 858 obf: bootstrap.bcq._ery
    static readonly field_712: number = 96;

    // 858 obf: bootstrap.bcq._erz
    static readonly field_713: number = 97;

    // 858 obf: bootstrap.bcq._esa
    static readonly field_714: number = 98;

    // 858 obf: bootstrap.bcq._esb
    static readonly field_715: number = 99;

    // 858 obf: bootstrap.bcq._esd
    static readonly field_716: number = 100;

    // 858 obf: bootstrap.bcq._ese
    static readonly field_717: number = 101;

    // 858 obf: bootstrap.bcq._esg
    static readonly field_718: number = 102;

    // 858 obf: bootstrap.bcq._esh
    static readonly field_719: number = 103;

    // 858 obf: bootstrap.bcq._esi
    static readonly field_720: number = 104;

    // 858 obf: bootstrap.bcq._esj
    static readonly field_721: number = 105;

    // 858 obf: bootstrap.bcq._bf
    static method_7: (arg0: string | undefined, arg1: boolean, arg2: boolean) => void;

    // 858 obf: bootstrap.bcq._esk
    static isKeyHeld: (arg0: number) => boolean;

    // 858 obf: bootstrap.bcq._esm
    static method_660: () => boolean;

    // 858 obf: bootstrap.bcq._esn
    static method_661: () => boolean;

    // 858 obf: bootstrap.bcq._esp
    static isLeftControlDown: () => boolean;

    // 858 obf: bootstrap.bcq._esr
    static method_662: () => boolean;

    // 858 obf: bootstrap.bcq._est
    static method_663: () => { keyCode: number; timeStamp: unknown } | null;

    // 858 obf: bootstrap.bcq._esu
    static method_664: () => void;

    // 858 obf: bootstrap.bcq._esv
    static peekKeyPress: () => {
        keyCode: number;
        keyChar: number;
        shiftKey: boolean;
        ctrlKey: boolean;
        altKey: boolean;
        timeStamp: unknown;
    } | null;

    // 858 obf: bootstrap.bcq._esx
    static method_665: () => void;

    // 858 obf: bootstrap.bcq._esy
    static method_666: () => number;
}
// 858 obf: bootstrap.bcq.j
const field_3055 = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_702,
    Keyboard.field_697,
    Keyboard.field_701,
    0,
    Keyboard.field_711,
    Keyboard.field_701,
    0,
    0,
    Keyboard.field_698,
    Keyboard.field_699,
    Keyboard.field_703,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_639,
    0,
    0,
    0,
    0,
    Keyboard.field_700,
    Keyboard.field_720,
    Keyboard.field_721,
    Keyboard.field_719,
    Keyboard.field_718,
    Keyboard.field_712,
    Keyboard.field_714,
    Keyboard.field_713,
    Keyboard.field_715,
    0,
    0,
    0,
    0,
    Keyboard.field_716,
    Keyboard.field_717,
    0,
    Keyboard.field_661,
    Keyboard.field_652,
    Keyboard.field_653,
    Keyboard.field_654,
    Keyboard.field_655,
    Keyboard.field_656,
    Keyboard.field_657,
    Keyboard.field_658,
    Keyboard.field_659,
    Keyboard.field_660,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_676,
    Keyboard.field_691,
    Keyboard.field_689,
    Keyboard.field_678,
    Keyboard.field_666,
    Keyboard.field_679,
    Keyboard.field_680,
    Keyboard.field_681,
    Keyboard.field_671,
    Keyboard.field_682,
    Keyboard.field_683,
    Keyboard.field_684,
    Keyboard.field_693,
    Keyboard.field_692,
    Keyboard.field_672,
    Keyboard.field_673,
    Keyboard.field_664,
    Keyboard.field_667,
    Keyboard.field_677,
    Keyboard.field_668,
    Keyboard.field_670,
    Keyboard.field_690,
    Keyboard.field_665,
    Keyboard.field_688,
    Keyboard.field_669,
    Keyboard.field_687,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_661,
    Keyboard.field_652,
    Keyboard.field_653,
    Keyboard.field_654,
    Keyboard.field_655,
    Keyboard.field_711,
    Keyboard.field_657,
    Keyboard.field_658,
    Keyboard.field_659,
    Keyboard.field_660,
    Keyboard.field_709,
    Keyboard.field_707,
    0,
    Keyboard.field_708,
    Keyboard.field_717,
    Keyboard.field_710,
    Keyboard.field_640,
    Keyboard.field_641,
    Keyboard.field_642,
    Keyboard.field_643,
    Keyboard.field_644,
    Keyboard.field_645,
    Keyboard.field_646,
    Keyboard.field_647,
    Keyboard.field_648,
    Keyboard.field_649,
    Keyboard.field_650,
    Keyboard.field_651,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_685,
    Keyboard.field_663,
    Keyboard.field_694,
    Keyboard.field_662,
    Keyboard.field_695,
    Keyboard.field_696,
    Keyboard.field_706,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_674,
    Keyboard.field_705,
    Keyboard.field_675,
    Keyboard.field_686,
    Keyboard.field_706,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_704
];

// 858 obf: bootstrap.bcq.E
const method_3123 = (arg0: string | undefined, arg1: boolean, arg2: boolean): void => {
    let var1 = document;
    if (arg0 !== undefined) {
        (var1 as Document | HTMLElement | null) = document.getElementById(arg0);
    }
    if (var1 === undefined) {
        throw new Error('1007 ' + arg0);
    }
    field_3053 = arg1;
    field_3040 = arg2;
    var1.onkeydown = method_3119;
    var1.onkeyup = method_3120;
    var1.onkeypress = method_3121;
    window.onblur = method_3122;
};
// 858 obf: bootstrap.bcq._bf
Keyboard.method_7 = method_3123;

// 858 obf: bootstrap.bcq.I
const method_3124 = (arg0: number) => {
    if (field_3042[arg0] !== undefined) {
        return true;
    } else {
        return false;
    }
};
// 858 obf: bootstrap.bcq._esk
Keyboard.isKeyHeld = method_3124;

// 858 obf: bootstrap.bcq.H
const method_3125 = (): boolean => field_3043;
// 858 obf: bootstrap.bcq._esm
Keyboard.method_660 = method_3125;

// 858 obf: bootstrap.bcq.G
const method_3126 = (): boolean => field_3044;
// 858 obf: bootstrap.bcq._esn
Keyboard.method_661 = method_3126;

// 858 obf: bootstrap.bcq.F
const method_3127 = (): boolean => field_3045;
// 858 obf: bootstrap.bcq._esp
Keyboard.isLeftControlDown = method_3127;

// 858 obf: bootstrap.bcq.C
const method_3128 = (): boolean => {
    return field_3046;
};
// 858 obf: bootstrap.bcq._esr
Keyboard.method_662 = method_3128;

// 858 obf: bootstrap.bcq.A
const method_3129 = () => {
    if (field_3048 === field_3049) {
        return null;
    } else {
        return field_3047[field_3048];
    }
};
// 858 obf: bootstrap.bcq._est
Keyboard.method_663 = method_3129;

// 858 obf: bootstrap.bcq.z
const method_3130 = (): void => {
    if (field_3048 !== field_3049) {
        field_3048++;
        if (field_3048 >= field_3047.length) {
            field_3048 = 0;
        }
    }
};
// 858 obf: bootstrap.bcq._esu
Keyboard.method_664 = method_3130;

// 858 obf: bootstrap.bcq.y
const method_3131 = () => {
    if (field_3051 === field_3052) {
        return null;
    } else {
        return field_3050[field_3051];
    }
};
// 858 obf: bootstrap.bcq._esv
Keyboard.peekKeyPress = method_3131;

// 858 obf: bootstrap.bcq.x
const method_3132 = (): void => {
    if (field_3051 !== field_3052) {
        field_3051++;
        if (field_3051 >= field_3050.length) {
            field_3051 = 0;
        }
    }
};
// 858 obf: bootstrap.bcq._esx
Keyboard.method_665 = method_3132;
// 858 obf: bootstrap.bcq.o
let field_3056 = 0;

// 858 obf: bootstrap.bcq.u
const method_3133 = (): number => field_3056;
// 858 obf: bootstrap.bcq._esy
Keyboard.method_666 = method_3133;

// 858 obf: bootstrap.bcq.e
method_3119 = (arg0) => {
    if (field_3040) {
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
        field_3043 = true;
    } else if (arg0.keyCode === 17) {
        field_3045 = true;
    } else if (arg0.keyCode === 18) {
        field_3044 = true;
    } else if (arg0.keyCode === 32) {
        field_3046 = true;
    }

    let var1 = arg0.keyCode;
    if (field_3053) {
        var1 = field_3055[var1];
    }
    if (var1 === 0) {
        return;
    }
    field_3041 = var1;
    if (field_3042[var1] === undefined) {
        field_3056++;
    }
    field_3042[var1] = true;
    field_3047[field_3049] = {
        keyCode: var1,
        timeStamp: Date.now()
    };
    field_3049++;
    if (field_3049 >= field_3047.length) {
        field_3049 = 0;
    }
    if (field_3049 === field_3048) {
        field_3048++;
        if (field_3048 >= field_3047.length) {
            field_3048 = 0;
        }
    }
    if (arg0.keyCode >= 33 && arg0.keyCode <= 40) {
        method_3121(arg0);
    }
    if (arg0.keyCode === 46 || arg0.keyCode === 8 || arg0.keyCode === 9 || arg0.keyCode === 27) {
        method_3121(arg0);
    }
    if (arg0.keyCode >= 112 && arg0.keyCode <= 123) {
        method_3121(arg0);
    }
    if (arg0.keyCode === 190) {
        method_3121({ charCode: 46 });
    }
};

// 858 obf: bootstrap.bcq.c
method_3120 = (arg0) => {
    if (arg0.keyCode === 16) {
        field_3043 = false;
    } else if (arg0.keyCode === 17) {
        field_3045 = false;
    } else if (arg0.keyCode === 18) {
        field_3044 = false;
    } else if (arg0.keyCode === 32) {
        field_3046 = false;
    }

    let var1 = arg0.keyCode;
    if (field_3053) {
        var1 = field_3055[var1];
    }
    if (var1 === 0) {
        return;
    }
    if (field_3042[var1] !== undefined) {
        field_3056--;
    }
    field_3042[var1] = undefined;
};

// 858 obf: bootstrap.bcq.s
method_3121 = (arg0): void => {
    field_3050[field_3052] = {
        keyCode: field_3041,
        keyChar: arg0.charCode,
        shiftKey: field_3043,
        ctrlKey: field_3045,
        altKey: field_3044,
        timeStamp: Date.now()
    };
    field_3052++;
    if (field_3052 >= field_3050.length) {
        field_3052 = 0;
    }
    if (field_3052 === field_3051) {
        field_3051++;
        if (field_3051 >= field_3050.length) {
            field_3051 = 0;
        }
    }
};

// 858 obf: bootstrap.bcq.n
method_3122 = (arg0?: unknown): void => {
    field_3043 = false;
    field_3044 = false;
    field_3045 = false;
    field_3042 = new Array<boolean | undefined>(512);
    field_3056 = 0;
    field_3048 = field_3049 = 0;
    field_3051 = field_3052 = 0;
};
