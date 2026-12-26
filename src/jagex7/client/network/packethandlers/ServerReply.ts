import type { Client } from '../../../../Client';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ServerReplyType } from '../ServerReplyType';

// 854 obf: bootstrap.kl.a
let field_6774: typeof Client;

// 854 obf: bootstrap.kl.b
// 854 obf: bootstrap.kl
export class ServerReply {
    private constructor() {}

    // 854 obf: bootstrap.kl._bg
    static method_1(arg0: typeof Client): void {
        field_6774 = arg0;
    }
}

// 854 obf: bootstrap.vu._fpy._bds
ServerProt.field_2557.handler = (arg0, arg1) => {
    const var1 = arg0.method_112();
    const var2 = arg0.g1();
    const var3 = arg0.method_111();
    const var4 = {
        field_3622: var2,
        field_1098: var3
    };
    const selector = var1;
    if (selector === ServerReplyType.field_4117.field_4118) {
        field_6774.field_2899.method_3312(var4);
    } else if (selector === ServerReplyType.field_4119.field_4118) {
        field_6774.field_2899.method_3313(var4);
    } else if (selector === ServerReplyType.field_4120.field_4118) {
        field_6774.field_2899.method_3371(var4);
    } else if (selector === ServerReplyType.field_4121.field_4118) {
        field_6774.field_2899.method_3372(var4);
    } else if (selector === ServerReplyType.field_4122.field_4118) {
        field_6774.field_2899.method_3951(var4);
    } else if (selector === ServerReplyType.field_4123.field_4118) {
        field_6774.field_3341.method_3961(var4);
    } else if (selector === ServerReplyType.field_4124.field_4118) {
        field_6774.field_3341.method_3962(var4);
    } else if (selector === ServerReplyType.field_4125.field_4118) {
        field_6774.field_3341.method_3963(var4);
    } else if (selector === ServerReplyType.field_4126.field_4118) {
        field_6774.field_3341.method_3964(var4);
    } else if (selector === ServerReplyType.field_4127.field_4118) {
        field_6774.field_2902.method_3963(var4);
    } else if (selector === ServerReplyType.field_4128.field_4118) {
        field_6774.field_3341.method_3965(var4);
    }
};
