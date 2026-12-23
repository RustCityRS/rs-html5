// 858 bootstrap.po (module 646)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';

ClientScriptOpCode._resume_clanforumqfcdialog.execute = (state) => {
    const qfc = state.popString();
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.RESUME_P_CLANFORUMQFCDIALOG);
    message.packet.p1(qfc.length + 1);
    message.packet.pjstr(qfc);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._resume_countdialog.execute = (state) => {
    const count = parseInt(state.popString());
    if (isNaN(count)) {
        throw new Error('1569 ');
    }
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.RESUME_P_COUNTDIALOG);
    message.packet.p4(count);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._resume_hsldialog.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.RESUME_P_HSLDIALOG);
    message.packet.p2(e);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._resume_namedialog.execute = (state) => {
    const d = state.popString();
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.RESUME_P_NAMEDIALOG);
    message.packet.p1(d.length + 1);
    message.packet.pjstr(d);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._resume_objdialog.execute = (state) => {
    const h = state.intStack[--state.intStackPointer];
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.RESUME_P_OBJDIALOG);
    message.packet.p2(h);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._resume_stringdialog.execute = (state) => {
    const d = state.popString();
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.RESUME_P_STRINGDIALOG);
    message.packet.p1(d.length + 1);
    message.packet.pjstr(d);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._abort_dialog.execute = (state) => {
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.ABORT_P_DIALOG);
    connection.sendClientMessage(message);
};
