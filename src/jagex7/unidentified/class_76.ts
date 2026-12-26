import type { DelayedStateChange } from '../client/logic/DelayedStateChange';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';

// 855 obf: bootstrap.ej.a
let field_6280: {
    // 855 obf: bootstrap._cmp
    field_1581: typeof DelayedStateChange;
};

// 855 obf: bootstrap.ej.b
// 855 obf: bootstrap.ej
export class class_76 {
    private constructor() {}

    // 855 obf: bootstrap.ej._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cmp
        field_1581: typeof DelayedStateChange;
    }): void {
        field_6280 = arg0;
    }
}

// 855 obf: bootstrap.zs._fkz._bdo
ServerProt.field_2592.handler = (arg0, arg1): void => {
    field_6280.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fqv._bdo
ServerProt.field_2685.handler = (arg0, arg1): void => {};
