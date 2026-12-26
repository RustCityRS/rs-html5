import type { Packet } from '../../../bytepacking/Packet';
import { ModeWhere } from '../../../constants/ModeWhere';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { SystemTimer } from '../../../hal/time/SystemTimer';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 831 obf: bootstrap.ts.h
let method_4905: (arg0: unknown) => void;

// 831 obf: bootstrap.ts.c
let field_6354: {
    // 831 obf: bootstrap.clientParameters
    clientParameters: {
        field_3840: { value: string };
        field_3592: { value: string };
        field_2326: { value: unknown };
        field_3841: { value: string };
        field_2698: { value: { domain$0: string } };
        field_2699: { value: { id: number } };
        field_3594: { value: string };
    };
};

// 831 obf: bootstrap.cbl._fmv._bel
ServerProt.field_166.handler = (arg0, arg1): void => {
    const var1 = arg0.method_241();
    const var2 = field_6354.clientParameters.field_3840.value;
    const var3 = field_6354.clientParameters.field_3592.value;
    const var4 = 94608e3;
    let var5 = var2 + 'settings=' + var1 + '; version=1; path=/; domain=' + var3;
    if (var1.length === 0) {
        var5 = var5 + '; Expires=Thu, 01-Jan-1970 00:00:00 GMT; Max-Age=0';
    } else {
        var5 = var5 + '; Expires=' + new Date(SystemTimer.method_3083() + var4 * 1e3).toUTCString() + '; Max-Age=' + var4;
    }
    (document as typeof document & { field_3599: string }).field_3599 = '"' + var5 + '"';
};

// 831 obf: bootstrap.cbl._fmx._bel
ServerProt.field_167.handler = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_243(arg1 - 1);
    if (var1) {
        let var3 = arg0.method_243(arg1 - var2.length - 1);
        if (var3.length === 0) {
            var3 = var2;
        }
        method_4905(var3);
    } else {
        method_4905(var2);
    }
};

// 831 obf: bootstrap.cbl._fro
(ServerProt.method_41 as
    | { field_105: number; field_106: number }
    | ((
          arg0: {
              // 831 obf: bootstrap._jhq
              method_243: (arg0: unknown) => unknown;
          },
          arg1: unknown
      ) => void)) = (
    arg0: {
        // 831 obf: bootstrap._jhq
        method_243: (arg0: unknown) => unknown;
    },
    arg1: unknown
): void => {
    const var1 = arg0.method_243(arg1);
    method_4905(var1);
};

// 831 obf: bootstrap.ts.h
method_4905 = (arg0: unknown): void => {
    method_4907(window.open(arg0 as string | URL | undefined, '_blank')!, arg0);
    window.focus();
};

// 831 obf: bootstrap.ts.b
const method_4906 = (
    arg0: {
        // 831 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    let var1: unknown;
    if (arg0 !== undefined && arg0.document !== undefined) {
        var1 = arg0.document.title;
    }
    JavascriptFunction.method_88(JavascriptFunction.field_500, [arg1, var1]);
};

// 831 obf: bootstrap.ts.a
const method_4907 = (
    arg0: {
        // 831 obf: bootstrap.closed
        closed: unknown;
        // 831 obf: bootstrap.innerHeight
        innerHeight: number;
        // 831 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    if (arg0 !== undefined && !arg0.closed) {
        setTimeout((): void => {
            if (arg0.innerHeight === undefined || arg0.innerHeight === 0) {
                method_4906(arg0, arg1);
            }
        }, 1e3);
    } else {
        method_4906(arg0, arg1);
    }
};

// 831 obf: bootstrap.ts.e
// 831 obf: bootstrap.ts
export class WebPage {
    private constructor() {}

    // 831 obf: bootstrap.ts._bg
    static method_21(arg0: {
        // 831 obf: bootstrap.clientParameters
        clientParameters: {
            field_3840: { value: string };
            field_3592: { value: string };
            field_2326: { value: unknown };
            field_3841: { value: string };
            field_2698: { value: { domain$0: string } };
            field_2699: { value: { id: number } };
            field_3594: { value: string };
        };
    }): void {
        field_6354 = arg0;
    }

    // 831 obf: bootstrap.ts._npk
    static method_3515(arg0: string, arg1: boolean): void {
        let var1: unknown;
        if (arg1) {
            var1 = window.open(arg0, '_blank', 'height=' + screen.height + ',width=' + screen.width);
        } else {
            var1 = window.open(arg0, '_top', 'height=' + screen.height + ',width=' + screen.width);
        }
        method_4907(
            var1 as {
                // 831 obf: bootstrap.closed
                closed: unknown;
                // 831 obf: bootstrap.innerHeight
                innerHeight: number;
                // 831 obf: bootstrap.document
                document: { title: unknown };
            },
            arg0
        );
        window.focus();
    }

    // 831 obf: bootstrap.ts._npn
    static method_2568(arg0?: string, arg1?: boolean): string {
        if (arg0 === undefined) {
            arg0 = 'www';
        }
        const var1 = field_6354.clientParameters.field_2326.value;
        if (var1 === ModeWhere.field_366) {
            arg0 += '-wtrc';
        } else if (var1 === ModeWhere.field_365) {
            arg0 += '-wtqa';
        } else if (var1 === ModeWhere.field_363) {
            arg0 += '-wtwip';
        } else if (var1 === ModeWhere.field_364) {
            arg0 += '-wti';
        } else if (var1 === ModeWhere.field_369) {
            arg0 += '-demo';
        } else if (var1 === ModeWhere.field_361) {
            arg0 = 'local';
        }

        let var2 = '';
        const var3 = field_6354.clientParameters.field_3841.value;
        if (var3 !== undefined) {
            var2 = '/p=' + var3;
        }
        const var4 = field_6354.clientParameters.field_2698.value.domain$0 + '.com';
        const var5 = arg1 ? 'https://' : 'http://';
        return (
            var5 +
            arg0 +
            '.' +
            var4 +
            '/l=' +
            field_6354.clientParameters.field_2699.value.id +
            '/a=' +
            field_6354.clientParameters.field_3594.value +
            var2 +
            '/'
        );
    }
}
