import type { Packet } from '../bytepacking/Packet';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { AccountCreationManager } from '../client/login/AccountCreationManager';
import { CreateAccountReply } from '../client/login/CreateAccountReply';
import { CreateEmailValidateReply } from '../client/login/CreateEmailValidateReply';
import { CreateNameValidateReply } from '../client/login/CreateNameValidateReply';
import { CreateSuggestNameStatus } from '../client/login/CreateSuggestNameStatus';
import { class_137 } from './class_137';

// 822 obf: bootstrap.zi.a
let field_6053: {
    // 822 obf: bootstrap._clf
    field_3415: {
        method_2105: (arg0: Packet, arg1: number) => void;
        method_2101: (arg0: string, arg1: number) => void;
        method_2102: (arg0: string, arg1: number) => void;
        method_2091: () => { method_2084: () => unknown };
    };
    // 822 obf: bootstrap._cln
    field_3363: typeof AccountCreationManager;

    // 822 obf: bootstrap._cke
    method_1809: () => { method_1608: () => { method_1848: (arg0: unknown, arg1: unknown) => unknown } };
    // 822 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
};

// 822 obf: bootstrap.zi.b
// 822 obf: bootstrap.zi
export class class_152 {
    private constructor() {}

    // 822 obf: bootstrap.zi._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._clf
        field_3415: {
            method_2105: (arg0: Packet, arg1: number) => void;
            method_2101: (arg0: string, arg1: number) => void;
            method_2102: (arg0: string, arg1: number) => void;
            method_2091: () => { method_2084: () => unknown };
        };
        // 822 obf: bootstrap._cln
        field_3363: typeof AccountCreationManager;

        // 822 obf: bootstrap._cke
        method_1809: () => { method_1608: () => { method_1848: (arg0: unknown, arg1: unknown) => unknown } };
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
    }): void {
        field_6053 = arg0;
    }
}

// 822 obf: bootstrap.tk._fro._bdy
class_137.field_1901.method_2159 = (arg0, arg1): void => {};

// 822 obf: bootstrap.tk._frn._bdy
class_137.field_2326.method_2159 = (arg0, arg1: number): void => {
    field_6053.field_3415.method_2105(arg0, arg1 - 1);
};

// 822 obf: bootstrap.tk._frv._bdy
class_137.field_2331.method_2159 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateEmailValidateReply.method_2404(var1)) {
        var1 = CreateEmailValidateReply.field_2919;
    }
    field_6053.field_3363.method_3100(var1);
};

// 822 obf: bootstrap.tk._fru._bdy
class_137.field_2330.method_2159 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateAccountReply.method_2404(var1)) {
        var1 = CreateAccountReply.field_2919;
    }
    field_6053.field_3363.method_3101(var1);
};

// 822 obf: bootstrap.tk._fsg._bdy
class_137.field_2338.method_2159 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateNameValidateReply.method_2404(var1)) {
        var1 = CreateNameValidateReply.field_2919;
    }
    field_6053.field_3363.method_3102(var1);
};

// 822 obf: bootstrap.tk._fsh._bdy
class_137.field_2339.method_2159 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateSuggestNameStatus.method_2404(var1)) {
        var1 = CreateSuggestNameStatus.field_2919;
    }
    field_6053.field_3363.method_3103(var1);
};

// 822 obf: bootstrap.tk._fsj._bdy
class_137.field_2340.method_2159 = (arg0, arg1): void => {
    field_6053.field_3363.method_3104(arg0.method_841());
};

// 822 obf: bootstrap.tk._frs._bdy
class_137.field_2329.method_2159 = (arg0, arg1) => {
    const var1 = arg0.method_131();
    if (!field_6053.method_1809().method_1608().method_1848(arg0, var1)) {
        return true;
    }
};

// 822 obf: bootstrap.tk._frk._bdy
class_137.field_2324.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.method_841();
    const var2 = arg0.method_116();
    field_6053.field_3415.method_2101(var1, var2);
};

// 822 obf: bootstrap.tk._frl._bdy
class_137.field_2325.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.method_841();
    const var2 = arg0.method_116();
    field_6053.field_3415.method_2102(var1, var2);
    field_6053.js5ResourceProvider.method_1460(undefined, field_6053.field_3415.method_2091().method_2084());
    field_6053.js5ResourceProvider.method_1464();
};
