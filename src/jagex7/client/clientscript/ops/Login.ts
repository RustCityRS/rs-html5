// 858 bootstrap.bzt (module 647)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { LoginReply } from '../../login/LoginReply';
import { ClientState } from '../../ClientState';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';

ClientScriptOpCode._login_resetreply.execute = (state) => {
    if (!client.loginManager.isLoginInProgress()) {
        client.loginManager.resetReply();
    }
};
ClientScriptOpCode._login_last_transfer_reply.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.loginManager.member9592();
    state.intStack[state.intStackPointer++] = client.loginManager.member9593();
    state.intStack[state.intStackPointer++] = client.loginManager.member9594();
    client.loginManager.member9595(LoginReply.member3118);
    client.loginManager.member9596(-1);
    client.loginManager.member9597(-1);
};
ClientScriptOpCode._login_disallowresult.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.loginManager.getDisallowResult();
};
ClientScriptOpCode._login_disallowtrigger.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.loginManager.getDisallowTriger();
};
ClientScriptOpCode._login_reply.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.loginManager.getLoginReply();
};
ClientScriptOpCode._login_hoptime.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.loginManager.getLoginHopTime();
};
ClientScriptOpCode._login_request.execute = (state) => {
    state.objectStackPointer -= 3;
    const g = state.stringAt(state.objectStackPointer);
    const j = state.stringAt(state.objectStackPointer + 1);
    const h = state.stringAt(state.objectStackPointer + 2);
    const i = state.intStack[--state.intStackPointer] === 1;
    client.loginManager.requestLogin(g, j, h, i);
};
ClientScriptOpCode._lobby_entergame.execute = (state) => {
    state.objectStackPointer -= 1;
    const g = state.stringAt(state.objectStackPointer);
    const h = state.intStack[--state.intStackPointer] === 1;
    client.loginManager.enterGame(g, h);
};
ClientScriptOpCode._lobby_entergamereply.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.loginManager.getLoginReply();
};
ClientScriptOpCode._lobby_enterlobby.execute = (state) => {
    state.objectStackPointer -= 3;
    const g = state.stringAt(state.objectStackPointer);
    const j = state.stringAt(state.objectStackPointer + 1);
    const h = state.stringAt(state.objectStackPointer + 2);
    const i = state.intStack[--state.intStackPointer] === 1;
    client.loginManager.enterLobby(g, j, h, i);
};
ClientScriptOpCode._lobby_leavelobby.execute = (state) => {
    client.loginManager.logout(false);
};
ClientScriptOpCode._lobby_enterlobbyreply.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.loginManager.getEnterLobbyReply();
};
ClientScriptOpCode._login_ban_duration.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.loginManager.getBanDuration();
};
ClientScriptOpCode._login_cancel.execute = (state) => {
    client.loginManager.cancelLogin();
};
ClientScriptOpCode._login_continue.execute = (state) => {
    client.loginManager.continueLogin();
};
ClientScriptOpCode._login_inprogress.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.loginManager.isLoginInProgress() ? 1 : 0;
};
ClientScriptOpCode._login_queue_position.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.loginManager.getLoginQueuePosition();
};
ClientScriptOpCode._login_request_social_network.execute = (state) => {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const h = state.popString();
    const i = state.intStack[state.intStackPointer + 1] === 1;
    client.loginManager.requestSocialNetworkLogin(g, h, i);
};
ClientScriptOpCode._lobby_enterlobby_social_network.execute = (state) => {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const h = state.popString();
    const i = state.intStack[state.intStackPointer + 1] === 1;
    client.loginManager.enterLobbySocialNetwork(g, h, i);
};
ClientScriptOpCode._resend_uid_passport_request.execute = (state) => {
    if (client.getMainState() !== ClientState.LOBBY || client.loginManager.isLoginInProgress()) {
        return;
    }
    const connection = client.connectionManager.getLobbyConnection();
    const message = connection.createGameMessage(ClientProt.UID_PASSPORT_RESEND_REQUEST);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._affiliate.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.clientParameters.AFFILIATE_ID.value;
};
ClientScriptOpCode._login_accountappeal.execute = (state) => {
    const h = state.popString();
    const e = client.accountAppealLogin.member9615(h);
    if (e === client.accountAppealLogin.STAGE_WAITING) {
        state.objectStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = e;
};
