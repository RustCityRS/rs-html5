// 858 bootstrap.ns (module 491)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
export const FriendChat = {} as { init: typeof init };
let client;
let friendChatManager;
const init = function (_client, _friendChatManager) {
    client = _client;
    friendChatManager = _friendChatManager;
};
FriendChat.init = init;
ClientScriptOpCode._clan_getchatcount.execute = function (state) {
    state.intStack[state.intStackPointer++] = friendChatManager.member8168() ? friendChatManager.getUserCount() : 0;
};
ClientScriptOpCode._clan_getchatdisplayname.execute = function (state) {
    state.objectStack[state.objectStackPointer++] = friendChatManager.member8168() ? friendChatManager.member8170() : '';
};
ClientScriptOpCode._clan_getchatminkick.execute = function (state) {
    state.intStack[state.intStackPointer++] = friendChatManager.member8168() ? friendChatManager.member8171() : -1;
};
ClientScriptOpCode._clan_getchatownername.execute = function (state) {
    state.objectStack[state.objectStackPointer++] = friendChatManager.member8168() ? friendChatManager.member8172() : '';
};
ClientScriptOpCode._clan_getchatrank.execute = function (state) {
    state.intStack[state.intStackPointer++] = friendChatManager.member8168() ? friendChatManager.member8173() : -1;
};
ClientScriptOpCode._clan_getchatusername.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    if (friendChatManager.member8168() && e >= 0 && e < friendChatManager.getUserCount()) {
        state.objectStack[state.objectStackPointer++] = friendChatManager.member8174()[e].getDisplayName();
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._clan_getchatusername_unfiltered.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    if (friendChatManager.member8168() && e >= 0 && e < friendChatManager.getUserCount()) {
        state.objectStack[state.objectStackPointer++] = friendChatManager.member8174()[e].getDisplayName();
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._clan_getchatuserrank.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    if (friendChatManager.member8168() && e >= 0 && e < friendChatManager.getUserCount()) {
        state.intStack[state.intStackPointer++] = friendChatManager.member8174()[e].getRank();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._clan_getchatuserworld.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    if (friendChatManager.member8168() && e >= 0 && e < friendChatManager.getUserCount()) {
        state.intStack[state.intStackPointer++] = friendChatManager.member8174()[e].getWorld();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._clan_getchatuserworldname.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    if (friendChatManager.member8168() && e >= 0 && e < friendChatManager.getUserCount()) {
        state.objectStack[state.objectStackPointer++] = friendChatManager.member8174()[e].member8175();
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._clan_isself.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    if (
        friendChatManager.member8168() &&
        e >= 0 &&
        e < friendChatManager.getUserCount() &&
        friendChatManager.member8174()[e].getDisplayName() === client.getUserDetails().getDisplayName()
    ) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._clan_joinchat.execute = function (state) {
    const e = state.objectStack[--state.objectStackPointer];
    friendChatManager.joinFriendChat(e);
};
ClientScriptOpCode._clan_kickuser.execute = function (state) {
    const g = state.objectStack[--state.objectStackPointer];
    friendChatManager.kickFriendChatUser(g);
};
ClientScriptOpCode._clan_leavechat.execute = function (state) {
    friendChatManager.leaveFriendChat();
};
