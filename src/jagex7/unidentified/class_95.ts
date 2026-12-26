import type { DelayedStateChange } from '../client/logic/DelayedStateChange';
import { class_110 } from './class_110';

// 783 obf: bootstrap.bzs.a
let field_5897: {
    // 783 obf: bootstrap._cmp
    field_2236: typeof DelayedStateChange;
};

// 783 obf: bootstrap.bzs.b
// 783 obf: bootstrap.bzs
export class class_95 {
    private constructor() {}

    // 783 obf: bootstrap.bzs._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cmp
        field_2236: typeof DelayedStateChange;
    }): void {
        field_5897 = arg0;
    }
}

// 783 obf: bootstrap.gn._fiu._bdr
class_110.field_2161.method_1925 = (arg0, arg1): void => {
    field_5897.field_2236.method_1909();
};
