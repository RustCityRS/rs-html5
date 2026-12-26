import type { MainLogicManager } from '../client/logic/MainLogicManager';
import { class_110 } from './class_110';
import { class_28 } from './class_28';

// 783 obf: bootstrap.dl.a
let field_6636: {
    // 783 obf: bootstrap._cmu
    field_1691: typeof MainLogicManager;
};

// 783 obf: bootstrap.dl.b
// 783 obf: bootstrap.dl
export class class_102 {
    private constructor() {}

    // 783 obf: bootstrap.dl._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cmu
        field_1691: typeof MainLogicManager;
    }): void {
        field_6636 = arg0;
    }
}

// 783 obf: bootstrap.gn._fmt._bdr
class_110.field_2235.method_1925 = (arg0, arg1): boolean => {
    const var1 = new class_28(arg0);
    return !field_6636.field_1691.method_3560(var1.method_3034() ? var1 : undefined, var1.method_3494());
};
