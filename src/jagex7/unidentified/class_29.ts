import type { DelayedStateChange } from '../client/logic/DelayedStateChange';
import { class_139 } from './class_139';

// 789 obf: bootstrap.bfn.a
let field_6722: {
    // 789 obf: bootstrap._cmm
    field_3250: typeof DelayedStateChange;
};

// 789 obf: bootstrap.bfn.b
// 789 obf: bootstrap.bfn
export class class_29 {
    private constructor() {}

    // 789 obf: bootstrap.bfn._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cmm
        field_3250: typeof DelayedStateChange;
    }): void {
        field_6722 = arg0;
    }
}

// 789 obf: bootstrap.ia._fku._bdk
class_139.field_2629.method_2309 = (arg0, arg1): void => {
    field_6722.field_3250.method_2089();
};
