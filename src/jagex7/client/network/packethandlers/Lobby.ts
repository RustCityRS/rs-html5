import type { AccountCreationManager } from '../../login/AccountCreationManager';
import type { WorldSwitcher } from '../../login/WorldSwitcher';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CreateAccountReply } from '../../login/CreateAccountReply';
import { CreateEmailValidateReply } from '../../login/CreateEmailValidateReply';
import { CreateNameValidateReply } from '../../login/CreateNameValidateReply';
import { CreateSuggestNameStatus } from '../../login/CreateSuggestNameStatus';

// 854 obf: bootstrap.yh.a
let field_6588: {
    // 854 obf: bootstrap._cmd
    field_3417: typeof AccountCreationManager;

    // 854 obf: bootstrap._ckq
    method_2311: () => { method_2315: () => { method_3793: (arg0: unknown, arg1: unknown) => unknown } };
    // 854 obf: bootstrap._clx
    field_3697: typeof WorldSwitcher;
};

// 854 obf: bootstrap.yh.b
// 854 obf: bootstrap.yh
export class Lobby {
    private constructor() {}

    // 854 obf: bootstrap.yh._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cmd
        field_3417: typeof AccountCreationManager;

        // 854 obf: bootstrap._ckq
        method_2311: () => { method_2315: () => { method_3793: (arg0: unknown, arg1: unknown) => unknown } };
        // 854 obf: bootstrap._clx
        field_3697: typeof WorldSwitcher;
    }): void {
        field_6588 = arg0;
    }
}

// 854 obf: bootstrap.vu._fot._bds
ServerProt.field_2538.handler = (arg0, arg1): void => {};

// 854 obf: bootstrap.vu._fpa._bds
ServerProt.field_2543.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateEmailValidateReply.method_3015(var1)) {
        var1 = CreateEmailValidateReply.field_3440;
    }
    field_6588.field_3417.method_3788(var1);
};

// 854 obf: bootstrap.vu._foy._bds
ServerProt.field_2542.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateAccountReply.method_3015(var1)) {
        var1 = CreateAccountReply.field_3440;
    }
    field_6588.field_3417.method_3789(var1);
};

// 854 obf: bootstrap.vu._fpn._bds
ServerProt.field_2550.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateNameValidateReply.method_3015(var1)) {
        var1 = CreateNameValidateReply.field_3440;
    }
    field_6588.field_3417.method_3790(var1);
};

// 854 obf: bootstrap.vu._fpo._bds
ServerProt.field_2551.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateSuggestNameStatus.method_3015(var1)) {
        var1 = CreateSuggestNameStatus.field_3440;
    }
    field_6588.field_3417.method_3791(var1);
};

// 854 obf: bootstrap.vu._fpp._bds
ServerProt.field_2552.handler = (arg0, arg1): void => {
    field_6588.field_3417.method_3792(arg0.method_111());
};

// 854 obf: bootstrap.vu._fox._bds
ServerProt.field_2541.handler = (arg0, arg1) => {
    const var1 = arg0.method_113();
    if (!field_6588.method_2311().method_2315().method_3793(arg0, var1)) {
        return true;
    }
};

// 854 obf: bootstrap.vu._foq._bds
ServerProt.field_2536.handler = (arg0, arg1): void => {
    const var1 = arg0.method_111();
    const var2 = arg0.method_112();
    const var3 = arg0.method_112();
    const var4 = arg0.method_112();
    field_6588.field_3697.method_2894(var1, var2, var3, var4);
};
