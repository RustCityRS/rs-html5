import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 858 obf: bootstrap.bjm.a
let field_4559: {
    // 858 obf: bootstrap.clientParameters
    clientParameters: { EMAIL: { value: string } };
    // 858 obf: bootstrap._cmw
    accountCreationManager: {
        getCreateAccountReply: () => number;
        getCheckEmailReply: () => number;
        getConnectReply: () => number;
        checkEmail: (arg0: string) => void;
        requestConnect: () => void;
        createAccount: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
        setUnder13$1: (arg0: boolean) => void;
        method_2014: () => void;
        logProgress: (arg0: number) => void;
        isUnder13: () => boolean;
        checkName: (arg0: string) => void;
        suggestNames: () => void;
        getSuggestNameStatus: () => number;
        getSuggestNameReply: () => string;
        getCheckNameReply: () => number;
    };

    // 858 obf: bootstrap._cli
    getMainState: () => number;
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getLobbyConnection: () => ServerConnection;
    };
};

// 858 obf: bootstrap.bjm.b
// 858 obf: bootstrap.bjm
export class AccountCreation {
    private constructor() {}

    // 858 obf: bootstrap.bjm._bf
    static method_7(arg0: {
        // 858 obf: bootstrap.clientParameters
        clientParameters: { EMAIL: { value: string } };
        // 858 obf: bootstrap._cmw
        accountCreationManager: {
            getCreateAccountReply: () => number;
            getCheckEmailReply: () => number;
            getConnectReply: () => number;
            checkEmail: (arg0: string) => void;
            requestConnect: () => void;
            createAccount: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
            setUnder13$1: (arg0: boolean) => void;
            method_2014: () => void;
            logProgress: (arg0: number) => void;
            isUnder13: () => boolean;
            checkName: (arg0: string) => void;
            suggestNames: () => void;
            getSuggestNameStatus: () => number;
            getSuggestNameReply: () => string;
            getCheckNameReply: () => number;
        };

        // 858 obf: bootstrap._cli
        getMainState: () => number;
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getLobbyConnection: () => ServerConnection;
        };
    }): void {
        field_4559 = arg0;
    }
}

// 858 obf: bootstrap.bli._tat._bcc
ClientScriptOpCode._create_get_email.execute = (arg0: ClientScriptState): void => {
    if (field_4559.clientParameters.EMAIL.value !== undefined) {
        arg0.objectStack[arg0.objectStackPointer++] = field_4559.clientParameters.EMAIL.value;
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    }
};

// 858 obf: bootstrap.bli._szv._bcc
ClientScriptOpCode._create_reply.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4559.accountCreationManager.getCreateAccountReply();
};

// 858 obf: bootstrap.bli._szw._bcc
ClientScriptOpCode._create_email_validate_reply.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4559.accountCreationManager.getCheckEmailReply();
    arg0.intStack[arg0.intStackPointer++] = var1;
};

// 858 obf: bootstrap.bli._taa._bcc
ClientScriptOpCode._create_connect_reply.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4559.accountCreationManager.getConnectReply();
};

// 858 obf: bootstrap.bli._rxi._bcc
ClientScriptOpCode._create_availablerequest.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    field_4559.accountCreationManager.checkEmail(var1);
};

// 858 obf: bootstrap.bli._rxp._bcc
ClientScriptOpCode._create_connectrequest.execute = (arg0?: ClientScriptState): void => {
    field_4559.accountCreationManager.requestConnect();
};

// 858 obf: bootstrap.bli._rxn._bcc
ClientScriptOpCode._create_createrequest.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 3;
    arg0.intStackPointer -= 2;
    field_4559.accountCreationManager.createAccount(
        arg0.objectStack[arg0.objectStackPointer],
        arg0.objectStack[arg0.objectStackPointer + 1],
        arg0.intStack[arg0.intStackPointer],
        arg0.intStack[arg0.intStackPointer + 1] === 1,
        arg0.objectStack[arg0.objectStackPointer + 2]
    );
};

// 858 obf: bootstrap.bli._rxw._bcc
ClientScriptOpCode._create_setunder13.execute = (arg0?: ClientScriptState): void => {
    field_4559.accountCreationManager.setUnder13$1(true);
    field_4559.accountCreationManager.method_2014();
};

// 858 obf: bootstrap.bli._rxr._bcc
ClientScriptOpCode._create_step_reached.execute = (arg0: ClientScriptState): void => {
    field_4559.accountCreationManager.logProgress(arg0.intStack[--arg0.intStackPointer]);
};

// 858 obf: bootstrap.bli._tam._bcc
ClientScriptOpCode._create_under13.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4559.accountCreationManager.isUnder13() ? 1 : 0;
};

// 858 obf: bootstrap.bli._rxj._bcc
ClientScriptOpCode._create_name_availablerequest.execute = (arg0: ClientScriptState): void => {
    field_4559.accountCreationManager.checkName(arg0.objectStack[--arg0.objectStackPointer]);
};

// 858 obf: bootstrap.bli._rxl._bcc
ClientScriptOpCode._create_suggest_name_request.execute = (arg0?: ClientScriptState): void => {
    field_4559.accountCreationManager.suggestNames();
};

// 858 obf: bootstrap.bli._szy._bcc
ClientScriptOpCode._create_suggest_name_reply.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4559.accountCreationManager.getSuggestNameStatus();
    const var1 = field_4559.accountCreationManager.getSuggestNameReply();
    arg0.objectStack[arg0.objectStackPointer++] = var1 ?? '';
};

// 858 obf: bootstrap.bli._szx._bcc
ClientScriptOpCode._create_name_validate_reply.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4559.accountCreationManager.getCheckNameReply();
};

// 858 obf: bootstrap.bli._rtm._bcc
ClientScriptOpCode._notify_accountcreated.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_2575(JavascriptFunction.field_2131);
};

// 858 obf: bootstrap.bli._rto._bcc
ClientScriptOpCode._notify_accountcreatestarted.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_2575(JavascriptFunction.field_2132);
};

// 858 obf: bootstrap.bli._rpn._bcc
ClientScriptOpCode._email_validation_submit_code.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    if (field_4559.getMainState() !== ClientState.LOBBY && field_4559.getMainState() !== ClientState.ACCOUNT_CREATION) {
        return;
    }
    const var2 = field_4559.connectionManager.getLobbyConnection();
    const var3 = var2.createGameMessage(ClientProt.SEND_EMAIL_VALIDATION_CODE);
    var3.packet.p1(Packet.sizejstr(var1));
    var3.packet.pjstr(var1);
    var2.sendClientMessage(var3);
};

// 858 obf: bootstrap.bli._rpp._bcc
ClientScriptOpCode._email_validation_change_address.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = arg0.objectStack[--arg0.objectStackPointer];
    if (field_4559.getMainState() !== ClientState.LOBBY && field_4559.getMainState() !== ClientState.ACCOUNT_CREATION) {
        return;
    }
    const var3 = field_4559.connectionManager.getLobbyConnection();
    const var4 = var3.createGameMessage(ClientProt.CHANGE_EMAIL_ADDRESS);
    var4.packet.p2(Packet.sizejstr(var1) + Packet.sizejstr(var2));
    var4.packet.pjstr(var1);
    var4.packet.pjstr(var2);
    var3.sendClientMessage(var4);
};

// 858 obf: bootstrap.bli._rpq._bcc
ClientScriptOpCode._email_validation_add_new_address.execute = (arg0: ClientScriptState) => {
    arg0.objectStackPointer -= 1;
    arg0.intStackPointer -= 3;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer] === 1;
    const var3 = arg0.intStack[arg0.intStackPointer + 1] === 1;
    const var4 = arg0.intStack[arg0.intStackPointer + 2] === 1;
    if (field_4559.getMainState() !== ClientState.LOBBY && field_4559.getMainState() !== ClientState.ACCOUNT_CREATION) {
        return;
    }
    const var5 = field_4559.connectionManager.getLobbyConnection();
    const var6 = var5.createGameMessage(ClientProt.ADD_NEW_EMAIL_ADDRESS);
    var6.packet.p2(Packet.sizejstr(var1) + 1);
    var6.packet.pjstr(var1);
    let var7 = 0;
    if (var2) {
        var7 |= 1;
    }
    if (var3) {
        var7 |= 2;
    }
    if (var4) {
        var7 |= 4;
    }
    var6.packet.p1(var7);
    var5.sendClientMessage(var6);
};
