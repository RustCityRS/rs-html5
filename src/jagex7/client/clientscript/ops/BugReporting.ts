// 858 bootstrap.ee (module 632)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../../bytepacking/Packet';
export const BugReporting = {} as { init: typeof d };
let client;
const d = function (e) {
    client = e;
};
BugReporting.init = d;
ClientScriptOpCode._bug_report.execute = function (state) {
    const h = state.intStack[--state.intStackPointer];
    state.objectStackPointer -= 2;
    const i = state.objectStack[state.objectStackPointer];
    const e = state.objectStack[state.objectStackPointer + 1];
    if (i.length > 500) {
        return;
    }
    if (e.length > 500) {
        return;
    }
    b(h, i, e);
};
var b = function (i, j, g) {
    if (client.connectionManager.getConnection() !== undefined) {
        const connection = client.connectionManager.getConnection();
        const message = connection.createGameMessage(ClientProt.BUG_REPORT);
        message.packet.p2(1 + Packet.sizejstr(j, true) + Packet.sizejstr(g, true));
        message.packet.pjstr(j, true);
        message.packet.p1_alt3(i);
        message.packet.pjstr(g, true);
        connection.sendClientMessage(message);
    }
};
