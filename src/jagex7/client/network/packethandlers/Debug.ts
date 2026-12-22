// 858 bootstrap.bri (module 656)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
export const Debug = {} as { init: typeof init };
let a;
const init = function (d) {
    a = d;
};
Debug.init = init;
ServerProt.DEBUG_SERVER_TRIGGERS.handler = function (packet, size) {
    a.delayedStateChange.incrementVerifyID();
};
ServerProt.CONSOLE_FEEDBACK.handler = function (packet, size) {};
