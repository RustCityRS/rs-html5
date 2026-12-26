import type { NPCList } from '../client/scene/NPCList';
import type { Packet } from '../bytepacking/Packet';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';

// 855 obf: bootstrap.hv.a
let field_6304: {
    // 855 obf: bootstrap._ol
    field_2318: typeof NPCList;
};

// 855 obf: bootstrap.hv.b
// 855 obf: bootstrap.hv
export class class_83 {
    private constructor() {}

    // 855 obf: bootstrap.hv._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._ol
        field_2318: typeof NPCList;
    }): void {
        field_6304 = arg0;
    }
}

// 855 obf: bootstrap.zs._ffx._bdo
ServerProt.field_2509.handler = (arg0, arg1): void => {
    field_6304.field_2318.method_3420(arg0, arg1);
};

// 855 obf: bootstrap.zs._fpi._bdo
ServerProt.field_2661.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_142();
    const var3 = arg0.method_708();
    const var4 = arg0.method_691();
    const var5 = field_6304.field_2318.method_2010(var2);
    if (var5 !== undefined && var5 !== null) {
        var5.method_3405(var1, var3, var4);
    }
};
