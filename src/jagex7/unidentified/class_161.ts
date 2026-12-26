import type { NPCList } from '../client/scene/NPCList';
import { class_110 } from './class_110';

// 783 obf: bootstrap.wr.a
let field_6432: {
    // 783 obf: bootstrap._od
    field_2701: typeof NPCList;
};

// 783 obf: bootstrap.wr.b
// 783 obf: bootstrap.wr
export class class_161 {
    private constructor() {}

    // 783 obf: bootstrap.wr._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._od
        field_2701: typeof NPCList;
    }): void {
        field_6432 = arg0;
    }
}

// 783 obf: bootstrap.gn._fea._bdr
class_110.field_2075.method_1925 = (arg0, arg1): void => {
    field_6432.field_2701.method_3795(arg0, arg1, false);
};

// 783 obf: bootstrap.gn._feb._bdr
class_110.field_2076.method_1925 = (arg0, arg1): void => {
    field_6432.field_2701.method_3795(arg0, arg1, true);
};
