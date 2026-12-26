import { Language } from '../../../constants/Language';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 780 obf: bootstrap.bzi.k
let method_4778: (
    arg0: number,
    arg1: {
        // 780 obf: bootstrap.id
        id: number;
    },
    arg2: boolean
) => string;
// 780 obf: bootstrap.bzi.o
let method_4779: (
    arg0: number,
    arg1?: {
        // 780 obf: bootstrap.id
        id: number;
    }
) => string;
// 780 obf: bootstrap.bzi.t
let method_4780: (arg0: number) => void;
// 780 obf: bootstrap.bzi.a
let method_4781: (arg0: number) => number;
// 780 obf: bootstrap.bzi.r
let method_4782: (arg0: number, arg1: number) => string;

// 780 obf: bootstrap.bzi.p
const field_6266 = [
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']
];
// 780 obf: bootstrap.bzi.u
const field_6267 = [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    ['jan', 'fév', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'],
    ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
];
// 780 obf: bootstrap.bzi.e
const field_6268 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// 780 obf: bootstrap.bzi.m
const field_6269 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// 780 obf: bootstrap.bzi.i
const field_6270 = 1e3;
// 780 obf: bootstrap.bzi.d
const field_6271 = 6e4;
// 780 obf: bootstrap.bzi.v
const field_6272 = 36e5;
// 780 obf: bootstrap.bzi.h
const field_6273 = 864e5;
// 780 obf: bootstrap.bzi.c
const field_6274 = 6048e5;
// 780 obf: bootstrap.bzi.j
const field_6275 = new Date();

// 780 obf: bootstrap.bzi.s
const method_4783 = (
    arg0: number,
    arg1: {
        // 780 obf: bootstrap.id
        id: number;
    }
): string => {
    return method_4784(arg0 + 11745, arg1);
};

// 780 obf: bootstrap.bzi.q
const method_4784 = (
    arg0: number,
    arg1: {
        // 780 obf: bootstrap.id
        id: number;
    }
): string => TimeFormatter.method_3563(arg0 * 6e4 * 60 * 24, arg1);

// 780 obf: bootstrap.bzi.k
method_4778 = (arg0: number, arg1, arg2: boolean): string => {
    method_4780(arg0);
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;
    let var5: number;
    if (arg2) {
        var1 = field_6275.getUTCDate();
        var2 = field_6275.getUTCMonth() + 1;
        var3 = field_6275.getUTCFullYear();
        var4 = field_6275.getUTCHours();
        var5 = field_6275.getUTCMinutes();
    } else {
        var1 = field_6275.getDate();
        var2 = field_6275.getMonth() + 1;
        var3 = field_6275.getFullYear();
        var4 = field_6275.getHours();
        var5 = field_6275.getMinutes();
    }
    return (
        method_4782(var1, 2) +
        '/' +
        method_4782(var2, 2) +
        '/' +
        method_4782(var3 % 100, 2) +
        ' ' +
        method_4782(var4, 2) +
        ':' +
        method_4782(var5, 2)
    );
};

// 780 obf: bootstrap.bzi.o
method_4779 = (arg0: number, arg1?): string => {
    method_4780(arg0);
    const var1 = field_6275.getDate();
    const var2 = field_6275.getMonth() + 1;
    const var3 = field_6275.getFullYear();
    return method_4782(var1, 2) + '/' + method_4782(var2, 2) + '/' + method_4782(var3 % 100, 2);
};

// 780 obf: bootstrap.bzi.n
// 780 obf: bootstrap.bzi
export class TimeFormatter {
    // 780 obf: bootstrap.bzi.x
    static #method_4786(arg0: number): string {
        method_4780(arg0);
        const var1 = field_6275.getDate();
        const var2 = field_6275.getMonth();
        const var3 = field_6275.getFullYear();
        const var4 = field_6275.getHours();
        const var5 = field_6275.getMinutes();
        const var6 = field_6275.getSeconds();
        return (
            var3 +
            '-' +
            method_4782(var2, 2) +
            '-' +
            method_4782(var1, 2) +
            '_' +
            method_4782(var4, 2) +
            '-' +
            method_4782(var5, 2) +
            '-' +
            method_4782(var6, 2)
        );
    }

    private constructor() {}

    // 780 obf: bootstrap.bzi._tvj
    static method_3563(
        arg0: number,
        arg1: {
            // 780 obf: bootstrap.id
            id: number;
        }
    ): string {
        method_4780(arg0);
        const var1 = field_6275.getDate();
        const var2 = field_6275.getMonth();
        const var3 = field_6275.getFullYear();
        if ((Language.getByID as ((arg0: typeof arg1) => { field_558: string; field_549: {}; field_559: { id: number; field_549: {} }; id: number; countryCode: string; } | null) & typeof Language.getByID)(arg1) === Language.field_562) {
            return method_4779(arg0, arg1);
        }
        return method_4782(var1, 2) + '-' + field_6267[arg1.id][var2] + '-' + var3;
    }

    // 780 obf: bootstrap.bzi._tvk
    // 780 obf: bootstrap.bzi.f
    static method_3564(
        arg0: number,
        arg1: {
            // 780 obf: bootstrap.id
            id: number;
        },
        arg2: boolean
    ): string {
        method_4780(arg0);
        let var1: number;
        let var2: number;
        let var3: number;
        let var4: number;
        let var5: number;
        if (arg2) {
            var1 = field_6275.getUTCDate();
            var2 = field_6275.getUTCMonth();
            var3 = field_6275.getUTCFullYear();
            var4 = field_6275.getUTCHours();
            var5 = field_6275.getUTCMinutes();
        } else {
            var1 = field_6275.getDate();
            var2 = field_6275.getMonth();
            var3 = field_6275.getFullYear();
            var4 = field_6275.getHours();
            var5 = field_6275.getMinutes();
        }
        if ((Language.getByID as ((arg0: typeof arg1) => { field_558: string; field_549: {}; field_559: { id: number; field_549: {} }; id: number; countryCode: string; } | null) & typeof Language.getByID)(arg1) === Language.field_562) {
            return method_4778(arg0, arg1, arg2);
        }
        return (
            method_4782(var1, 2) + '-' + field_6267[arg1.id][var2] + '-' + var3 + ' ' + method_4782(var4, 2) + ':' + method_4782(var5, 2)
        );
    }

    // 780 obf: bootstrap.bzi._tvm
    static method_3565(arg0: number): string {
        method_4780(arg0);
        const var1 = field_6275.getHours();
        const var2 = field_6275.getMinutes();
        const var3 = field_6275.getSeconds();
        return method_4782(var1, 2) + ':' + method_4782(var2, 2) + ':' + method_4782(var3, 2);
    }

    // 780 obf: bootstrap.bzi._tvo
    static method_3566: (arg0: number) => number = (): number => {
        return Math.floor(SystemTimer.method_1552() / 864e5 - 11745);
    };

    // 780 obf: bootstrap.bzi._tvq
    static method_3567: (arg0: number) => unknown[];

    // 780 obf: bootstrap.bzi._tvr
    static method_3568: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown;

    // 780 obf: bootstrap.bzi._tvt
    static method_3569: (arg0: number) => number;

    // 780 obf: bootstrap.bzi._tvu
    static method_3570: (arg0: number) => unknown;
}

// 780 obf: bootstrap.bzi._tvo
TimeFormatter.method_3566 = (arg0: number): number => Math.floor(arg0 / 864e5 - 11745);

// 780 obf: bootstrap.bzi.g
const method_4787 = (arg0: number): boolean => {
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

// 780 obf: bootstrap.bzi.t
method_4780 = (arg0: number): void => {
    field_6275.setTime(arg0);
};

// 780 obf: bootstrap.bzi._tvq
TimeFormatter.method_3567 = (arg0: number) => {
    const var1 = new Array<unknown>(3);
    method_4780(method_4781(arg0));
    var1[0] = field_6275.getDate();
    var1[1] = field_6275.getMonth();
    var1[2] = field_6275.getFullYear();
    return var1;
};

// 780 obf: bootstrap.bzi._tvr
TimeFormatter.method_3568 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => {
    field_6275.setFullYear(arg5);
    field_6275.setMonth(arg4);
    field_6275.setDate(arg3);
    field_6275.setHours(arg2);
    field_6275.setMinutes(arg1);
    field_6275.setSeconds(arg0);
    return field_6275.getTime();
};

// 780 obf: bootstrap.bzi.a
method_4781 = (arg0: number): number => (arg0 + 11745) * 864e5;
// 780 obf: bootstrap.bzi._tvt
TimeFormatter.method_3569 = method_4781;

// 780 obf: bootstrap.bzi.y
const method_4788 = (arg0: number) => {
    method_4780(arg0);
    return field_6275.getFullYear();
};
// 780 obf: bootstrap.bzi._tvu
TimeFormatter.method_3570 = method_4788;

// 780 obf: bootstrap.bzi.r
method_4782 = (arg0: number, arg1: number): string => {
    let var1 = arg0.toString();
    let var2 = arg1 - var1.length;
    while (var2 > 0) {
        var1 = '0' + var1;
        var2--;
    }
    return var1;
};
