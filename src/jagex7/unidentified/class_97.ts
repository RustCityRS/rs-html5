import type { Client } from '../../Client';
import type { Packet } from '../bytepacking/Packet';
import { InterfaceManager } from '../client/interface/InterfaceManager';
import { GameShell } from '../framework/baseapp/GameShell';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { class_137 } from './class_137';

// 822 obf: bootstrap.di.a
let field_6249: typeof Client;

// 822 obf: bootstrap.di.b
// 822 obf: bootstrap.di
export class class_97 {
    private constructor() {}

    // 822 obf: bootstrap.di._bg
    static method_1(arg0: typeof Client): void {
        field_6249 = arg0;
    }
}

// 822 obf: bootstrap.tk._fqz._bdy
class_137.field_2318.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.g4();
    const var3 = field_6249.field_2356.method_2343();
    const var4 = var3.method_2087(ClientProt.field_1999);
    (var4.packet as { method_119: (arg0: number | undefined) => void }).method_119(GameShell.method_1009());
    (var4.packet as { method_882: (arg0: number) => void }).method_882(var1);
    (var4.packet as { method_881: (arg0: number) => void }).method_881(var2);
    var3.method_2088(var4);
};
{
    class_137.field_2213.method_2159 = (arg0, arg1): void => {
        const var1 = arg0.g1();
        field_6249.field_3353.method_2974(var1 % 3);
        if (var1 >= 3) {
            InterfaceManager.method_3322(false);
        } else {
            InterfaceManager.method_3322(true);
        }
    };

    class_137.field_2302.method_2159 = (arg0: Packet, arg1): void => {
        field_6249.field_1653.method_3290(arg0.method_858());
        field_6249.field_3261.method_3242();
    };

    class_137.field_2321.method_2159 = (arg0, arg1): void => {
        const var1 = arg0.method_841();
        field_6249.field_3352.method_2181(var1, false, false);
    };

    class_137.field_2311.method_2159 = (arg0: Packet, arg1): void => {
        const var1 = arg0.method_858() === 1;
        field_6249.field_3261.method_3242();
    };
}
