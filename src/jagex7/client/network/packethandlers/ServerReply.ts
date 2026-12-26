import type { Client } from '../../../../Client';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ServerReplyType } from '../ServerReplyType';

// 831 obf: bootstrap.bon.a
let field_6661: typeof Client;

// 831 obf: bootstrap.bon.b
// 831 obf: bootstrap.bon
export class ServerReply {
    private constructor() {}

    // 831 obf: bootstrap.bon._bg
    static method_21(arg0: typeof Client): void {
        field_6661 = arg0;
    }
}

// 831 obf: bootstrap.cbl._ftd._bel
ServerProt.field_276.handler = (arg0, arg1) => {
    const var1 = arg0.method_226();
    const var2 = arg0.g1();
    const var3 = arg0.method_241();
    const var4 = {
        field_3317: var2,
        field_387: var3
    };
    const selector = var1;
    if (selector === ServerReplyType.field_4131.field_4132) {
        field_6661.field_2324.method_2079(var4);
    } else if (selector === ServerReplyType.field_4133.field_4132) {
        field_6661.field_2324.method_2081(var4);
    } else if (selector === ServerReplyType.field_4134.field_4132) {
        field_6661.field_2324.method_2083(var4);
    } else if (selector === ServerReplyType.field_4135.field_4132) {
        field_6661.field_2324.method_2085(var4);
    } else if (selector === ServerReplyType.field_4136.field_4132) {
        field_6661.field_2324.method_2087(var4);
    } else if (selector === ServerReplyType.field_4137.field_4132) {
        field_6661.field_2815.method_3810(var4);
    } else if (selector === ServerReplyType.field_4138.field_4132) {
        field_6661.field_2815.method_3811(var4);
    } else if (selector === ServerReplyType.field_4139.field_4132) {
        field_6661.field_2815.method_3812(var4);
    } else if (selector === ServerReplyType.field_4140.field_4132) {
        field_6661.field_2815.method_3813(var4);
    } else if (selector === ServerReplyType.field_4141.field_4132) {
        field_6661.field_4143.method_3812(var4);
    } else if (selector === ServerReplyType.field_4142.field_4132) {
        field_6661.field_2815.method_3814(var4);
    }
};
