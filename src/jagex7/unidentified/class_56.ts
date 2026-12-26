import type { NPCList } from '../client/scene/NPCList';
import type { Packet } from '../bytepacking/Packet';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';

// 831 obf: bootstrap.bsw.a
let field_6750: {
    // 831 obf: bootstrap._om
    field_2177: typeof NPCList;
};

// 831 obf: bootstrap.bsw.b
// 831 obf: bootstrap.bsw
export class class_56 {
    private constructor() {}

    // 831 obf: bootstrap.bsw._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._om
        field_2177: typeof NPCList;
    }): void {
        field_6750 = arg0;
    }
}

// 831 obf: bootstrap.cbl._fjq._bel
ServerProt.field_114.handler = (arg0, arg1): void => {
    field_6750.field_2177.method_3886(arg0, arg1, false);
};

// 831 obf: bootstrap.cbl._fjr._bel
ServerProt.field_115.handler = (arg0, arg1): void => {
    field_6750.field_2177.method_3886(arg0, arg1, true);
};

// 831 obf: bootstrap.cbl._fsz._bel
ServerProt.field_274.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_266();
    const var2 = arg0.method_289();
    const var3 = arg0.method_271();
    const var4 = arg0.method_258();
    const var5 = field_6750.field_2177.method_1699(var1);
    if (var5 !== undefined && var5 !== null) {
        var5.method_3887(var4, var2, var3);
    }
};
