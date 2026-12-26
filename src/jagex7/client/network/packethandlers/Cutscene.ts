import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { class_110 } from '../../../unidentified/class_110';

// 783 obf: bootstrap.bnd.a
let field_6564: {
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2620: () => ServerConnection;
    };
};

// 783 obf: bootstrap.bnd.b
// 783 obf: bootstrap.bnd
export class Cutscene {
    private constructor() {}

    // 783 obf: bootstrap.bnd._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2620: () => ServerConnection;
        };
    }): void {
        field_6564 = arg0;
    }
}

// 783 obf: bootstrap.gn._fla._bdr
class_110.field_2205.method_1925 = (arg0, arg1): void => {
    const var1 = field_6564.field_2649.method_2620();
    const var2 = var1.method_2172(ClientProt.field_2459);
    var2.packet.method_454(1);
    var1.method_2173(var2);
};
