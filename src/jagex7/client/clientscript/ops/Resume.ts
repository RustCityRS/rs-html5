// 858 bootstrap.po (module 646)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
export const Resume = {} as { init: typeof init };
let client;
const init = function (_client) {
    client = _client;
};
Resume.init = init;
ClientScriptOpCode._resume_clanforumqfcdialog.execute = function (state) {
    const qfc = state.objectStack[--state.objectStackPointer];
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.RESUME_P_CLANFORUMQFCDIALOG);
    message.packet.p1(qfc.length + 1);
    message.packet.pjstr(qfc);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._resume_countdialog.execute = function (state) {
    let e = state.objectStack[--state.objectStackPointer];
    let d = 0;
    e = parseInt(e);
    if (isNaN(e)) {
        throw new Error('1569 ');
    }
    d = e;
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.RESUME_P_COUNTDIALOG);
    message.packet.p4(d);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._resume_hsldialog.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.RESUME_P_HSLDIALOG);
    message.packet.p2(e);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._resume_namedialog.execute = function (state) {
    const d = state.objectStack[--state.objectStackPointer];
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.RESUME_P_NAMEDIALOG);
    message.packet.p1(d.length + 1);
    message.packet.pjstr(d);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._resume_objdialog.execute = function (state) {
    const h = state.intStack[--state.intStackPointer];
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.RESUME_P_OBJDIALOG);
    message.packet.p2(h);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._resume_stringdialog.execute = function (state) {
    const d = state.objectStack[--state.objectStackPointer];
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.RESUME_P_STRINGDIALOG);
    message.packet.p1(d.length + 1);
    message.packet.pjstr(d);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._abort_dialog.execute = function (state) {
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.ABORT_P_DIALOG);
    connection.sendClientMessage(message);
};
