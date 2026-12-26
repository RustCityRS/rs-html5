import type { Client } from '../../../../Client';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ServerReplyType } from '../ServerReplyType';

// 855 obf: bootstrap.but.a
let field_6325: typeof Client;

// 855 obf: bootstrap.but.b
// 855 obf: bootstrap.but
export class ServerReply {
    private constructor() {}

    // 855 obf: bootstrap.but._bg
    static method_1(arg0: typeof Client): void {
        field_6325 = arg0;
    }
}

// 855 obf: bootstrap.zs._fpl._bdo
ServerProt.field_2663.handler = (arg0, arg1) => {
    const var1 = arg0.method_142();
    const var2 = arg0.g1();
    const var3 = arg0.method_661();
    const var4 = {
        field_3586: var2,
        field_581: var3
    };
    const selector = var1;
    if (selector === ServerReplyType.field_3650.field_3651) {
        field_6325.field_2749.method_2443(var4);
    } else if (selector === ServerReplyType.field_3652.field_3651) {
        field_6325.field_2749.method_2445(var4);
    } else if (selector === ServerReplyType.field_3653.field_3651) {
        field_6325.field_2749.method_2447(var4);
    } else if (selector === ServerReplyType.field_3654.field_3651) {
        field_6325.field_2749.method_2449(var4);
    } else if (selector === ServerReplyType.field_3655.field_3651) {
        field_6325.field_2749.method_2451(var4);
    } else if (selector === ServerReplyType.field_3656.field_3651) {
        field_6325.field_3669.method_3645(var4);
    } else if (selector === ServerReplyType.field_3657.field_3651) {
        field_6325.field_3669.method_3646(var4);
    } else if (selector === ServerReplyType.field_3658.field_3651) {
        field_6325.field_3669.method_3515(var4);
    } else if (selector === ServerReplyType.field_3659.field_3651) {
        field_6325.field_3669.method_3647(var4);
    } else if (selector === ServerReplyType.field_3660.field_3651) {
        field_6325.field_3647.method_3515(var4);
    } else if (selector === ServerReplyType.field_3661.field_3651) {
        field_6325.field_3669.method_3648(var4);
    }
};
