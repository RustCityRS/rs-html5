import type { Packet } from '../../../bytepacking/Packet';
import { ModeWhere } from '../../../constants/ModeWhere';
import { SystemTimer } from '../../../hal/time/SystemTimer';
import { class_110 } from '../../../unidentified/class_110';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 783 obf: bootstrap.bwv.f
let method_4456: (arg0: unknown) => void;

// 783 obf: bootstrap.bwv.c
let field_5376: {
    // 783 obf: bootstrap.clientParameters
    clientParameters: {
        field_2266: { value: string };
        field_2267: { value: string };
        field_2268: { value: unknown };
        field_2269: { value: string };
        field_2270: { value: { field_1820: string } };
        field_2271: { value: { id: number } };
        field_2272: { value: string };
    };
};

// 783 obf: bootstrap.gn._fgx._bdr
class_110.field_2126.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.method_190();
    const var2 = field_5376.clientParameters.field_2266.value;
    const var3 = field_5376.clientParameters.field_2267.value;
    const var4 = 94608e3;
    let var5 = var2 + 'settings=' + var1 + '; version=1; path=/; domain=' + var3;
    if (var1.length === 0) {
        var5 = var5 + '; Expires=Thu, 01-Jan-1970 00:00:00 GMT; Max-Age=0';
    } else {
        var5 = var5 + '; Expires=' + new Date(SystemTimer.method_1949() + var4 * 1e3).toUTCString() + '; Max-Age=' + var4;
    }
    (document as typeof document & { field_2273: string }).field_2273 = '"' + var5 + '"';
};

// 783 obf: bootstrap.gn._fgy._bdr
class_110.field_2127.method_1925 = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_484(arg1 - 1);
    if (var1) {
        let var3 = arg0.method_484(arg1 - var2.length - 1);
        if (var3.length === 0) {
            var3 = var2;
        }
        method_4456(var3);
    } else {
        method_4456(var2);
    }
};

// 783 obf: bootstrap.gn._flj
(class_110.method_1903 as
    | { field_2066: number; field_2067: number }
    | ((
          arg0: {
              // 783 obf: bootstrap._iui
              method_484: (arg0: unknown) => unknown;
          },
          arg1: unknown
      ) => void)) = (
    arg0: {
        // 783 obf: bootstrap._iui
        method_484: (arg0: unknown) => unknown;
    },
    arg1: unknown
): void => {
    const var1 = arg0.method_484(arg1);
    method_4456(var1);
};

// 783 obf: bootstrap.gn._flq._bdr
class_110.field_1724.method_1925 = (arg0, arg1: number): void => {
    const var1 = new ArrayBuffer(arg1);
    arg0.method_486(var1, 0, arg1);
};

// 783 obf: bootstrap.bwv.f
method_4456 = (arg0: unknown): void => {
    method_4458(window.open(arg0 as string | URL | undefined, '_blank')!, arg0);
    window.focus();
};

// 783 obf: bootstrap.bwv.b
const method_4457 = (
    arg0: {
        // 783 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    let var1: unknown;
    if (arg0 !== undefined && arg0.document !== undefined) {
        var1 = arg0.document.title;
    }
    JavascriptFunction.method_1749(JavascriptFunction.field_1728, [arg1, var1]);
};

// 783 obf: bootstrap.bwv.a
const method_4458 = (
    arg0: {
        // 783 obf: bootstrap.closed
        closed: unknown;
        // 783 obf: bootstrap.innerHeight
        innerHeight: number;
        // 783 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    if (arg0 !== undefined && !arg0.closed) {
        setTimeout((): void => {
            if (arg0.innerHeight === undefined || arg0.innerHeight === 0) {
                method_4457(arg0, arg1);
            }
        }, 1e3);
    } else {
        method_4457(arg0, arg1);
    }
};

// 783 obf: bootstrap.bwv.d
// 783 obf: bootstrap.bwv
export class WebPage {
    private constructor() {}

    // 783 obf: bootstrap.bwv._bg
    static method_1(arg0: {
        // 783 obf: bootstrap.clientParameters
        clientParameters: {
            field_2266: { value: string };
            field_2267: { value: string };
            field_2268: { value: unknown };
            field_2269: { value: string };
            field_2270: { value: { field_1820: string } };
            field_2271: { value: { id: number } };
            field_2272: { value: string };
        };
    }): void {
        field_5376 = arg0;
    }

    // 783 obf: bootstrap.bwv._mtw
    static method_1950(arg0: string, arg1: boolean): void {
        let var1: unknown;
        if (arg1) {
            var1 = window.open(arg0, '_blank', 'height=' + screen.height + ',width=' + screen.width);
        } else {
            var1 = window.open(arg0, '_top', 'height=' + screen.height + ',width=' + screen.width);
        }
        method_4458(
            var1 as {
                // 783 obf: bootstrap.closed
                closed: unknown;
                // 783 obf: bootstrap.innerHeight
                innerHeight: number;
                // 783 obf: bootstrap.document
                document: { title: unknown };
            },
            arg0
        );
        window.focus();
    }

    // 783 obf: bootstrap.bwv._mua
    static method_1760(arg0?: string, arg1?: boolean): string {
        if (arg0 === undefined) {
            arg0 = 'www';
        }
        const var1 = field_5376.clientParameters.field_2268.value;
        if (var1 === ModeWhere.field_550) {
            arg0 += '-wtrc';
        } else if (var1 === ModeWhere.field_549) {
            arg0 += '-wtqa';
        } else if (var1 === ModeWhere.field_547) {
            arg0 += '-wtwip';
        } else if (var1 === ModeWhere.field_548) {
            arg0 += '-wti';
        } else if (var1 === ModeWhere.field_553) {
            arg0 += '-demo';
        } else if (var1 === ModeWhere.field_546) {
            arg0 = 'local';
        }

        let var2 = '';
        const var3 = field_5376.clientParameters.field_2269.value;
        if (var3 !== undefined) {
            var2 = '/p=' + var3;
        }
        const var4 = field_5376.clientParameters.field_2270.value.field_1820 + '.com';
        const var5 = arg1 ? 'https://' : 'http://';
        return (
            var5 +
            arg0 +
            '.' +
            var4 +
            '/l=' +
            field_5376.clientParameters.field_2271.value.id +
            '/a=' +
            field_5376.clientParameters.field_2272.value +
            var2 +
            '/'
        );
    }
}
