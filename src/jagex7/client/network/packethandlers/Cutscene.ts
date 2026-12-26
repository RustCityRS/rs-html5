import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { class_137 } from '../../../unidentified/class_137';

// 822 obf: bootstrap.gu.a
let field_6267: {
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2343: () => ServerConnection;
    };
};

// 822 obf: bootstrap.gu.b
// 822 obf: bootstrap.gu
export class Cutscene {
    private constructor() {}

    // 822 obf: bootstrap.gu._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2343: () => ServerConnection;
        };
    }): void {
        field_6267 = arg0;
    }
}

// 822 obf: bootstrap.tk._fqo._bdy
class_137.field_2176.method_2159 = (arg0, arg1): void => {
    const var1 = field_6267.field_2356.method_2343();
    const var2 = var1.method_2087(ClientProt.field_1994);
    var2.packet.method_119(1);
    var1.method_2088(var2);
};
