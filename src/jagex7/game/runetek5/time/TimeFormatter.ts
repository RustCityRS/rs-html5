import { Language } from '../../../constants/Language';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 854 obf: bootstrap.xs.h
let method_4679: (
    arg0: number,
    arg1: {
        // 854 obf: bootstrap.id
        id: number;
    },
    arg2: boolean
) => string;
// 854 obf: bootstrap.xs.o
let method_4680: (
    arg0: number,
    arg1?: {
        // 854 obf: bootstrap.id
        id: number;
    }
) => string;
// 854 obf: bootstrap.xs.v
let method_4681: (arg0: number) => void;
// 854 obf: bootstrap.xs.k
let method_4682: (arg0: number) => number;
// 854 obf: bootstrap.xs.t
let method_4683: (arg0: number, arg1: number) => string;

// 854 obf: bootstrap.xs.r
const field_5792 = [
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
];
// 854 obf: bootstrap.xs.x
const field_5793 = [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    ['jan', 'fév', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'],
    ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
];
// 854 obf: bootstrap.xs.d
const field_5794 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// 854 obf: bootstrap.xs.j
const field_5795 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// 854 obf: bootstrap.xs.c
const field_5796 = 1e3;

// 854 obf: bootstrap.xs.b
const field_5797 = 6e4;

// 854 obf: bootstrap.xs.a
const field_5798 = 36e5;

// 854 obf: bootstrap.xs.A
const field_5799 = 864e5;

// 854 obf: bootstrap.xs.y
const field_5800 = 6048e5;

// 854 obf: bootstrap.xs.g
const field_5801 = new Date();

// 854 obf: bootstrap.xs.u
const method_4684 = (
    arg0: number,
    arg1: {
        // 854 obf: bootstrap.id
        id: number;
    }
): string => {
    return method_4685(arg0 + 11745, arg1);
};

// 854 obf: bootstrap.xs.s
const method_4685 = (
    arg0: number,
    arg1: {
        // 854 obf: bootstrap.id
        id: number;
    }
): string => TimeFormatter.method_2156(arg0 * 6e4 * 60 * 24, arg1);

// 854 obf: bootstrap.xs.h
method_4679 = (arg0: number, arg1, arg2: boolean): string => {
    method_4681(arg0);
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
        method_4683(var1, 2) +
        '/' +
        method_4683(var2, 2) +
        '/' +
        method_4683(var3 % 100, 2) +
        ' ' +
        method_4683(var4, 2) +
        ':' +
        method_4683(var5, 2)
    );
};

// 854 obf: bootstrap.xs.o
method_4680 = (arg0: number, arg1?): string => {
    method_4681(arg0);
    const var1 = field_5801.getDate();
    const var2 = field_5801.getMonth() + 1;
    const var3 = field_5801.getFullYear();
    return method_4683(var1, 2) + '/' + method_4683(var2, 2) + '/' + method_4683(var3 % 100, 2);
};

// 854 obf: bootstrap.xs.m
// 854 obf: bootstrap.xs
export class TimeFormatter {
    // 854 obf: bootstrap.xs.z
    static #method_4687(arg0: number): string {
        method_4681(arg0);
        const var1 = field_5801.getDate();
        const var2 = field_5801.getMonth();
        const var3 = field_5801.getFullYear();
        const var4 = field_5801.getHours();
        const var5 = field_5801.getMinutes();
        const var6 = field_5801.getSeconds();
        return (
            var3 +
            '-' +
            method_4683(var2, 2) +
            '-' +
            method_4683(var1, 2) +
            '_' +
            method_4683(var4, 2) +
            '-' +
            method_4683(var5, 2) +
            '-' +
            method_4683(var6, 2)
        );
    }

    private constructor() {}

    // 854 obf: bootstrap.xs._vjq
    static readonly field_2635: number = field_5796;

    // 854 obf: bootstrap.xs._vjs
    static readonly field_2636: number = field_5797;

    // 854 obf: bootstrap.xs._vju
    static readonly field_2637: number = field_5798;

    // 854 obf: bootstrap.xs._vjv
    static readonly field_2638: number = field_5799;

    // 854 obf: bootstrap.xs._vjx
    static readonly field_2639: number = field_5800;

    // 854 obf: bootstrap.xs._vjz
    static method_2156(
        arg0: number,
        arg1: {
            // 854 obf: bootstrap.id
            id: number;
        }
    ): string {
        method_4681(arg0);
        const var1 = field_5801.getDate();
        const var2 = field_5801.getMonth();
        const var3 = field_5801.getFullYear();
        if ((Language.getByID as ((arg0: typeof arg1) => { code: string; field_1057: {}; field_1066: { id: number; field_1057: {} }; id: number; countryCode: string } | null) & typeof Language.getByID)(arg1) === Language.field_1069) {
            return method_4680(arg0, arg1);
        }
        return method_4683(var1, 2) + '-' + field_5793[arg1.id][var2] + '-' + var3;
    }

    // 854 obf: bootstrap.xs._vka
    // 854 obf: bootstrap.xs.q
    static method_2157(
        arg0: number,
        arg1: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg2: boolean
    ): string {
        method_4681(arg0);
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
        if ((Language.getByID as ((arg0: typeof arg1) => { code: string; field_1057: {}; field_1066: { id: number; field_1057: {} }; id: number; countryCode: string } | null) & typeof Language.getByID)(arg1) === Language.field_1069) {
            return method_4679(arg0, arg1, arg2);
        }
        return (
            method_4683(var1, 2) + '-' + field_5793[arg1.id][var2] + '-' + var3 + ' ' + method_4683(var4, 2) + ':' + method_4683(var5, 2)
        );
    }

    // 854 obf: bootstrap.xs._vkb
    static method_2158(arg0: number): string {
        method_4681(arg0);
        const var1 = field_5801.getHours();
        const var2 = field_5801.getMinutes();
        const var3 = field_5801.getSeconds();
        return method_4683(var1, 2) + ':' + method_4683(var2, 2) + ':' + method_4683(var3, 2);
    }

    // 854 obf: bootstrap.xs._vkc
    static method_2159: (arg0: number) => number = (): number => {
        return Math.floor(SystemTimer.method_2155() / 864e5 - 11745);
    };

    // 854 obf: bootstrap.xs._vkd
    static method_2160: (arg0: number) => unknown[];

    // 854 obf: bootstrap.xs._vke
    static method_2161: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown;

    // 854 obf: bootstrap.xs._vkg
    static method_2162: (arg0: number) => number;

    // 854 obf: bootstrap.xs._vkh
    static method_2163: (arg0: number) => unknown;
}

// 854 obf: bootstrap.xs._vkc
TimeFormatter.method_2159 = (arg0: number): number => Math.floor(arg0 / 864e5 - 11745);

// 854 obf: bootstrap.xs.e
const method_4688 = (arg0: number): boolean => {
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

// 854 obf: bootstrap.xs.v
method_4681 = (arg0: number): void => {
    field_5801.setTime(arg0);
};

// 854 obf: bootstrap.xs._vkd
TimeFormatter.method_2160 = (arg0: number) => {
    const var1 = new Array<unknown>(3);
    method_4681(method_4682(arg0));
    var1[0] = field_5801.getDate();
    var1[1] = field_5801.getMonth();
    var1[2] = field_5801.getFullYear();
    return var1;
};

// 854 obf: bootstrap.xs._vke
TimeFormatter.method_2161 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => {
    field_5801.setFullYear(arg5);
    field_5801.setMonth(arg4);
    field_5801.setDate(arg3);
    field_5801.setHours(arg2);
    field_5801.setMinutes(arg1);
    field_5801.setSeconds(arg0);
    return field_5801.getTime();
};

// 854 obf: bootstrap.xs.k
method_4682 = (arg0: number): number => (arg0 + 11745) * 864e5;
// 854 obf: bootstrap.xs._vkg
TimeFormatter.method_2162 = method_4682;

// 854 obf: bootstrap.xs.i
const method_4689 = (arg0: number) => {
    method_4681(arg0);
    return field_5801.getFullYear();
};
// 854 obf: bootstrap.xs._vkh
TimeFormatter.method_2163 = method_4689;

// 854 obf: bootstrap.xs.t
method_4683 = (arg0: number, arg1: number): string => {
    let var1 = arg0.toString();
    let var2 = arg1 - var1.length;
    while (var2 > 0) {
        var1 = '0' + var1;
        var2--;
    }
    return var1;
};
