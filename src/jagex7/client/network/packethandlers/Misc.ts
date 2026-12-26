import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { class_110 } from '../../../unidentified/class_110';
import { InterfaceManager } from '../../interface/InterfaceManager';

// 783 obf: bootstrap.ud.a
let field_6484: typeof Client;

// 783 obf: bootstrap.ud.b
// 783 obf: bootstrap.ud
export class Misc {
    private constructor() {}

    // 783 obf: bootstrap.ud._bg
    static method_1(arg0: typeof Client): void {
        field_6484 = arg0;
    }
}

// 783 obf: bootstrap.gn._fll._bdr
class_110.field_2211.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.g4();
    const var3 = field_6484.field_2649.method_2620();
    const var4 = var3.method_2172(ClientProt.field_2464);
    (var4.packet as { method_458: (arg0: number) => void }).method_458(var1);
    (var4.packet as { method_458: (arg0: number) => void }).method_458(var2);
    (var4.packet as { method_496: (arg0: number | undefined) => void }).method_496(GameShell.method_378());
    var3.method_2173(var4);
};

// 783 obf: bootstrap.gn._ffk._bdr
class_110.field_2100.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    field_6484.field_3051.method_3443(var1 % 3);
    if (var1 >= 3) {
        InterfaceManager.method_3569(false);
    } else {
        InterfaceManager.method_3569(true);
    }
};

// 783 obf: bootstrap.gn._fkg._bdr
class_110.field_2190.method_1925 = (arg0: Packet, arg1): void => {
    field_6484.field_1691.method_3554(arg0.method_499());
    field_6484.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._flo._bdr
class_110.field_2214.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.method_190();
    field_6484.field_3050.method_2263(var1, false, false);
};

// 783 obf: bootstrap.gn._fky._bdr
class_110.field_2203.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_499() === 1;
    field_6484.field_2236.method_1909();
};
