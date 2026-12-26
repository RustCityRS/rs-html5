import { Language } from '../../../constants/Language';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 822 obf: bootstrap.bji.k
let method_4711: (
    arg0: number,
    arg1: {
        // 822 obf: bootstrap.id
        id: number;
    },
    arg2: boolean
) => string;
// 822 obf: bootstrap.bji.r
let method_4712: (
    arg0: number,
    arg1?: {
        // 822 obf: bootstrap.id
        id: number;
    }
) => string;
// 822 obf: bootstrap.bji.y
let method_4713: (arg0: number) => void;
// 822 obf: bootstrap.bji.c
let method_4714: (arg0: number) => number;
// 822 obf: bootstrap.bji.v
let method_4715: (arg0: number, arg1: number) => string;

// 822 obf: bootstrap.bji.t
const field_5792 = [
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']
];
// 822 obf: bootstrap.bji.z
const field_5793 = [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    ['jan', 'fév', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'],
    ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
];
// 822 obf: bootstrap.bji.a
const field_5794 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// 822 obf: bootstrap.bji.m
const field_5795 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// 822 obf: bootstrap.bji.s
const field_5796 = 1e3;

// 822 obf: bootstrap.bji.o
const field_5797 = 6e4;

// 822 obf: bootstrap.bji.n
const field_5798 = 36e5;

// 822 obf: bootstrap.bji.j
const field_5799 = 864e5;

// 822 obf: bootstrap.bji.i
const field_5800 = 6048e5;

// 822 obf: bootstrap.bji.h
const field_5801 = new Date();

// 822 obf: bootstrap.bji.x
const method_4716 = (
    arg0: number,
    arg1: {
        // 822 obf: bootstrap.id
        id: number;
    }
): string => {
    return method_4717(arg0 + 11745, arg1);
};

// 822 obf: bootstrap.bji.u
const method_4717 = (
    arg0: number,
    arg1: {
        // 822 obf: bootstrap.id
        id: number;
    }
): string => TimeFormatter.method_2265(arg0 * 6e4 * 60 * 24, arg1);

// 822 obf: bootstrap.bji.k
method_4711 = (arg0: number, arg1, arg2: boolean): string => {
    method_4713(arg0);
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;
    let var5: number;
    if (arg2) {
        var1 = field_5801.getUTCDate();
        var2 = field_5801.getUTCMonth() + 1;
        var3 = field_5801.getUTCFullYear();
        var4 = field_5801.getUTCHours();
        var5 = field_5801.getUTCMinutes();
    } else {
        var1 = field_5801.getDate();
        var2 = field_5801.getMonth() + 1;
        var3 = field_5801.getFullYear();
        var4 = field_5801.getHours();
        var5 = field_5801.getMinutes();
    }
    return (
        method_4715(var1, 2) +
        '/' +
        method_4715(var2, 2) +
        '/' +
        method_4715(var3 % 100, 2) +
        ' ' +
        method_4715(var4, 2) +
        ':' +
        method_4715(var5, 2)
    );
};

// 822 obf: bootstrap.bji.r
method_4712 = (arg0: number, arg1?): string => {
    method_4713(arg0);
    const var1 = field_5801.getDate();
    const var2 = field_5801.getMonth() + 1;
    const var3 = field_5801.getFullYear();
    return method_4715(var1, 2) + '/' + method_4715(var2, 2) + '/' + method_4715(var3 % 100, 2);
};

// 822 obf: bootstrap.bji.q
// 822 obf: bootstrap.bji
export class TimeFormatter {
    // 822 obf: bootstrap.bji.A
    static #method_4719(arg0: number): string {
        method_4713(arg0);
        const var1 = field_5801.getDate();
        const var2 = field_5801.getMonth();
        const var3 = field_5801.getFullYear();
        const var4 = field_5801.getHours();
        const var5 = field_5801.getMinutes();
        const var6 = field_5801.getSeconds();
        return (
            var3 +
            '-' +
            method_4715(var2, 2) +
            '-' +
            method_4715(var1, 2) +
            '_' +
            method_4715(var4, 2) +
            '-' +
            method_4715(var5, 2) +
            '-' +
            method_4715(var6, 2)
        );
    }

    private constructor() {}

    // 822 obf: bootstrap.bji._uwz
    static readonly field_2771: number = field_5796;

    // 822 obf: bootstrap.bji._uxa
    static readonly field_2772: number = field_5797;

    // 822 obf: bootstrap.bji._uxb
    static readonly field_2773: number = field_5798;

    // 822 obf: bootstrap.bji._uxd
    static readonly field_2774: number = field_5799;

    // 822 obf: bootstrap.bji._uxe
    static readonly field_2775: number = field_5800;

    // 822 obf: bootstrap.bji._uxf
    static method_2265(
        arg0: number,
        arg1: {
            // 822 obf: bootstrap.id
            id: number;
        }
    ): string {
        method_4713(arg0);
        const var1 = field_5801.getDate();
        const var2 = field_5801.getMonth();
        const var3 = field_5801.getFullYear();
        if ((Language.getByID as ((arg0: typeof arg1) => { code: string; field_1292: {}; field_1301: { id: number; field_1292: {} }; id: number; countryCode: string } | null) & typeof Language.getByID)(arg1) === Language.field_1304) {
            return method_4712(arg0, arg1);
        }
        return method_4715(var1, 2) + '-' + field_5793[arg1.id][var2] + '-' + var3;
    }

    // 822 obf: bootstrap.bji._uxg
    // 822 obf: bootstrap.bji.g
    static method_2266(
        arg0: number,
        arg1: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg2: boolean
    ): string {
        method_4713(arg0);
        let var1: number;
        let var2: number;
        let var3: number;
        let var4: number;
        let var5: number;
        if (arg2) {
            var1 = field_5801.getUTCDate();
            var2 = field_5801.getUTCMonth();
            var3 = field_5801.getUTCFullYear();
            var4 = field_5801.getUTCHours();
            var5 = field_5801.getUTCMinutes();
        } else {
            var1 = field_5801.getDate();
            var2 = field_5801.getMonth();
            var3 = field_5801.getFullYear();
            var4 = field_5801.getHours();
            var5 = field_5801.getMinutes();
        }
        if ((Language.getByID as ((arg0: typeof arg1) => { code: string; field_1292: {}; field_1301: { id: number; field_1292: {} }; id: number; countryCode: string } | null) & typeof Language.getByID)(arg1) === Language.field_1304) {
            return method_4711(arg0, arg1, arg2);
        }
        return (
            method_4715(var1, 2) + '-' + field_5793[arg1.id][var2] + '-' + var3 + ' ' + method_4715(var4, 2) + ':' + method_4715(var5, 2)
        );
    }

    // 822 obf: bootstrap.bji._uxi
    static method_2267(arg0: number): string {
        method_4713(arg0);
        const var1 = field_5801.getHours();
        const var2 = field_5801.getMinutes();
        const var3 = field_5801.getSeconds();
        return method_4715(var1, 2) + ':' + method_4715(var2, 2) + ':' + method_4715(var3, 2);
    }

    // 822 obf: bootstrap.bji._uxk
    static method_2268: (arg0: number) => number = (): number => {
        return Math.floor(SystemTimer.method_2157() / 864e5 - 11745);
    };

    // 822 obf: bootstrap.bji._uxm
    static method_2269: (arg0: number) => unknown[];

    // 822 obf: bootstrap.bji._uxo
    static method_2270: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown;

    // 822 obf: bootstrap.bji._uxp
    static method_2271: (arg0: number) => number;

    // 822 obf: bootstrap.bji._uxr
    static method_2272: (arg0: number) => unknown;
}

// 822 obf: bootstrap.bji._uxk
TimeFormatter.method_2268 = (arg0: number): number => Math.floor(arg0 / 864e5 - 11745);

// 822 obf: bootstrap.bji.d
const method_4720 = (arg0: number): boolean => {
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

// 822 obf: bootstrap.bji.y
method_4713 = (arg0: number): void => {
    field_5801.setTime(arg0);
};

// 822 obf: bootstrap.bji._uxm
TimeFormatter.method_2269 = (arg0: number) => {
    const var1 = new Array<unknown>(3);
    method_4713(method_4714(arg0));
    var1[0] = field_5801.getDate();
    var1[1] = field_5801.getMonth();
    var1[2] = field_5801.getFullYear();
    return var1;
};

// 822 obf: bootstrap.bji._uxo
TimeFormatter.method_2270 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => {
    field_5801.setFullYear(arg5);
    field_5801.setMonth(arg4);
    field_5801.setDate(arg3);
    field_5801.setHours(arg2);
    field_5801.setMinutes(arg1);
    field_5801.setSeconds(arg0);
    return field_5801.getTime();
};

// 822 obf: bootstrap.bji.c
method_4714 = (arg0: number): number => (arg0 + 11745) * 864e5;
// 822 obf: bootstrap.bji._uxp
TimeFormatter.method_2271 = method_4714;

// 822 obf: bootstrap.bji.b
const method_4721 = (arg0: number) => {
    method_4713(arg0);
    return field_5801.getFullYear();
};
// 822 obf: bootstrap.bji._uxr
TimeFormatter.method_2272 = method_4721;

// 822 obf: bootstrap.bji.v
method_4715 = (arg0: number, arg1: number): string => {
    let var1 = arg0.toString();
    let var2 = arg1 - var1.length;
    while (var2 > 0) {
        var1 = '0' + var1;
        var2--;
    }
    return var1;
};
