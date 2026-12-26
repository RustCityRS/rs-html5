import type { DelayedStateChange } from '../client/logic/DelayedStateChange';
import { class_110 } from './class_110';

// 783 obf: bootstrap.bwc.a
let field_5685: {
    // 783 obf: bootstrap._cmp
    field_2236: typeof DelayedStateChange;
};

// 783 obf: bootstrap.bwc.b
// 783 obf: bootstrap.bwc
export class class_78 {
    private constructor() {}

    // 783 obf: bootstrap.bwc._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cmp
        field_2236: typeof DelayedStateChange;
    }): void {
        field_5685 = arg0;
    }
}

// 783 obf: bootstrap.gn._fkt._bdr
class_110.field_2200.method_1925 = (arg0, arg1): void => {
    field_5685.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fkv._bdr
class_110.field_2201.method_1925 = (arg0, arg1): void => {
    field_5685.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fkw._bdr
class_110.field_2202.method_1925 = (arg0, arg1): void => {
    field_5685.field_2236.method_1909();
};
