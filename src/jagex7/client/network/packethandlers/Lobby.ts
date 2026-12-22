// 858 bootstrap.bjk (module 519)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CreateEmailValidateReply } from '../../login/CreateEmailValidateReply';
import { CreateAccountReply } from '../../login/CreateAccountReply';
import { CreateNameValidateReply } from '../../login/CreateNameValidateReply';
import { CreateSuggestNameStatus } from '../../login/CreateSuggestNameStatus';
export const Lobby = {} as { init: typeof init };
let a;
const init = function (d) {
    a = d;
};
Lobby.init = init;
ServerProt.NO_TIMEOUT.handler = function (packet, size) {};
ServerProt.CREATE_CHECK_EMAIL_REPLY.handler = function (packet, size) {
    let d = packet.g1();
    if (!CreateEmailValidateReply.member6023(d)) {
        d = CreateEmailValidateReply.SERVERERROR;
    }
    a.accountCreationManager.setCheckEmailReply(d);
};
ServerProt.CREATE_ACCOUNT_REPLY.handler = function (packet, size) {
    let d = packet.g1();
    if (!CreateAccountReply.member6023(d)) {
        d = CreateAccountReply.SERVERERROR;
    }
    a.accountCreationManager.setCreateAccountReply(d);
};
ServerProt.CREATE_CHECK_NAME_REPLY.handler = function (packet, size) {
    let d = packet.g1();
    if (!CreateNameValidateReply.member6023(d)) {
        d = CreateNameValidateReply.SERVERERROR;
    }
    a.accountCreationManager.setCheckNameReply(d);
};
ServerProt.CREATE_SUGGEST_NAME_ERROR.handler = function (packet, size) {
    let d = packet.g1();
    if (!CreateSuggestNameStatus.member6023(d)) {
        d = CreateSuggestNameStatus.SERVERERROR;
    }
    a.accountCreationManager.setSuggestNameError(d);
};
ServerProt.CREATE_SUGGEST_NAME_REPLY.handler = function (packet, size) {
    a.accountCreationManager.setSuggestNameReply(packet.gjstr());
};
ServerProt.LOBBY_APPEARANCE.handler = function (packet, size) {
    const d = packet.g1s();
    if (!a.getUserDetails().getPlayer().member7910(packet, d)) {
        return true;
    }
};
ServerProt.CHANGE_LOBBY.handler = function (packet, size) {
    const d = packet.gjstr();
    const e = packet.g2();
    const j = packet.g2();
    const h = packet.g2();
    a.worldSwitcher.setLobby(d, e, j, h);
};
