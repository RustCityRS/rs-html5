// 858 bootstrap.bdv (module 302)
import type { PacketLong } from '../../bytepacking/Packet';
import { Language } from '../../constants/Language';

export class StringTools {
    static readonly Namespacing = {
        member3680: 1,
        RS_MAX_DISPLAY_LEN: 12,
        TU_MAX_DISPLAY_LEN: 20,
        Namespace: {
            RUNESCAPE: 0,
            TRANSFORMERS: 1 << 0
        }
    };
    static readonly member3687: string = '<br>';

    static hash32(C: string) {
        const B = C.length;
        let D = 0;
        for (let A = 0; A < B; A++) {
            D = (D << 5) - D + C.charCodeAt(A);
            D &= 4294967295;
        }
        return D;
    }

    static toBaseDisplayName(E: string, C?: number) {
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
        if (E.length < StringTools.Namespacing.member3680 || E.length > StringTools.member3691(C)) {
            return undefined;
        }
        for (let A = 0; A < E.length; A++) {
            E = E.replace(E.charAt(A), StringTools.member3690(E.charAt(A)));
        }
        if (E.length <= 0) {
            return undefined;
        } else {
            return E.toLowerCase();
        }
    }

    static member3692(A: number) {
        return (A >= m && A <= o) || (A >= t && A <= u);
    }

    static member3693(A: number) {
        return A >= r && A <= g;
    }

    static member3694(A: number) {
        return (A >= r && A <= g) || (A >= m && A <= o) || (A >= t && A <= u);
    }

    static member3695(A: number) {
        return '<img=' + A + '>';
    }

    static member3696(A: number) {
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
    }

    static member3697(C: number, F: number, B: boolean, A: number) {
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
    }

    static member3698(C: PacketLong) {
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
    }

    static member3699(C: string) {
        const B = new Uint8Array(C.length);
        for (let A = 0; A < C.length; A++) {
            B[A] = C.charCodeAt(A);
        }
        return B;
    }

    static member3700(H: string, G: string) {
        const C = H.length;
        const A = G.length;
        if (C === 0) {
            return A;
        }
        if (A === 0) {
            return C;
        }
        let B = new Array<number>(C + 1);
        let D = new Array<number>(C + 1);
        for (let F = 0; F <= C; F++) {
            B[F] = F;
        }
        for (let E = 1; E <= A; E++) {
            D[0] = E;
            const J = G.charCodeAt(E - 1);
            for (let F = 1; F <= C; F++) {
                D[F] = Math.min(Math.min(D[F - 1] + 1, B[F] + 1), B[F - 1] + (H.charCodeAt(F - 1) === J ? 0 : 1));
            }
            const I = B;
            B = D;
            D = I;
        }
        return B[C];
    }

    static member3690(A: string) {
        if (A === ' ' || A === '\xA0' || A === '_' || A === '-') {
            return '_';
        } else if (A === '[' || A === ']' || A === '#') {
            return A;
        } else if (
            A === 'à' ||
            A === 'á' ||
            A === 'â' ||
            A === 'ä' ||
            A === 'ã' ||
            A === 'À' ||
            A === 'Á' ||
            A === 'Â' ||
            A === 'Ä' ||
            A === 'Ã'
        ) {
            return 'a';
        } else if (A === 'è' || A === 'é' || A === 'ê' || A === 'ë' || A === 'È' || A === 'É' || A === 'Ê' || A === 'Ë') {
            return 'e';
        } else if (A === 'í' || A === 'î' || A === 'ï' || A === 'Í' || A === 'Î' || A === 'Ï') {
            return 'i';
        } else if (
            A === 'ò' ||
            A === 'ó' ||
            A === 'ô' ||
            A === 'ö' ||
            A === 'õ' ||
            A === 'Ò' ||
            A === 'Ó' ||
            A === 'Ô' ||
            A === 'Ö' ||
            A === 'Õ'
        ) {
            return 'o';
        } else if (A === 'ù' || A === 'ú' || A === 'û' || A === 'ü' || A === 'Ù' || A === 'Ú' || A === 'Û' || A === 'Ü') {
            return 'u';
        } else if (A === 'ç' || A === 'Ç') {
            return 'c';
        } else if (A === 'ÿ' || A === 'Ÿ') {
            return 'y';
        } else if (A === 'ñ' || A === 'Ñ') {
            return 'n';
        } else if (A === 'ß') {
            return 'b';
        } else {
            return A;
        }
    }

    static member3691(A?: number) {
        if (A === StringTools.Namespacing.Namespace.TRANSFORMERS) {
            return StringTools.Namespacing.TU_MAX_DISPLAY_LEN;
        } else {
            return StringTools.Namespacing.RS_MAX_DISPLAY_LEN;
        }
    }

    static member3701(A: number) {
        return ((A >> 24) & 255) + '.' + ((A >> 16) & 255) + '.' + ((A >> 8) & 255) + '.' + (A & 255);
    }
}
const m = 'A'.charCodeAt(0);
const o = 'Z'.charCodeAt(0);
const t = 'a'.charCodeAt(0);
const u = 'z'.charCodeAt(0);
const r = '0'.charCodeAt(0);
const g = '9'.charCodeAt(0);

function z(A: string) {
    return A === '\xA0' || A === ' ' || A === '_' || A === '-';
}
