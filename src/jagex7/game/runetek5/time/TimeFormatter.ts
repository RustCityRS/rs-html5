// 858 bootstrap.lz (module 618)
import { Language } from '../../../constants/Language';
import { SystemTimer } from '../../../hal/time/SystemTimer';
export class TimeFormatter {
    declare static member9339: typeof v;
    declare static member9340: typeof s;
    declare static member9341: typeof r;
    declare static member9342: typeof o;
    declare static member9343: typeof n;
    declare static member9345: typeof m;
    declare static member9348: typeof i;
    declare static member9350: typeof e;
    declare static member9351: typeof d;
    static member9344(D, F) {
        y(D);
        const C = c.getDate();
        const month = c.getMonth();
        const fullYear = c.getFullYear();
        if (Language.getByID(F) === Language.PT) {
            return k(D, F);
        }
        return u(C, 2) + '-' + z[F.id][month] + '-' + fullYear;
    }
    static member9346(D) {
        y(D);
        const hours = c.getHours();
        const minutes = c.getMinutes();
        const seconds = c.getSeconds();
        return u(hours, 2) + ':' + u(minutes, 2) + ':' + u(seconds, 2);
    }
    static member9347(time = SystemTimer.member7061()) {
        return Math.floor(time / 86400000 - 11745);
    }
    static member9349(E, G, C, D, F, B) {
        c.setFullYear(B);
        c.setMonth(F);
        c.setDate(D);
        c.setHours(C);
        c.setMinutes(G);
        c.setSeconds(E);
        return c.getTime();
    }
}
const q = [
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
];
var z = [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    ['jan', 'fév', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'],
    ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
];
const a = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const h = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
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
var c = new Date();
const x = function (B, C) {
    return t(B + 11745, C);
};
const t = function (B, C) {
    return TimeFormatter.member9344(B * 60000 * 60 * 24, C);
};
const m = function (E, I, G) {
    y(E);
    let utcDate, F, C, B, H;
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
    if (Language.getByID(I) === Language.PT) {
        return g(E, I, G);
    }
    return u(utcDate, 2) + '-' + z[I.id][F] + '-' + C + ' ' + u(B, 2) + ':' + u(H, 2);
};
TimeFormatter.member9345 = m;
var g = function (E, I, G) {
    y(E);
    let utcDate, F, C, B, H;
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
};
var k = function (D, F) {
    y(D);
    const C = c.getDate();
    const E = c.getMonth() + 1;
    const fullYear = c.getFullYear();
    return u(C, 2) + '/' + u(E, 2) + '/' + u(fullYear % 100, 2);
};
const A = function (F) {
    y(F);
    const D = c.getDate();
    const month = c.getMonth();
    const fullYear = c.getFullYear();
    const hours = c.getHours();
    const minutes = c.getMinutes();
    const seconds = c.getSeconds();
    return fullYear + '-' + u(month, 2) + '-' + u(D, 2) + '_' + u(hours, 2) + '-' + u(minutes, 2) + '-' + u(seconds, 2);
};
const b = function (B) {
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
};
var y = function (B) {
    c.setTime(B);
};
const i = function (C) {
    const B = new Array(3);
    y(e(C));
    B[0] = c.getDate();
    B[1] = c.getMonth();
    B[2] = c.getFullYear();
    return B;
};
TimeFormatter.member9348 = i;
var e = function (B) {
    return (B + 11745) * 86400000;
};
TimeFormatter.member9350 = e;
const d = function (B) {
    y(B);
    return c.getFullYear();
};
TimeFormatter.member9351 = d;
var u = function (C, D) {
    let B = C.toString();
    let E = D - B.length;
    while (E > 0) {
        B = '0' + B;
        E--;
    }
    return B;
};
