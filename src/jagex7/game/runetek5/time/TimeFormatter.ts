import { Language } from '../../../constants/Language';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 855 obf: bootstrap.tn.k
let method_5024: (
    arg0: number,
    arg1: {
        // 855 obf: bootstrap.id
        id: number;
    },
    arg2: boolean
) => string;
// 855 obf: bootstrap.tn.o
let method_5025: (
    arg0: number,
    arg1?: {
        // 855 obf: bootstrap.id
        id: number;
    }
) => string;
// 855 obf: bootstrap.tn.y
let method_5026: (arg0: number) => void;
// 855 obf: bootstrap.tn.r
let method_5027: (arg0: number) => number;
// 855 obf: bootstrap.tn.u
let method_5028: (arg0: number, arg1: number) => string;

// 855 obf: bootstrap.tn.s
const field_6391 = [
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
];
// 855 obf: bootstrap.tn.z
const field_6392 = [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    ['jan', 'fév', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'],
    ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
];
// 855 obf: bootstrap.tn.e
const field_6393 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// 855 obf: bootstrap.tn.m
const field_6394 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// 855 obf: bootstrap.tn.h
const field_6395 = 1e3;

// 855 obf: bootstrap.tn.g
const field_6396 = 6e4;

// 855 obf: bootstrap.tn.d
const field_6397 = 36e5;

// 855 obf: bootstrap.tn.c
const field_6398 = 864e5;

// 855 obf: bootstrap.tn.b
const field_6399 = 6048e5;

// 855 obf: bootstrap.tn.j
const field_6400 = new Date();

// 855 obf: bootstrap.tn.v
const method_5029 = (
    arg0: number,
    arg1: {
        // 855 obf: bootstrap.id
        id: number;
    }
): string => {
    return method_5030(arg0 + 11745, arg1);
};

// 855 obf: bootstrap.tn.t
const method_5030 = (
    arg0: number,
    arg1: {
        // 855 obf: bootstrap.id
        id: number;
    }
): string => TimeFormatter.method_3691(arg0 * 6e4 * 60 * 24, arg1);

// 855 obf: bootstrap.tn.k
method_5024 = (arg0: number, arg1, arg2: boolean): string => {
    method_5026(arg0);
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;
    let var5: number;
    if (arg2) {
        var1 = field_6400.getUTCDate();
        var2 = field_6400.getUTCMonth() + 1;
        var3 = field_6400.getUTCFullYear();
        var4 = field_6400.getUTCHours();
        var5 = field_6400.getUTCMinutes();
    } else {
        var1 = field_6400.getDate();
        var2 = field_6400.getMonth() + 1;
        var3 = field_6400.getFullYear();
        var4 = field_6400.getHours();
        var5 = field_6400.getMinutes();
    }
    return (
        method_5028(var1, 2) +
        '/' +
        method_5028(var2, 2) +
        '/' +
        method_5028(var3 % 100, 2) +
        ' ' +
        method_5028(var4, 2) +
        ':' +
        method_5028(var5, 2)
    );
};

// 855 obf: bootstrap.tn.o
method_5025 = (arg0: number, arg1?): string => {
    method_5026(arg0);
    const var1 = field_6400.getDate();
    const var2 = field_6400.getMonth() + 1;
    const var3 = field_6400.getFullYear();
    return method_5028(var1, 2) + '/' + method_5028(var2, 2) + '/' + method_5028(var3 % 100, 2);
};

// 855 obf: bootstrap.tn.n
// 855 obf: bootstrap.tn
export class TimeFormatter {
    // 855 obf: bootstrap.tn.A
    static #method_5032(arg0: number): string {
        method_5026(arg0);
        const var1 = field_6400.getDate();
        const var2 = field_6400.getMonth();
        const var3 = field_6400.getFullYear();
        const var4 = field_6400.getHours();
        const var5 = field_6400.getMinutes();
        const var6 = field_6400.getSeconds();
        return (
            var3 +
            '-' +
            method_5028(var2, 2) +
            '-' +
            method_5028(var1, 2) +
            '_' +
            method_5028(var4, 2) +
            '-' +
            method_5028(var5, 2) +
            '-' +
            method_5028(var6, 2)
        );
    }

    private constructor() {}

    // 855 obf: bootstrap.tn._vjn
    static readonly field_3755: number = field_6395;

    // 855 obf: bootstrap.tn._vjo
    static readonly field_3756: number = field_6396;

    // 855 obf: bootstrap.tn._vjp
    static readonly field_3757: number = field_6397;

    // 855 obf: bootstrap.tn._vjq
    static readonly field_3758: number = field_6398;

    // 855 obf: bootstrap.tn._vjs
    static readonly field_3759: number = field_6399;

    // 855 obf: bootstrap.tn._vjt
    static method_3691(
        arg0: number,
        arg1: {
            // 855 obf: bootstrap.id
            id: number;
        }
    ): string {
        method_5026(arg0);
        const var1 = field_6400.getDate();
        const var2 = field_6400.getMonth();
        const var3 = field_6400.getFullYear();
        if ((Language.getByID as ((arg0: typeof arg1) => { code: string; field_1116: {}; field_598: { id: number; field_1116: {} }; id: number; countryCode: string } | null) & typeof Language.getByID)(arg1) === Language.field_1127) {
            return method_5025(arg0, arg1);
        }
        return method_5028(var1, 2) + '-' + field_6392[arg1.id][var2] + '-' + var3;
    }

    // 855 obf: bootstrap.tn._vju
    // 855 obf: bootstrap.tn.a
    static method_3692(
        arg0: number,
        arg1: {
            // 855 obf: bootstrap.id
            id: number;
        },
        arg2: boolean
    ): string {
        method_5026(arg0);
        let var1: number;
        let var2: number;
        let var3: number;
        let var4: number;
        let var5: number;
        if (arg2) {
            var1 = field_6400.getUTCDate();
            var2 = field_6400.getUTCMonth();
            var3 = field_6400.getUTCFullYear();
            var4 = field_6400.getUTCHours();
            var5 = field_6400.getUTCMinutes();
        } else {
            var1 = field_6400.getDate();
            var2 = field_6400.getMonth();
            var3 = field_6400.getFullYear();
            var4 = field_6400.getHours();
            var5 = field_6400.getMinutes();
        }
        if ((Language.getByID as ((arg0: typeof arg1) => { code: string; field_1116: {}; field_598: { id: number; field_1116: {} }; id: number; countryCode: string } | null) & typeof Language.getByID)(arg1) === Language.field_1127) {
            return method_5024(arg0, arg1, arg2);
        }
        return (
            method_5028(var1, 2) + '-' + field_6392[arg1.id][var2] + '-' + var3 + ' ' + method_5028(var4, 2) + ':' + method_5028(var5, 2)
        );
    }

    // 855 obf: bootstrap.tn._vjw
    static method_3693(arg0: number): string {
        method_5026(arg0);
        const var1 = field_6400.getHours();
        const var2 = field_6400.getMinutes();
        const var3 = field_6400.getSeconds();
        return method_5028(var1, 2) + ':' + method_5028(var2, 2) + ':' + method_5028(var3, 2);
    }

    // 855 obf: bootstrap.tn._vjx
    static method_3694: (arg0: number) => number = (): number => {
        return Math.floor(SystemTimer.method_2418() / 864e5 - 11745);
    };

    // 855 obf: bootstrap.tn._vjy
    static method_3695: (arg0: number) => unknown[];

    // 855 obf: bootstrap.tn._vjz
    static method_3696: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown;

    // 855 obf: bootstrap.tn._vkb
    static method_3697: (arg0: number) => number;

    // 855 obf: bootstrap.tn._vkc
    static method_3698: (arg0: number) => unknown;
}

// 855 obf: bootstrap.tn._vjx
TimeFormatter.method_3694 = (arg0: number): number => Math.floor(arg0 / 864e5 - 11745);

// 855 obf: bootstrap.tn.i
const method_5033 = (arg0: number): boolean => {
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

// 855 obf: bootstrap.tn.y
method_5026 = (arg0: number): void => {
    field_6400.setTime(arg0);
};

// 855 obf: bootstrap.tn._vjy
TimeFormatter.method_3695 = (arg0: number) => {
    const var1 = new Array<unknown>(3);
    method_5026(method_5027(arg0));
    var1[0] = field_6400.getDate();
    var1[1] = field_6400.getMonth();
    var1[2] = field_6400.getFullYear();
    return var1;
};

// 855 obf: bootstrap.tn._vjz
TimeFormatter.method_3696 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => {
    field_6400.setFullYear(arg5);
    field_6400.setMonth(arg4);
    field_6400.setDate(arg3);
    field_6400.setHours(arg2);
    field_6400.setMinutes(arg1);
    field_6400.setSeconds(arg0);
    return field_6400.getTime();
};

// 855 obf: bootstrap.tn.r
method_5027 = (arg0: number): number => (arg0 + 11745) * 864e5;
// 855 obf: bootstrap.tn._vkb
TimeFormatter.method_3697 = method_5027;

// 855 obf: bootstrap.tn.q
const method_5034 = (arg0: number) => {
    method_5026(arg0);
    return field_6400.getFullYear();
};
// 855 obf: bootstrap.tn._vkc
TimeFormatter.method_3698 = method_5034;

// 855 obf: bootstrap.tn.u
method_5028 = (arg0: number, arg1: number): string => {
    let var1 = arg0.toString();
    let var2 = arg1 - var1.length;
    while (var2 > 0) {
        var1 = '0' + var1;
        var2--;
    }
    return var1;
};
