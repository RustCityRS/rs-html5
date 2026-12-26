// 789 obf: bootstrap.zh.e
let method_4295: (arg0: {
    // 789 obf: bootstrap.keyCode
    keyCode: number;

    // 789 obf: bootstrap.preventDefault
    preventDefault: () => void;
    // 789 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 789 obf: bootstrap.zh.c
let method_4296: (arg0: {
    // 789 obf: bootstrap.keyCode
    keyCode: number;
}) => void;
// 789 obf: bootstrap.zh.B
let method_4297: (arg0: {
    // 789 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 789 obf: bootstrap.zh.x
let method_4298: (arg0?: unknown) => void;

// 789 obf: bootstrap.zh.d
let field_4779 = false;
// 789 obf: bootstrap.zh.z
let field_4780: number;
// 789 obf: bootstrap.zh.a
let field_4781 = new Array<boolean | undefined>(512);
// 789 obf: bootstrap.zh.i
let field_4782 = false;
// 789 obf: bootstrap.zh.f
let field_4783 = false;
// 789 obf: bootstrap.zh.g
let field_4784 = false;
// 789 obf: bootstrap.zh.D
let field_4785 = false;
// 789 obf: bootstrap.zh.I
const field_4786 = new Array<{ keyCode: number; timeStamp: unknown }>(10);
// 789 obf: bootstrap.zh.H
let field_4787 = 0;
// 789 obf: bootstrap.zh.n
let field_4788 = 0;
// 789 obf: bootstrap.zh.b
const field_4789 = new Array<{
    keyCode: number;
    keyChar: number;
    shiftKey: boolean;
    ctrlKey: boolean;
    altKey: boolean;
    timeStamp: unknown;
}>(10);
// 789 obf: bootstrap.zh.o
let field_4790 = 0;
// 789 obf: bootstrap.zh.h
let field_4791 = 0;
// 789 obf: bootstrap.zh.A
let field_4792 = false;

// 789 obf: bootstrap.zh.G
// 789 obf: bootstrap.zh
export class Keyboard {
    private constructor() {}

    // 789 obf: bootstrap.zh._env
    static readonly field_946: number = 13;

    // 789 obf: bootstrap.zh._enw
    static readonly field_947: number = 1;

    // 789 obf: bootstrap.zh._enx
    static readonly field_948: number = 2;

    // 789 obf: bootstrap.zh._eny
    static readonly field_949: number = 3;

    // 789 obf: bootstrap.zh._eoa
    static readonly field_950: number = 4;

    // 789 obf: bootstrap.zh._eoc
    static readonly field_951: number = 5;

    // 789 obf: bootstrap.zh._eoe
    static readonly field_952: number = 6;

    // 789 obf: bootstrap.zh._eoh
    static readonly field_953: number = 7;

    // 789 obf: bootstrap.zh._eoj
    static readonly field_954: number = 8;

    // 789 obf: bootstrap.zh._eol
    static readonly field_955: number = 9;

    // 789 obf: bootstrap.zh._eom
    static readonly field_956: number = 10;

    // 789 obf: bootstrap.zh._eoo
    static readonly field_957: number = 11;

    // 789 obf: bootstrap.zh._eop
    static readonly field_958: number = 12;

    // 789 obf: bootstrap.zh._eor
    static readonly field_959: number = 16;

    // 789 obf: bootstrap.zh._eos
    static readonly field_960: number = 17;

    // 789 obf: bootstrap.zh._eot
    static readonly field_961: number = 18;

    // 789 obf: bootstrap.zh._eou
    static readonly field_962: number = 19;

    // 789 obf: bootstrap.zh._eov
    static readonly field_963: number = 20;

    // 789 obf: bootstrap.zh._eox
    static readonly field_964: number = 21;

    // 789 obf: bootstrap.zh._eoy
    static readonly field_965: number = 22;

    // 789 obf: bootstrap.zh._eoz
    static readonly field_966: number = 23;

    // 789 obf: bootstrap.zh._epa
    static readonly field_967: number = 24;

    // 789 obf: bootstrap.zh._epb
    static readonly field_968: number = 25;

    // 789 obf: bootstrap.zh._epd
    static readonly field_969: number = 26;

    // 789 obf: bootstrap.zh._epf
    static readonly field_970: number = 27;

    // 789 obf: bootstrap.zh._epg
    static readonly field_971: number = 32;

    // 789 obf: bootstrap.zh._epi
    static readonly field_972: number = 33;

    // 789 obf: bootstrap.zh._epk
    static readonly field_973: number = 34;

    // 789 obf: bootstrap.zh._epm
    static readonly field_974: number = 35;

    // 789 obf: bootstrap.zh._epn
    static readonly field_975: number = 36;

    // 789 obf: bootstrap.zh._epp
    static readonly field_976: number = 37;

    // 789 obf: bootstrap.zh._epr
    static readonly field_977: number = 38;

    // 789 obf: bootstrap.zh._ept
    static readonly field_978: number = 39;

    // 789 obf: bootstrap.zh._epu
    static readonly field_979: number = 40;

    // 789 obf: bootstrap.zh._epw
    static readonly field_980: number = 41;

    // 789 obf: bootstrap.zh._epx
    static readonly field_981: number = 42;

    // 789 obf: bootstrap.zh._epz
    static readonly field_982: number = 43;

    // 789 obf: bootstrap.zh._eqb
    static readonly field_983: number = 48;

    // 789 obf: bootstrap.zh._eqd
    static readonly field_984: number = 49;

    // 789 obf: bootstrap.zh._eqf
    static readonly field_985: number = 50;

    // 789 obf: bootstrap.zh._eqg
    static readonly field_986: number = 51;

    // 789 obf: bootstrap.zh._eqi
    static readonly field_987: number = 52;

    // 789 obf: bootstrap.zh._eqk
    static readonly field_988: number = 53;

    // 789 obf: bootstrap.zh._eqm
    static readonly field_989: number = 54;

    // 789 obf: bootstrap.zh._eqo
    static readonly field_990: number = 55;

    // 789 obf: bootstrap.zh._eqp
    static readonly field_991: number = 56;

    // 789 obf: bootstrap.zh._eqq
    static readonly field_992: number = 57;

    // 789 obf: bootstrap.zh._eqs
    static readonly field_993: number = 58;

    // 789 obf: bootstrap.zh._eqt
    static readonly field_994: number = 64;

    // 789 obf: bootstrap.zh._equ
    static readonly field_995: number = 65;

    // 789 obf: bootstrap.zh._eqw
    static readonly field_996: number = 66;

    // 789 obf: bootstrap.zh._eqy
    static readonly field_997: number = 67;

    // 789 obf: bootstrap.zh._era
    static readonly field_998: number = 68;

    // 789 obf: bootstrap.zh._erc
    static readonly field_999: number = 69;

    // 789 obf: bootstrap.zh._ere
    static readonly field_1000: number = 70;

    // 789 obf: bootstrap.zh._erf
    static readonly field_1001: number = 71;

    // 789 obf: bootstrap.zh._erg
    static readonly field_1002: number = 72;

    // 789 obf: bootstrap.zh._eri
    static readonly field_1003: number = 73;

    // 789 obf: bootstrap.zh._erj
    static readonly field_1004: number = 80;

    // 789 obf: bootstrap.zh._erk
    static readonly field_1005: number = 81;

    // 789 obf: bootstrap.zh._erm
    static readonly field_1006: number = 82;

    // 789 obf: bootstrap.zh._ero
    static readonly field_1007: number = 83;

    // 789 obf: bootstrap.zh._erq
    static readonly field_1008: number = 84;

    // 789 obf: bootstrap.zh._ers
    static readonly field_1009: number = 85;

    // 789 obf: bootstrap.zh._ert
    static readonly field_1010: number = 86;

    // 789 obf: bootstrap.zh._eru
    static readonly field_1011: number = 59;

    // 789 obf: bootstrap.zh._erw
    static readonly field_1012: number = 74;

    // 789 obf: bootstrap.zh._ery
    static readonly field_1013: number = 28;

    // 789 obf: bootstrap.zh._erz
    static readonly field_1014: number = 87;

    // 789 obf: bootstrap.zh._esb
    static readonly field_1015: number = 88;

    // 789 obf: bootstrap.zh._esc
    static readonly field_1016: number = 89;

    // 789 obf: bootstrap.zh._ese
    static readonly field_1017: number = 90;

    // 789 obf: bootstrap.zh._esg
    static readonly field_1018: number = 91;

    // 789 obf: bootstrap.zh._esi
    static readonly field_1019: number = 96;

    // 789 obf: bootstrap.zh._esj
    static readonly field_1020: number = 97;

    // 789 obf: bootstrap.zh._esk
    static readonly field_1021: number = 98;

    // 789 obf: bootstrap.zh._esl
    static readonly field_1022: number = 99;

    // 789 obf: bootstrap.zh._esn
    static readonly field_1023: number = 100;

    // 789 obf: bootstrap.zh._eso
    static readonly field_1024: number = 101;

    // 789 obf: bootstrap.zh._esq
    static readonly field_1025: number = 102;

    // 789 obf: bootstrap.zh._ess
    static readonly field_1026: number = 103;

    // 789 obf: bootstrap.zh._esu
    static readonly field_1027: number = 104;

    // 789 obf: bootstrap.zh._esv
    static readonly field_1028: number = 105;

    // 789 obf: bootstrap.zh._bi
    static method_27: (arg0: string | undefined, arg1: boolean, arg2: boolean) => void;

    // 789 obf: bootstrap.zh._esw
    static isKeyHeld: (arg0: number) => boolean;

    // 789 obf: bootstrap.zh._esy
    static method_937: () => boolean;

    // 789 obf: bootstrap.zh._eta
    static method_938: () => boolean;

    // 789 obf: bootstrap.zh._etb
    static method_939: () => boolean;

    // 789 obf: bootstrap.zh._etc
    static method_940: () => boolean;

    // 789 obf: bootstrap.zh._etd
    static method_941: () => { keyCode: number; timeStamp: unknown } | null;

    // 789 obf: bootstrap.zh._ete
    static method_942: () => void;

    // 789 obf: bootstrap.zh._etg
    static peekKeyPress: () => {
        keyCode: number;
        keyChar: number;
        shiftKey: boolean;
        ctrlKey: boolean;
        altKey: boolean;
        timeStamp: unknown;
    } | null;

    // 789 obf: bootstrap.zh._eth
    static method_943: () => void;

    // 789 obf: bootstrap.zh._etj
    static method_944: () => number;
}
// 789 obf: bootstrap.zh.q
const field_4794 = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_1009,
    Keyboard.field_1004,
    Keyboard.field_1008,
    0,
    Keyboard.field_1018,
    Keyboard.field_1008,
    0,
    0,
    Keyboard.field_1005,
    Keyboard.field_1006,
    Keyboard.field_1010,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_946,
    0,
    0,
    0,
    0,
    Keyboard.field_1007,
    Keyboard.field_1027,
    Keyboard.field_1028,
    Keyboard.field_1026,
    Keyboard.field_1025,
    Keyboard.field_1019,
    Keyboard.field_1021,
    Keyboard.field_1020,
    Keyboard.field_1022,
    0,
    0,
    0,
    0,
    Keyboard.field_1023,
    Keyboard.field_1024,
    0,
    Keyboard.field_968,
    Keyboard.field_959,
    Keyboard.field_960,
    Keyboard.field_961,
    Keyboard.field_962,
    Keyboard.field_963,
    Keyboard.field_964,
    Keyboard.field_965,
    Keyboard.field_966,
    Keyboard.field_967,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_983,
    Keyboard.field_998,
    Keyboard.field_996,
    Keyboard.field_985,
    Keyboard.field_973,
    Keyboard.field_986,
    Keyboard.field_987,
    Keyboard.field_988,
    Keyboard.field_978,
    Keyboard.field_989,
    Keyboard.field_990,
    Keyboard.field_991,
    Keyboard.field_1000,
    Keyboard.field_999,
    Keyboard.field_979,
    Keyboard.field_980,
    Keyboard.field_971,
    Keyboard.field_974,
    Keyboard.field_984,
    Keyboard.field_975,
    Keyboard.field_977,
    Keyboard.field_997,
    Keyboard.field_972,
    Keyboard.field_995,
    Keyboard.field_976,
    Keyboard.field_994,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_968,
    Keyboard.field_959,
    Keyboard.field_960,
    Keyboard.field_961,
    Keyboard.field_962,
    Keyboard.field_1018,
    Keyboard.field_964,
    Keyboard.field_965,
    Keyboard.field_966,
    Keyboard.field_967,
    Keyboard.field_1016,
    Keyboard.field_1014,
    0,
    Keyboard.field_1015,
    Keyboard.field_1024,
    Keyboard.field_1017,
    Keyboard.field_947,
    Keyboard.field_948,
    Keyboard.field_949,
    Keyboard.field_950,
    Keyboard.field_951,
    Keyboard.field_952,
    Keyboard.field_953,
    Keyboard.field_954,
    Keyboard.field_955,
    Keyboard.field_956,
    Keyboard.field_957,
    Keyboard.field_958,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_992,
    Keyboard.field_970,
    Keyboard.field_1001,
    Keyboard.field_969,
    Keyboard.field_1002,
    Keyboard.field_1003,
    Keyboard.field_1013,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_981,
    Keyboard.field_1012,
    Keyboard.field_982,
    Keyboard.field_993,
    Keyboard.field_1013,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_1011
];

// 789 obf: bootstrap.zh.F
const method_4299 = (arg0: string | undefined, arg1: boolean, arg2: boolean): void => {
    let var1 = document;
    if (arg0 !== undefined) {
        (var1 as Document | HTMLElement | null) = document.getElementById(arg0);
    }
    if (var1 === undefined) {
        throw new Error('576 ' + arg0);
    }
    field_4792 = arg1;
    field_4779 = arg2;
    var1.onkeydown = method_4295;
    var1.onkeyup = method_4296;
    var1.onkeypress = method_4297;
    window.onblur = method_4298;
};
// 789 obf: bootstrap.zh._bi
Keyboard.method_27 = method_4299;

// 789 obf: bootstrap.zh.E
const method_4300 = (arg0: number) => {
    if (field_4781[arg0] !== undefined) {
        return true;
    } else {
        return false;
    }
};
// 789 obf: bootstrap.zh._esw
Keyboard.isKeyHeld = method_4300;

// 789 obf: bootstrap.zh.C
const method_4301 = (): boolean => field_4782;
// 789 obf: bootstrap.zh._esy
Keyboard.method_937 = method_4301;

// 789 obf: bootstrap.zh.v
const method_4302 = (): boolean => field_4783;
// 789 obf: bootstrap.zh._eta
Keyboard.method_938 = method_4302;

// 789 obf: bootstrap.zh.u
const method_4303 = (): boolean => field_4784;
// 789 obf: bootstrap.zh._etb
Keyboard.method_939 = method_4303;

// 789 obf: bootstrap.zh.t
const method_4304 = (): boolean => {
    return field_4785;
};
// 789 obf: bootstrap.zh._etc
Keyboard.method_940 = method_4304;

// 789 obf: bootstrap.zh.s
const method_4305 = () => {
    if (field_4787 === field_4788) {
        return null;
    } else {
        return field_4786[field_4787];
    }
};
// 789 obf: bootstrap.zh._etd
Keyboard.method_941 = method_4305;

// 789 obf: bootstrap.zh.r
const method_4306 = (): void => {
    if (field_4787 !== field_4788) {
        field_4787++;
        if (field_4787 >= field_4786.length) {
            field_4787 = 0;
        }
    }
};
// 789 obf: bootstrap.zh._ete
Keyboard.method_942 = method_4306;

// 789 obf: bootstrap.zh.m
const method_4307 = () => {
    if (field_4790 === field_4791) {
        return null;
    } else {
        return field_4789[field_4790];
    }
};
// 789 obf: bootstrap.zh._etg
Keyboard.peekKeyPress = method_4307;

// 789 obf: bootstrap.zh.k
const method_4308 = (): void => {
    if (field_4790 !== field_4791) {
        field_4790++;
        if (field_4790 >= field_4789.length) {
            field_4790 = 0;
        }
    }
};
// 789 obf: bootstrap.zh._eth
Keyboard.method_943 = method_4308;
// 789 obf: bootstrap.zh.y
let field_4795 = 0;

// 789 obf: bootstrap.zh.j
const method_4309 = (): number => field_4795;
// 789 obf: bootstrap.zh._etj
Keyboard.method_944 = method_4309;

// 789 obf: bootstrap.zh.e
method_4295 = (arg0) => {
    if (field_4779) {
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
        field_4782 = true;
    } else if (arg0.keyCode === 17) {
        field_4784 = true;
    } else if (arg0.keyCode === 18) {
        field_4783 = true;
    } else if (arg0.keyCode === 32) {
        field_4785 = true;
    }

    let var1 = arg0.keyCode;
    if (field_4792) {
        var1 = field_4794[var1];
    }
    if (var1 === 0) {
        return;
    }
    field_4780 = var1;
    if (field_4781[var1] === undefined) {
        field_4795++;
    }
    field_4781[var1] = true;
    field_4786[field_4788] = {
        keyCode: var1,
        timeStamp: Date.now()
    };
    field_4788++;
    if (field_4788 >= field_4786.length) {
        field_4788 = 0;
    }
    if (field_4788 === field_4787) {
        field_4787++;
        if (field_4787 >= field_4786.length) {
            field_4787 = 0;
        }
    }
    if (arg0.keyCode >= 33 && arg0.keyCode <= 40) {
        method_4297(arg0);
    }
    if (arg0.keyCode === 46 || arg0.keyCode === 8 || arg0.keyCode === 9 || arg0.keyCode === 27) {
        method_4297(arg0);
    }
    if (arg0.keyCode >= 112 && arg0.keyCode <= 123) {
        method_4297(arg0);
    }
    if (arg0.keyCode === 190) {
        method_4297({ charCode: 46 });
    }
};

// 789 obf: bootstrap.zh.c
method_4296 = (arg0) => {
    if (arg0.keyCode === 16) {
        field_4782 = false;
    } else if (arg0.keyCode === 17) {
        field_4784 = false;
    } else if (arg0.keyCode === 18) {
        field_4783 = false;
    } else if (arg0.keyCode === 32) {
        field_4785 = false;
    }

    let var1 = arg0.keyCode;
    if (field_4792) {
        var1 = field_4794[var1];
    }
    if (var1 === 0) {
        return;
    }
    if (field_4781[var1] !== undefined) {
        field_4795--;
    }
    field_4781[var1] = undefined;
};

// 789 obf: bootstrap.zh.B
method_4297 = (arg0): void => {
    field_4789[field_4791] = {
        keyCode: field_4780,
        keyChar: arg0.charCode,
        shiftKey: field_4782,
        ctrlKey: field_4784,
        altKey: field_4783,
        timeStamp: Date.now()
    };
    field_4791++;
    if (field_4791 >= field_4789.length) {
        field_4791 = 0;
    }
    if (field_4791 === field_4790) {
        field_4790++;
        if (field_4790 >= field_4789.length) {
            field_4790 = 0;
        }
    }
};

// 789 obf: bootstrap.zh.x
method_4298 = (arg0?: unknown): void => {
    field_4782 = false;
    field_4783 = false;
    field_4784 = false;
    field_4781 = new Array<boolean | undefined>(512);
    field_4795 = 0;
    field_4787 = field_4788 = 0;
    field_4790 = field_4791 = 0;
};
