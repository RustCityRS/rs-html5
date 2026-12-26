import type { NPCList } from '../client/scene/NPCList';
import { class_50 } from './class_50';

// 780 obf: bootstrap.brt.a
let field_6135: {
    // 780 obf: bootstrap._nv
    field_1461: typeof NPCList;
};

// 780 obf: bootstrap.brt.b
// 780 obf: bootstrap.brt
export class class_73 {
    private constructor() {}

    // 780 obf: bootstrap.brt._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._nv
        field_1461: typeof NPCList;
    }): void {
        field_6135 = arg0;
    }
}

// 780 obf: bootstrap.blh._fdu._beb
class_50.field_1543.method_1526 = (arg0, arg1): void => {
    field_6135.field_1461.method_3177(arg0, arg1, false);
};

// 780 obf: bootstrap.blh._fdw._beb
class_50.field_1544.method_1526 = (arg0, arg1): void => {
    field_6135.field_1461.method_3177(arg0, arg1, true);
};
