// 854 obf: bootstrap.tw.j
let method_4416: (arg0: {
    // 854 obf: bootstrap.keyCode
    keyCode: number;

    // 854 obf: bootstrap.preventDefault
    preventDefault: () => void;
    // 854 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 854 obf: bootstrap.tw.g
let method_4417: (arg0: {
    // 854 obf: bootstrap.keyCode
    keyCode: number;
}) => void;
// 854 obf: bootstrap.tw.E
let method_4418: (arg0: {
    // 854 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 854 obf: bootstrap.tw.A
let method_4419: (arg0?: unknown) => void;

// 854 obf: bootstrap.tw.i
let field_4954 = false;
// 854 obf: bootstrap.tw.C
let field_4955: number;
// 854 obf: bootstrap.tw.b
let field_4956 = new Array<boolean | undefined>(512);
// 854 obf: bootstrap.tw.e
let field_4957 = false;
// 854 obf: bootstrap.tw.a
let field_4958 = false;
// 854 obf: bootstrap.tw.d
let field_4959 = false;
// 854 obf: bootstrap.tw.F
let field_4960 = false;
// 854 obf: bootstrap.tw.J
const field_4961 = new Array<{ keyCode: number; timeStamp: unknown }>(10);
// 854 obf: bootstrap.tw.I
let field_4962 = 0;
// 854 obf: bootstrap.tw.t
let field_4963 = 0;
// 854 obf: bootstrap.tw.c
const field_4964 = new Array<{
    keyCode: number;
    keyChar: number;
    shiftKey: boolean;
    ctrlKey: boolean;
    altKey: boolean;
    timeStamp: unknown;
}>(10);
// 854 obf: bootstrap.tw.u
let field_4965 = 0;
// 854 obf: bootstrap.tw.n
let field_4966 = 0;
// 854 obf: bootstrap.tw.D
let field_4967 = false;

// 854 obf: bootstrap.tw.G
// 854 obf: bootstrap.tw
export class Keyboard {
    private constructor() {}

    // 854 obf: bootstrap.tw._eol
    static readonly field_1199: number = 13;

    // 854 obf: bootstrap.tw._eom
    static readonly field_1200: number = 1;

    // 854 obf: bootstrap.tw._eon
    static readonly field_1201: number = 2;

    // 854 obf: bootstrap.tw._eoo
    static readonly field_1202: number = 3;

    // 854 obf: bootstrap.tw._eoq
    static readonly field_1203: number = 4;

    // 854 obf: bootstrap.tw._eor
    static readonly field_1204: number = 5;

    // 854 obf: bootstrap.tw._eos
    static readonly field_1205: number = 6;

    // 854 obf: bootstrap.tw._eou
    static readonly field_1206: number = 7;

    // 854 obf: bootstrap.tw._eow
    static readonly field_1207: number = 8;

    // 854 obf: bootstrap.tw._eox
    static readonly field_1208: number = 9;

    // 854 obf: bootstrap.tw._eoz
    static readonly field_1209: number = 10;

    // 854 obf: bootstrap.tw._epb
    static readonly field_1210: number = 11;

    // 854 obf: bootstrap.tw._epd
    static readonly field_1211: number = 12;

    // 854 obf: bootstrap.tw._epe
    static readonly field_1212: number = 16;

    // 854 obf: bootstrap.tw._epf
    static readonly field_1213: number = 17;

    // 854 obf: bootstrap.tw._eph
    static readonly field_1214: number = 18;

    // 854 obf: bootstrap.tw._epi
    static readonly field_1215: number = 19;

    // 854 obf: bootstrap.tw._epj
    static readonly field_1216: number = 20;

    // 854 obf: bootstrap.tw._epk
    static readonly field_1217: number = 21;

    // 854 obf: bootstrap.tw._epm
    static readonly field_1218: number = 22;

    // 854 obf: bootstrap.tw._epo
    static readonly field_1219: number = 23;

    // 854 obf: bootstrap.tw._epp
    static readonly field_1220: number = 24;

    // 854 obf: bootstrap.tw._epq
    static readonly field_1221: number = 25;

    // 854 obf: bootstrap.tw._epr
    static readonly field_1222: number = 26;

    // 854 obf: bootstrap.tw._eps
    static readonly field_1223: number = 27;

    // 854 obf: bootstrap.tw._epu
    static readonly field_1224: number = 32;

    // 854 obf: bootstrap.tw._epw
    static readonly field_1225: number = 33;

    // 854 obf: bootstrap.tw._epy
    static readonly field_1226: number = 34;

    // 854 obf: bootstrap.tw._eqa
    static readonly field_1227: number = 35;

    // 854 obf: bootstrap.tw._eqb
    static readonly field_1228: number = 36;

    // 854 obf: bootstrap.tw._eqc
    static readonly field_1229: number = 37;

    // 854 obf: bootstrap.tw._eqd
    static readonly field_1230: number = 38;

    // 854 obf: bootstrap.tw._eqe
    static readonly field_1231: number = 39;

    // 854 obf: bootstrap.tw._eqg
    static readonly field_1232: number = 40;

    // 854 obf: bootstrap.tw._eqh
    static readonly field_1233: number = 41;

    // 854 obf: bootstrap.tw._eqi
    static readonly field_1234: number = 42;

    // 854 obf: bootstrap.tw._eqj
    static readonly field_1235: number = 43;

    // 854 obf: bootstrap.tw._eqk
    static readonly field_1236: number = 48;

    // 854 obf: bootstrap.tw._eql
    static readonly field_1237: number = 49;

    // 854 obf: bootstrap.tw._eqn
    static readonly field_1238: number = 50;

    // 854 obf: bootstrap.tw._eqp
    static readonly field_1239: number = 51;

    // 854 obf: bootstrap.tw._eqq
    static readonly field_1240: number = 52;

    // 854 obf: bootstrap.tw._eqs
    static readonly field_1241: number = 53;

    // 854 obf: bootstrap.tw._equ
    static readonly field_1242: number = 54;

    // 854 obf: bootstrap.tw._eqv
    static readonly field_1243: number = 55;

    // 854 obf: bootstrap.tw._eqx
    static readonly field_1244: number = 56;

    // 854 obf: bootstrap.tw._eqy
    static readonly field_1245: number = 57;

    // 854 obf: bootstrap.tw._era
    static readonly field_1246: number = 58;

    // 854 obf: bootstrap.tw._erc
    static readonly field_1247: number = 64;

    // 854 obf: bootstrap.tw._erd
    static readonly field_1248: number = 65;

    // 854 obf: bootstrap.tw._erf
    static readonly field_1249: number = 66;

    // 854 obf: bootstrap.tw._erh
    static readonly field_1250: number = 67;

    // 854 obf: bootstrap.tw._eri
    static readonly field_1251: number = 68;

    // 854 obf: bootstrap.tw._erj
    static readonly field_1252: number = 69;

    // 854 obf: bootstrap.tw._erk
    static readonly field_1253: number = 70;

    // 854 obf: bootstrap.tw._erl
    static readonly field_1254: number = 71;

    // 854 obf: bootstrap.tw._erm
    static readonly field_1255: number = 72;

    // 854 obf: bootstrap.tw._ern
    static readonly field_1256: number = 73;

    // 854 obf: bootstrap.tw._erp
    static readonly field_1257: number = 80;

    // 854 obf: bootstrap.tw._erq
    static readonly field_1258: number = 81;

    // 854 obf: bootstrap.tw._ers
    static readonly field_1259: number = 82;

    // 854 obf: bootstrap.tw._ert
    static readonly field_1260: number = 83;

    // 854 obf: bootstrap.tw._erv
    static readonly field_1261: number = 84;

    // 854 obf: bootstrap.tw._erx
    static readonly field_1262: number = 85;

    // 854 obf: bootstrap.tw._erz
    static readonly field_1263: number = 86;

    // 854 obf: bootstrap.tw._esa
    static readonly field_1264: number = 59;

    // 854 obf: bootstrap.tw._esc
    static readonly field_1265: number = 74;

    // 854 obf: bootstrap.tw._ese
    static readonly field_1266: number = 28;

    // 854 obf: bootstrap.tw._esg
    static readonly field_1267: number = 87;

    // 854 obf: bootstrap.tw._esh
    static readonly field_1268: number = 88;

    // 854 obf: bootstrap.tw._esi
    static readonly field_1269: number = 89;

    // 854 obf: bootstrap.tw._esj
    static readonly field_1270: number = 90;

    // 854 obf: bootstrap.tw._esl
    static readonly field_1271: number = 91;

    // 854 obf: bootstrap.tw._esn
    static readonly field_1272: number = 96;

    // 854 obf: bootstrap.tw._esp
    static readonly field_1273: number = 97;

    // 854 obf: bootstrap.tw._esq
    static readonly field_1274: number = 98;

    // 854 obf: bootstrap.tw._esr
    static readonly field_1275: number = 99;

    // 854 obf: bootstrap.tw._ess
    static readonly field_1276: number = 100;

    // 854 obf: bootstrap.tw._esu
    static readonly field_1277: number = 101;

    // 854 obf: bootstrap.tw._esw
    static readonly field_1278: number = 102;

    // 854 obf: bootstrap.tw._esx
    static readonly field_1279: number = 103;

    // 854 obf: bootstrap.tw._esz
    static readonly field_1280: number = 104;

    // 854 obf: bootstrap.tw._eta
    static readonly field_1281: number = 105;

    // 854 obf: bootstrap.tw._bg
    static method_1: (arg0: string | undefined, arg1: boolean, arg2: boolean) => void;

    // 854 obf: bootstrap.tw._etb
    static isKeyHeld: (arg0: number) => boolean;

    // 854 obf: bootstrap.tw._etc
    static method_1163: () => boolean;

    // 854 obf: bootstrap.tw._ete
    static method_1164: () => boolean;

    // 854 obf: bootstrap.tw._etg
    static method_1165: () => boolean;

    // 854 obf: bootstrap.tw._eth
    static method_1166: () => boolean;

    // 854 obf: bootstrap.tw._eti
    static method_1167: () => { keyCode: number; timeStamp: unknown } | null;

    // 854 obf: bootstrap.tw._etj
    static method_1168: () => void;

    // 854 obf: bootstrap.tw._etl
    static peekKeyPress: () => {
        keyCode: number;
        keyChar: number;
        shiftKey: boolean;
        ctrlKey: boolean;
        altKey: boolean;
        timeStamp: unknown;
    } | null;

    // 854 obf: bootstrap.tw._etn
    static method_1169: () => void;

    // 854 obf: bootstrap.tw._etp
    static method_1170: () => number;
}
// 854 obf: bootstrap.tw.v
const field_4969 = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_1262,
    Keyboard.field_1257,
    Keyboard.field_1261,
    0,
    Keyboard.field_1271,
    Keyboard.field_1261,
    0,
    0,
    Keyboard.field_1258,
    Keyboard.field_1259,
    Keyboard.field_1263,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_1199,
    0,
    0,
    0,
    0,
    Keyboard.field_1260,
    Keyboard.field_1280,
    Keyboard.field_1281,
    Keyboard.field_1279,
    Keyboard.field_1278,
    Keyboard.field_1272,
    Keyboard.field_1274,
    Keyboard.field_1273,
    Keyboard.field_1275,
    0,
    0,
    0,
    0,
    Keyboard.field_1276,
    Keyboard.field_1277,
    0,
    Keyboard.field_1221,
    Keyboard.field_1212,
    Keyboard.field_1213,
    Keyboard.field_1214,
    Keyboard.field_1215,
    Keyboard.field_1216,
    Keyboard.field_1217,
    Keyboard.field_1218,
    Keyboard.field_1219,
    Keyboard.field_1220,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_1236,
    Keyboard.field_1251,
    Keyboard.field_1249,
    Keyboard.field_1238,
    Keyboard.field_1226,
    Keyboard.field_1239,
    Keyboard.field_1240,
    Keyboard.field_1241,
    Keyboard.field_1231,
    Keyboard.field_1242,
    Keyboard.field_1243,
    Keyboard.field_1244,
    Keyboard.field_1253,
    Keyboard.field_1252,
    Keyboard.field_1232,
    Keyboard.field_1233,
    Keyboard.field_1224,
    Keyboard.field_1227,
    Keyboard.field_1237,
    Keyboard.field_1228,
    Keyboard.field_1230,
    Keyboard.field_1250,
    Keyboard.field_1225,
    Keyboard.field_1248,
    Keyboard.field_1229,
    Keyboard.field_1247,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_1221,
    Keyboard.field_1212,
    Keyboard.field_1213,
    Keyboard.field_1214,
    Keyboard.field_1215,
    Keyboard.field_1271,
    Keyboard.field_1217,
    Keyboard.field_1218,
    Keyboard.field_1219,
    Keyboard.field_1220,
    Keyboard.field_1269,
    Keyboard.field_1267,
    0,
    Keyboard.field_1268,
    Keyboard.field_1277,
    Keyboard.field_1270,
    Keyboard.field_1200,
    Keyboard.field_1201,
    Keyboard.field_1202,
    Keyboard.field_1203,
    Keyboard.field_1204,
    Keyboard.field_1205,
    Keyboard.field_1206,
    Keyboard.field_1207,
    Keyboard.field_1208,
    Keyboard.field_1209,
    Keyboard.field_1210,
    Keyboard.field_1211,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_1245,
    Keyboard.field_1223,
    Keyboard.field_1254,
    Keyboard.field_1222,
    Keyboard.field_1255,
    Keyboard.field_1256,
    Keyboard.field_1266,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_1234,
    Keyboard.field_1265,
    Keyboard.field_1235,
    Keyboard.field_1246,
    Keyboard.field_1266,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_1264
];

// 854 obf: bootstrap.tw.H
const method_4420 = (arg0: string | undefined, arg1: boolean, arg2: boolean): void => {
    let var1 = document;
    if (arg0 !== undefined) {
        (var1 as Document | HTMLElement | null) = document.getElementById(arg0);
    }
    if (var1 === undefined) {
        throw new Error('1143 ' + arg0);
    }
    field_4967 = arg1;
    field_4954 = arg2;
    var1.onkeydown = method_4416;
    var1.onkeyup = method_4417;
    var1.onkeypress = method_4418;
    window.onblur = method_4419;
};
// 854 obf: bootstrap.tw._bg
Keyboard.method_1 = method_4420;

// 854 obf: bootstrap.tw.z
const method_4421 = (arg0: number) => {
    if (field_4956[arg0] !== undefined) {
        return true;
    } else {
        return false;
    }
};
// 854 obf: bootstrap.tw._etb
Keyboard.isKeyHeld = method_4421;

// 854 obf: bootstrap.tw.y
const method_4422 = (): boolean => field_4957;
// 854 obf: bootstrap.tw._etc
Keyboard.method_1163 = method_4422;

// 854 obf: bootstrap.tw.x
const method_4423 = (): boolean => field_4958;
// 854 obf: bootstrap.tw._ete
Keyboard.method_1164 = method_4423;

// 854 obf: bootstrap.tw.s
const method_4424 = (): boolean => field_4959;
// 854 obf: bootstrap.tw._etg
Keyboard.method_1165 = method_4424;

// 854 obf: bootstrap.tw.r
const method_4425 = (): boolean => {
    return field_4960;
};
// 854 obf: bootstrap.tw._eth
Keyboard.method_1166 = method_4425;

// 854 obf: bootstrap.tw.q
const method_4426 = () => {
    if (field_4962 === field_4963) {
        return null;
    } else {
        return field_4961[field_4962];
    }
};
// 854 obf: bootstrap.tw._eti
Keyboard.method_1167 = method_4426;

// 854 obf: bootstrap.tw.o
const method_4427 = (): void => {
    if (field_4962 !== field_4963) {
        field_4962++;
        if (field_4962 >= field_4961.length) {
            field_4962 = 0;
        }
    }
};
// 854 obf: bootstrap.tw._etj
Keyboard.method_1168 = method_4427;

// 854 obf: bootstrap.tw.m
const method_4428 = () => {
    if (field_4965 === field_4966) {
        return null;
    } else {
        return field_4964[field_4965];
    }
};
// 854 obf: bootstrap.tw._etl
Keyboard.peekKeyPress = method_4428;

// 854 obf: bootstrap.tw.k
const method_4429 = (): void => {
    if (field_4965 !== field_4966) {
        field_4965++;
        if (field_4965 >= field_4964.length) {
            field_4965 = 0;
        }
    }
};
// 854 obf: bootstrap.tw._etn
Keyboard.method_1169 = method_4429;
// 854 obf: bootstrap.tw.B
let field_4970 = 0;

// 854 obf: bootstrap.tw.h
const method_4430 = (): number => field_4970;
// 854 obf: bootstrap.tw._etp
Keyboard.method_1170 = method_4430;

// 854 obf: bootstrap.tw.j
method_4416 = (arg0) => {
    if (field_4954) {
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
        field_4957 = true;
    } else if (arg0.keyCode === 17) {
        field_4959 = true;
    } else if (arg0.keyCode === 18) {
        field_4958 = true;
    } else if (arg0.keyCode === 32) {
        field_4960 = true;
    }

    let var1 = arg0.keyCode;
    if (field_4967) {
        var1 = field_4969[var1];
    }
    if (var1 === 0) {
        return;
    }
    field_4955 = var1;
    if (field_4956[var1] === undefined) {
        field_4970++;
    }
    field_4956[var1] = true;
    field_4961[field_4963] = {
        keyCode: var1,
        timeStamp: Date.now()
    };
    field_4963++;
    if (field_4963 >= field_4961.length) {
        field_4963 = 0;
    }
    if (field_4963 === field_4962) {
        field_4962++;
        if (field_4962 >= field_4961.length) {
            field_4962 = 0;
        }
    }
    if (arg0.keyCode >= 33 && arg0.keyCode <= 40) {
        method_4418(arg0);
    }
    if (arg0.keyCode === 46 || arg0.keyCode === 8 || arg0.keyCode === 9 || arg0.keyCode === 27) {
        method_4418(arg0);
    }
    if (arg0.keyCode >= 112 && arg0.keyCode <= 123) {
        method_4418(arg0);
    }
    if (arg0.keyCode === 190) {
        method_4418({ charCode: 46 });
    }
};

// 854 obf: bootstrap.tw.g
method_4417 = (arg0) => {
    if (arg0.keyCode === 16) {
        field_4957 = false;
    } else if (arg0.keyCode === 17) {
        field_4959 = false;
    } else if (arg0.keyCode === 18) {
        field_4958 = false;
    } else if (arg0.keyCode === 32) {
        field_4960 = false;
    }

    let var1 = arg0.keyCode;
    if (field_4967) {
        var1 = field_4969[var1];
    }
    if (var1 === 0) {
        return;
    }
    if (field_4956[var1] !== undefined) {
        field_4970--;
    }
    field_4956[var1] = undefined;
};

// 854 obf: bootstrap.tw.E
method_4418 = (arg0): void => {
    field_4964[field_4966] = {
        keyCode: field_4955,
        keyChar: arg0.charCode,
        shiftKey: field_4957,
        ctrlKey: field_4959,
        altKey: field_4958,
        timeStamp: Date.now()
    };
    field_4966++;
    if (field_4966 >= field_4964.length) {
        field_4966 = 0;
    }
    if (field_4966 === field_4965) {
        field_4965++;
        if (field_4965 >= field_4964.length) {
            field_4965 = 0;
        }
    }
};

// 854 obf: bootstrap.tw.A
method_4419 = (arg0?: unknown): void => {
    field_4957 = false;
    field_4958 = false;
    field_4959 = false;
    field_4956 = new Array<boolean | undefined>(512);
    field_4970 = 0;
    field_4962 = field_4963 = 0;
    field_4965 = field_4966 = 0;
};
