import type { NPCList } from '../client/scene/NPCList';
import type { Packet } from '../bytepacking/Packet';
import { class_139 } from './class_139';

// 789 obf: bootstrap.brj.a
let field_6844: {
    // 789 obf: bootstrap._oc
    field_1662: typeof NPCList;
};

// 789 obf: bootstrap.brj.b
// 789 obf: bootstrap.brj
export class class_83 {
    private constructor() {}

    // 789 obf: bootstrap.brj._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._oc
        field_1662: typeof NPCList;
    }): void {
        field_6844 = arg0;
    }
}

// 789 obf: bootstrap.ia._fft._bdk
class_139.field_2545.method_2309 = (arg0, arg1): void => {
    field_6844.field_1662.method_3961(arg0, arg1, false);
};

// 789 obf: bootstrap.ia._ffu._bdk
class_139.field_2546.method_2309 = (arg0, arg1): void => {
    field_6844.field_1662.method_3961(arg0, arg1, true);
};

// 789 obf: bootstrap.ia._fpj._bdk
class_139.field_2687.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_335();
    const var3 = arg0.method_330();
    const var4 = arg0.method_352();
    const var5 = field_6844.field_1662.method_1638(var3);
    if (var5 !== undefined && var5 !== null) {
        var5.method_3949(var1, var4, var2);
    }
};
