import { Language } from '../../../constants/Language';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 858 obf: bootstrap.lz.g
let method_3879: (
    arg0: number,
    arg1: {
        // 858 obf: bootstrap.id
        id: number;
    },
    arg2: boolean
) => string;
// 858 obf: bootstrap.lz.k
let method_3880: (
    arg0: number,
    arg1?: {
        // 858 obf: bootstrap.id
        id: number;
    }
) => string;
// 858 obf: bootstrap.lz.y
let method_3881: (arg0: number) => void;
// 858 obf: bootstrap.lz.e
let method_3882: (arg0: number) => number;
// 858 obf: bootstrap.lz.u
let method_3883: (arg0: number, arg1: number) => string;

// 858 obf: bootstrap.lz.q
const field_4526 = [
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
];
// 858 obf: bootstrap.lz.z
const field_4527 = [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    ['jan', 'fév', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'],
    ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
];
// 858 obf: bootstrap.lz.a
const field_4528 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// 858 obf: bootstrap.lz.h
const field_4529 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// 858 obf: bootstrap.lz.v
const field_4530 = 1e3;

// 858 obf: bootstrap.lz.s
const field_4531 = 6e4;

// 858 obf: bootstrap.lz.r
const field_4532 = 36e5;

// 858 obf: bootstrap.lz.o
const field_4533 = 864e5;

// 858 obf: bootstrap.lz.n
const field_4534 = 6048e5;

// 858 obf: bootstrap.lz.c
const field_4535 = new Date();

// 858 obf: bootstrap.lz.x
const method_3884 = (
    arg0: number,
    arg1: {
        // 858 obf: bootstrap.id
        id: number;
    }
): string => {
    return method_3885(arg0 + 11745, arg1);
};

// 858 obf: bootstrap.lz.t
const method_3885 = (
    arg0: number,
    arg1: {
        // 858 obf: bootstrap.id
        id: number;
    }
): string => TimeFormatter.method_2529(arg0 * 6e4 * 60 * 24, arg1);

// 858 obf: bootstrap.lz.g
method_3879 = (arg0: number, arg1, arg2: boolean): string => {
    method_3881(arg0);
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;
    let var5: number;
    if (arg2) {
        var1 = field_4535.getUTCDate();
        var2 = field_4535.getUTCMonth() + 1;
        var3 = field_4535.getUTCFullYear();
        var4 = field_4535.getUTCHours();
        var5 = field_4535.getUTCMinutes();
    } else {
        var1 = field_4535.getDate();
        var2 = field_4535.getMonth() + 1;
        var3 = field_4535.getFullYear();
        var4 = field_4535.getHours();
        var5 = field_4535.getMinutes();
    }
    return (
        method_3883(var1, 2) +
        '/' +
        method_3883(var2, 2) +
        '/' +
        method_3883(var3 % 100, 2) +
        ' ' +
        method_3883(var4, 2) +
        ':' +
        method_3883(var5, 2)
    );
};

// 858 obf: bootstrap.lz.k
method_3880 = (arg0: number, arg1?): string => {
    method_3881(arg0);
    const var1 = field_4535.getDate();
    const var2 = field_4535.getMonth() + 1;
    const var3 = field_4535.getFullYear();
    return method_3883(var1, 2) + '/' + method_3883(var2, 2) + '/' + method_3883(var3 % 100, 2);
};

// 858 obf: bootstrap.lz.j
// 858 obf: bootstrap.lz
export class TimeFormatter {
    // 858 obf: bootstrap.lz.A
    static #method_3887(arg0: number): string {
        method_3881(arg0);
        const var1 = field_4535.getDate();
        const var2 = field_4535.getMonth();
        const var3 = field_4535.getFullYear();
        const var4 = field_4535.getHours();
        const var5 = field_4535.getMinutes();
        const var6 = field_4535.getSeconds();
        return (
            var3 +
            '-' +
            method_3883(var2, 2) +
            '-' +
            method_3883(var1, 2) +
            '_' +
            method_3883(var4, 2) +
            '-' +
            method_3883(var5, 2) +
            '-' +
            method_3883(var6, 2)
        );
    }

    private constructor() {}

    // 858 obf: bootstrap.lz._vij
    static readonly field_2109: number = field_4530;

    // 858 obf: bootstrap.lz._vik
    static readonly field_2110: number = field_4531;

    // 858 obf: bootstrap.lz._vil
    static readonly field_2111: number = field_4532;

    // 858 obf: bootstrap.lz._vim
    static readonly field_2112: number = field_4533;

    // 858 obf: bootstrap.lz._vio
    static readonly field_2113: number = field_4534;

    // 858 obf: bootstrap.lz._vip
    static method_2529(
        arg0: number,
        arg1: {
            // 858 obf: bootstrap.id
            id: number;
        }
    ): string {
        method_3881(arg0);
        const var1 = field_4535.getDate();
        const var2 = field_4535.getMonth();
        const var3 = field_4535.getFullYear();
        if ((Language.getByID as ((arg0: typeof arg1) => { code: string; debugname: {}; field_938: { id: number; debugname: {} }; id: number; countryCode: string } | null) & typeof Language.getByID)(arg1) === Language.PT) {
            return method_3880(arg0, arg1);
        }
        return method_3883(var1, 2) + '-' + field_4527[arg1.id][var2] + '-' + var3;
    }

    // 858 obf: bootstrap.lz._viq
    // 858 obf: bootstrap.lz.m
    static method_2530(
        arg0: number,
        arg1: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg2: boolean
    ): string {
        method_3881(arg0);
        let var1: number;
        let var2: number;
        let var3: number;
        let var4: number;
        let var5: number;
        if (arg2) {
            var1 = field_4535.getUTCDate();
            var2 = field_4535.getUTCMonth();
            var3 = field_4535.getUTCFullYear();
            var4 = field_4535.getUTCHours();
            var5 = field_4535.getUTCMinutes();
        } else {
            var1 = field_4535.getDate();
            var2 = field_4535.getMonth();
            var3 = field_4535.getFullYear();
            var4 = field_4535.getHours();
            var5 = field_4535.getMinutes();
        }
        if ((Language.getByID as ((arg0: typeof arg1) => { code: string; debugname: {}; field_938: { id: number; debugname: {} }; id: number; countryCode: string } | null) & typeof Language.getByID)(arg1) === Language.PT) {
            return method_3879(arg0, arg1, arg2);
        }
        return (
            method_3883(var1, 2) + '-' + field_4527[arg1.id][var2] + '-' + var3 + ' ' + method_3883(var4, 2) + ':' + method_3883(var5, 2)
        );
    }

    // 858 obf: bootstrap.lz._vir
    static method_2531(arg0: number): string {
        method_3881(arg0);
        const var1 = field_4535.getHours();
        const var2 = field_4535.getMinutes();
        const var3 = field_4535.getSeconds();
        return method_3883(var1, 2) + ':' + method_3883(var2, 2) + ':' + method_3883(var3, 2);
    }

    // 858 obf: bootstrap.lz._vis
    static method_2532: (arg0: number) => number = (): number => {
        return Math.floor(SystemTimer.method_1639() / 864e5 - 11745);
    };

    // 858 obf: bootstrap.lz._viu
    static method_2533: (arg0: number) => unknown[];

    // 858 obf: bootstrap.lz._viv
    static method_2534: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown;

    // 858 obf: bootstrap.lz._vix
    static method_2535: (arg0: number) => number;

    // 858 obf: bootstrap.lz._viz
    static method_2536: (arg0: number) => unknown;
}

// 858 obf: bootstrap.lz._vis
TimeFormatter.method_2532 = (arg0: number): number => Math.floor(arg0 / 864e5 - 11745);

// 858 obf: bootstrap.lz.b
const method_3888 = (arg0: number): boolean => {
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

// 858 obf: bootstrap.lz.y
method_3881 = (arg0: number): void => {
    field_4535.setTime(arg0);
};

// 858 obf: bootstrap.lz._viu
TimeFormatter.method_2533 = (arg0: number) => {
    const var1 = new Array<unknown>(3);
    method_3881(method_3882(arg0));
    var1[0] = field_4535.getDate();
    var1[1] = field_4535.getMonth();
    var1[2] = field_4535.getFullYear();
    return var1;
};

// 858 obf: bootstrap.lz._viv
TimeFormatter.method_2534 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => {
    field_4535.setFullYear(arg5);
    field_4535.setMonth(arg4);
    field_4535.setDate(arg3);
    field_4535.setHours(arg2);
    field_4535.setMinutes(arg1);
    field_4535.setSeconds(arg0);
    return field_4535.getTime();
};

// 858 obf: bootstrap.lz.e
method_3882 = (arg0: number): number => (arg0 + 11745) * 864e5;
// 858 obf: bootstrap.lz._vix
TimeFormatter.method_2535 = method_3882;

// 858 obf: bootstrap.lz.d
const method_3889 = (arg0: number) => {
    method_3881(arg0);
    return field_4535.getFullYear();
};
// 858 obf: bootstrap.lz._viz
TimeFormatter.method_2536 = method_3889;

// 858 obf: bootstrap.lz.u
method_3883 = (arg0: number, arg1: number): string => {
    let var1 = arg0.toString();
    let var2 = arg1 - var1.length;
    while (var2 > 0) {
        var1 = '0' + var1;
        var2--;
    }
    return var1;
};
