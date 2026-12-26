import type { NPCList } from '../client/scene/NPCList';
import type { Packet } from '../bytepacking/Packet';
import { class_137 } from './class_137';

// 822 obf: bootstrap.bqe.a
let field_6178: {
    // 822 obf: bootstrap._oe
    field_1591: typeof NPCList;
};

// 822 obf: bootstrap.bqe.b
// 822 obf: bootstrap.bqe
export class class_50 {
    private constructor() {}

    // 822 obf: bootstrap.bqe._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._oe
        field_1591: typeof NPCList;
    }): void {
        field_6178 = arg0;
    }
}

// 822 obf: bootstrap.tk._fjb._bdy
class_137.field_2189.method_2159 = (arg0, arg1): void => {
    field_6178.field_1591.method_3301(arg0, arg1, false);
};

// 822 obf: bootstrap.tk._fjc._bdy
class_137.field_2190.method_2159 = (arg0, arg1): void => {
    field_6178.field_1591.method_3301(arg0, arg1, true);
};

// 822 obf: bootstrap.tk._fsn._bdy
class_137.field_2343.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_865();
    const var2 = arg0.method_886();
    const var3 = arg0.g1();
    const var4 = arg0.method_870();
    const var5 = field_6178.field_1591.method_1617(var1);
    if (var5 !== undefined && var5 !== null) {
        var5.method_3302(var3, var2, var4);
    }
};
