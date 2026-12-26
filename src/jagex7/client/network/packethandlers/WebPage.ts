import type { Packet } from '../../../bytepacking/Packet';
import { ModeWhere } from '../../../constants/ModeWhere';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { SystemTimer } from '../../../hal/time/SystemTimer';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 858 obf: bootstrap.lw.h
let method_3906: (arg0: unknown) => void;

// 858 obf: bootstrap.lw.c
let field_4571: {
    // 858 obf: bootstrap.clientParameters
    clientParameters: {
        COOKIE_PREFIX: { value: string };
        COOKIE_HOST: { value: string };
        MODEWHERE: { value: unknown };
        SITESETTINGS: { value: string };
        MODE_GAME: { value: { domain$0: string } };
        LANG: { value: { id: number } };
        AFFILIATE_ID: { value: string };
    };
};

// 858 obf: bootstrap.bih._fit._bec
ServerProt.UPDATE_SITESETTINGS.handler = (arg0, arg1): void => {
    const var1 = arg0.gjstr();
    const var2 = field_4571.clientParameters.COOKIE_PREFIX.value;
    const var3 = field_4571.clientParameters.COOKIE_HOST.value;
    const var4 = 94608e3;
    let var5 = var2 + 'settings=' + var1 + '; version=1; path=/; domain=' + var3;
    if (var1.length === 0) {
        var5 = var5 + '; Expires=Thu, 01-Jan-1970 00:00:00 GMT; Max-Age=0';
    } else {
        var5 = var5 + '; Expires=' + new Date(SystemTimer.method_1639() + var4 * 1e3).toUTCString() + '; Max-Age=' + var4;
    }
    (document as typeof document & { field_1773: string }).field_1773 = '"' + var5 + '"';
};

// 858 obf: bootstrap.bih._fiv._bec
ServerProt.URL_OPEN.handler = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_28(arg1 - 1);
    if (var1) {
        let var3 = arg0.method_28(arg1 - var2.length - 1);
        if (var3.length === 0) {
            var3 = var2;
        }
        method_3906(var3);
    } else {
        method_3906(var2);
    }
};

// 858 obf: bootstrap.bih._fnm
(ServerProt.SOCIAL_NETWORK_LOGOUT as
    | { protID: number; protSize: number }
    | ((
          arg0: {
              // 858 obf: bootstrap._jfj
              method_28: (arg0: unknown) => unknown;
          },
          arg1: unknown
      ) => void)) = (
    arg0: {
        // 858 obf: bootstrap._jfj
        method_28: (arg0: unknown) => unknown;
    },
    arg1: unknown
): void => {
    const var1 = arg0.method_28(arg1);
    method_3906(var1);
};

// 858 obf: bootstrap.lw.h
method_3906 = (arg0: unknown): void => {
    method_3908(window.open(arg0 as string | URL | undefined, '_blank')!, arg0);
    window.focus();
};

// 858 obf: bootstrap.lw.d
const method_3907 = (
    arg0: {
        // 858 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    let var1: unknown;
    if (arg0 !== undefined && arg0.document !== undefined) {
        var1 = arg0.document.title;
    }
    JavascriptFunction.method_2575(JavascriptFunction.field_2139, [arg1, var1]);
};

// 858 obf: bootstrap.lw.b
const method_3908 = (
    arg0: {
        // 858 obf: bootstrap.closed
        closed: unknown;
        // 858 obf: bootstrap.innerHeight
        innerHeight: number;
        // 858 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    if (arg0 !== undefined && !arg0.closed) {
        setTimeout((): void => {
            if (arg0.innerHeight === undefined || arg0.innerHeight === 0) {
                method_3907(arg0, arg1);
            }
        }, 1e3);
    } else {
        method_3907(arg0, arg1);
    }
};

// 858 obf: bootstrap.lw.g
// 858 obf: bootstrap.lw
export class WebPage {
    private constructor() {}

    // 858 obf: bootstrap.lw._bf
    static method_7(arg0: {
        // 858 obf: bootstrap.clientParameters
        clientParameters: {
            COOKIE_PREFIX: { value: string };
            COOKIE_HOST: { value: string };
            MODEWHERE: { value: unknown };
            SITESETTINGS: { value: string };
            MODE_GAME: { value: { domain$0: string } };
            LANG: { value: { id: number } };
            AFFILIATE_ID: { value: string };
        };
    }): void {
        field_4571 = arg0;
    }

    // 858 obf: bootstrap.lw._nnv
    static method_2582(arg0: string, arg1: boolean): void {
        let var1: unknown;
        if (arg1) {
            var1 = window.open(arg0, '_blank', 'height=' + screen.height + ',width=' + screen.width);
        } else {
            var1 = window.open(arg0, '_top', 'height=' + screen.height + ',width=' + screen.width);
        }
        method_3908(
            var1 as {
                // 858 obf: bootstrap.closed
                closed: unknown;
                // 858 obf: bootstrap.innerHeight
                innerHeight: number;
                // 858 obf: bootstrap.document
                document: { title: unknown };
            },
            arg0
        );
        window.focus();
    }

    // 858 obf: bootstrap.lw._nny
    static getHTTPURL(arg0?: string, arg1?: boolean): string {
        if (arg0 === undefined) {
            arg0 = 'www';
        }
        const var1 = field_4571.clientParameters.MODEWHERE.value;
        if (var1 === ModeWhere.WTRC) {
            arg0 += '-wtrc';
        } else if (var1 === ModeWhere.WTQA) {
            arg0 += '-wtqa';
        } else if (var1 === ModeWhere.WTWIP) {
            arg0 += '-wtwip';
        } else if (var1 === ModeWhere.WTI) {
            arg0 += '-wti';
        } else if (var1 === ModeWhere.DEMO) {
            arg0 += '-demo';
        } else if (var1 === ModeWhere.LOCAL) {
            arg0 = 'local';
        }

        let var2 = '';
        const var3 = field_4571.clientParameters.SITESETTINGS.value;
        if (var3 !== undefined) {
            var2 = '/p=' + var3;
        }
        const var4 = field_4571.clientParameters.MODE_GAME.value.domain$0 + '.com';
        const var5 = arg1 ? 'https://' : 'http://';
        return (
            var5 +
            arg0 +
            '.' +
            var4 +
            '/l=' +
            field_4571.clientParameters.LANG.value.id +
            '/a=' +
            field_4571.clientParameters.AFFILIATE_ID.value +
            var2 +
            '/'
        );
    }
}
