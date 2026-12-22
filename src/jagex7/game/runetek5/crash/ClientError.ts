// 858 bootstrap.qq (module 797)
import { HTTPRequest } from '../../../hal/http/HTTPRequest';
export class ClientError {
    static member2984(h) {
        d = h;
    }
    static init(k, h, j, i) {
        a = k;
        b = h;
        e = j;
        c = i;
    }
    static reportError(i, k) {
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
var a;
var d = '';
var b = '';
var e = '';
var c = '';
