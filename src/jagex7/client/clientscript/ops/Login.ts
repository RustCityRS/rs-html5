import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { LoginReply } from '../../login/LoginReply';

// 858 obf: bootstrap.bzt.c
let field_4614: {
    // 858 obf: bootstrap._ljt
    isLoginInProgress: () => unknown;

    // 858 obf: bootstrap._ljw
    resetReply: () => void;

    // 858 obf: bootstrap._ljk
    method_2586: () => unknown;

    // 858 obf: bootstrap._ljr
    method_2587: () => unknown;

    // 858 obf: bootstrap._ljo
    method_2588: () => unknown;

    // 858 obf: bootstrap._ljm
    method_2589: (arg0: number) => void;

    // 858 obf: bootstrap._ljs
    method_2590: (arg0: number) => void;

    // 858 obf: bootstrap._ljq
    method_2591: (arg0: number) => void;

    // 858 obf: bootstrap._lje
    getDisallowResult: () => number;

    // 858 obf: bootstrap._ljd
    getDisallowTriger: () => number;

    // 858 obf: bootstrap._lja
    getLoginReply: () => number;

    // 858 obf: bootstrap._ljc
    getLoginHopTime: () => number;

    // 858 obf: bootstrap._lke
    requestLogin: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;

    // 858 obf: bootstrap._lkc
    enterGame: (arg0: unknown, arg1: boolean) => void;

    // 858 obf: bootstrap._ljz
    enterLobby: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;

    // 858 obf: bootstrap._lkh
    logout: (arg0: boolean) => void;

    // 858 obf: bootstrap._ljj
    getEnterLobbyReply: () => number;

    // 858 obf: bootstrap._liz
    getBanDuration: () => number;

    // 858 obf: bootstrap._ljx
    cancelLogin: () => void;

    // 858 obf: bootstrap._lkk
    continueLogin: () => void;

    // 858 obf: bootstrap._ljf
    getLoginQueuePosition: () => number;

    // 858 obf: bootstrap._lkf
    requestSocialNetworkLogin: (arg0: number, arg1: unknown, arg2: boolean) => void;

    // 858 obf: bootstrap._lka
    enterLobbySocialNetwork: (arg0: number, arg1: unknown, arg2: boolean) => void;
};
// 858 obf: bootstrap.bzt.a
let field_4615: {
    // 858 obf: bootstrap._cli
    getMainState: () => number;
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getLobbyConnection: () => ServerConnection;
    };
    // 858 obf: bootstrap.clientParameters
    clientParameters: { AFFILIATE_ID: { value: number } };
    // 858 obf: bootstrap._cna
    accountAppealLogin: { method_2592: (arg0: string) => number; STAGE_WAITING: number };
};

// 858 obf: bootstrap.bzt.b
// 858 obf: bootstrap.bzt
export class Login {
    private constructor() {}

    // 858 obf: bootstrap.bzt._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cju
        loginManager$0: {
            isLoginInProgress: () => unknown;
            resetReply: () => void;
            method_2586: () => unknown;
            method_2587: () => unknown;
            method_2588: () => unknown;
            method_2589: (arg0: number) => void;
            method_2590: (arg0: number) => void;
            method_2591: (arg0: number) => void;
            getDisallowResult: () => number;
            getDisallowTriger: () => number;
            getLoginReply: () => number;
            getLoginHopTime: () => number;
            requestLogin: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;
            enterGame: (arg0: unknown, arg1: boolean) => void;
            enterLobby: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;
            logout: (arg0: boolean) => void;
            getEnterLobbyReply: () => number;
            getBanDuration: () => number;
            cancelLogin: () => void;
            continueLogin: () => void;
            getLoginQueuePosition: () => number;
            requestSocialNetworkLogin: (arg0: number, arg1: unknown, arg2: boolean) => void;
            enterLobbySocialNetwork: (arg0: number, arg1: unknown, arg2: boolean) => void;
        };

        // 858 obf: bootstrap._cli
        getMainState: () => number;
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getLobbyConnection: () => ServerConnection;
        };
        // 858 obf: bootstrap.clientParameters
        clientParameters: { AFFILIATE_ID: { value: number } };
        // 858 obf: bootstrap._cna
        accountAppealLogin: { method_2592: (arg0: unknown) => number; STAGE_WAITING: number };
    }): void {
        field_4614 = arg0.loginManager$0;
        field_4615 = arg0;
    }
}

// 858 obf: bootstrap.bli._rxf._bcc
ClientScriptOpCode._login_resetreply.execute = (arg0?: ClientScriptState): void => {
    if (!field_4614.isLoginInProgress()) {
        field_4614.resetReply();
    }
};

// 858 obf: bootstrap.bli._tao._bcc
ClientScriptOpCode._login_last_transfer_reply.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4614.method_2586() as number;
    arg0.intStack[arg0.intStackPointer++] = field_4614.method_2587() as number;
    arg0.intStack[arg0.intStackPointer++] = field_4614.method_2588() as number;
    field_4614.method_2589(LoginReply.field_723);
    field_4614.method_2590(-1);
    field_4614.method_2591(-1);
};

// 858 obf: bootstrap.bli._tad._bcc
ClientScriptOpCode._login_disallowresult.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4614.getDisallowResult();
};

// 858 obf: bootstrap.bli._tas._bcc
ClientScriptOpCode._login_disallowtrigger.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4614.getDisallowTriger();
};

// 858 obf: bootstrap.bli._szp._bcc
ClientScriptOpCode._login_reply.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4614.getLoginReply();
};

// 858 obf: bootstrap.bli._szr._bcc
ClientScriptOpCode._login_hoptime.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4614.getLoginHopTime();
};

// 858 obf: bootstrap.bli._rws._bcc
ClientScriptOpCode._login_request.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 3;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    const var2 = arg0.objectStack[arg0.objectStackPointer + 1];
    const var3 = arg0.objectStack[arg0.objectStackPointer + 2];
    const var4 = arg0.intStack[--arg0.intStackPointer] === 1;
    field_4614.requestLogin(var1, var2, var3, var4);
};

// 858 obf: bootstrap.bli._rxt._bcc
ClientScriptOpCode._lobby_entergame.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 1;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    const var2 = arg0.intStack[--arg0.intStackPointer] === 1;
    field_4614.enterGame(var1, var2);
};

// 858 obf: bootstrap.bli._taf._bcc
ClientScriptOpCode._lobby_entergamereply.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4614.getLoginReply();
};

// 858 obf: bootstrap.bli._rxu._bcc
ClientScriptOpCode._lobby_enterlobby.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 3;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    const var2 = arg0.objectStack[arg0.objectStackPointer + 1];
    const var3 = arg0.objectStack[arg0.objectStackPointer + 2];
    const var4 = arg0.intStack[--arg0.intStackPointer] === 1;
    field_4614.enterLobby(var1, var2, var3, var4);
};

// 858 obf: bootstrap.bli._rxv._bcc
ClientScriptOpCode._lobby_leavelobby.execute = (arg0?: ClientScriptState): void => {
    field_4614.logout(false);
};

// 858 obf: bootstrap.bli._tah._bcc
ClientScriptOpCode._lobby_enterlobbyreply.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4614.getEnterLobbyReply();
};

// 858 obf: bootstrap.bli._szt._bcc
ClientScriptOpCode._login_ban_duration.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4614.getBanDuration();
};

// 858 obf: bootstrap.bli._rxy._bcc
ClientScriptOpCode._login_cancel.execute = (arg0?: ClientScriptState): void => {
    field_4614.cancelLogin();
};

// 858 obf: bootstrap.bli._rxe._bcc
ClientScriptOpCode._login_continue.execute = (arg0?: ClientScriptState): void => {
    field_4614.continueLogin();
};

// 858 obf: bootstrap.bli._tap._bcc
ClientScriptOpCode._login_inprogress.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4614.isLoginInProgress() ? 1 : 0;
};

// 858 obf: bootstrap.bli._tar._bcc
ClientScriptOpCode._login_queue_position.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4614.getLoginQueuePosition();
};

// 858 obf: bootstrap.bli._rya._bcc
ClientScriptOpCode._login_request_social_network.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.objectStack[--arg0.objectStackPointer];
    const var3 = arg0.intStack[arg0.intStackPointer + 1] === 1;
    field_4614.requestSocialNetworkLogin(var1, var2, var3);
};

// 858 obf: bootstrap.bli._ryc._bcc
ClientScriptOpCode._lobby_enterlobby_social_network.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.objectStack[--arg0.objectStackPointer];
    const var3 = arg0.intStack[arg0.intStackPointer + 1] === 1;
    field_4614.enterLobbySocialNetwork(var1, var2, var3);
};

// 858 obf: bootstrap.bli._rxh._bcc
ClientScriptOpCode._resend_uid_passport_request.execute = (arg0?: ClientScriptState) => {
    if (field_4615.getMainState() !== ClientState.LOBBY || field_4614.isLoginInProgress()) {
        return;
    }
    const var1 = field_4615.connectionManager.getLobbyConnection();
    const var2 = var1.createGameMessage(ClientProt.UID_PASSPORT_RESEND_REQUEST);
    var1.sendClientMessage(var2);
};

// 858 obf: bootstrap.bli._sjk._bcc
ClientScriptOpCode._affiliate.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4615.clientParameters.AFFILIATE_ID.value;
};

// 858 obf: bootstrap.bli._tav._bcc
ClientScriptOpCode._login_accountappeal.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = field_4615.accountAppealLogin.method_2592(var1);
    if (var2 === field_4615.accountAppealLogin.STAGE_WAITING) {
        arg0.objectStackPointer++;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = var2;
};
