import type { Packet } from '../../../bytepacking/Packet';
import { ModeWhere } from '../../../constants/ModeWhere';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { SystemTimer } from '../../../hal/time/SystemTimer';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 854 obf: bootstrap.ee.g
let method_4811: (arg0: unknown) => void;

// 854 obf: bootstrap.ee.b
let field_6072: {
    // 854 obf: bootstrap.clientParameters
    clientParameters: {
        field_2605: { value: string };
        field_2606: { value: string };
        field_2584: { value: unknown };
        field_2601: { value: string };
        field_2586: { value: { domain$0: string } };
        field_2597: { value: { id: number } };
        field_2598: { value: string };
    };
};

// 854 obf: bootstrap.vu._fjo._bds
ServerProt.field_2449.handler = (arg0, arg1): void => {
    const var1 = arg0.method_111();
    const var2 = field_6072.clientParameters.field_2605.value;
    const var3 = field_6072.clientParameters.field_2606.value;
    const var4 = 94608e3;
    let var5 = var2 + 'settings=' + var1 + '; version=1; path=/; domain=' + var3;
    if (var1.length === 0) {
        var5 = var5 + '; Expires=Thu, 01-Jan-1970 00:00:00 GMT; Max-Age=0';
    } else {
        var5 = var5 + '; Expires=' + new Date(SystemTimer.method_2155() + var4 * 1e3).toUTCString() + '; Max-Age=' + var4;
    }
    (document as typeof document & { field_3379: string }).field_3379 = '"' + var5 + '"';
};

// 854 obf: bootstrap.vu._fjp._bds
ServerProt.field_2450.handler = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_176(arg1 - 1);
    if (var1) {
        let var3 = arg0.method_176(arg1 - var2.length - 1);
        if (var3.length === 0) {
            var3 = var2;
        }
        method_4811(var3);
    } else {
        method_4811(var2);
    }
};

// 854 obf: bootstrap.vu._foe
(ServerProt.method_2152 as
    | { field_2390: number; field_2391: number }
    | ((
          arg0: {
              // 854 obf: bootstrap._jfm
              method_176: (arg0: unknown) => unknown;
          },
          arg1: unknown
      ) => void)) = (
    arg0: {
        // 854 obf: bootstrap._jfm
        method_176: (arg0: unknown) => unknown;
    },
    arg1: unknown
): void => {
    const var1 = arg0.method_176(arg1);
    method_4811(var1);
};

// 854 obf: bootstrap.ee.g
method_4811 = (arg0: unknown): void => {
    method_4813(window.open(arg0 as string | URL | undefined, '_blank')!, arg0);
    window.focus();
};

// 854 obf: bootstrap.ee.c
const method_4812 = (
    arg0: {
        // 854 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    let var1: unknown;
    if (arg0 !== undefined && arg0.document !== undefined) {
        var1 = arg0.document.title;
    }
    JavascriptFunction.method_2879(JavascriptFunction.field_3377, [arg1, var1]);
};

// 854 obf: bootstrap.ee.a
const method_4813 = (
    arg0: {
        // 854 obf: bootstrap.closed
        closed: unknown;
        // 854 obf: bootstrap.innerHeight
        innerHeight: number;
        // 854 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    if (arg0 !== undefined && !arg0.closed) {
        setTimeout((): void => {
            if (arg0.innerHeight === undefined || arg0.innerHeight === 0) {
                method_4812(arg0, arg1);
            }
        }, 1e3);
    } else {
        method_4812(arg0, arg1);
    }
};

// 854 obf: bootstrap.ee.d
// 854 obf: bootstrap.ee
export class WebPage {
    private constructor() {}

    // 854 obf: bootstrap.ee._bg
    static method_1(arg0: {
        // 854 obf: bootstrap.clientParameters
        clientParameters: {
            field_2605: { value: string };
            field_2606: { value: string };
            field_2584: { value: unknown };
            field_2601: { value: string };
            field_2586: { value: { domain$0: string } };
            field_2597: { value: { id: number } };
            field_2598: { value: string };
        };
    }): void {
        field_6072 = arg0;
    }

    // 854 obf: bootstrap.ee._nof
    static method_2880(arg0: string, arg1: boolean): void {
        let var1: unknown;
        if (arg1) {
            var1 = window.open(arg0, '_blank', 'height=' + screen.height + ',width=' + screen.width);
        } else {
            var1 = window.open(arg0, '_top', 'height=' + screen.height + ',width=' + screen.width);
        }
        method_4813(
            var1 as {
                // 854 obf: bootstrap.closed
                closed: unknown;
                // 854 obf: bootstrap.innerHeight
                innerHeight: number;
                // 854 obf: bootstrap.document
                document: { title: unknown };
            },
            arg0
        );
        window.focus();
    }

    // 854 obf: bootstrap.ee._noi
    static method_2297(arg0?: string, arg1?: boolean): string {
        if (arg0 === undefined) {
            arg0 = 'www';
        }
        const var1 = field_6072.clientParameters.field_2584.value;
        if (var1 === ModeWhere.field_1061) {
            arg0 += '-wtrc';
        } else if (var1 === ModeWhere.field_1060) {
            arg0 += '-wtqa';
        } else if (var1 === ModeWhere.field_1058) {
            arg0 += '-wtwip';
        } else if (var1 === ModeWhere.field_1059) {
            arg0 += '-wti';
        } else if (var1 === ModeWhere.field_1064) {
            arg0 += '-demo';
        } else if (var1 === ModeWhere.field_1056) {
            arg0 = 'local';
        }

        let var2 = '';
        const var3 = field_6072.clientParameters.field_2601.value;
        if (var3 !== undefined) {
            var2 = '/p=' + var3;
        }
        const var4 = field_6072.clientParameters.field_2586.value.domain$0 + '.com';
        const var5 = arg1 ? 'https://' : 'http://';
        return (
            var5 +
            arg0 +
            '.' +
            var4 +
            '/l=' +
            field_6072.clientParameters.field_2597.value.id +
            '/a=' +
            field_6072.clientParameters.field_2598.value +
            var2 +
            '/'
        );
    }
}
