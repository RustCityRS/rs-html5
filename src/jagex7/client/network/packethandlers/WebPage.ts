// 858 bootstrap.lw (module 634)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { SystemTimer } from '../../../hal/time/SystemTimer';
import { JavascriptFunction } from '../../web/JavascriptFunction';
import { ModeWhere } from '../../../constants/ModeWhere';

ServerProt.UPDATE_SITESETTINGS.handler = (packet, size) => {
    const q = packet.gjstr();
    const j = client.clientParameters.COOKIE_PREFIX.value;
    const k = client.clientParameters.COOKIE_HOST.value;
    const m = 3 * 365 * 24 * 60 * 60;
    let o = j + 'settings=' + q + '; version=1; path=/; domain=' + k;
    if (q.length === 0) {
        o = o + '; Expires=Thu, 01-Jan-1970 00:00:00 GMT; Max-Age=0';
    } else {
        o = o + '; Expires=' + new Date(SystemTimer.currentTimeMillis() + m * 1000).toUTCString() + '; Max-Age=' + m;
    }
    document.cookie = o;
};
ServerProt.URL_OPEN.handler = (packet, size) => {
    const o = packet.g1() === 1;
    const k = packet.gjstrenc(size - 1);
    if (o) {
        let j = packet.gjstrenc(size - k.length - 1);
        if (j.length === 0) {
            j = k;
        }
        openURL(j);
    } else {
        openURL(k);
    }
};
ServerProt.SOCIAL_NETWORK_LOGOUT.handler = (packet, size) => {
    const j = packet.gjstrenc(size);
    openURL(j);
};
function openURL(url: string): void {
    checkPopup(window.open(url, '_blank'), url);
    window.focus();
}

function reportPopup(popup: Window | null | undefined, url: string): void {
    let title: string | undefined;
    if (popup !== undefined && popup.document !== undefined) {
        title = popup.document.title;
    }
    JavascriptFunction.invoke(JavascriptFunction.member9499, [url, title]);
}

function checkPopup(popup: Window | null | undefined, url: string): void {
    if (popup !== undefined && !popup.closed) {
        setTimeout(() => {
            if (popup.innerHeight === undefined || popup.innerHeight === 0) {
                reportPopup(popup, url);
            }
        }, 1000);
    } else {
        reportPopup(popup, url);
    }
}

export class WebPage {
    static member9512(url: string, newWindow: boolean): void {
        const target = newWindow ? '_blank' : '_top';
        const popup = window.open(url, target, 'height=' + screen.height + ',width=' + screen.width);
        checkPopup(popup, url);
        window.focus();
    }

    static getHTTPURL(host = 'www', secure?: boolean): string {
        const mode = client.clientParameters.MODEWHERE.value;
        if (mode === ModeWhere.WTRC) {
            host += '-wtrc';
        } else if (mode === ModeWhere.WTQA) {
            host += '-wtqa';
        } else if (mode === ModeWhere.WTWIP) {
            host += '-wtwip';
        } else if (mode === ModeWhere.WTI) {
            host += '-wti';
        } else if (mode === ModeWhere.DEMO) {
            host += '-demo';
        } else if (mode === ModeWhere.LOCAL) {
            host = 'local';
        }
        const settings = client.clientParameters.SITESETTINGS.value;
        const suffix = settings === undefined ? '' : '/p=' + settings;
        const domain = client.clientParameters.MODE_GAME.value.domain$0 + '.com';
        const scheme = secure ? 'https://' : 'http://';
        return (
            scheme +
            host +
            '.' +
            domain +
            '/l=' +
            client.clientParameters.LANG.value.id +
            '/a=' +
            client.clientParameters.AFFILIATE_ID.value +
            suffix +
            '/'
        );
    }
}
