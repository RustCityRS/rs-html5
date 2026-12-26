import type { MainLogicManager } from '../client/logic/MainLogicManager';
import { class_139 } from './class_139';
import { class_173 } from './class_173';

// 789 obf: bootstrap.nh.a
let field_6720: {
    // 789 obf: bootstrap._cnp
    field_1706: typeof MainLogicManager;
};

// 789 obf: bootstrap.nh.b
// 789 obf: bootstrap.nh
export class class_150 {
    private constructor() {}

    // 789 obf: bootstrap.nh._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cnp
        field_1706: typeof MainLogicManager;
    }): void {
        field_6720 = arg0;
    }
}

// 789 obf: bootstrap.ia._fpl._bdk
class_139.field_2688.method_2309 = (arg0, arg1): boolean => {
    const var1 = new class_173(arg0);
    return !field_6720.field_1706.method_3057(var1.method_3225() ? var1 : undefined, var1.method_3934());
};
