import type { Client } from '../../Client';
import type { Packet } from '../bytepacking/Packet';
import { InterfaceManager } from '../client/interface/InterfaceManager';
import { GameShell } from '../framework/baseapp/GameShell';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { class_139 } from './class_139';

// 789 obf: bootstrap.bsp.a
let field_6253: typeof Client;

// 789 obf: bootstrap.bsp.b
// 789 obf: bootstrap.bsp
export class class_89 {
    private constructor() {}

    // 789 obf: bootstrap.bsp._bi
    static method_27(arg0: typeof Client): void {
        field_6253 = arg0;
    }
}

// 789 obf: bootstrap.ia._fnv._bdk
class_139.field_2664.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.g4();
    const var3 = field_6253.field_2370.method_2081();
    const var4 = var3.method_2082(ClientProt.field_2348);
    (var4.packet as { method_319: (arg0: number | undefined) => void }).method_319(GameShell.method_958());
    (var4.packet as { method_347: (arg0: number) => void }).method_347(var1);
    (var4.packet as { method_347: (arg0: number) => void }).method_347(var2);
    var3.method_2083(var4);
};
{
    class_139.field_2569.method_2309 = (arg0, arg1): void => {
        const var1 = arg0.g1();
        field_6253.field_2372.method_3588(var1 % 3);
        if (var1 >= 3) {
            InterfaceManager.method_3509(false);
        } else {
            InterfaceManager.method_3509(true);
        }
    };

    class_139.field_2644.method_2309 = (arg0: Packet, arg1): void => {
        field_6253.field_1706.method_3050(arg0.method_321());
        field_6253.field_3250.method_2089();
    };

    class_139.field_2667.method_2309 = (arg0, arg1): void => {
        const var1 = arg0.method_305();
        field_6253.field_3249.method_3155(var1, false, false);
    };

    class_139.field_2656.method_2309 = (arg0, arg1): void => {
        const var1 = arg0.g1() === 1;
        field_6253.field_3250.method_2089();
    };
}
