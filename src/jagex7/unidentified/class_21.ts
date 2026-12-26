import type { DelayedStateChange } from '../client/logic/DelayedStateChange';
import { class_50 } from './class_50';

// 780 obf: bootstrap.bey.a
let field_6099: {
    // 780 obf: bootstrap._cnc
    field_3142: typeof DelayedStateChange;
};

// 780 obf: bootstrap.bey.b
// 780 obf: bootstrap.bey
export class class_21 {
    private constructor() {}

    // 780 obf: bootstrap.bey._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cnc
        field_3142: typeof DelayedStateChange;
    }): void {
        field_6099 = arg0;
    }
}

// 780 obf: bootstrap.blh._fip._beb
class_50.field_1628.method_1526 = (arg0, arg1): void => {
    field_6099.field_3142.method_3234();
};
