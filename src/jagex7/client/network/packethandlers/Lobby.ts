// 858 bootstrap.bjk (module 519)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CreateEmailValidateReply } from '../../login/CreateEmailValidateReply';
import { CreateAccountReply } from '../../login/CreateAccountReply';
import { CreateNameValidateReply } from '../../login/CreateNameValidateReply';
import { CreateSuggestNameStatus } from '../../login/CreateSuggestNameStatus';

ServerProt.NO_TIMEOUT.handler = (packet, size) => {};
ServerProt.CREATE_CHECK_EMAIL_REPLY.handler = (packet, size) => {
    let d = packet.g1();
    if (!CreateEmailValidateReply.isValid(d)) {
        d = CreateEmailValidateReply.SERVERERROR;
    }
    client.accountCreationManager.setCheckEmailReply(d);
};
ServerProt.CREATE_ACCOUNT_REPLY.handler = (packet, size) => {
    let d = packet.g1();
    if (!CreateAccountReply.isValid(d)) {
        d = CreateAccountReply.SERVERERROR;
    }
    client.accountCreationManager.setCreateAccountReply(d);
};
ServerProt.CREATE_CHECK_NAME_REPLY.handler = (packet, size) => {
    let d = packet.g1();
    if (!CreateNameValidateReply.isValid(d)) {
        d = CreateNameValidateReply.SERVERERROR;
    }
    client.accountCreationManager.setCheckNameReply(d);
};
ServerProt.CREATE_SUGGEST_NAME_ERROR.handler = (packet, size) => {
    let d = packet.g1();
    if (!CreateSuggestNameStatus.isValid(d)) {
        d = CreateSuggestNameStatus.SERVERERROR;
    }
    client.accountCreationManager.setSuggestNameError(d);
};
ServerProt.CREATE_SUGGEST_NAME_REPLY.handler = (packet, size) => {
    client.accountCreationManager.setSuggestNameReply(packet.gjstr());
};
ServerProt.LOBBY_APPEARANCE.handler = (packet, size) => {
    const d = packet.g1s();
    if (!client.getUserDetails().getPlayer().member7910(packet, d)) {
        return true;
    }
};
ServerProt.CHANGE_LOBBY.handler = (packet, size) => {
    const d = packet.gjstr();
    const e = packet.g2();
    const j = packet.g2();
    const h = packet.g2();
    client.worldSwitcher.setLobby(d, e, j, h);
};
