import type { Client } from '../../Client';
import type { Packet } from '../bytepacking/Packet';
import { InterfaceManager } from '../client/interface/InterfaceManager';
import { GameShell } from '../framework/baseapp/GameShell';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';

// 831 obf: bootstrap.bkk.a
let field_6877: typeof Client;

// 831 obf: bootstrap.bkk.b
// 831 obf: bootstrap.bkk
export class class_32 {
    private constructor() {}

    // 831 obf: bootstrap.bkk._bg
    static method_21(arg0: typeof Client): void {
        field_6877 = arg0;
    }
}

// 831 obf: bootstrap.cbl._frp._bel
ServerProt.field_248.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.g4();
    const var3 = field_6877.field_3318.method_2754();
    const var4 = var3.method_2384(ClientProt.field_3293);
    (var4.packet as { method_255: (arg0: number | undefined) => void }).method_255(GameShell.method_134());
    (var4.packet as { method_281: (arg0: number) => void }).method_281(var1);
    (var4.packet as { method_282: (arg0: number) => void }).method_282(var2);
    var3.method_2385(var4);
};
{
    ServerProt.field_140.handler = (arg0, arg1): void => {
        const var1 = arg0.g1();
        field_6877.field_4078.method_3253(var1 % 3);
        if (var1 >= 3) {
            InterfaceManager.method_3935(false);
        } else {
            InterfaceManager.method_3935(true);
        }
    };

    ServerProt.field_230.handler = (arg0, arg1): void => {
        field_6877.field_2255.method_3074(arg0.g1());
        field_6877.field_287.method_42();
    };

    ServerProt.field_251.handler = (arg0, arg1): void => {
        const var1 = arg0.method_241();
        field_6877.field_4056.method_3703(var1, false, false);
    };

    ServerProt.field_240.handler = (arg0: Packet, arg1): void => {
        const var1 = arg0.method_257() === 1;
        field_6877.field_287.method_42();
    };
}
