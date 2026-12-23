// 858 bootstrap.ee (module 632)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../../bytepacking/Packet';

ClientScriptOpCode._bug_report.execute = (state) => {
    const h = state.intStack[--state.intStackPointer];
    state.objectStackPointer -= 2;
    const i = state.stringAt(state.objectStackPointer);
    const e = state.stringAt(state.objectStackPointer + 1);
    if (i.length > 500) {
        return;
    }
    if (e.length > 500) {
        return;
    }
    b(h, i, e);
};
function b(i: number, j: string, g: string) {
    if (client.connectionManager.getConnection() !== undefined) {
        const connection = client.connectionManager.getConnection();
        const message = connection.createGameMessage(ClientProt.BUG_REPORT);
        message.packet.p2(1 + Packet.sizejstr(j, true) + Packet.sizejstr(g, true));
        message.packet.pjstr(j, true);
        message.packet.p1_alt3(i);
        message.packet.pjstr(g, true);
        connection.sendClientMessage(message);
    }
}
