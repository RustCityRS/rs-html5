import type { DelayedStateChange } from '../client/logic/DelayedStateChange';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';

// 831 obf: bootstrap.bph.a
let field_4378: {
    // 831 obf: bootstrap._cnq
    field_287: typeof DelayedStateChange;
};

// 831 obf: bootstrap.bph.b
// 831 obf: bootstrap.bph
export class class_46 {
    private constructor() {}

    // 831 obf: bootstrap.bph._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cnq
        field_287: typeof DelayedStateChange;
    }): void {
        field_4378 = arg0;
    }
}

// 831 obf: bootstrap.cbl._foy._bel
ServerProt.field_201.handler = (arg0, arg1): void => {
    field_4378.field_287.method_42();
};
