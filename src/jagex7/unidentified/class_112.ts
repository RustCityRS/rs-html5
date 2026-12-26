import type { AccountCreationManager } from '../client/login/AccountCreationManager';
import type { WorldSwitcher } from '../client/login/WorldSwitcher';
import { CreateAccountReply } from '../client/login/CreateAccountReply';
import { CreateEmailValidateReply } from '../client/login/CreateEmailValidateReply';
import { CreateNameValidateReply } from '../client/login/CreateNameValidateReply';
import { CreateSuggestNameStatus } from '../client/login/CreateSuggestNameStatus';
import { class_110 } from './class_110';

// 783 obf: bootstrap.gy.a
let field_6634: {
    // 783 obf: bootstrap._ckm
    field_3224: typeof WorldSwitcher;
    // 783 obf: bootstrap._cks
    field_3074: typeof AccountCreationManager;

    // 783 obf: bootstrap._cjd
    method_1744: () => { method_1748: () => { method_2487: (arg0: unknown, arg1: unknown) => unknown } };
};

// 783 obf: bootstrap.gy.b
// 783 obf: bootstrap.gy
export class class_112 {
    private constructor() {}

    // 783 obf: bootstrap.gy._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ckm
        field_3224: typeof WorldSwitcher;
        // 783 obf: bootstrap._cks
        field_3074: typeof AccountCreationManager;

        // 783 obf: bootstrap._cjd
        method_1744: () => { method_1748: () => { method_2487: (arg0: unknown, arg1: unknown) => unknown } };
    }): void {
        field_6634 = arg0;
    }
}

// 783 obf: bootstrap.gn._flx._bdr
class_110.field_2218.method_1925 = (arg0, arg1): void => {};

// 783 obf: bootstrap.gn._flv._bdr
class_110.field_2217.method_1925 = (arg0, arg1: number): void => {
    field_6634.field_3224.method_2190(arg0, arg1 - 1);
};

// 783 obf: bootstrap.gn._fmc._bdr
class_110.field_2223.method_1925 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateEmailValidateReply.method_3437(var1)) {
        var1 = CreateEmailValidateReply.field_3683;
    }
    field_6634.field_3074.method_3863(var1);
};

// 783 obf: bootstrap.gn._fmb._bdr
class_110.field_2222.method_1925 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateAccountReply.method_3437(var1)) {
        var1 = CreateAccountReply.field_3683;
    }
    field_6634.field_3074.method_3864(var1);
};

// 783 obf: bootstrap.gn._fmm._bdr
class_110.field_2230.method_1925 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateNameValidateReply.method_3437(var1)) {
        var1 = CreateNameValidateReply.field_3683;
    }
    field_6634.field_3074.method_3865(var1);
};

// 783 obf: bootstrap.gn._fmo._bdr
class_110.field_2231.method_1925 = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateSuggestNameStatus.method_3437(var1)) {
        var1 = CreateSuggestNameStatus.field_3683;
    }
    field_6634.field_3074.method_3866(var1);
};

// 783 obf: bootstrap.gn._fmp._bdr
class_110.field_2232.method_1925 = (arg0, arg1): void => {
    field_6634.field_3074.method_3867(arg0.method_190());
};

// 783 obf: bootstrap.gn._fma._bdr
class_110.field_2221.method_1925 = (arg0, arg1) => {
    const var1 = arg0.method_189();
    if (!field_6634.method_1744().method_1748().method_2487(arg0, var1)) {
        return true;
    }
};
