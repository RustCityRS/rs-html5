import type { Client } from '../../Client';
import type { Packet } from '../bytepacking/Packet';
import { InterfaceManager } from '../client/interface/InterfaceManager';
import { GameShell } from '../framework/baseapp/GameShell';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';

// 854 obf: bootstrap.bbm.a
let field_6767: typeof Client;

// 854 obf: bootstrap.bbm.b
// 854 obf: bootstrap.bbm
export class class_3 {
    private constructor() {}

    // 854 obf: bootstrap.bbm._bg
    static method_1(arg0: typeof Client): void {
        field_6767 = arg0;
    }
}

// 854 obf: bootstrap.vu._fof._bds
ServerProt.field_2530.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.g4();
    const var3 = field_6767.field_3052.getConnection();
    const var4 = var3.method_2435(ClientProt.field_3027);
    (var4.packet as { method_149: (arg0: number | undefined) => void }).method_149(GameShell.method_1215());
    (var4.packet as { method_153: (arg0: number) => void }).method_153(var1);
    (var4.packet as { method_215: (arg0: number) => void }).method_215(var2);
    var3.method_2436(var4);
};

// 854 obf: bootstrap.vu._fos._bds
ServerProt.field_2537.handler = (arg0, arg1: number): void => {
    field_6767.field_3697.method_2897(arg0, arg1 - 1);
};
{
    ServerProt.field_2423.handler = (arg0, arg1): void => {
        const var1 = arg0.g1();
        field_6767.field_3561.method_2558(var1 % 3);
        if (var1 >= 3) {
            InterfaceManager.method_3534(false);
        } else {
            InterfaceManager.method_3534(true);
        }
    };

    ServerProt.field_2513.handler = (arg0, arg1): void => {
        field_6767.field_2582.method_3429(arg0.g1());
        field_6767.field_3216.method_3188();
    };

    ServerProt.field_2533.handler = (arg0, arg1): void => {
        const var1 = arg0.method_111();
        field_6767.field_2901.method_2855(var1, false, false);
    };

    ServerProt.field_2523.handler = (arg0: Packet, arg1): void => {
        const var1 = arg0.method_192() === 1;
        field_6767.field_3216.method_3188();
    };
}
