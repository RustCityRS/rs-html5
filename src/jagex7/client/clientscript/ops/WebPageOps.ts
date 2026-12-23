// 858 bootstrap.bsz (module 649)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { WebPage } from '../../network/packethandlers/WebPage';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../../bytepacking/Packet';

ClientScriptOpCode._openurl.execute = (state) => {
    state.objectStackPointer -= 2;
    a(
        state.stringAt(state.objectStackPointer),
        state.stringAt(state.objectStackPointer + 1),
        '',
        state.intStack[--state.intStackPointer] == 1,
        false
    );
};
ClientScriptOpCode._openurl_nologin.execute = (state) => {
    const i = state.popString();
    const e = state.intStack[--state.intStackPointer] == 1;
    const g = WebPage.getHTTPURL() + i;
    WebPage.member9512(g, e);
};
ClientScriptOpCode._openurl_shim.execute = (state) => {
    state.objectStackPointer -= 3;
    a(
        state.stringAt(state.objectStackPointer),
        state.stringAt(state.objectStackPointer + 1),
        state.stringAt(state.objectStackPointer + 2),
        state.intStack[--state.intStackPointer] === 1,
        true
    );
};
ClientScriptOpCode._urlencode.execute = (state) => {
    const g = state.popString();
    state.objectStack[state.objectStackPointer++] = CP1252.member1039(g);
};
function a(k: string, n: string, g: string, i: boolean, m: boolean) {
    const connection = client.connectionManager.getConnection();
    if (connection !== undefined && connection.isConnected()) {
        const h = connection.createGameMessage(ClientProt.URL_REQUEST);
        h.packet.p2(Packet.sizejstr(k) + Packet.sizejstr(n) + Packet.sizejstr(g) + 1);
        h.packet.pjstr(k);
        h.packet.pjstr(n);
        h.packet.pjstr(g);
        let e = 0;
        if (i) {
            e |= 1;
        }
        if (m) {
            e |= 2;
        }
        h.packet.p1(e);
        connection.sendClientMessage(h);
    }
}
