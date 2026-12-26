import type { NPCList } from '../client/scene/NPCList';
import type { Packet } from '../bytepacking/Packet';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';

// 854 obf: bootstrap.bva.a
let field_6594: {
    // 854 obf: bootstrap._oi
    field_2341: typeof NPCList;
};

// 854 obf: bootstrap.bva.b
// 854 obf: bootstrap.bva
export class class_64 {
    private constructor() {}

    // 854 obf: bootstrap.bva._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._oi
        field_2341: typeof NPCList;
    }): void {
        field_6594 = arg0;
    }
}

// 854 obf: bootstrap.vu._fgq._bds
ServerProt.field_2399.handler = (arg0, arg1): void => {
    field_6594.field_2341.method_3794(arg0, arg1);
};

// 854 obf: bootstrap.vu._fpv._bds
ServerProt.field_2555.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_200();
    const var2 = arg0.method_163();
    const var3 = arg0.method_191();
    const var4 = arg0.g4s();
    const var5 = field_6594.field_2341.method_2314(var1);
    if (var5 !== undefined && var5 !== null) {
        var5.method_3795(var3, var4, var2);
    }
};
