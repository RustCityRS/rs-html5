import type { AccountCreationManager } from '../client/login/AccountCreationManager';
import type { WorldSwitcher_ } from '../client/login/WorldSwitcher';
import { CreateAccountReply } from '../client/login/CreateAccountReply';
import { CreateEmailValidateReply } from '../client/login/CreateEmailValidateReply';
import { CreateNameValidateReply } from '../client/login/CreateNameValidateReply';
import { CreateSuggestNameStatus } from '../client/login/CreateSuggestNameStatus';
import { class_139 } from './class_139';

// 789 obf: bootstrap.bvz.a
let field_6902: {
    // 789 obf: bootstrap._ckz
    field_2510: typeof WorldSwitcher_;
    // 789 obf: bootstrap._clh
    field_2511: typeof AccountCreationManager;

    // 789 obf: bootstrap._ckb
    method_1784: () => { method_1629: () => { method_1818: (arg0: unknown, arg1: unknown) => unknown } };
};

// 789 obf: bootstrap.bvz.b
// 789 obf: bootstrap.bvz
export class class_105 {
    private constructor() {}

    // 789 obf: bootstrap.bvz._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._ckz
        field_2510: typeof WorldSwitcher_;
        // 789 obf: bootstrap._clh
        field_2511: typeof AccountCreationManager;

        // 789 obf: bootstrap._ckb
        method_1784: () => { method_1629: () => { method_1818: (arg0: unknown, arg1: unknown) => unknown } };
    }): void {
        field_6902 = arg0;
    }
}

// 789 obf: bootstrap.ia._fok._bdk
class_139.field_2250.method_2309 = (arg0, arg1): void => {};

// 789 obf: bootstrap.ia._foj._bdk
class_139.field_2670.method_2309 = (arg0, arg1: number): void => {
    field_6902.field_2510.method_3928(arg0, arg1 - 1);
};

// 789 obf: bootstrap.ia._fou._bdk
class_139.field_2675.method_2309 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateEmailValidateReply.method_3405(var1)) {
        var1 = CreateEmailValidateReply.field_3753;
    }
    field_6902.field_2511.method_3814(var1);
};

// 789 obf: bootstrap.ia._fot._bdk
class_139.field_2674.method_2309 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateAccountReply.method_3405(var1)) {
        var1 = CreateAccountReply.field_3753;
    }
    field_6902.field_2511.method_3813(var1);
};

// 789 obf: bootstrap.ia._fpd._bdk
class_139.field_2682.method_2309 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateNameValidateReply.method_3405(var1)) {
        var1 = CreateNameValidateReply.field_3753;
    }
    field_6902.field_2511.method_3810(var1);
};

// 789 obf: bootstrap.ia._fpf._bdk
class_139.field_2683.method_2309 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateSuggestNameStatus.method_3405(var1)) {
        var1 = CreateSuggestNameStatus.field_3753;
    }
    field_6902.field_2511.method_3811(var1);
};

// 789 obf: bootstrap.ia._fpg._bdk
class_139.field_2684.method_2309 = (arg0, arg1): void => {
    field_6902.field_2511.method_3812(arg0.method_305());
};

// 789 obf: bootstrap.ia._foq._bdk
class_139.field_2673.method_2309 = (arg0, arg1) => {
    const var1 = arg0.method_48();
    if (!field_6902.method_1784().method_1629().method_1818(arg0, var1)) {
        return true;
    }
};
