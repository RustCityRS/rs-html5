import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 854 obf: bootstrap.ry.a
let field_6739: {
    // 854 obf: bootstrap._cnm
    field_3216: typeof DelayedStateChange;
};

// 854 obf: bootstrap.ry.b
// 854 obf: bootstrap.ry
export class Debug_ {
    private constructor() {}

    // 854 obf: bootstrap.ry._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cnm
        field_3216: typeof DelayedStateChange;
    }): void {
        field_6739 = arg0;
    }
}

// 854 obf: bootstrap.vu._flh._bds
ServerProt.field_2484.handler = (arg0, arg1): void => {
    field_6739.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._frg._bds
ServerProt.field_2579.handler = (arg0, arg1): void => {};
