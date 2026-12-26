import type { Packet } from '../../../bytepacking/Packet';
import { ModeWhere } from '../../../constants/ModeWhere';
import { SystemTimer } from '../../../hal/time/SystemTimer';
import { class_139 } from '../../../unidentified/class_139';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 789 obf: bootstrap.bje.f
let method_4720: (arg0: unknown) => void;

// 789 obf: bootstrap.bje.d
let field_5996: {
    // 789 obf: bootstrap.clientParameters
    clientParameters: {
        field_3391: { value: string };
        field_3392: { value: string };
        field_1817: { value: unknown };
        field_2501: { value: string };
        field_2500: { value: { domain$0: string } };
        field_2498: { value: { id: number } };
        field_2499: { value: string };
    };
};

// 789 obf: bootstrap.ia._fiw._bdk
class_139.field_2594.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.method_305();
    const var2 = field_5996.clientParameters.field_3391.value;
    const var3 = field_5996.clientParameters.field_3392.value;
    const var4 = 94608e3;
    let var5 = var2 + 'settings=' + var1 + '; version=1; path=/; domain=' + var3;
    if (var1.length === 0) {
        var5 = var5 + '; Expires=Thu, 01-Jan-1970 00:00:00 GMT; Max-Age=0';
    } else {
        var5 = var5 + '; Expires=' + new Date(SystemTimer.method_3129() + var4 * 1e3).toUTCString() + '; Max-Age=' + var4;
    }
    (document as typeof document & { field_3393: string }).field_3393 = '"' + var5 + '"';
};

// 789 obf: bootstrap.ia._fix._bdk
class_139.field_2595.method_2309 = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.g1() === 1;
    const var2 = arg0.method_307(arg1 - 1);
    if (var1) {
        let var3 = arg0.method_307(arg1 - var2.length - 1);
        if (var3.length === 0) {
            var3 = var2;
        }
        method_4720(var3);
    } else {
        method_4720(var2);
    }
};

// 789 obf: bootstrap.ia._fnu
(class_139.method_2297 as
    | { field_2251: number; field_2252: number }
    | ((
          arg0: {
              // 789 obf: bootstrap._iwt
              method_307: (arg0: unknown) => unknown;
          },
          arg1: unknown
      ) => void)) = (
    arg0: {
        // 789 obf: bootstrap._iwt
        method_307: (arg0: unknown) => unknown;
    },
    arg1: unknown
): void => {
    const var1 = arg0.method_307(arg1);
    method_4720(var1);
};

// 789 obf: bootstrap.ia._fod._bdk
class_139.field_2470.method_2309 = (arg0, arg1: number): void => {
    const var1 = new ArrayBuffer(arg1);
    arg0.method_309(var1, 0, arg1);
};

// 789 obf: bootstrap.bje.f
method_4720 = (arg0: unknown): void => {
    method_4722(window.open(arg0 as string | URL | undefined, '_blank')!, arg0);
    window.focus();
};

// 789 obf: bootstrap.bje.c
const method_4721 = (
    arg0: {
        // 789 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    let var1: unknown;
    if (arg0 !== undefined && arg0.document !== undefined) {
        var1 = arg0.document.title;
    }
    JavascriptFunction.method_2212(JavascriptFunction.field_2474, [arg1, var1]);
};

// 789 obf: bootstrap.bje.a
const method_4722 = (
    arg0: {
        // 789 obf: bootstrap.closed
        closed: unknown;
        // 789 obf: bootstrap.innerHeight
        innerHeight: number;
        // 789 obf: bootstrap.document
        document: { title: unknown };
    },
    arg1: unknown
): void => {
    if (arg0 !== undefined && !arg0.closed) {
        setTimeout((): void => {
            if (arg0.innerHeight === undefined || arg0.innerHeight === 0) {
                method_4721(arg0, arg1);
            }
        }, 1e3);
    } else {
        method_4721(arg0, arg1);
    }
};

// 789 obf: bootstrap.bje.e
// 789 obf: bootstrap.bje
export class WebPage {
    private constructor() {}

    // 789 obf: bootstrap.bje._bi
    static method_27(arg0: {
        // 789 obf: bootstrap.clientParameters
        clientParameters: {
            field_3391: { value: string };
            field_3392: { value: string };
            field_1817: { value: unknown };
            field_2501: { value: string };
            field_2500: { value: { domain$0: string } };
            field_2498: { value: { id: number } };
            field_2499: { value: string };
        };
    }): void {
        field_5996 = arg0;
    }

    // 789 obf: bootstrap.bje._nbv
    static method_3130(arg0: string, arg1: boolean): void {
        let var1: unknown;
        if (arg1) {
            var1 = window.open(arg0, '_blank', 'height=' + screen.height + ',width=' + screen.width);
        } else {
            var1 = window.open(arg0, '_top', 'height=' + screen.height + ',width=' + screen.width);
        }
        method_4722(
            var1 as {
                // 789 obf: bootstrap.closed
                closed: unknown;
                // 789 obf: bootstrap.innerHeight
                innerHeight: number;
                // 789 obf: bootstrap.document
                document: { title: unknown };
            },
            arg0
        );
        window.focus();
    }

    // 789 obf: bootstrap.bje._nbx
    static method_2210(arg0?: string, arg1?: boolean): string {
        if (arg0 === undefined) {
            arg0 = 'www';
        }
        const var1 = field_5996.clientParameters.field_1817.value;
        if (var1 === ModeWhere.field_1172) {
            arg0 += '-wtrc';
        } else if (var1 === ModeWhere.field_1171) {
            arg0 += '-wtqa';
        } else if (var1 === ModeWhere.field_1169) {
            arg0 += '-wtwip';
        } else if (var1 === ModeWhere.field_1170) {
            arg0 += '-wti';
        } else if (var1 === ModeWhere.field_1175) {
            arg0 += '-demo';
        } else if (var1 === ModeWhere.field_1167) {
            arg0 = 'local';
        }

        let var2 = '';
        const var3 = field_5996.clientParameters.field_2501.value;
        if (var3 !== undefined) {
            var2 = '/p=' + var3;
        }
        const var4 = field_5996.clientParameters.field_2500.value.domain$0 + '.com';
        const var5 = arg1 ? 'https://' : 'http://';
        return (
            var5 +
            arg0 +
            '.' +
            var4 +
            '/l=' +
            field_5996.clientParameters.field_2498.value.id +
            '/a=' +
            field_5996.clientParameters.field_2499.value +
            var2 +
            '/'
        );
    }
}
