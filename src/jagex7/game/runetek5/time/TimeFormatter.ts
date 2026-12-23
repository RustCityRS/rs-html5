// 858 bootstrap.lz (module 618)
import { Language } from '../../../constants/Language';
import { SystemTimer } from '../../../hal/time/SystemTimer';

export class TimeFormatter {
    static member9339: typeof v;
    static member9340: typeof s;
    static member9341: typeof r;
    static member9342: typeof o;
    static member9343: typeof n;

    static member9345(E: number, I: Language, G: boolean) {
        y(E);
        let utcDate: number, F: number, C: number, B: number, H: number;
        if (G) {
            utcDate = c.getUTCDate();
            F = c.getUTCMonth();
            C = c.getUTCFullYear();
            B = c.getUTCHours();
            H = c.getUTCMinutes();
        } else {
            utcDate = c.getDate();
            F = c.getMonth();
            C = c.getFullYear();
            B = c.getHours();
            H = c.getMinutes();
        }
        if (I === Language.PT) {
            return g(E, I, G);
        }
        return u(utcDate, 2) + '-' + z[I.id][F] + '-' + C + ' ' + u(B, 2) + ':' + u(H, 2);
    }

    static member9348(C: number) {
        const B = new Array<number>(3);
        y(TimeFormatter.member9350(C));
        B[0] = c.getDate();
        B[1] = c.getMonth();
        B[2] = c.getFullYear();
        return B;
    }

    static member9350(B: number) {
        return (B + 11745) * 86400000;
    }

    static member9351(B: number) {
        y(B);
        return c.getFullYear();
    }

    static member9344(D: number, F: Language) {
        y(D);
        const C = c.getDate();
        const month = c.getMonth();
        const fullYear = c.getFullYear();
        if (F === Language.PT) {
            return k(D, F);
        }
        return u(C, 2) + '-' + z[F.id][month] + '-' + fullYear;
    }

    static formatTime(timestamp: number): string {
        y(timestamp);
        const hours = c.getHours();
        const minutes = c.getMinutes();
        const seconds = c.getSeconds();
        return u(hours, 2) + ':' + u(minutes, 2) + ':' + u(seconds, 2);
    }

    static member9347(time = SystemTimer.currentTimeMillis()) {
        return Math.floor(time / 86400000 - 11745);
    }

    static member9349(E: number, G: number, C: number, D: number, F: number, B: number) {
        c.setFullYear(B);
        c.setMonth(F);
        c.setDate(D);
        c.setHours(C);
        c.setMinutes(G);
        c.setSeconds(E);
        return c.getTime();
    }
}

const z = [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    ['jan', 'fév', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'],
    ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
];

const v = 1000;
TimeFormatter.member9339 = v;
const s = 60000;
TimeFormatter.member9340 = s;
const r = 3600000;
TimeFormatter.member9341 = r;
const o = 86400000;
TimeFormatter.member9342 = o;
const n = 604800000;
TimeFormatter.member9343 = n;
const c = new Date();

function x(B: number, C: Language) {
    return t(B + 11745, C);
}
function t(B: number, C: Language) {
    return TimeFormatter.member9344(B * 60000 * 60 * 24, C);
}

function g(E: number, I: Language, G: boolean) {
    y(E);
    let utcDate: number, F: number, C: number, B: number, H: number;
    if (G) {
        utcDate = c.getUTCDate();
        F = c.getUTCMonth() + 1;
        C = c.getUTCFullYear();
        B = c.getUTCHours();
        H = c.getUTCMinutes();
    } else {
        utcDate = c.getDate();
        F = c.getMonth() + 1;
        C = c.getFullYear();
        B = c.getHours();
        H = c.getMinutes();
    }
    return u(utcDate, 2) + '/' + u(F, 2) + '/' + u(C % 100, 2) + ' ' + u(B, 2) + ':' + u(H, 2);
}
function k(D: number, F: Language) {
    y(D);
    const C = c.getDate();
    const E = c.getMonth() + 1;
    const fullYear = c.getFullYear();
    return u(C, 2) + '/' + u(E, 2) + '/' + u(fullYear % 100, 2);
}
function A(F: number) {
    y(F);
    const D = c.getDate();
    const month = c.getMonth();
    const fullYear = c.getFullYear();
    const hours = c.getHours();
    const minutes = c.getMinutes();
    const seconds = c.getSeconds();
    return fullYear + '-' + u(month, 2) + '-' + u(D, 2) + '_' + u(hours, 2) + '-' + u(minutes, 2) + '-' + u(seconds, 2);
}
function b(B: number) {
    if (B < 0) {
        return (B + 1) % 4 === 0;
    }
    if (B < 1582) {
        return B % 4 === 0;
    }
    if (B % 4 != 0) {
        return false;
    }
    if (B % 100 != 0) {
        return true;
    }
    if (B % 400 != 0) {
        return false;
    }
    return true;
}
function y(B: number) {
    c.setTime(B);
}

function u(C: number, D: number) {
    let B = C.toString();
    let E = D - B.length;
    while (E > 0) {
        B = '0' + B;
        E--;
    }
    return B;
}
