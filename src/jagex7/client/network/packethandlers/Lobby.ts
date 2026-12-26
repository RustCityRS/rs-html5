import type { AccountCreationManager } from '../../login/AccountCreationManager';
import type { WorldSwitcher_ } from '../../login/WorldSwitcher';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CreateAccountReply } from '../../login/CreateAccountReply';
import { CreateEmailValidateReply } from '../../login/CreateEmailValidateReply';
import { CreateNameValidateReply } from '../../login/CreateNameValidateReply';
import { CreateSuggestNameStatus } from '../../login/CreateSuggestNameStatus';

// 855 obf: bootstrap.vo.a
let field_6273: {
    // 855 obf: bootstrap._clm
    field_3537: typeof AccountCreationManager;

    // 855 obf: bootstrap._cka
    method_1149: () => { method_1150: () => { method_3080: (arg0: unknown, arg1: unknown) => unknown } };
    // 855 obf: bootstrap._cle
    field_2463: typeof WorldSwitcher_;
};

// 855 obf: bootstrap.vo.b
// 855 obf: bootstrap.vo
export class Lobby {
    private constructor() {}

    // 855 obf: bootstrap.vo._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._clm
        field_3537: typeof AccountCreationManager;

        // 855 obf: bootstrap._cka
        method_1149: () => { method_1150: () => { method_3080: (arg0: unknown, arg1: unknown) => unknown } };
        // 855 obf: bootstrap._cle
        field_2463: typeof WorldSwitcher_;
    }): void {
        field_6273 = arg0;
    }
}

// 855 obf: bootstrap.zs._foi._bdo
ServerProt.field_1434.handler = (arg0, arg1): void => {};

// 855 obf: bootstrap.zs._fon._bdo
ServerProt.field_2649.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateEmailValidateReply.method_2902(var1)) {
        var1 = CreateEmailValidateReply.field_3133;
    }
    field_6273.field_3537.method_3152(var1);
};

// 855 obf: bootstrap.zs._fom._bdo
ServerProt.field_2648.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateAccountReply.method_2902(var1)) {
        var1 = CreateAccountReply.field_3133;
    }
    field_6273.field_3537.method_3151(var1);
};

// 855 obf: bootstrap.zs._fpc._bdo
ServerProt.field_2656.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateNameValidateReply.method_2902(var1)) {
        var1 = CreateNameValidateReply.field_3133;
    }
    field_6273.field_3537.method_3142(var1);
};

// 855 obf: bootstrap.zs._fpd._bdo
ServerProt.field_2657.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateSuggestNameStatus.method_2902(var1)) {
        var1 = CreateSuggestNameStatus.field_3133;
    }
    field_6273.field_3537.method_3144(var1);
};

// 855 obf: bootstrap.zs._fpe._bdo
ServerProt.field_2658.handler = (arg0, arg1): void => {
    field_6273.field_3537.method_3145(arg0.method_661());
};

// 855 obf: bootstrap.zs._fol._bdo
ServerProt.field_2647.handler = (arg0, arg1) => {
    const var1 = arg0.method_145();
    if (!field_6273.method_1149().method_1150().method_3080(arg0, var1)) {
        return true;
    }
};

// 855 obf: bootstrap.zs._fog._bdo
ServerProt.field_2643.handler = (arg0, arg1): void => {
    const var1 = arg0.method_661();
    const var2 = arg0.method_142();
    const var3 = arg0.method_142();
    const var4 = arg0.method_142();
    field_6273.field_2463.method_3580(var1, var2, var3, var4);
};
