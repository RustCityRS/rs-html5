import type { AccountCreationManager } from '../../login/AccountCreationManager';
import type { Packet } from '../../../bytepacking/Packet';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CreateAccountReply } from '../../login/CreateAccountReply';
import { CreateEmailValidateReply } from '../../login/CreateEmailValidateReply';
import { CreateNameValidateReply } from '../../login/CreateNameValidateReply';
import { CreateSuggestNameStatus } from '../../login/CreateSuggestNameStatus';

// 858 obf: bootstrap.bjk.a
let field_4221: {
    // 858 obf: bootstrap._cmw
    accountCreationManager: typeof AccountCreationManager;

    // 858 obf: bootstrap._cll
    getUserDetails: () => { getPlayer: () => { method_1965: (arg0: unknown, arg1: number) => unknown } };
    // 858 obf: bootstrap._cmp
    worldSwitcher: { setLobby: (arg0: string, arg1: number, arg2: number, arg3: number) => void };
};

// 858 obf: bootstrap.bjk.b
// 858 obf: bootstrap.bjk
export class Lobby {
    private constructor() {}

    // 858 obf: bootstrap.bjk._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cmw
        accountCreationManager: typeof AccountCreationManager;

        // 858 obf: bootstrap._cll
        getUserDetails: () => { getPlayer: () => { method_1965: (arg0: unknown, arg1: number) => unknown } };
        // 858 obf: bootstrap._cmp
        worldSwitcher: { setLobby: (arg0: string, arg1: number, arg2: number, arg3: number) => void };
    }): void {
        field_4221 = arg0;
    }
}

// 858 obf: bootstrap.bih._foe._bec
ServerProt.NO_TIMEOUT.handler = (arg0, arg1): void => {};

// 858 obf: bootstrap.bih._fon._bec
ServerProt.CREATE_CHECK_EMAIL_REPLY.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateEmailValidateReply.method_1435(var1)) {
        var1 = CreateEmailValidateReply.SERVERERROR;
    }
    field_4221.accountCreationManager.setCheckEmailReply(var1);
};

// 858 obf: bootstrap.bih._fol._bec
ServerProt.CREATE_ACCOUNT_REPLY.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateAccountReply.method_1435(var1)) {
        var1 = CreateAccountReply.SERVERERROR;
    }
    field_4221.accountCreationManager.setCreateAccountReply(var1);
};

// 858 obf: bootstrap.bih._fox._bec
ServerProt.CREATE_CHECK_NAME_REPLY.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateNameValidateReply.method_1435(var1)) {
        var1 = CreateNameValidateReply.SERVERERROR;
    }
    field_4221.accountCreationManager.setCheckNameReply(var1);
};

// 858 obf: bootstrap.bih._foz._bec
ServerProt.CREATE_SUGGEST_NAME_ERROR.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    if (!CreateSuggestNameStatus.method_1435(var1)) {
        var1 = CreateSuggestNameStatus.SERVERERROR;
    }
    field_4221.accountCreationManager.setSuggestNameError(var1);
};

// 858 obf: bootstrap.bih._fpa._bec
ServerProt.CREATE_SUGGEST_NAME_REPLY.handler = (arg0, arg1): void => {
    field_4221.accountCreationManager.setSuggestNameReply(arg0.gjstr());
};

// 858 obf: bootstrap.bih._foj._bec
ServerProt.LOBBY_APPEARANCE.handler = (arg0, arg1) => {
    const var1 = arg0.g1s();
    if (!field_4221.getUserDetails().getPlayer().method_1965(arg0, var1)) {
        return true;
    }
};

// 858 obf: bootstrap.bih._fob._bec
ServerProt.CHANGE_LOBBY.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.gjstr();
    const var2 = arg0.g2();
    const var3 = arg0.g2();
    const var4 = arg0.g2();
    field_4221.worldSwitcher.setLobby(var1, var2, var3, var4);
};
