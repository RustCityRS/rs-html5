import { Language } from '../../../constants/Language';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 783 obf: bootstrap.blf.m
let method_4665: (
    arg0: number,
    arg1: {
        // 783 obf: bootstrap.id
        id: number;
    },
    arg2: boolean
) => string;
// 783 obf: bootstrap.blf.q
let method_4666: (
    arg0: number,
    arg1?: {
        // 783 obf: bootstrap.id
        id: number;
    }
) => string;
// 783 obf: bootstrap.blf.v
let method_4667: (arg0: number) => void;
// 783 obf: bootstrap.blf.e
let method_4668: (arg0: number) => number;
// 783 obf: bootstrap.blf.t
let method_4669: (arg0: number, arg1: number) => string;

// 783 obf: bootstrap.blf.r
const field_5900 = [
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']
];
// 783 obf: bootstrap.blf.x
const field_5901 = [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    ['jan', 'fév', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'],
    ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
];
// 783 obf: bootstrap.blf.d
const field_5902 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// 783 obf: bootstrap.blf.n
const field_5903 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// 783 obf: bootstrap.blf.j
const field_5904 = 1e3;
// 783 obf: bootstrap.blf.c
const field_5905 = 6e4;
// 783 obf: bootstrap.blf.y
const field_5906 = 36e5;
// 783 obf: bootstrap.blf.i
const field_5907 = 864e5;
// 783 obf: bootstrap.blf.b
const field_5908 = 6048e5;
// 783 obf: bootstrap.blf.k
const field_5909 = new Date();

// 783 obf: bootstrap.blf.u
const method_4670 = (
    arg0: number,
    arg1: {
        // 783 obf: bootstrap.id
        id: number;
    }
): string => {
    return method_4671(arg0 + 11745, arg1);
};

// 783 obf: bootstrap.blf.s
const method_4671 = (
    arg0: number,
    arg1: {
        // 783 obf: bootstrap.id
        id: number;
    }
): string => TimeFormatter.method_3026(arg0 * 6e4 * 60 * 24, arg1);

// 783 obf: bootstrap.blf.m
method_4665 = (arg0: number, arg1, arg2: boolean): string => {
    method_4667(arg0);
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;
    let var5: number;
    if (arg2) {
        var1 = field_5909.getUTCDate();
        var2 = field_5909.getUTCMonth() + 1;
        var3 = field_5909.getUTCFullYear();
        var4 = field_5909.getUTCHours();
        var5 = field_5909.getUTCMinutes();
    } else {
        var1 = field_5909.getDate();
        var2 = field_5909.getMonth() + 1;
        var3 = field_5909.getFullYear();
        var4 = field_5909.getHours();
        var5 = field_5909.getMinutes();
    }
    return (
        method_4669(var1, 2) +
        '/' +
        method_4669(var2, 2) +
        '/' +
        method_4669(var3 % 100, 2) +
        ' ' +
        method_4669(var4, 2) +
        ':' +
        method_4669(var5, 2)
    );
};

// 783 obf: bootstrap.blf.q
method_4666 = (arg0: number, arg1?): string => {
    method_4667(arg0);
    const var1 = field_5909.getDate();
    const var2 = field_5909.getMonth() + 1;
    const var3 = field_5909.getFullYear();
    return method_4669(var1, 2) + '/' + method_4669(var2, 2) + '/' + method_4669(var3 % 100, 2);
};

// 783 obf: bootstrap.blf.o
// 783 obf: bootstrap.blf
export class TimeFormatter {
    // 783 obf: bootstrap.blf.z
    static #method_4673(arg0: number): string {
        method_4667(arg0);
        const var1 = field_5909.getDate();
        const var2 = field_5909.getMonth();
        const var3 = field_5909.getFullYear();
        const var4 = field_5909.getHours();
        const var5 = field_5909.getMinutes();
        const var6 = field_5909.getSeconds();
        return (
            var3 +
            '-' +
            method_4669(var2, 2) +
            '-' +
            method_4669(var1, 2) +
            '_' +
            method_4669(var4, 2) +
            '-' +
            method_4669(var5, 2) +
            '-' +
            method_4669(var6, 2)
        );
    }

    private constructor() {}

    // 783 obf: bootstrap.blf._tws
    static method_3026(
        arg0: number,
        arg1: {
            // 783 obf: bootstrap.id
            id: number;
        }
    ): string {
        method_4667(arg0);
        const var1 = field_5909.getDate();
        const var2 = field_5909.getMonth();
        const var3 = field_5909.getFullYear();
        if ((Language.getByID as ((arg0: typeof arg1) => { field_558: string; field_172: {}; field_559: { id: number; field_172: {} }; id: number; countryCode: string; } | null) & typeof Language.getByID)(arg1) === Language.field_562) {
            return method_4666(arg0, arg1);
        }
        return method_4669(var1, 2) + '-' + field_5901[arg1.id][var2] + '-' + var3;
    }

    // 783 obf: bootstrap.blf._twt
    // 783 obf: bootstrap.blf.h
    static method_3027(
        arg0: number,
        arg1: {
            // 783 obf: bootstrap.id
            id: number;
        },
        arg2: boolean
    ): string {
        method_4667(arg0);
        let var1: number;
        let var2: number;
        let var3: number;
        let var4: number;
        let var5: number;
        if (arg2) {
            var1 = field_5909.getUTCDate();
            var2 = field_5909.getUTCMonth();
            var3 = field_5909.getUTCFullYear();
            var4 = field_5909.getUTCHours();
            var5 = field_5909.getUTCMinutes();
        } else {
            var1 = field_5909.getDate();
            var2 = field_5909.getMonth();
            var3 = field_5909.getFullYear();
            var4 = field_5909.getHours();
            var5 = field_5909.getMinutes();
        }
        if ((Language.getByID as ((arg0: typeof arg1) => { field_558: string; field_172: {}; field_559: { id: number; field_172: {} }; id: number; countryCode: string; } | null) & typeof Language.getByID)(arg1) === Language.field_562) {
            return method_4665(arg0, arg1, arg2);
        }
        return (
            method_4669(var1, 2) + '-' + field_5901[arg1.id][var2] + '-' + var3 + ' ' + method_4669(var4, 2) + ':' + method_4669(var5, 2)
        );
    }

    // 783 obf: bootstrap.blf._twu
    static method_3028(arg0: number): string {
        method_4667(arg0);
        const var1 = field_5909.getHours();
        const var2 = field_5909.getMinutes();
        const var3 = field_5909.getSeconds();
        return method_4669(var1, 2) + ':' + method_4669(var2, 2) + ':' + method_4669(var3, 2);
    }

    // 783 obf: bootstrap.blf._twv
    static method_3029: (arg0: number) => number = (): number => {
        return Math.floor(SystemTimer.method_1949() / 864e5 - 11745);
    };

    // 783 obf: bootstrap.blf._tww
    static method_3030: (arg0: number) => unknown[];

    // 783 obf: bootstrap.blf._twx
    static method_3031: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown;

    // 783 obf: bootstrap.blf._twy
    static method_3032: (arg0: number) => number;

    // 783 obf: bootstrap.blf._txa
    static method_3033: (arg0: number) => unknown;
}

// 783 obf: bootstrap.blf._twv
TimeFormatter.method_3029 = (arg0: number): number => Math.floor(arg0 / 864e5 - 11745);

// 783 obf: bootstrap.blf.g
const method_4674 = (arg0: number): boolean => {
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

// 783 obf: bootstrap.blf.v
method_4667 = (arg0: number): void => {
    field_5909.setTime(arg0);
};

// 783 obf: bootstrap.blf._tww
TimeFormatter.method_3030 = (arg0: number) => {
    const var1 = new Array<unknown>(3);
    method_4667(method_4668(arg0));
    var1[0] = field_5909.getDate();
    var1[1] = field_5909.getMonth();
    var1[2] = field_5909.getFullYear();
    return var1;
};

// 783 obf: bootstrap.blf._twx
TimeFormatter.method_3031 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => {
    field_5909.setFullYear(arg5);
    field_5909.setMonth(arg4);
    field_5909.setDate(arg3);
    field_5909.setHours(arg2);
    field_5909.setMinutes(arg1);
    field_5909.setSeconds(arg0);
    return field_5909.getTime();
};

// 783 obf: bootstrap.blf.e
method_4668 = (arg0: number): number => (arg0 + 11745) * 864e5;
// 783 obf: bootstrap.blf._twy
TimeFormatter.method_3032 = method_4668;

// 783 obf: bootstrap.blf.a
const method_4675 = (arg0: number) => {
    method_4667(arg0);
    return field_5909.getFullYear();
};
// 783 obf: bootstrap.blf._txa
TimeFormatter.method_3033 = method_4675;

// 783 obf: bootstrap.blf.t
method_4669 = (arg0: number, arg1: number): string => {
    let var1 = arg0.toString();
    let var2 = arg1 - var1.length;
    while (var2 > 0) {
        var1 = '0' + var1;
        var2--;
    }
    return var1;
};
