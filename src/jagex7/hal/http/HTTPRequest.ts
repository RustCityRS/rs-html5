// 858 bootstrap.cce (module 282)
export class HTTPRequest {
    declare static member3517: number;
    declare static member3518: number;
    declare static member3519: number;
    declare static LOADING: number;
    declare static member3521: number;
    static get(i, n?: any, j?: any, m?: any, h?: any) {
        let k = i;
        let e;
        if (j) {
            e = a(n);
        } else {
            let g = k.indexOf('?') !== -1;
            if (n !== undefined && n !== null) {
                k += (g ? '&' : '?') + a(n);
                g = false;
            }
            k += (g ? '&' : '?') + 'antiCachingTimestamp=' + Date.now();
        }
        return d(k, e, m, h);
    }
}
HTTPRequest.member3517 = 0;
HTTPRequest.member3518 = 1;
HTTPRequest.member3519 = 2;
HTTPRequest.LOADING = 3;
HTTPRequest.member3521 = 4;
var d = function (m, g, k, h) {
    let e = false;
    let i = undefined;
    let n;
    const xmlHttpRequest = new XMLHttpRequest();
    if (k !== undefined && k > 0) {
        n = setTimeout(b, k, xmlHttpRequest);
    }
    if (h !== undefined) {
        xmlHttpRequest.responseType = h;
    }
    xmlHttpRequest.onreadystatechange = function () {
        if (this.readyState === HTTPRequest.member3521) {
            e = true;
            if (n !== undefined) {
                clearTimeout(n);
            }
            if (i !== undefined) {
                i(xmlHttpRequest);
            }
        }
    };
    if (g !== undefined) {
        xmlHttpRequest.open('POST', m, true);
        xmlHttpRequest.send(g);
    } else {
        xmlHttpRequest.open('GET', m, true);
        xmlHttpRequest.send();
    }
    return function (o) {
        i = o;
        if (e === true) {
            i(xmlHttpRequest);
        }
    };
};
var a = function (i) {
    let h = '';
    let g = true;
    if (i !== undefined && i !== null) {
        for (let e in i) {
            h += (g ? '' : '&') + encodeURIComponent(e) + '=' + encodeURIComponent(i[e]);
            g = false;
        }
    }
    return h;
};
var b = function (e) {
    e.abort();
};
