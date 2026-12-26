import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 858 obf: bootstrap.bri.a
let field_4657: {
    // 858 obf: bootstrap._cny
    delayedStateChange: typeof DelayedStateChange;
};

// 858 obf: bootstrap.bri.b
// 858 obf: bootstrap.bri
export class Debug_ {
    private constructor() {}

    // 858 obf: bootstrap.bri._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cny
        delayedStateChange: typeof DelayedStateChange;
    }): void {
        field_4657 = arg0;
    }
}

// 858 obf: bootstrap.bih._fkr._bec
ServerProt.DEBUG_SERVER_TRIGGERS.handler = (arg0, arg1): void => {
    field_4657.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fqo._bec
ServerProt.CONSOLE_FEEDBACK.handler = (arg0, arg1): void => {};
