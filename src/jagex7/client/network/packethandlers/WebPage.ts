import type { Packet } from '../../../bytepacking/Packet';
import { ModeWhere } from '../../../constants/ModeWhere';
import { SystemTimer } from '../../../hal/time/SystemTimer';
import { class_50 } from '../../../unidentified/class_50';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 780 obf: bootstrap.bqz.f
let method_4407: (arg0: unknown) => void;

// 780 obf: bootstrap.bqz.d
let field_5115: {
    // 780 obf: bootstrap.clientParameters
    clientParameters: {
        field_2004: { value: string };
        field_2005: { value: string };
        field_2006: { value: unknown };
        field_2007: { value: string };
        field_2008: { value: { field_2009: string } };
        field_2010: { value: { id: number } };
        field_2011: { value: string };
    };
};

// 780 obf: bootstrap.blh._fgr._beb
class_50.field_1593.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.method_315();
    const var2 = field_5115.clientParameters.field_2004.value;
    const var3 = field_5115.clientParameters.field_2005.value;
    const var4 = 94608e3;
    let var5 = var2 + 'settings=' + var1 + '; version=1; path=/; domain=' + var3;
    if (var1.length === 0) {
        var5 = var5 + '; Expires=Thu, 01-Jan-1970 00:00:00 GMT; Max-Age=0';
    } else {
        var5 = var5 + '; Expires=' + new Date(SystemTimer.method_1552() + var4 * 1e3).toUTCString() + '; Max-Age=' + var4;
    }
    (document as typeof document & { field_2012: string }).field_2012 = '"' + var5 + '"';
};

// 780 obf: bootstrap.blh._fgt._beb
class_50.field_1594.method_1526 = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_317(arg1 - 1);
    if (var1) {
        let var3 = arg0.method_317(arg1 - var2.length - 1);
        if (var3.length === 0) {
            var3 = var2;
        }
        method_4407(var3);
    } else {
        method_4407(var2);
    }
};

// 780 obf: bootstrap.blh._fll
(class_50.method_1510 as
    | { field_1535: number; field_1477: number }
    | ((
          arg0: {
              // 780 obf: bootstrap._iut
              method_317: (arg0: unknown) => unknown;
          },
          arg1: unknown
      ) => void)) = (
    arg0: {
        // 780 obf: bootstrap._iut
        method_317: (arg0: unknown) => unknown;
    },
    arg1: unknown
): void => {
    const var1 = arg0.method_317(arg1);
    method_4407(var1);
};

// 780 obf: bootstrap.blh._flr._beb
class_50.field_1668.method_1526 = (arg0, arg1: number): void => {
    const var1 = new ArrayBuffer(arg1);
    arg0.method_319(var1, 0, arg1);
};

// 780 obf: bootstrap.bqz.f
method_4407 = (arg0: unknown): void => {
    method_4409(window.open(arg0 as string | URL | undefined, '_blank')!, arg0);
    window.focus();
};

// 780 obf: bootstrap.bqz.c
const method_4408 = (
    arg0: {
        // 780 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    let var1: unknown;
    if (arg0 !== undefined && arg0.document !== undefined) {
        var1 = arg0.document.title;
    }
    JavascriptFunction.method_1550(JavascriptFunction.field_1729, [arg1, var1]);
};

// 780 obf: bootstrap.bqz.a
const method_4409 = (
    arg0: {
        // 780 obf: bootstrap.closed
        closed: unknown;
        // 780 obf: bootstrap.innerHeight
        innerHeight: number;
        // 780 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    if (arg0 !== undefined && !arg0.closed) {
        setTimeout((): void => {
            if (arg0.innerHeight === undefined || arg0.innerHeight === 0) {
                method_4408(arg0, arg1);
            }
        }, 1e3);
    } else {
        method_4408(arg0, arg1);
    }
};

// 780 obf: bootstrap.bqz.e
// 780 obf: bootstrap.bqz
export class WebPage {
    private constructor() {}

    // 780 obf: bootstrap.bqz._bi
    static method_7(arg0: {
        // 780 obf: bootstrap.clientParameters
        clientParameters: {
            field_2004: { value: string };
            field_2005: { value: string };
            field_2006: { value: unknown };
            field_2007: { value: string };
            field_2008: { value: { field_2009: string } };
            field_2010: { value: { id: number } };
            field_2011: { value: string };
        };
    }): void {
        field_5115 = arg0;
    }

    // 780 obf: bootstrap.bqz._mus
    static method_1553(arg0: string, arg1: boolean): void {
        let var1: unknown;
        if (arg1) {
            var1 = window.open(arg0, '_blank', 'height=' + screen.height + ',width=' + screen.width);
        } else {
            var1 = window.open(arg0, '_top', 'height=' + screen.height + ',width=' + screen.width);
        }
        method_4409(
            var1 as {
                // 780 obf: bootstrap.closed
                closed: unknown;
                // 780 obf: bootstrap.innerHeight
                innerHeight: number;
                // 780 obf: bootstrap.document
                document: { title: unknown };
            },
            arg0
        );
        window.focus();
    }

    // 780 obf: bootstrap.bqz._muv
    static method_1554(arg0?: string, arg1?: boolean): string {
        if (arg0 === undefined) {
            arg0 = 'www';
        }
        const var1 = field_5115.clientParameters.field_2006.value;
        if (var1 === ModeWhere.field_553) {
            arg0 += '-wtrc';
        } else if (var1 === ModeWhere.field_552) {
            arg0 += '-wtqa';
        } else if (var1 === ModeWhere.field_550) {
            arg0 += '-wtwip';
        } else if (var1 === ModeWhere.field_551) {
            arg0 += '-wti';
        } else if (var1 === ModeWhere.field_556) {
            arg0 += '-demo';
        } else if (var1 === ModeWhere.field_548) {
            arg0 = 'local';
        }

        let var2 = '';
        const var3 = field_5115.clientParameters.field_2007.value;
        if (var3 !== undefined) {
            var2 = '/p=' + var3;
        }
        const var4 = field_5115.clientParameters.field_2008.value.field_2009 + '.com';
        const var5 = arg1 ? 'https://' : 'http://';
        return (
            var5 +
            arg0 +
            '.' +
            var4 +
            '/l=' +
            field_5115.clientParameters.field_2010.value.id +
            '/a=' +
            field_5115.clientParameters.field_2011.value +
            var2 +
            '/'
        );
    }
}
