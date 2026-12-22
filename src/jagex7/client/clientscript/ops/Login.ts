// 858 bootstrap.bzt (module 647)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { LoginReply } from '../../login/LoginReply';
import { ClientState } from '../../ClientState';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
export const Login = {} as { init: typeof init };
let loginManager;
let client;
const init = function (_client) {
    loginManager = _client.loginManager;
    client = _client;
};
Login.init = init;
ClientScriptOpCode._login_resetreply.execute = function (state) {
    if (!loginManager.isLoginInProgress()) {
        loginManager.resetReply();
    }
};
ClientScriptOpCode._login_last_transfer_reply.execute = function (state) {
    state.intStack[state.intStackPointer++] = loginManager.member9592();
    state.intStack[state.intStackPointer++] = loginManager.member9593();
    state.intStack[state.intStackPointer++] = loginManager.member9594();
    loginManager.member9595(LoginReply.member3118);
    loginManager.member9596(-1);
    loginManager.member9597(-1);
};
ClientScriptOpCode._login_disallowresult.execute = function (state) {
    state.intStack[state.intStackPointer++] = loginManager.getDisallowResult();
};
ClientScriptOpCode._login_disallowtrigger.execute = function (state) {
    state.intStack[state.intStackPointer++] = loginManager.getDisallowTriger();
};
ClientScriptOpCode._login_reply.execute = function (state) {
    state.intStack[state.intStackPointer++] = loginManager.getLoginReply();
};
ClientScriptOpCode._login_hoptime.execute = function (state) {
    state.intStack[state.intStackPointer++] = loginManager.getLoginHopTime();
};
ClientScriptOpCode._login_request.execute = function (state) {
    state.objectStackPointer -= 3;
    const g = state.objectStack[state.objectStackPointer];
    const j = state.objectStack[state.objectStackPointer + 1];
    const h = state.objectStack[state.objectStackPointer + 2];
    const i = state.intStack[--state.intStackPointer] === 1;
    loginManager.requestLogin(g, j, h, i);
};
ClientScriptOpCode._lobby_entergame.execute = function (state) {
    state.objectStackPointer -= 1;
    const g = state.objectStack[state.objectStackPointer];
    const h = state.intStack[--state.intStackPointer] === 1;
    loginManager.enterGame(g, h);
};
ClientScriptOpCode._lobby_entergamereply.execute = function (state) {
    state.intStack[state.intStackPointer++] = loginManager.getLoginReply();
};
ClientScriptOpCode._lobby_enterlobby.execute = function (state) {
    state.objectStackPointer -= 3;
    const g = state.objectStack[state.objectStackPointer];
    const j = state.objectStack[state.objectStackPointer + 1];
    const h = state.objectStack[state.objectStackPointer + 2];
    const i = state.intStack[--state.intStackPointer] === 1;
    loginManager.enterLobby(g, j, h, i);
};
ClientScriptOpCode._lobby_leavelobby.execute = function (state) {
    loginManager.logout(false);
};
ClientScriptOpCode._lobby_enterlobbyreply.execute = function (state) {
    state.intStack[state.intStackPointer++] = loginManager.getEnterLobbyReply();
};
ClientScriptOpCode._login_ban_duration.execute = function (state) {
    state.intStack[state.intStackPointer++] = loginManager.getBanDuration();
};
ClientScriptOpCode._login_cancel.execute = function (state) {
    loginManager.cancelLogin();
};
ClientScriptOpCode._login_continue.execute = function (state) {
    loginManager.continueLogin();
};
ClientScriptOpCode._login_inprogress.execute = function (state) {
    state.intStack[state.intStackPointer++] = loginManager.isLoginInProgress() ? 1 : 0;
};
ClientScriptOpCode._login_queue_position.execute = function (state) {
    state.intStack[state.intStackPointer++] = loginManager.getLoginQueuePosition();
};
ClientScriptOpCode._login_request_social_network.execute = function (state) {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const h = state.objectStack[--state.objectStackPointer];
    const i = state.intStack[state.intStackPointer + 1] === 1;
    loginManager.requestSocialNetworkLogin(g, h, i);
};
ClientScriptOpCode._lobby_enterlobby_social_network.execute = function (state) {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const h = state.objectStack[--state.objectStackPointer];
    const i = state.intStack[state.intStackPointer + 1] === 1;
    loginManager.enterLobbySocialNetwork(g, h, i);
};
ClientScriptOpCode._resend_uid_passport_request.execute = function (state) {
    if (client.getMainState() !== ClientState.LOBBY || loginManager.isLoginInProgress()) {
        return;
    }
    const connection = client.connectionManager.getLobbyConnection();
    const message = connection.createGameMessage(ClientProt.UID_PASSPORT_RESEND_REQUEST);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._affiliate.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.clientParameters.AFFILIATE_ID.value;
};
ClientScriptOpCode._login_accountappeal.execute = function (state) {
    const h = state.objectStack[--state.objectStackPointer];
    const e = client.accountAppealLogin.member9615(h);
    if (e === client.accountAppealLogin.STAGE_WAITING) {
        state.objectStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = e;
};
