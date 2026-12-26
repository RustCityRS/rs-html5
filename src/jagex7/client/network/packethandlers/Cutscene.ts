import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { class_50 } from '../../../unidentified/class_50';

// 780 obf: bootstrap.uo.a
let field_6137: {
    // 780 obf: bootstrap._clm
    field_2013: {
        method_1555: () => ServerConnection;
    };
};

// 780 obf: bootstrap.uo.b
// 780 obf: bootstrap.uo
export class Cutscene {
    private constructor() {}

    // 780 obf: bootstrap.uo._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._clm
        field_2013: {
            method_1555: () => ServerConnection;
        };
    }): void {
        field_6137 = arg0;
    }
}

// 780 obf: bootstrap.blh._fla._beb
class_50.field_1658.method_1526 = (arg0, arg1): void => {
    const var1 = field_6137.field_2013.method_1555();
    const var2 = var1.method_1557(ClientProt.field_1819);
    var2.packet.method_286(1);
    var1.method_1558(var2);
};
