// 858 bootstrap.qq (module 797)
import type { Client } from '../../../../Client';
import { HTTPRequest } from '../../../hal/http/HTTPRequest';

export class ClientError {
    static setDisplayName(h: string) {
        d = h;
    }

    static init(k: typeof Client, h: number, j: number, i: string) {
        a = k;
        b = h;
        e = j;
        c = i;
    }

    static reportError(i: { member3463?: string; stack?: string }, k: string) {
        let h = '';
        if (i.member3463 !== undefined && (i.stack === undefined || i.stack.indexOf(i.member3463) === -1)) {
            h += i.member3463 + '\n';
        }
        if (i.stack !== undefined) {
            h += i.stack;
        }
        if (k !== undefined) {
            h += ' | ' + k;
        }
        const j = {
            u: d,
            c: b,
            cs: e,
            n: c,
            uas: navigator.userAgent,
            e: h
        };
        HTTPRequest.get(a.worldSwitcher.member7024().getHTTPURL() + '/clienterror.ws', j);
    }
}
let a: typeof Client;
let d = '';
let b: number | string = '';
let e: number | string = '';
let c = '';
