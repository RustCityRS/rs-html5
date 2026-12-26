import { Language } from '../../../constants/Language';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 789 obf: bootstrap.kh.h
let method_4724: (
    arg0: number,
    arg1: {
        // 789 obf: bootstrap.id
        id: number;
    },
    arg2: boolean
) => string;
// 789 obf: bootstrap.kh.n
let method_4725: (
    arg0: number,
    arg1?: {
        // 789 obf: bootstrap.id
        id: number;
    }
) => string;
// 789 obf: bootstrap.kh.v
let method_4726: (arg0: number) => void;
// 789 obf: bootstrap.kh.m
let method_4727: (arg0: number) => number;
// 789 obf: bootstrap.kh.s
let method_4728: (arg0: number, arg1: number) => string;

// 789 obf: bootstrap.kh.q
const field_6006 = [
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']
];
// 789 obf: bootstrap.kh.x
const field_6007 = [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    ['jan', 'fév', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'],
    ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
];
// 789 obf: bootstrap.kh.c
const field_6008 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// 789 obf: bootstrap.kh.i
const field_6009 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// 789 obf: bootstrap.kh.f
const field_6010 = 1e3;
// 789 obf: bootstrap.kh.b
const field_6011 = 6e4;
// 789 obf: bootstrap.kh.y
const field_6012 = 36e5;
// 789 obf: bootstrap.kh.e
const field_6013 = 864e5;
// 789 obf: bootstrap.kh.a
const field_6014 = 6048e5;
// 789 obf: bootstrap.kh.g
const field_6015 = new Date();

// 789 obf: bootstrap.kh.t
const method_4729 = (
    arg0: number,
    arg1: {
        // 789 obf: bootstrap.id
        id: number;
    }
): string => {
    return method_4730(arg0 + 11745, arg1);
};

// 789 obf: bootstrap.kh.r
const method_4730 = (
    arg0: number,
    arg1: {
        // 789 obf: bootstrap.id
        id: number;
    }
): string => TimeFormatter.method_3136(arg0 * 6e4 * 60 * 24, arg1);

// 789 obf: bootstrap.kh.h
method_4724 = (arg0: number, arg1, arg2: boolean): string => {
    method_4726(arg0);
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;
    let var5: number;
    if (arg2) {
        var1 = field_6015.getUTCDate();
        var2 = field_6015.getUTCMonth() + 1;
        var3 = field_6015.getUTCFullYear();
        var4 = field_6015.getUTCHours();
        var5 = field_6015.getUTCMinutes();
    } else {
        var1 = field_6015.getDate();
        var2 = field_6015.getMonth() + 1;
        var3 = field_6015.getFullYear();
        var4 = field_6015.getHours();
        var5 = field_6015.getMinutes();
    }
    return (
        method_4728(var1, 2) +
        '/' +
        method_4728(var2, 2) +
        '/' +
        method_4728(var3 % 100, 2) +
        ' ' +
        method_4728(var4, 2) +
        ':' +
        method_4728(var5, 2)
    );
};

// 789 obf: bootstrap.kh.n
method_4725 = (arg0: number, arg1?): string => {
    method_4726(arg0);
    const var1 = field_6015.getDate();
    const var2 = field_6015.getMonth() + 1;
    const var3 = field_6015.getFullYear();
    return method_4728(var1, 2) + '/' + method_4728(var2, 2) + '/' + method_4728(var3 % 100, 2);
};

// 789 obf: bootstrap.kh.k
// 789 obf: bootstrap.kh
export class TimeFormatter {
    // 789 obf: bootstrap.kh.z
    static #method_4732(arg0: number): string {
        method_4726(arg0);
        const var1 = field_6015.getDate();
        const var2 = field_6015.getMonth();
        const var3 = field_6015.getFullYear();
        const var4 = field_6015.getHours();
        const var5 = field_6015.getMinutes();
        const var6 = field_6015.getSeconds();
        return (
            var3 +
            '-' +
            method_4728(var2, 2) +
            '-' +
            method_4728(var1, 2) +
            '_' +
            method_4728(var4, 2) +
            '-' +
            method_4728(var5, 2) +
            '-' +
            method_4728(var6, 2)
        );
    }

    private constructor() {}

    // 789 obf: bootstrap.kh._uhm
    static method_3136(
        arg0: number,
        arg1: {
            // 789 obf: bootstrap.id
            id: number;
        }
    ): string {
        method_4726(arg0);
        const var1 = field_6015.getDate();
        const var2 = field_6015.getMonth();
        const var3 = field_6015.getFullYear();
        if ((Language.getByID as ((arg0: typeof arg1) => { code: string; field_1168: {}; field_1177: { id: number; field_1168: {} }; id: number; countryCode: string } | null) & typeof Language.getByID)(arg1) === Language.field_1180) {
            return method_4725(arg0, arg1);
        }
        return method_4728(var1, 2) + '-' + field_6007[arg1.id][var2] + '-' + var3;
    }

    // 789 obf: bootstrap.kh._uho
    // 789 obf: bootstrap.kh.u
    static method_3137(
        arg0: number,
        arg1: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg2: boolean
    ): string {
        method_4726(arg0);
        let var1: number;
        let var2: number;
        let var3: number;
        let var4: number;
        let var5: number;
        if (arg2) {
            var1 = field_6015.getUTCDate();
            var2 = field_6015.getUTCMonth();
            var3 = field_6015.getUTCFullYear();
            var4 = field_6015.getUTCHours();
            var5 = field_6015.getUTCMinutes();
        } else {
            var1 = field_6015.getDate();
            var2 = field_6015.getMonth();
            var3 = field_6015.getFullYear();
            var4 = field_6015.getHours();
            var5 = field_6015.getMinutes();
        }
        if ((Language.getByID as ((arg0: typeof arg1) => { code: string; field_1168: {}; field_1177: { id: number; field_1168: {} }; id: number; countryCode: string } | null) & typeof Language.getByID)(arg1) === Language.field_1180) {
            return method_4724(arg0, arg1, arg2);
        }
        return (
            method_4728(var1, 2) + '-' + field_6007[arg1.id][var2] + '-' + var3 + ' ' + method_4728(var4, 2) + ':' + method_4728(var5, 2)
        );
    }

    // 789 obf: bootstrap.kh._uhq
    static method_3138(arg0: number): string {
        method_4726(arg0);
        const var1 = field_6015.getHours();
        const var2 = field_6015.getMinutes();
        const var3 = field_6015.getSeconds();
        return method_4728(var1, 2) + ':' + method_4728(var2, 2) + ':' + method_4728(var3, 2);
    }

    // 789 obf: bootstrap.kh._uhr
    static method_3139: (arg0: number) => number = (): number => {
        return Math.floor(SystemTimer.method_3129() / 864e5 - 11745);
    };

    // 789 obf: bootstrap.kh._uht
    static method_3140: (arg0: number) => unknown[];

    // 789 obf: bootstrap.kh._uhv
    static method_3141: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown;

    // 789 obf: bootstrap.kh._uhx
    static method_3142: (arg0: number) => number;

    // 789 obf: bootstrap.kh._uhy
    static method_3143: (arg0: number) => unknown;
}

// 789 obf: bootstrap.kh._uhr
TimeFormatter.method_3139 = (arg0: number): number => Math.floor(arg0 / 864e5 - 11745);

// 789 obf: bootstrap.kh.d
const method_4733 = (arg0: number): boolean => {
    if (arg0 < 0) {
        return (arg0 + 1) % 4 === 0;
    }
    if (arg0 < 1582) {
        return arg0 % 4 === 0;
    }
    if (arg0 % 4 != 0) {
        return false;
    }
    if (arg0 % 100 != 0) {
        return true;
    }
    if (arg0 % 400 != 0) {
        return false;
    }
    return true;
};

// 789 obf: bootstrap.kh.v
method_4726 = (arg0: number): void => {
    field_6015.setTime(arg0);
};

// 789 obf: bootstrap.kh._uht
TimeFormatter.method_3140 = (arg0: number) => {
    const var1 = new Array<unknown>(3);
    method_4726(method_4727(arg0));
    var1[0] = field_6015.getDate();
    var1[1] = field_6015.getMonth();
    var1[2] = field_6015.getFullYear();
    return var1;
};

// 789 obf: bootstrap.kh._uhv
TimeFormatter.method_3141 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => {
    field_6015.setFullYear(arg5);
    field_6015.setMonth(arg4);
    field_6015.setDate(arg3);
    field_6015.setHours(arg2);
    field_6015.setMinutes(arg1);
    field_6015.setSeconds(arg0);
    return field_6015.getTime();
};

// 789 obf: bootstrap.kh.m
method_4727 = (arg0: number): number => (arg0 + 11745) * 864e5;
// 789 obf: bootstrap.kh._uhx
TimeFormatter.method_3142 = method_4727;

// 789 obf: bootstrap.kh.j
const method_4734 = (arg0: number) => {
    method_4726(arg0);
    return field_6015.getFullYear();
};
// 789 obf: bootstrap.kh._uhy
TimeFormatter.method_3143 = method_4734;

// 789 obf: bootstrap.kh.s
method_4728 = (arg0: number, arg1: number): string => {
    let var1 = arg0.toString();
    let var2 = arg1 - var1.length;
    while (var2 > 0) {
        var1 = '0' + var1;
        var2--;
    }
    return var1;
};
