// 858 bootstrap.bjm (module 628)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavascriptFunction } from '../../web/JavascriptFunction';
import { ClientState } from '../../ClientState';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../../bytepacking/Packet';

ClientScriptOpCode._create_get_email.execute = (state) => {
    if (client.clientParameters.EMAIL.value !== undefined) {
        state.objectStack[state.objectStackPointer++] = client.clientParameters.EMAIL.value;
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._create_reply.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.accountCreationManager.getCreateAccountReply();
};
ClientScriptOpCode._create_email_validate_reply.execute = (state) => {
    const checkEmailReply = client.accountCreationManager.getCheckEmailReply();
    state.intStack[state.intStackPointer++] = checkEmailReply;
};
ClientScriptOpCode._create_connect_reply.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.accountCreationManager.getConnectReply();
};
ClientScriptOpCode._create_availablerequest.execute = (state) => {
    const d = state.popString();
    client.accountCreationManager.checkEmail(d);
};
ClientScriptOpCode._create_connectrequest.execute = (state) => {
    client.accountCreationManager.requestConnect();
};
ClientScriptOpCode._create_createrequest.execute = (state) => {
    state.objectStackPointer -= 3;
    state.intStackPointer -= 2;
    client.accountCreationManager.createAccount(
        state.stringAt(state.objectStackPointer),
        state.stringAt(state.objectStackPointer + 1),
        state.intStack[state.intStackPointer],
        state.intStack[state.intStackPointer + 1] === 1,
        state.stringAt(state.objectStackPointer + 2)
    );
};
ClientScriptOpCode._create_setunder13.execute = (state) => {
    client.accountCreationManager.setUnder13$1(true);
    client.accountCreationManager.member8140();
};
ClientScriptOpCode._create_step_reached.execute = (state) => {
    client.accountCreationManager.logProgress(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._create_under13.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.accountCreationManager.isUnder13() ? 1 : 0;
};
ClientScriptOpCode._create_name_availablerequest.execute = (state) => {
    client.accountCreationManager.checkName(state.popString());
};
ClientScriptOpCode._create_suggest_name_request.execute = (state) => {
    client.accountCreationManager.suggestNames();
};
ClientScriptOpCode._create_suggest_name_reply.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.accountCreationManager.getSuggestNameStatus();
    const suggestNameReply = client.accountCreationManager.getSuggestNameReply();
    state.objectStack[state.objectStackPointer++] = suggestNameReply === undefined ? '' : suggestNameReply;
};
ClientScriptOpCode._create_name_validate_reply.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.accountCreationManager.getCheckNameReply();
};
ClientScriptOpCode._notify_accountcreated.execute = (state) => {
    JavascriptFunction.invoke(JavascriptFunction.member9491);
};
ClientScriptOpCode._notify_accountcreatestarted.execute = (state) => {
    JavascriptFunction.invoke(JavascriptFunction.member9492);
};
ClientScriptOpCode._email_validation_submit_code.execute = (state) => {
    const h = state.popString();
    if (client.getMainState() !== ClientState.LOBBY && client.getMainState() !== ClientState.ACCOUNT_CREATION) {
        return;
    }
    const connection = client.connectionManager.getLobbyConnection();
    const message = connection.createGameMessage(ClientProt.SEND_EMAIL_VALIDATION_CODE);
    message.packet.p1(Packet.sizejstr(h));
    message.packet.pjstr(h);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._email_validation_change_address.execute = (state) => {
    const i = state.popString();
    const h = state.popString();
    if (client.getMainState() !== ClientState.LOBBY && client.getMainState() !== ClientState.ACCOUNT_CREATION) {
        return;
    }
    const connection = client.connectionManager.getLobbyConnection();
    const d = connection.createGameMessage(ClientProt.CHANGE_EMAIL_ADDRESS);
    d.packet.p2(Packet.sizejstr(i) + Packet.sizejstr(h));
    d.packet.pjstr(i);
    d.packet.pjstr(h);
    connection.sendClientMessage(d);
};
ClientScriptOpCode._email_validation_add_new_address.execute = (state) => {
    state.objectStackPointer -= 1;
    state.intStackPointer -= 3;
    const k = state.stringAt(state.objectStackPointer);
    const m = state.intStack[state.intStackPointer] === 1;
    const e = state.intStack[state.intStackPointer + 1] === 1;
    const h = state.intStack[state.intStackPointer + 2] === 1;
    if (client.getMainState() !== ClientState.LOBBY && client.getMainState() !== ClientState.ACCOUNT_CREATION) {
        return;
    }
    const connection = client.connectionManager.getLobbyConnection();
    const message = connection.createGameMessage(ClientProt.ADD_NEW_EMAIL_ADDRESS);
    message.packet.p2(Packet.sizejstr(k) + 1);
    message.packet.pjstr(k);
    let d = 0;
    if (m) {
        d |= 1;
    }
    if (e) {
        d |= 2;
    }
    if (h) {
        d |= 4;
    }
    message.packet.p1(d);
    connection.sendClientMessage(message);
};
