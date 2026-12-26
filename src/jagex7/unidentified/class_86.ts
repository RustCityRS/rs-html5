import type { Client } from '../../Client';
import type { Packet } from '../bytepacking/Packet';
import { InterfaceManager } from '../client/interface/InterfaceManager';
import { GameShell } from '../framework/baseapp/GameShell';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';

// 855 obf: bootstrap.iv.a
let field_6111: typeof Client;

// 855 obf: bootstrap.iv.b
// 855 obf: bootstrap.iv
export class class_86 {
    private constructor() {}

    // 855 obf: bootstrap.iv._bg
    static method_1(arg0: typeof Client): void {
        field_6111 = arg0;
    }
}

// 855 obf: bootstrap.zs._fnw._bdo
ServerProt.field_2637.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.g4();
    const var3 = field_6111.field_1579.method_1256();
    const var4 = var3.method_1157(ClientProt.field_1531);
    (var4.packet as { method_674: (arg0: number | undefined) => void }).method_674(GameShell.method_303());
    (var4.packet as { method_701: (arg0: number) => void }).method_701(var1);
    (var4.packet as { method_701: (arg0: number) => void }).method_701(var2);
    var3.method_1156(var4);
};

// 855 obf: bootstrap.zs._foh._bdo
ServerProt.field_2644.handler = (arg0, arg1: number): void => {
    field_6111.field_2463.method_3347(arg0, arg1 - 1);
};
{
    ServerProt.field_2532.handler = (arg0, arg1): void => {
        const var1 = arg0.g1();
        field_6111.field_1580.method_3348(var1 % 3);
        if (var1 >= 3) {
            InterfaceManager.method_3314(false);
        } else {
            InterfaceManager.method_3314(true);
        }
    };

    ServerProt.field_2621.handler = (arg0: Packet, arg1): void => {
        field_6111.field_2774.method_2403(arg0.method_679());
        field_6111.field_1581.method_3349();
    };

    ServerProt.field_2640.handler = (arg0, arg1): void => {
        const var1 = arg0.method_661();
        field_6111.field_1578.method_3350(var1, false, false);
    };

    ServerProt.field_2630.handler = (arg0: Packet, arg1): void => {
        const var1 = arg0.method_677() === 1;
        field_6111.field_1581.method_3349();
    };
}
