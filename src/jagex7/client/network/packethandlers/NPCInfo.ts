import type { NPCList } from '../../scene/NPCList';
import type { Packet } from '../../../bytepacking/Packet';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 858 obf: bootstrap.oz.a
let field_4848: {
    // 858 obf: bootstrap._od
    npcList: typeof NPCList;
};

// 858 obf: bootstrap.oz.b
// 858 obf: bootstrap.oz
export class NPCInfo {
    private constructor() {}

    // 858 obf: bootstrap.oz._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._od
        npcList: typeof NPCList;
    }): void {
        field_4848 = arg0;
    }
}

// 858 obf: bootstrap.bih._ffu._bec
ServerProt.NPC_INFO.handler = (arg0, arg1): void => {
    field_4848.npcList.method_2706(arg0, arg1);
};

// 858 obf: bootstrap.bih._fpf._bec
ServerProt.NPC_HEADICON_SPECIFIC.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s_alt3();
    const var2 = arg0.g2s();
    const var3 = arg0.g1_alt3();
    const var4 = arg0.g2();
    const var5 = field_4848.npcList.getNPC(var4);
    if (var5 !== undefined && var5 !== null) {
        var5.method_2707(var3, var1, var2);
    }
};
