// 822 obf: bootstrap.blq.e
let method_4280: (arg0: {
    // 822 obf: bootstrap.keyCode
    keyCode: number;

    // 822 obf: bootstrap.preventDefault
    preventDefault: () => void;
    // 822 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 822 obf: bootstrap.blq.c
let method_4281: (arg0: {
    // 822 obf: bootstrap.keyCode
    keyCode: number;
}) => void;
// 822 obf: bootstrap.blq.t
let method_4282: (arg0: {
    // 822 obf: bootstrap.charCode
    charCode: number;
}) => void;
// 822 obf: bootstrap.blq.n
let method_4283: (arg0?: unknown) => void;

// 822 obf: bootstrap.blq.d
let field_4723 = false;
// 822 obf: bootstrap.blq.r
let field_4724: number;
// 822 obf: bootstrap.blq.a
let field_4725 = new Array<boolean | undefined>(512);
// 822 obf: bootstrap.blq.o
let field_4726 = false;
// 822 obf: bootstrap.blq.k
let field_4727 = false;
// 822 obf: bootstrap.blq.m
let field_4728 = false;
// 822 obf: bootstrap.blq.u
let field_4729 = false;
// 822 obf: bootstrap.blq.J
const field_4730 = new Array<{ keyCode: number; timeStamp: unknown }>(10);
// 822 obf: bootstrap.blq.E
let field_4731 = 0;
// 822 obf: bootstrap.blq.h
let field_4732 = 0;
// 822 obf: bootstrap.blq.b
const field_4733 = new Array<{
    keyCode: number;
    keyChar: number;
    shiftKey: boolean;
    ctrlKey: boolean;
    altKey: boolean;
    timeStamp: unknown;
}>(10);
// 822 obf: bootstrap.blq.i
let field_4734 = 0;
// 822 obf: bootstrap.blq.g
let field_4735 = 0;
// 822 obf: bootstrap.blq.s
let field_4736 = false;

// 822 obf: bootstrap.blq.A
// 822 obf: bootstrap.blq
export class Keyboard {
    private constructor() {}

    // 822 obf: bootstrap.blq._eqi
    static readonly field_873: number = 13;

    // 822 obf: bootstrap.blq._eqk
    static readonly field_874: number = 1;

    // 822 obf: bootstrap.blq._eqm
    static readonly field_875: number = 2;

    // 822 obf: bootstrap.blq._eqn
    static readonly field_876: number = 3;

    // 822 obf: bootstrap.blq._eqp
    static readonly field_877: number = 4;

    // 822 obf: bootstrap.blq._eqr
    static readonly field_878: number = 5;

    // 822 obf: bootstrap.blq._eqt
    static readonly field_879: number = 6;

    // 822 obf: bootstrap.blq._eqv
    static readonly field_880: number = 7;

    // 822 obf: bootstrap.blq._eqx
    static readonly field_881: number = 8;

    // 822 obf: bootstrap.blq._eqy
    static readonly field_882: number = 9;

    // 822 obf: bootstrap.blq._era
    static readonly field_883: number = 10;

    // 822 obf: bootstrap.blq._erc
    static readonly field_884: number = 11;

    // 822 obf: bootstrap.blq._ere
    static readonly field_885: number = 12;

    // 822 obf: bootstrap.blq._erf
    static readonly field_886: number = 16;

    // 822 obf: bootstrap.blq._erh
    static readonly field_887: number = 17;

    // 822 obf: bootstrap.blq._erj
    static readonly field_888: number = 18;

    // 822 obf: bootstrap.blq._erl
    static readonly field_889: number = 19;

    // 822 obf: bootstrap.blq._erm
    static readonly field_890: number = 20;

    // 822 obf: bootstrap.blq._ern
    static readonly field_891: number = 21;

    // 822 obf: bootstrap.blq._erp
    static readonly field_892: number = 22;

    // 822 obf: bootstrap.blq._erq
    static readonly field_893: number = 23;

    // 822 obf: bootstrap.blq._ert
    static readonly field_894: number = 24;

    // 822 obf: bootstrap.blq._eru
    static readonly field_895: number = 25;

    // 822 obf: bootstrap.blq._erv
    static readonly field_896: number = 26;

    // 822 obf: bootstrap.blq._erx
    static readonly field_897: number = 27;

    // 822 obf: bootstrap.blq._ery
    static readonly field_898: number = 32;

    // 822 obf: bootstrap.blq._esa
    static readonly field_899: number = 33;

    // 822 obf: bootstrap.blq._esc
    static readonly field_900: number = 34;

    // 822 obf: bootstrap.blq._ese
    static readonly field_901: number = 35;

    // 822 obf: bootstrap.blq._esf
    static readonly field_902: number = 36;

    // 822 obf: bootstrap.blq._esh
    static readonly field_903: number = 37;

    // 822 obf: bootstrap.blq._esj
    static readonly field_904: number = 38;

    // 822 obf: bootstrap.blq._esk
    static readonly field_905: number = 39;

    // 822 obf: bootstrap.blq._esl
    static readonly field_906: number = 40;

    // 822 obf: bootstrap.blq._esn
    static readonly field_907: number = 41;

    // 822 obf: bootstrap.blq._esp
    static readonly field_908: number = 42;

    // 822 obf: bootstrap.blq._esq
    static readonly field_909: number = 43;

    // 822 obf: bootstrap.blq._ess
    static readonly field_910: number = 48;

    // 822 obf: bootstrap.blq._est
    static readonly field_911: number = 49;

    // 822 obf: bootstrap.blq._esv
    static readonly field_912: number = 50;

    // 822 obf: bootstrap.blq._esw
    static readonly field_913: number = 51;

    // 822 obf: bootstrap.blq._esy
    static readonly field_914: number = 52;

    // 822 obf: bootstrap.blq._eta
    static readonly field_915: number = 53;

    // 822 obf: bootstrap.blq._etb
    static readonly field_916: number = 54;

    // 822 obf: bootstrap.blq._etd
    static readonly field_917: number = 55;

    // 822 obf: bootstrap.blq._etf
    static readonly field_918: number = 56;

    // 822 obf: bootstrap.blq._etg
    static readonly field_919: number = 57;

    // 822 obf: bootstrap.blq._eti
    static readonly field_920: number = 58;

    // 822 obf: bootstrap.blq._etj
    static readonly field_921: number = 64;

    // 822 obf: bootstrap.blq._etl
    static readonly field_922: number = 65;

    // 822 obf: bootstrap.blq._etn
    static readonly field_923: number = 66;

    // 822 obf: bootstrap.blq._eto
    static readonly field_924: number = 67;

    // 822 obf: bootstrap.blq._etq
    static readonly field_925: number = 68;

    // 822 obf: bootstrap.blq._etr
    static readonly field_926: number = 69;

    // 822 obf: bootstrap.blq._ett
    static readonly field_927: number = 70;

    // 822 obf: bootstrap.blq._etv
    static readonly field_928: number = 71;

    // 822 obf: bootstrap.blq._etw
    static readonly field_929: number = 72;

    // 822 obf: bootstrap.blq._etx
    static readonly field_930: number = 73;

    // 822 obf: bootstrap.blq._etz
    static readonly field_931: number = 80;

    // 822 obf: bootstrap.blq._eub
    static readonly field_932: number = 81;

    // 822 obf: bootstrap.blq._eud
    static readonly field_933: number = 82;

    // 822 obf: bootstrap.blq._euf
    static readonly field_934: number = 83;

    // 822 obf: bootstrap.blq._eug
    static readonly field_935: number = 84;

    // 822 obf: bootstrap.blq._euh
    static readonly field_936: number = 85;

    // 822 obf: bootstrap.blq._euj
    static readonly field_937: number = 86;

    // 822 obf: bootstrap.blq._euk
    static readonly field_938: number = 59;

    // 822 obf: bootstrap.blq._eum
    static readonly field_939: number = 74;

    // 822 obf: bootstrap.blq._euo
    static readonly field_940: number = 28;

    // 822 obf: bootstrap.blq._euq
    static readonly field_941: number = 87;

    // 822 obf: bootstrap.blq._eus
    static readonly field_942: number = 88;

    // 822 obf: bootstrap.blq._eut
    static readonly field_943: number = 89;

    // 822 obf: bootstrap.blq._euu
    static readonly field_944: number = 90;

    // 822 obf: bootstrap.blq._euw
    static readonly field_945: number = 91;

    // 822 obf: bootstrap.blq._euy
    static readonly field_946: number = 96;

    // 822 obf: bootstrap.blq._euz
    static readonly field_947: number = 97;

    // 822 obf: bootstrap.blq._evb
    static readonly field_948: number = 98;

    // 822 obf: bootstrap.blq._evd
    static readonly field_949: number = 99;

    // 822 obf: bootstrap.blq._eve
    static readonly field_950: number = 100;

    // 822 obf: bootstrap.blq._evf
    static readonly field_951: number = 101;

    // 822 obf: bootstrap.blq._evh
    static readonly field_952: number = 102;

    // 822 obf: bootstrap.blq._evj
    static readonly field_953: number = 103;

    // 822 obf: bootstrap.blq._evk
    static readonly field_954: number = 104;

    // 822 obf: bootstrap.blq._evl
    static readonly field_955: number = 105;

    // 822 obf: bootstrap.blq._bg
    static method_1: (arg0: string | undefined, arg1: boolean, arg2: boolean) => void;

    // 822 obf: bootstrap.blq._evm
    static isKeyHeld: (arg0: number) => boolean;

    // 822 obf: bootstrap.blq._evo
    static method_802: () => boolean;

    // 822 obf: bootstrap.blq._evp
    static method_803: () => boolean;

    // 822 obf: bootstrap.blq._evq
    static method_804: () => boolean;

    // 822 obf: bootstrap.blq._evs
    static method_805: () => boolean;

    // 822 obf: bootstrap.blq._evt
    static method_806: () => { keyCode: number; timeStamp: unknown } | null;

    // 822 obf: bootstrap.blq._evu
    static method_807: () => void;

    // 822 obf: bootstrap.blq._evw
    static peekKeyPress: () => {
        keyCode: number;
        keyChar: number;
        shiftKey: boolean;
        ctrlKey: boolean;
        altKey: boolean;
        timeStamp: unknown;
    } | null;

    // 822 obf: bootstrap.blq._evx
    static method_808: () => void;

    // 822 obf: bootstrap.blq._evy
    static method_809: () => number;
}
// 822 obf: bootstrap.blq.j
const field_4738 = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_936,
    Keyboard.field_931,
    Keyboard.field_935,
    0,
    Keyboard.field_945,
    Keyboard.field_935,
    0,
    0,
    Keyboard.field_932,
    Keyboard.field_933,
    Keyboard.field_937,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_873,
    0,
    0,
    0,
    0,
    Keyboard.field_934,
    Keyboard.field_954,
    Keyboard.field_955,
    Keyboard.field_953,
    Keyboard.field_952,
    Keyboard.field_946,
    Keyboard.field_948,
    Keyboard.field_947,
    Keyboard.field_949,
    0,
    0,
    0,
    0,
    Keyboard.field_950,
    Keyboard.field_951,
    0,
    Keyboard.field_895,
    Keyboard.field_886,
    Keyboard.field_887,
    Keyboard.field_888,
    Keyboard.field_889,
    Keyboard.field_890,
    Keyboard.field_891,
    Keyboard.field_892,
    Keyboard.field_893,
    Keyboard.field_894,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_910,
    Keyboard.field_925,
    Keyboard.field_923,
    Keyboard.field_912,
    Keyboard.field_900,
    Keyboard.field_913,
    Keyboard.field_914,
    Keyboard.field_915,
    Keyboard.field_905,
    Keyboard.field_916,
    Keyboard.field_917,
    Keyboard.field_918,
    Keyboard.field_927,
    Keyboard.field_926,
    Keyboard.field_906,
    Keyboard.field_907,
    Keyboard.field_898,
    Keyboard.field_901,
    Keyboard.field_911,
    Keyboard.field_902,
    Keyboard.field_904,
    Keyboard.field_924,
    Keyboard.field_899,
    Keyboard.field_922,
    Keyboard.field_903,
    Keyboard.field_921,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_895,
    Keyboard.field_886,
    Keyboard.field_887,
    Keyboard.field_888,
    Keyboard.field_889,
    Keyboard.field_945,
    Keyboard.field_891,
    Keyboard.field_892,
    Keyboard.field_893,
    Keyboard.field_894,
    Keyboard.field_943,
    Keyboard.field_941,
    0,
    Keyboard.field_942,
    Keyboard.field_951,
    Keyboard.field_944,
    Keyboard.field_874,
    Keyboard.field_875,
    Keyboard.field_876,
    Keyboard.field_877,
    Keyboard.field_878,
    Keyboard.field_879,
    Keyboard.field_880,
    Keyboard.field_881,
    Keyboard.field_882,
    Keyboard.field_883,
    Keyboard.field_884,
    Keyboard.field_885,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_919,
    Keyboard.field_897,
    Keyboard.field_928,
    Keyboard.field_896,
    Keyboard.field_929,
    Keyboard.field_930,
    Keyboard.field_940,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_908,
    Keyboard.field_939,
    Keyboard.field_909,
    Keyboard.field_920,
    Keyboard.field_940,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.field_938
];

// 822 obf: bootstrap.blq.C
const method_4284 = (arg0: string | undefined, arg1: boolean, arg2: boolean): void => {
    let var1 = document;
    if (arg0 !== undefined) {
        (var1 as Document | HTMLElement | null) = document.getElementById(arg0);
    }
    if (var1 === undefined) {
        throw new Error('880 ' + arg0);
    }
    field_4736 = arg1;
    field_4723 = arg2;
    var1.onkeydown = method_4280;
    var1.onkeyup = method_4281;
    var1.onkeypress = method_4282;
    window.onblur = method_4283;
};
// 822 obf: bootstrap.blq._bg
Keyboard.method_1 = method_4284;

// 822 obf: bootstrap.blq.I
const method_4285 = (arg0: number) => {
    if (field_4725[arg0] !== undefined) {
        return true;
    } else {
        return false;
    }
};
// 822 obf: bootstrap.blq._evm
Keyboard.isKeyHeld = method_4285;

// 822 obf: bootstrap.blq.H
const method_4286 = (): boolean => field_4726;
// 822 obf: bootstrap.blq._evo
Keyboard.method_802 = method_4286;

// 822 obf: bootstrap.blq.G
const method_4287 = (): boolean => field_4727;
// 822 obf: bootstrap.blq._evp
Keyboard.method_803 = method_4287;

// 822 obf: bootstrap.blq.F
const method_4288 = (): boolean => field_4728;
// 822 obf: bootstrap.blq._evq
Keyboard.method_804 = method_4288;

// 822 obf: bootstrap.blq.D
const method_4289 = (): boolean => {
    return field_4729;
};
// 822 obf: bootstrap.blq._evs
Keyboard.method_805 = method_4289;

// 822 obf: bootstrap.blq.B
const method_4290 = () => {
    if (field_4731 === field_4732) {
        return null;
    } else {
        return field_4730[field_4731];
    }
};
// 822 obf: bootstrap.blq._evt
Keyboard.method_806 = method_4290;

// 822 obf: bootstrap.blq.z
const method_4291 = (): void => {
    if (field_4731 !== field_4732) {
        field_4731++;
        if (field_4731 >= field_4730.length) {
            field_4731 = 0;
        }
    }
};
// 822 obf: bootstrap.blq._evu
Keyboard.method_807 = method_4291;

// 822 obf: bootstrap.blq.y
const method_4292 = () => {
    if (field_4734 === field_4735) {
        return null;
    } else {
        return field_4733[field_4734];
    }
};
// 822 obf: bootstrap.blq._evw
Keyboard.peekKeyPress = method_4292;

// 822 obf: bootstrap.blq.x
const method_4293 = (): void => {
    if (field_4734 !== field_4735) {
        field_4734++;
        if (field_4734 >= field_4733.length) {
            field_4734 = 0;
        }
    }
};
// 822 obf: bootstrap.blq._evx
Keyboard.method_808 = method_4293;
// 822 obf: bootstrap.blq.q
let field_4739 = 0;

// 822 obf: bootstrap.blq.v
const method_4294 = (): number => field_4739;
// 822 obf: bootstrap.blq._evy
Keyboard.method_809 = method_4294;

// 822 obf: bootstrap.blq.e
method_4280 = (arg0) => {
    if (field_4723) {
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
        field_4726 = true;
    } else if (arg0.keyCode === 17) {
        field_4728 = true;
    } else if (arg0.keyCode === 18) {
        field_4727 = true;
    } else if (arg0.keyCode === 32) {
        field_4729 = true;
    }

    let var1 = arg0.keyCode;
    if (field_4736) {
        var1 = field_4738[var1];
    }
    if (var1 === 0) {
        return;
    }
    field_4724 = var1;
    if (field_4725[var1] === undefined) {
        field_4739++;
    }
    field_4725[var1] = true;
    field_4730[field_4732] = {
        keyCode: var1,
        timeStamp: Date.now()
    };
    field_4732++;
    if (field_4732 >= field_4730.length) {
        field_4732 = 0;
    }
    if (field_4732 === field_4731) {
        field_4731++;
        if (field_4731 >= field_4730.length) {
            field_4731 = 0;
        }
    }
    if (arg0.keyCode >= 33 && arg0.keyCode <= 40) {
        method_4282(arg0);
    }
    if (arg0.keyCode === 46 || arg0.keyCode === 8 || arg0.keyCode === 9 || arg0.keyCode === 27) {
        method_4282(arg0);
    }
    if (arg0.keyCode >= 112 && arg0.keyCode <= 123) {
        method_4282(arg0);
    }
    if (arg0.keyCode === 190) {
        method_4282({ charCode: 46 });
    }
};

// 822 obf: bootstrap.blq.c
method_4281 = (arg0) => {
    if (arg0.keyCode === 16) {
        field_4726 = false;
    } else if (arg0.keyCode === 17) {
        field_4728 = false;
    } else if (arg0.keyCode === 18) {
        field_4727 = false;
    } else if (arg0.keyCode === 32) {
        field_4729 = false;
    }

    let var1 = arg0.keyCode;
    if (field_4736) {
        var1 = field_4738[var1];
    }
    if (var1 === 0) {
        return;
    }
    if (field_4725[var1] !== undefined) {
        field_4739--;
    }
    field_4725[var1] = undefined;
};

// 822 obf: bootstrap.blq.t
method_4282 = (arg0): void => {
    field_4733[field_4735] = {
        keyCode: field_4724,
        keyChar: arg0.charCode,
        shiftKey: field_4726,
        ctrlKey: field_4728,
        altKey: field_4727,
        timeStamp: Date.now()
    };
    field_4735++;
    if (field_4735 >= field_4733.length) {
        field_4735 = 0;
    }
    if (field_4735 === field_4734) {
        field_4734++;
        if (field_4734 >= field_4733.length) {
            field_4734 = 0;
        }
    }
};

// 822 obf: bootstrap.blq.n
method_4283 = (arg0?: unknown): void => {
    field_4726 = false;
    field_4727 = false;
    field_4728 = false;
    field_4725 = new Array<boolean | undefined>(512);
    field_4739 = 0;
    field_4731 = field_4732 = 0;
    field_4734 = field_4735 = 0;
};
