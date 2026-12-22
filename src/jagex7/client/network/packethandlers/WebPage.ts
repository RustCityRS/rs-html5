// 858 bootstrap.lw (module 634)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { SystemTimer } from '../../../hal/time/SystemTimer';
import { JavascriptFunction } from '../../web/JavascriptFunction';
import { ModeWhere } from '../../../constants/ModeWhere';
export const WebPage = {} as { init: typeof init; member9512: typeof e; getHTTPURL: typeof a };
let c;
const init = function (j) {
    c = j;
};
WebPage.init = init;
ServerProt.UPDATE_SITESETTINGS.handler = function (packet, size) {
    const q = packet.gjstr();
    const j = c.clientParameters.COOKIE_PREFIX.value;
    const k = c.clientParameters.COOKIE_HOST.value;
    const m = 3 * 365 * 24 * 60 * 60;
    let o = j + 'settings=' + q + '; version=1; path=/; domain=' + k;
    if (q.length === 0) {
        o = o + '; Expires=Thu, 01-Jan-1970 00:00:00 GMT; Max-Age=0';
    } else {
        o = o + '; Expires=' + new Date(SystemTimer.member7061() + m * 1000).toUTCString() + '; Max-Age=' + m;
    }
    document.cookie = o;
};
ServerProt.URL_OPEN.handler = function (packet, size) {
    const o = packet.g1() === 1;
    const k = packet.gjstrenc(size - 1);
    if (o) {
        let j = packet.gjstrenc(size - k.length - 1);
        if (j.length === 0) {
            j = k;
        }
        h(j);
    } else {
        h(k);
    }
};
ServerProt.SOCIAL_NETWORK_LOGOUT.handler = function (packet, size) {
    const j = packet.gjstrenc(size);
    h(j);
};
var h = function (j) {
    b(window.open(j, '_blank'), j);
    window.focus();
};
const d = function (k, j) {
    let m;
    if (k !== undefined && k.document !== undefined) {
        m = k.document.title;
    }
    JavascriptFunction.member9501(JavascriptFunction.member9499, [j, m]);
};
var b = function (k, j) {
    if (k !== undefined && !k.closed) {
        setTimeout(function () {
            if (k.innerHeight === undefined || k.innerHeight === 0) {
                d(k, j);
            }
        }, 1000);
    } else {
        d(k, j);
    }
};
const e = function (k, j) {
    let m;
    if (j) {
        m = window.open(k, '_blank', 'height=' + screen.height + ',width=' + screen.width);
    } else {
        m = window.open(k, '_top', 'height=' + screen.height + ',width=' + screen.width);
    }
    b(m, k);
    window.focus();
};
WebPage.member9512 = e;
const a = function (o?: any, m?: any) {
    if (o === undefined) {
        o = 'www';
    }
    const j = c.clientParameters.MODEWHERE.value;
    if (j === ModeWhere.WTRC) {
        o += '-wtrc';
    } else if (j === ModeWhere.WTQA) {
        o += '-wtqa';
    } else if (j === ModeWhere.WTWIP) {
        o += '-wtwip';
    } else if (j === ModeWhere.WTI) {
        o += '-wti';
    } else if (j === ModeWhere.DEMO) {
        o += '-demo';
    } else if (j === ModeWhere.LOCAL) {
        o = 'local';
    }
    let r = '';
    const k = c.clientParameters.SITESETTINGS.value;
    if (k !== undefined) {
        r = '/p=' + k;
    }
    const n = c.clientParameters.MODE_GAME.value.domain$0 + '.com';
    const q = m ? 'https://' : 'http://';
    return q + o + '.' + n + '/l=' + c.clientParameters.LANG.value.id + '/a=' + c.clientParameters.AFFILIATE_ID.value + r + '/';
};
WebPage.getHTTPURL = a;
