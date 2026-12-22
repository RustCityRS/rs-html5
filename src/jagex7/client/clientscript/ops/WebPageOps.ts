// 858 bootstrap.bsz (module 649)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { WebPage } from '../../network/packethandlers/WebPage';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../../bytepacking/Packet';
export const WebPageOps = {} as { init: typeof d };
let b;
const d = function (e) {
    b = e;
};
WebPageOps.init = d;
ClientScriptOpCode._openurl.execute = function (state) {
    state.objectStackPointer -= 2;
    a(
        state.objectStack[state.objectStackPointer],
        state.objectStack[state.objectStackPointer + 1],
        '',
        state.intStack[--state.intStackPointer] == 1,
        false
    );
};
ClientScriptOpCode._openurl_nologin.execute = function (state) {
    const i = state.objectStack[--state.objectStackPointer];
    const e = state.intStack[--state.intStackPointer] == 1;
    const g = WebPage.getHTTPURL() + i;
    WebPage.member9512(g, e);
};
ClientScriptOpCode._openurl_shim.execute = function (state) {
    state.objectStackPointer -= 3;
    a(
        state.objectStack[state.objectStackPointer],
        state.objectStack[state.objectStackPointer + 1],
        state.objectStack[state.objectStackPointer + 2],
        state.intStack[--state.intStackPointer] === 1,
        true
    );
};
ClientScriptOpCode._urlencode.execute = function (state) {
    const g = state.objectStack[--state.objectStackPointer];
    state.objectStack[state.objectStackPointer++] = CP1252.member1039(g);
};
var a = function (k, n, g, i, m) {
    const connection = b.connectionManager.getConnection();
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
};
