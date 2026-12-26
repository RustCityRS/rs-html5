import type { AccountCreationManager } from '../client/login/AccountCreationManager';
import type { WorldSwitcher } from '../client/login/WorldSwitcher';
import { CreateAccountReply } from '../client/login/CreateAccountReply';
import { CreateEmailValidateReply } from '../client/login/CreateEmailValidateReply';
import { CreateNameValidateReply } from '../client/login/CreateNameValidateReply';
import { CreateSuggestNameStatus } from '../client/login/CreateSuggestNameStatus';
import { class_50 } from './class_50';

// 780 obf: bootstrap.bjn.a
let field_6127: {
    // 780 obf: bootstrap._ckw
    field_3667: typeof WorldSwitcher;
    // 780 obf: bootstrap._cld
    field_3529: typeof AccountCreationManager;

    // 780 obf: bootstrap._cjq
    method_1523: () => { method_1481: () => { method_3219: (arg0: unknown, arg1: unknown) => unknown } };
};

// 780 obf: bootstrap.bjn.b
// 780 obf: bootstrap.bjn
export class class_42 {
    private constructor() {}

    // 780 obf: bootstrap.bjn._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._ckw
        field_3667: typeof WorldSwitcher;
        // 780 obf: bootstrap._cld
        field_3529: typeof AccountCreationManager;

        // 780 obf: bootstrap._cjq
        method_1523: () => { method_1481: () => { method_3219: (arg0: unknown, arg1: unknown) => unknown } };
    }): void {
        field_6127 = arg0;
    }
}

// 780 obf: bootstrap.blh._flz._beb
class_50.field_1672.method_1526 = (arg0, arg1): void => {};

// 780 obf: bootstrap.blh._flx._beb
class_50.field_1671.method_1526 = (arg0, arg1: number): void => {
    field_6127.field_3667.method_3451(arg0, arg1 - 1);
};

// 780 obf: bootstrap.blh._fmg._beb
class_50.field_1677.method_1526 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateEmailValidateReply.method_3444(var1)) {
        var1 = CreateEmailValidateReply.field_3757;
    }
    field_6127.field_3529.method_3452(var1);
};

// 780 obf: bootstrap.blh._fme._beb
class_50.field_1676.method_1526 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateAccountReply.method_3444(var1)) {
        var1 = CreateAccountReply.field_3757;
    }
    field_6127.field_3529.method_3453(var1);
};

// 780 obf: bootstrap.blh._fmq._beb
class_50.field_1684.method_1526 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateNameValidateReply.method_3444(var1)) {
        var1 = CreateNameValidateReply.field_3757;
    }
    field_6127.field_3529.method_3454(var1);
};

// 780 obf: bootstrap.blh._fmr._beb
class_50.field_1685.method_1526 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateSuggestNameStatus.method_3444(var1)) {
        var1 = CreateSuggestNameStatus.field_3757;
    }
    field_6127.field_3529.method_3455(var1);
};

// 780 obf: bootstrap.blh._fmt._beb
class_50.field_1686.method_1526 = (arg0, arg1): void => {
    field_6127.field_3529.method_3456(arg0.method_315());
};

// 780 obf: bootstrap.blh._fmd._beb
class_50.field_1675.method_1526 = (arg0, arg1) => {
    const var1 = arg0.method_70();
    if (!field_6127.method_1523().method_1481().method_3219(arg0, var1)) {
        return true;
    }
};
