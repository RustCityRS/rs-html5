import type { Packet } from '../../../bytepacking/Packet';
import { ModeWhere } from '../../../constants/ModeWhere';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { SystemTimer } from '../../../hal/time/SystemTimer';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 855 obf: bootstrap.bqw.g
let method_4929: (arg0: unknown) => void;

// 855 obf: bootstrap.bqw.c
let field_6287: {
    // 855 obf: bootstrap.clientParameters
    clientParameters: {
        field_3640: { value: string };
        field_3330: { value: string };
        field_3326: { value: unknown };
        field_3641: { value: string };
        field_2739: { value: { domain$0: string } };
        field_1633: { value: { id: number } };
        field_3332: { value: string };
    };
};

// 855 obf: bootstrap.zs._fiw._bdo
ServerProt.field_2557.handler = (arg0, arg1): void => {
    const var1 = arg0.method_661();
    const var2 = field_6287.clientParameters.field_3640.value;
    const var3 = field_6287.clientParameters.field_3330.value;
    const var4 = 94608e3;
    let var5 = var2 + 'settings=' + var1 + '; version=1; path=/; domain=' + var3;
    if (var1.length === 0) {
        var5 = var5 + '; Expires=Thu, 01-Jan-1970 00:00:00 GMT; Max-Age=0';
    } else {
        var5 = var5 + '; Expires=' + new Date(SystemTimer.method_2418() + var4 * 1e3).toUTCString() + '; Max-Age=' + var4;
    }
    (document as typeof document & { field_3335: string }).field_3335 = '"' + var5 + '"';
};

// 855 obf: bootstrap.zs._fiy._bdo
ServerProt.field_2558.handler = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_663(arg1 - 1);
    if (var1) {
        let var3 = arg0.method_663(arg1 - var2.length - 1);
        if (var3.length === 0) {
            var3 = var2;
        }
        method_4929(var3);
    } else {
        method_4929(var2);
    }
};

// 855 obf: bootstrap.zs._fnu
(ServerProt.method_2417 as
    | { field_1435: number; field_1436: number }
    | ((
          arg0: {
              // 855 obf: bootstrap._jfm
              method_663: (arg0: unknown) => unknown;
          },
          arg1: unknown
      ) => void)) = (
    arg0: {
        // 855 obf: bootstrap._jfm
        method_663: (arg0: unknown) => unknown;
    },
    arg1: unknown
): void => {
    const var1 = arg0.method_663(arg1);
    method_4929(var1);
};

// 855 obf: bootstrap.bqw.g
method_4929 = (arg0: unknown): void => {
    method_4931(window.open(arg0 as string | URL | undefined, '_blank')!, arg0);
    window.focus();
};

// 855 obf: bootstrap.bqw.b
const method_4930 = (
    arg0: {
        // 855 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    let var1: unknown;
    if (arg0 !== undefined && arg0.document !== undefined) {
        var1 = arg0.document.title;
    }
    JavascriptFunction.method_443(JavascriptFunction.field_782, [arg1, var1]);
};

// 855 obf: bootstrap.bqw.a
const method_4931 = (
    arg0: {
        // 855 obf: bootstrap.closed
        closed: unknown;
        // 855 obf: bootstrap.innerHeight
        innerHeight: number;
        // 855 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    if (arg0 !== undefined && !arg0.closed) {
        setTimeout((): void => {
            if (arg0.innerHeight === undefined || arg0.innerHeight === 0) {
                method_4930(arg0, arg1);
            }
        }, 1e3);
    } else {
        method_4930(arg0, arg1);
    }
};

// 855 obf: bootstrap.bqw.d
// 855 obf: bootstrap.bqw
export class WebPage {
    private constructor() {}

    // 855 obf: bootstrap.bqw._bg
    static method_1(arg0: {
        // 855 obf: bootstrap.clientParameters
        clientParameters: {
            field_3640: { value: string };
            field_3330: { value: string };
            field_3326: { value: unknown };
            field_3641: { value: string };
            field_2739: { value: { domain$0: string } };
            field_1633: { value: { id: number } };
            field_3332: { value: string };
        };
    }): void {
        field_6287 = arg0;
    }

    // 855 obf: bootstrap.bqw._nof
    static method_3591(arg0: string, arg1: boolean): void {
        let var1: unknown;
        if (arg1) {
            var1 = window.open(arg0, '_blank', 'height=' + screen.height + ',width=' + screen.width);
        } else {
            var1 = window.open(arg0, '_top', 'height=' + screen.height + ',width=' + screen.width);
        }
        method_4931(
            var1 as {
                // 855 obf: bootstrap.closed
                closed: unknown;
                // 855 obf: bootstrap.innerHeight
                innerHeight: number;
                // 855 obf: bootstrap.document
                document: { title: unknown };
            },
            arg0
        );
        window.focus();
    }

    // 855 obf: bootstrap.bqw._noi
    static method_2289(arg0?: string, arg1?: boolean): string {
        if (arg0 === undefined) {
            arg0 = 'www';
        }
        const var1 = field_6287.clientParameters.field_3326.value;
        if (var1 === ModeWhere.field_1120) {
            arg0 += '-wtrc';
        } else if (var1 === ModeWhere.field_1119) {
            arg0 += '-wtqa';
        } else if (var1 === ModeWhere.field_1117) {
            arg0 += '-wtwip';
        } else if (var1 === ModeWhere.field_1118) {
            arg0 += '-wti';
        } else if (var1 === ModeWhere.field_1123) {
            arg0 += '-demo';
        } else if (var1 === ModeWhere.field_1115) {
            arg0 = 'local';
        }

        let var2 = '';
        const var3 = field_6287.clientParameters.field_3641.value;
        if (var3 !== undefined) {
            var2 = '/p=' + var3;
        }
        const var4 = field_6287.clientParameters.field_2739.value.domain$0 + '.com';
        const var5 = arg1 ? 'https://' : 'http://';
        return (
            var5 +
            arg0 +
            '.' +
            var4 +
            '/l=' +
            field_6287.clientParameters.field_1633.value.id +
            '/a=' +
            field_6287.clientParameters.field_3332.value +
            var2 +
            '/'
        );
    }
}
