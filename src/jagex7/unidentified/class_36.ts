import type { Client } from '../../Client';
import { InterfaceManager } from '../client/interface/InterfaceManager';
import { GameShell } from '../framework/baseapp/GameShell';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { class_50 } from './class_50';

// 780 obf: bootstrap.bik.a
let field_6097: typeof Client;

// 780 obf: bootstrap.bik.b
// 780 obf: bootstrap.bik
export class class_36 {
    private constructor() {}

    // 780 obf: bootstrap.bik._bi
    static method_7(arg0: typeof Client): void {
        field_6097 = arg0;
    }
}

// 780 obf: bootstrap.blh._fln._beb
class_50.field_1664.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.g4();
    const var3 = field_6097.field_2013.method_1555();
    const var4 = var3.method_1557(ClientProt.field_1823);
    (var4.packet as { method_328: (arg0: number | undefined) => void }).method_328(GameShell.method_466());
    (var4.packet as { method_290: (arg0: number) => void }).method_290(var1);
    (var4.packet as { method_357: (arg0: number) => void }).method_357(var2);
    var3.method_1558(var4);
};

// 780 obf: bootstrap.blh._fff._beb
class_50.field_1568.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    field_6097.field_3126.method_3090(var1 % 3);
    if (var1 >= 3) {
        InterfaceManager.method_2714(false);
    } else {
        InterfaceManager.method_2714(true);
    }
};

// 780 obf: bootstrap.blh._fke._beb
class_50.field_1643.method_1526 = (arg0, arg1): void => {
    field_6097.field_1689.method_2651(arg0.g1());
    field_6097.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._flq._beb
class_50.field_1667.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.method_315();
    field_6097.field_3123.method_3433(var1, false, false);
};

// 780 obf: bootstrap.blh._fkx._beb
class_50.field_1656.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.g1() === 1;
    field_6097.field_3142.method_3234();
};
