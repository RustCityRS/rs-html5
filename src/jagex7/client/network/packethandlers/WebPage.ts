import type { Packet } from '../../../bytepacking/Packet';
import { ModeWhere } from '../../../constants/ModeWhere';
import { SystemTimer } from '../../../hal/time/SystemTimer';
import { class_137 } from '../../../unidentified/class_137';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 822 obf: bootstrap.bzd.g
let method_4688: (arg0: unknown) => void;

// 822 obf: bootstrap.bzd.d
let field_5729: {
    // 822 obf: bootstrap.clientParameters
    clientParameters: {
        field_2560: { value: string };
        field_2561: { value: string };
        field_1821: { value: unknown };
        field_2562: { value: string };
        field_2563: { value: { domain$0: string } };
        field_2564: { value: { id: number } };
        field_2565: { value: string };
    };
};

// 822 obf: bootstrap.tk._fmd._bdy
class_137.field_2238.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.method_841();
    const var2 = field_5729.clientParameters.field_2560.value;
    const var3 = field_5729.clientParameters.field_2561.value;
    const var4 = 94608e3;
    let var5 = var2 + 'settings=' + var1 + '; version=1; path=/; domain=' + var3;
    if (var1.length === 0) {
        var5 = var5 + '; Expires=Thu, 01-Jan-1970 00:00:00 GMT; Max-Age=0';
    } else {
        var5 = var5 + '; Expires=' + new Date(SystemTimer.method_2157() + var4 * 1e3).toUTCString() + '; Max-Age=' + var4;
    }
    (document as typeof document & { field_2566: string }).field_2566 = '"' + var5 + '"';
};

// 822 obf: bootstrap.tk._fmf._bdy
class_137.field_2239.method_2159 = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_843(arg1 - 1);
    if (var1) {
        let var3 = arg0.method_843(arg1 - var2.length - 1);
        if (var3.length === 0) {
            var3 = var2;
        }
        method_4688(var3);
    } else {
        method_4688(var2);
    }
};

// 822 obf: bootstrap.tk._fqy
(class_137.method_2078 as
    | { field_1902: number; field_1903: number }
    | ((
          arg0: {
              // 822 obf: bootstrap._jby
              method_843: (arg0: unknown) => unknown;
          },
          arg1: unknown
      ) => void)) = (
    arg0: {
        // 822 obf: bootstrap._jby
        method_843: (arg0: unknown) => unknown;
    },
    arg1: unknown
): void => {
    const var1 = arg0.method_843(arg1);
    method_4688(var1);
};

// 822 obf: bootstrap.bzd.g
method_4688 = (arg0: unknown): void => {
    method_4690(window.open(arg0 as string | URL | undefined, '_blank')!, arg0);
    window.focus();
};

// 822 obf: bootstrap.bzd.c
const method_4689 = (
    arg0: {
        // 822 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    let var1: unknown;
    if (arg0 !== undefined && arg0.document !== undefined) {
        var1 = arg0.document.title;
    }
    JavascriptFunction.method_2038(JavascriptFunction.field_2093, [arg1, var1]);
};

// 822 obf: bootstrap.bzd.a
const method_4690 = (
    arg0: {
        // 822 obf: bootstrap.closed
        closed: unknown;
        // 822 obf: bootstrap.innerHeight
        innerHeight: number;
        // 822 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    if (arg0 !== undefined && !arg0.closed) {
        setTimeout((): void => {
            if (arg0.innerHeight === undefined || arg0.innerHeight === 0) {
                method_4689(arg0, arg1);
            }
        }, 1e3);
    } else {
        method_4689(arg0, arg1);
    }
};

// 822 obf: bootstrap.bzd.e
// 822 obf: bootstrap.bzd
export class WebPage {
    private constructor() {}

    // 822 obf: bootstrap.bzd._bg
    static method_1(arg0: {
        // 822 obf: bootstrap.clientParameters
        clientParameters: {
            field_2560: { value: string };
            field_2561: { value: string };
            field_1821: { value: unknown };
            field_2562: { value: string };
            field_2563: { value: { domain$0: string } };
            field_2564: { value: { id: number } };
            field_2565: { value: string };
        };
    }): void {
        field_5729 = arg0;
    }

    // 822 obf: bootstrap.bzd._nje
    static method_2158(arg0: string, arg1: boolean): void {
        let var1: unknown;
        if (arg1) {
            var1 = window.open(arg0, '_blank', 'height=' + screen.height + ',width=' + screen.width);
        } else {
            var1 = window.open(arg0, '_top', 'height=' + screen.height + ',width=' + screen.width);
        }
        method_4690(
            var1 as {
                // 822 obf: bootstrap.closed
                closed: unknown;
                // 822 obf: bootstrap.innerHeight
                innerHeight: number;
                // 822 obf: bootstrap.document
                document: { title: unknown };
            },
            arg0
        );
        window.focus();
    }

    // 822 obf: bootstrap.bzd._nji
    static method_2084(arg0?: string, arg1?: boolean): string {
        if (arg0 === undefined) {
            arg0 = 'www';
        }
        const var1 = field_5729.clientParameters.field_1821.value;
        if (var1 === ModeWhere.field_1296) {
            arg0 += '-wtrc';
        } else if (var1 === ModeWhere.field_1295) {
            arg0 += '-wtqa';
        } else if (var1 === ModeWhere.field_1293) {
            arg0 += '-wtwip';
        } else if (var1 === ModeWhere.field_1294) {
            arg0 += '-wti';
        } else if (var1 === ModeWhere.field_1299) {
            arg0 += '-demo';
        } else if (var1 === ModeWhere.field_1291) {
            arg0 = 'local';
        }

        let var2 = '';
        const var3 = field_5729.clientParameters.field_2562.value;
        if (var3 !== undefined) {
            var2 = '/p=' + var3;
        }
        const var4 = field_5729.clientParameters.field_2563.value.domain$0 + '.com';
        const var5 = arg1 ? 'https://' : 'http://';
        return (
            var5 +
            arg0 +
            '.' +
            var4 +
            '/l=' +
            field_5729.clientParameters.field_2564.value.id +
            '/a=' +
            field_5729.clientParameters.field_2565.value +
            var2 +
            '/'
        );
    }
}
