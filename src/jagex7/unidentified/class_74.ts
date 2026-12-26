import type { Packet } from '../bytepacking/Packet';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { AccountCreationManager } from '../client/login/AccountCreationManager';
import { CreateAccountReply } from '../client/login/CreateAccountReply';
import { CreateEmailValidateReply } from '../client/login/CreateEmailValidateReply';
import { CreateNameValidateReply } from '../client/login/CreateNameValidateReply';
import { CreateSuggestNameStatus } from '../client/login/CreateSuggestNameStatus';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';

// 831 obf: bootstrap.can.a
let field_7032: {
    // 831 obf: bootstrap._cmd
    field_2697: {
        method_3686: (arg0: Packet, arg1: number) => void;
        method_3684: (arg0: string, arg1: number) => void;
        method_3685: (arg0: string, arg1: number) => void;
        method_3677: () => { method_2568: () => unknown };
    };
    // 831 obf: bootstrap._cml
    field_4053: typeof AccountCreationManager;

    // 831 obf: bootstrap._clb
    method_1810: () => { method_1690: () => { method_1863: (arg0: unknown, arg1: unknown) => unknown } };
    // 831 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;
};

// 831 obf: bootstrap.can.b
// 831 obf: bootstrap.can
export class class_74 {
    private constructor() {}

    // 831 obf: bootstrap.can._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cmd
        field_2697: {
            method_3686: (arg0: Packet, arg1: number) => void;
            method_3684: (arg0: string, arg1: number) => void;
            method_3685: (arg0: string, arg1: number) => void;
            method_3677: () => { method_2568: () => unknown };
        };
        // 831 obf: bootstrap._cml
        field_4053: typeof AccountCreationManager;

        // 831 obf: bootstrap._clb
        method_1810: () => { method_1690: () => { method_1863: (arg0: unknown, arg1: unknown) => unknown } };
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }): void {
        field_7032 = arg0;
    }
}

// 831 obf: bootstrap.cbl._fsa._bel
ServerProt.field_257.handler = (arg0, arg1): void => {};

// 831 obf: bootstrap.cbl._fry._bel
ServerProt.field_256.handler = (arg0, arg1: number): void => {
    field_7032.field_2697.method_3686(arg0, arg1 - 1);
};

// 831 obf: bootstrap.cbl._fsj._bel
ServerProt.field_262.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateEmailValidateReply.method_3123(var1)) {
        var1 = CreateEmailValidateReply.field_3562;
    }
    field_7032.field_4053.method_3200(var1);
};

// 831 obf: bootstrap.cbl._fsh._bel
ServerProt.field_261.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateAccountReply.method_3123(var1)) {
        var1 = CreateAccountReply.field_3562;
    }
    field_7032.field_4053.method_3199(var1);
};

// 831 obf: bootstrap.cbl._fss._bel
ServerProt.field_269.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateNameValidateReply.method_3123(var1)) {
        var1 = CreateNameValidateReply.field_3562;
    }
    field_7032.field_4053.method_3190(var1);
};

// 831 obf: bootstrap.cbl._fst._bel
ServerProt.field_270.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateSuggestNameStatus.method_3123(var1)) {
        var1 = CreateSuggestNameStatus.field_3562;
    }
    field_7032.field_4053.method_3192(var1);
};

// 831 obf: bootstrap.cbl._fsv._bel
ServerProt.field_271.handler = (arg0, arg1): void => {
    field_7032.field_4053.method_3193(arg0.method_241());
};

// 831 obf: bootstrap.cbl._fsf._bel
ServerProt.field_260.handler = (arg0, arg1) => {
    const var1 = arg0.method_225();
    if (!field_7032.method_1810().method_1690().method_1863(arg0, var1)) {
        return true;
    }
};

// 831 obf: bootstrap.cbl._frw._bel
ServerProt.field_254.handler = (arg0, arg1): void => {
    const var1 = arg0.method_241();
    const var2 = arg0.method_226();
    field_7032.field_2697.method_3684(var1, var2);
};

// 831 obf: bootstrap.cbl._frx._bel
ServerProt.field_255.handler = (arg0, arg1): void => {
    const var1 = arg0.method_241();
    const var2 = arg0.method_226();
    field_7032.field_2697.method_3685(var1, var2);
    field_7032.js5ResourceProvider.method_1440(undefined, field_7032.field_2697.method_3677().method_2568());
    field_7032.js5ResourceProvider.method_1444();
};
