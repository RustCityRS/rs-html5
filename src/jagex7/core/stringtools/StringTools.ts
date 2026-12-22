// 858 bootstrap.bdv (module 302)
import { Language } from '../../constants/Language';
export class StringTools {
    declare static Namespacing: typeof q;
    declare static member3687: string;
    declare static hash32: typeof n;
    declare static toBaseDisplayName: typeof k;
    declare static member3692: typeof h;
    declare static member3693: typeof e;
    declare static member3694: typeof d;
    declare static member3695: typeof c;
    declare static member3696: typeof b;
    declare static member3697: typeof a;
    declare static member3698: typeof y;
    declare static member3699: typeof x;
    declare static member3700: typeof v;
    static member3690(A) {
        switch (A) {
            case ' ':
            case '\xA0':
            case '_':
            case '-':
                return '_';
            case '[':
            case ']':
            case '#':
                return A;
            case 'à':
            case 'á':
            case 'â':
            case 'ä':
            case 'ã':
            case 'À':
            case 'Á':
            case 'Â':
            case 'Ä':
            case 'Ã':
                return 'a';
            case 'è':
            case 'é':
            case 'ê':
            case 'ë':
            case 'È':
            case 'É':
            case 'Ê':
            case 'Ë':
                return 'e';
            case 'í':
            case 'î':
            case 'ï':
            case 'Í':
            case 'Î':
            case 'Ï':
                return 'i';
            case 'ò':
            case 'ó':
            case 'ô':
            case 'ö':
            case 'õ':
            case 'Ò':
            case 'Ó':
            case 'Ô':
            case 'Ö':
            case 'Õ':
                return 'o';
            case 'ù':
            case 'ú':
            case 'û':
            case 'ü':
            case 'Ù':
            case 'Ú':
            case 'Û':
            case 'Ü':
                return 'u';
            case 'ç':
            case 'Ç':
                return 'c';
            case 'ÿ':
            case 'Ÿ':
                return 'y';
            case 'ñ':
            case 'Ñ':
                return 'n';
            case 'ß':
                return 'b';
            default:
                return A;
        }
    }
    static member3691(A) {
        switch (A) {
            case q.Namespace.TRANSFORMERS:
                return q.TU_MAX_DISPLAY_LEN;
            default:
                return q.RS_MAX_DISPLAY_LEN;
        }
    }
    static member3701(A) {
        return ((A >> 24) & 255) + '.' + ((A >> 16) & 255) + '.' + ((A >> 8) & 255) + '.' + (A & 255);
    }
}
const m = 'A'.charCodeAt(0);
const o = 'Z'.charCodeAt(0);
const t = 'a'.charCodeAt(0);
const u = 'z'.charCodeAt(0);
const r = '0'.charCodeAt(0);
const g = '9'.charCodeAt(0);
var q = {
    member3680: 1,
    RS_MAX_DISPLAY_LEN: 12,
    TU_MAX_DISPLAY_LEN: 20,
    Namespace: {
        RUNESCAPE: 0,
        TRANSFORMERS: 1 << 0
    }
};
StringTools.Namespacing = q;
StringTools.member3687 = '<br>';
const n = function (C) {
    const B = C.length;
    let D = 0;
    for (let A = 0; A < B; A++) {
        D = (D << 5) - D + C.charCodeAt(A);
        D &= 4294967295;
    }
    return D;
};
StringTools.hash32 = n;
const k = function (E, C?: any) {
    if (E === undefined) {
        return undefined;
    }
    let D = 0;
    let B = E.length;
    while (D < B && z(E.charAt(D))) {
        D++;
    }
    while (B > D && z(E.charAt(B - 1))) {
        B--;
    }
    E = E.slice(D, B);
    if (E.length < q.member3680 || E.length > i(C)) {
        return undefined;
    }
    for (let A = 0; A < E.length; A++) {
        E = E.replace(E.charAt(A), j(E.charAt(A)));
    }
    if (E.length <= 0) {
        return undefined;
    } else {
        return E.toLowerCase();
    }
};
StringTools.toBaseDisplayName = k;
var z = function (A) {
    return A === '\xA0' || A === ' ' || A === '_' || A === '-';
};
var j = StringTools.member3690;
var i = StringTools.member3691;
const h = function (A) {
    return (A >= m && A <= o) || (A >= t && A <= u);
};
StringTools.member3692 = h;
const e = function (A) {
    return A >= r && A <= g;
};
StringTools.member3693 = e;
const d = function (A) {
    return (A >= r && A <= g) || (A >= m && A <= o) || (A >= t && A <= u);
};
StringTools.member3694 = d;
const c = function (A) {
    return '<img=' + A + '>';
};
StringTools.member3695 = c;
const b = function (A) {
    if (A >= 32 && A <= 126) {
        return true;
    }
    if (A >= 160 && A <= 255) {
        return true;
    }
    if (
        A === '\u20AC'.charCodeAt(0) ||
        A === 'Œ'.charCodeAt(0) ||
        A === '\u2014'.charCodeAt(0) ||
        A === 'œ'.charCodeAt(0) ||
        A === 'Ÿ'.charCodeAt(0)
    ) {
        return true;
    }
    return false;
};
StringTools.member3696 = b;
const a = function (C, F, B, A) {
    let G = '';
    let E = ',';
    let D = '.';
    if (A === Language.EN.id) {
        E = '.';
        D = ',';
    }
    if (A === Language.FR.id) {
        D = '\xA0';
    }
    if (F > 0) {
        const H = Math.pow(10, F);
        G = E + (C % H);
        C = Math.floor(C / H);
    }
    while (C > 1000) {
        G = (C % 1000) + G;
        if (C % 1000 < 10) {
            G = '00' + G;
        } else if (C % 1000 < 100) {
            G = '0' + G;
        }
        G = D + G;
        C = Math.floor(C / 1000);
    }
    return (G = C + G);
};
StringTools.member3697 = a;
const y = function (C) {
    if (C.high === undefined || C.low === undefined) {
        throw new Error();
    }
    let E = C.high,
        D = C.low;
    let B = '';
    while (E !== 0 || D !== 0) {
        const A = (E % 36) * Math.pow(2, 32) + D;
        E = Math.floor(E / 36);
        D = Math.floor(A / 36);
        B = (A % 36).toString(36) + B;
    }
    return B;
};
StringTools.member3698 = y;
const x = function (C) {
    const B = new Uint8Array(C.length);
    for (let A = 0; A < C.length; A++) {
        B[A] = C.charCodeAt(A);
    }
    return B;
};
StringTools.member3699 = x;
const v = function (H, G) {
    const C = H.length;
    const A = G.length;
    if (C === 0) {
        return A;
    }
    if (A === 0) {
        return C;
    }
    let B = Array(C + 1);
    let D = Array(C + 1);
    for (var F = 0; F <= C; F++) {
        B[F] = F;
    }
    for (let E = 1; E <= A; E++) {
        D[0] = E;
        const J = G.charCodeAt(E - 1);
        for (var F = 1; F <= C; F++) {
            D[F] = Math.min(Math.min(D[F - 1] + 1, B[F] + 1), B[F - 1] + (H.charCodeAt(F - 1) === J ? 0 : 1));
        }
        const I = B;
        B = D;
        D = I;
    }
    return B[C];
};
StringTools.member3700 = v;
