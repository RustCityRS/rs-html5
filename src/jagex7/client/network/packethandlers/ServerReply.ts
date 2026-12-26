import type { Client } from '../../../../Client';
import { class_137 } from '../../../unidentified/class_137';
import { ServerReplyType } from '../ServerReplyType';

// 822 obf: bootstrap.wf.a
let field_6272: typeof Client;

// 822 obf: bootstrap.wf.b
// 822 obf: bootstrap.wf
export class ServerReply {
    private constructor() {}

    // 822 obf: bootstrap.wf._bg
    static method_1(arg0: typeof Client): void {
        field_6272 = arg0;
    }
}

// 822 obf: bootstrap.tk._fsq._bdy
class_137.field_2345.method_2159 = (arg0, arg1) => {
    const var1 = arg0.method_116();
    const var2 = arg0.g1();
    const var3 = arg0.method_841();
    const var4 = {
        field_3102: var2,
        field_970: var3
    };
    const selector = var1;
    if (selector === ServerReplyType.field_3491.field_3492) {
        field_6272.field_1819.method_3221(var4);
    } else if (selector === ServerReplyType.field_3493.field_3492) {
        field_6272.field_1819.method_3223(var4);
    } else if (selector === ServerReplyType.field_3494.field_3492) {
        field_6272.field_1819.method_2656(var4);
    } else if (selector === ServerReplyType.field_3495.field_3492) {
        field_6272.field_1819.method_2657(var4);
    } else if (selector === ServerReplyType.field_3496.field_3492) {
        field_6272.field_1819.method_3227(var4);
    } else if (selector === ServerReplyType.field_3497.field_3492) {
        field_6272.field_3504.method_3406(var4);
    } else if (selector === ServerReplyType.field_3498.field_3492) {
        field_6272.field_3504.method_3407(var4);
    } else if (selector === ServerReplyType.field_3499.field_3492) {
        field_6272.field_3504.method_3408(var4);
    } else if (selector === ServerReplyType.field_3500.field_3492) {
        field_6272.field_3504.method_3409(var4);
    } else if (selector === ServerReplyType.field_3501.field_3492) {
        field_6272.field_3505.method_3408(var4);
    } else if (selector === ServerReplyType.field_3502.field_3492) {
        field_6272.field_3504.method_3410(var4);
    }
};
