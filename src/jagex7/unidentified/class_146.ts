import type { Client } from '../../Client';
import { class_139 } from './class_139';
import { class_23 } from './class_23';

// 789 obf: bootstrap.lk.a
let field_6251: typeof Client;

// 789 obf: bootstrap.lk.b
// 789 obf: bootstrap.lk
export class class_146 {
    private constructor() {}

    // 789 obf: bootstrap.lk._bi
    static method_27(arg0: typeof Client): void {
        field_6251 = arg0;
    }
}

// 789 obf: bootstrap.ia._fpn._bdk
class_139.field_2689.method_2309 = (arg0, arg1) => {
    const var1 = arg0.method_46();
    const var2 = arg0.g1();
    const var3 = arg0.method_305();
    const var4 = {
        field_3833: var2,
        field_788: var3
    };
    switch (var1) {
        case class_23.field_3822.field_3823:
            field_6251.field_1815.method_3580(var4);
            break;
        case class_23.field_3824.field_3823:
            field_6251.field_1815.method_3581(var4);
            break;
        case class_23.field_3825.field_3823:
            field_6251.field_1815.method_3582(var4);
            break;
        case class_23.field_3826.field_3823:
            field_6251.field_1815.method_3583(var4);
            break;
        case class_23.field_3827.field_3823:
            field_6251.field_1815.method_3584(var4);
            break;
        case class_23.field_3828.field_3823:
            field_6251.field_2513.method_3585(var4);
            break;
        case class_23.field_3829.field_3823:
            field_6251.field_2513.method_3586(var4);
            break;
        case class_23.field_3830.field_3823:
            field_6251.field_2513.method_2367(var4);
            break;
        case class_23.field_3831.field_3823:
            field_6251.field_2513.method_3587(var4);
            break;
        case class_23.field_3832.field_3823:
            field_6251.field_2514.method_2367(var4);
            return;
        default:
            return;
    }
};
