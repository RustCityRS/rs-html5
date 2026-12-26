import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { class_139 } from '../../../unidentified/class_139';

// 789 obf: bootstrap.my.a
let field_6469: {
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2081: () => ServerConnection;
    };
};

// 789 obf: bootstrap.my.b
// 789 obf: bootstrap.my
export class Cutscene {
    private constructor() {}

    // 789 obf: bootstrap.my._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2081: () => ServerConnection;
        };
    }): void {
        field_6469 = arg0;
    }
}

// 789 obf: bootstrap.ia._fnk._bdk
class_139.field_2658.method_2309 = (arg0, arg1): void => {
    const var1 = field_6469.field_2370.method_2081();
    const var2 = var1.method_2082(ClientProt.field_2343);
    var2.packet.method_187(1);
    var1.method_2083(var2);
};
