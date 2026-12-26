import { Language } from '../../../constants/Language';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 831 obf: bootstrap.bjo.o
let method_5071: (
    arg0: number,
    arg1: {
        // 831 obf: bootstrap.id
        id: number;
    },
    arg2: boolean
) => string;
// 831 obf: bootstrap.bjo.s
let method_5072: (
    arg0: number,
    arg1?: {
        // 831 obf: bootstrap.id
        id: number;
    }
) => string;
// 831 obf: bootstrap.bjo.y
let method_5073: (arg0: number) => void;
// 831 obf: bootstrap.bjo.b
let method_5074: (arg0: number) => number;
// 831 obf: bootstrap.bjo.v
let method_5075: (arg0: number, arg1: number) => string;

// 831 obf: bootstrap.bjo.t
const field_6695 = [
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
];
// 831 obf: bootstrap.bjo.z
const field_6696 = [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    ['jan', 'fév', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'],
    ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
];
// 831 obf: bootstrap.bjo.c
const field_6697 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// 831 obf: bootstrap.bjo.q
const field_6698 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// 831 obf: bootstrap.bjo.n
const field_6699 = 1e3;

// 831 obf: bootstrap.bjo.k
const field_6700 = 6e4;

// 831 obf: bootstrap.bjo.j
const field_6701 = 36e5;

// 831 obf: bootstrap.bjo.i
const field_6702 = 864e5;

// 831 obf: bootstrap.bjo.h
const field_6703 = 6048e5;

// 831 obf: bootstrap.bjo.m
const field_6704 = new Date();

// 831 obf: bootstrap.bjo.x
const method_5076 = (
    arg0: number,
    arg1: {
        // 831 obf: bootstrap.id
        id: number;
    }
): string => {
    return method_5077(arg0 + 11745, arg1);
};

// 831 obf: bootstrap.bjo.u
const method_5077 = (
    arg0: number,
    arg1: {
        // 831 obf: bootstrap.id
        id: number;
    }
): string => TimeFormatter.method_3842(arg0 * 6e4 * 60 * 24, arg1);

// 831 obf: bootstrap.bjo.o
method_5071 = (arg0: number, arg1, arg2: boolean): string => {
    method_5073(arg0);
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;
    let var5: number;
    if (arg2) {
        var1 = field_6704.getUTCDate();
        var2 = field_6704.getUTCMonth() + 1;
        var3 = field_6704.getUTCFullYear();
        var4 = field_6704.getUTCHours();
        var5 = field_6704.getUTCMinutes();
    } else {
        var1 = field_6704.getDate();
        var2 = field_6704.getMonth() + 1;
        var3 = field_6704.getFullYear();
        var4 = field_6704.getHours();
        var5 = field_6704.getMinutes();
    }
    return (
        method_5075(var1, 2) +
        '/' +
        method_5075(var2, 2) +
        '/' +
        method_5075(var3 % 100, 2) +
        ' ' +
        method_5075(var4, 2) +
        ':' +
        method_5075(var5, 2)
    );
};

// 831 obf: bootstrap.bjo.s
method_5072 = (arg0: number, arg1?): string => {
    method_5073(arg0);
    const var1 = field_6704.getDate();
    const var2 = field_6704.getMonth() + 1;
    const var3 = field_6704.getFullYear();
    return method_5075(var1, 2) + '/' + method_5075(var2, 2) + '/' + method_5075(var3 % 100, 2);
};

// 831 obf: bootstrap.bjo.r
// 831 obf: bootstrap.bjo
export class TimeFormatter {
    // 831 obf: bootstrap.bjo.A
    static #method_5079(arg0: number): string {
        method_5073(arg0);
        const var1 = field_6704.getDate();
        const var2 = field_6704.getMonth();
        const var3 = field_6704.getFullYear();
        const var4 = field_6704.getHours();
        const var5 = field_6704.getMinutes();
        const var6 = field_6704.getSeconds();
        return (
            var3 +
            '-' +
            method_5075(var2, 2) +
            '-' +
            method_5075(var1, 2) +
            '_' +
            method_5075(var4, 2) +
            '-' +
            method_5075(var5, 2) +
            '-' +
            method_5075(var6, 2)
        );
    }

    private constructor() {}

    // 831 obf: bootstrap.bjo._vhk
    static readonly field_4144: number = field_6699;

    // 831 obf: bootstrap.bjo._vhl
    static readonly field_4145: number = field_6700;

    // 831 obf: bootstrap.bjo._vhn
    static readonly field_4146: number = field_6701;

    // 831 obf: bootstrap.bjo._vho
    static readonly field_4147: number = field_6702;

    // 831 obf: bootstrap.bjo._vhq
    static readonly field_4148: number = field_6703;

    // 831 obf: bootstrap.bjo._vhs
    static method_3842(
        arg0: number,
        arg1: {
            // 831 obf: bootstrap.id
            id: number;
        }
    ): string {
        method_5073(arg0);
        const var1 = field_6704.getDate();
        const var2 = field_6704.getMonth();
        const var3 = field_6704.getFullYear();
        if ((Language.getByID as ((arg0: typeof arg1) => { code: string; field_362: {}; field_371: { id: number; field_362: {} }; id: number; countryCode: string } | null) & typeof Language.getByID)(arg1) === Language.field_374) {
            return method_5072(arg0, arg1);
        }
        return method_5075(var1, 2) + '-' + field_6696[arg1.id][var2] + '-' + var3;
    }

    // 831 obf: bootstrap.bjo._vht
    // 831 obf: bootstrap.bjo.g
    static method_3843(
        arg0: number,
        arg1: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg2: boolean
    ): string {
        method_5073(arg0);
        let var1: number;
        let var2: number;
        let var3: number;
        let var4: number;
        let var5: number;
        if (arg2) {
            var1 = field_6704.getUTCDate();
            var2 = field_6704.getUTCMonth();
            var3 = field_6704.getUTCFullYear();
            var4 = field_6704.getUTCHours();
            var5 = field_6704.getUTCMinutes();
        } else {
            var1 = field_6704.getDate();
            var2 = field_6704.getMonth();
            var3 = field_6704.getFullYear();
            var4 = field_6704.getHours();
            var5 = field_6704.getMinutes();
        }
        if ((Language.getByID as ((arg0: typeof arg1) => { code: string; field_362: {}; field_371: { id: number; field_362: {} }; id: number; countryCode: string } | null) & typeof Language.getByID)(arg1) === Language.field_374) {
            return method_5071(arg0, arg1, arg2);
        }
        return (
            method_5075(var1, 2) + '-' + field_6696[arg1.id][var2] + '-' + var3 + ' ' + method_5075(var4, 2) + ':' + method_5075(var5, 2)
        );
    }

    // 831 obf: bootstrap.bjo._vhu
    static method_3844(arg0: number): string {
        method_5073(arg0);
        const var1 = field_6704.getHours();
        const var2 = field_6704.getMinutes();
        const var3 = field_6704.getSeconds();
        return method_5075(var1, 2) + ':' + method_5075(var2, 2) + ':' + method_5075(var3, 2);
    }

    // 831 obf: bootstrap.bjo._vhw
    static method_3845: (arg0: number) => number = (): number => {
        return Math.floor(SystemTimer.method_3083() / 864e5 - 11745);
    };

    // 831 obf: bootstrap.bjo._vhx
    static method_3846: (arg0: number) => unknown[];

    // 831 obf: bootstrap.bjo._vhz
    static method_3847: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => unknown;

    // 831 obf: bootstrap.bjo._via
    static method_3848: (arg0: number) => number;

    // 831 obf: bootstrap.bjo._vic
    static method_3849: (arg0: number) => unknown;
}

// 831 obf: bootstrap.bjo._vhw
TimeFormatter.method_3845 = (arg0: number): number => Math.floor(arg0 / 864e5 - 11745);

// 831 obf: bootstrap.bjo.e
const method_5080 = (arg0: number): boolean => {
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

// 831 obf: bootstrap.bjo.y
method_5073 = (arg0: number): void => {
    field_6704.setTime(arg0);
};

// 831 obf: bootstrap.bjo._vhx
TimeFormatter.method_3846 = (arg0: number) => {
    const var1 = new Array<unknown>(3);
    method_5073(method_5074(arg0));
    var1[0] = field_6704.getDate();
    var1[1] = field_6704.getMonth();
    var1[2] = field_6704.getFullYear();
    return var1;
};

// 831 obf: bootstrap.bjo._vhz
TimeFormatter.method_3847 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => {
    field_6704.setFullYear(arg5);
    field_6704.setMonth(arg4);
    field_6704.setDate(arg3);
    field_6704.setHours(arg2);
    field_6704.setMinutes(arg1);
    field_6704.setSeconds(arg0);
    return field_6704.getTime();
};

// 831 obf: bootstrap.bjo.b
method_5074 = (arg0: number): number => (arg0 + 11745) * 864e5;
// 831 obf: bootstrap.bjo._via
TimeFormatter.method_3848 = method_5074;

// 831 obf: bootstrap.bjo.a
const method_5081 = (arg0: number) => {
    method_5073(arg0);
    return field_6704.getFullYear();
};
// 831 obf: bootstrap.bjo._vic
TimeFormatter.method_3849 = method_5081;

// 831 obf: bootstrap.bjo.v
method_5075 = (arg0: number, arg1: number): string => {
    let var1 = arg0.toString();
    let var2 = arg1 - var1.length;
    while (var2 > 0) {
        var1 = '0' + var1;
        var2--;
    }
    return var1;
};
