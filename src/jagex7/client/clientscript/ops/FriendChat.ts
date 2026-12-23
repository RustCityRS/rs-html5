// 858 bootstrap.ns (module 491)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';

ClientScriptOpCode._clan_getchatcount.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.friendChatManager.inChannel() ? client.friendChatManager.getUserCount() : 0;
};
ClientScriptOpCode._clan_getchatdisplayname.execute = (state) => {
    state.objectStack[state.objectStackPointer++] = client.friendChatManager.inChannel() ? client.friendChatManager.getChannelName() : '';
};
ClientScriptOpCode._clan_getchatminkick.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.friendChatManager.inChannel() ? client.friendChatManager.getMinKickRank() : -1;
};
ClientScriptOpCode._clan_getchatownername.execute = (state) => {
    state.objectStack[state.objectStackPointer++] = client.friendChatManager.inChannel() ? client.friendChatManager.getOwnerName() : '';
};
ClientScriptOpCode._clan_getchatrank.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.friendChatManager.inChannel() ? client.friendChatManager.getLocalRank() : -1;
};
ClientScriptOpCode._clan_getchatusername.execute = (state) => {
    const index = state.intStack[--state.intStackPointer];
    if (client.friendChatManager.inChannel() && index >= 0 && index < client.friendChatManager.getUserCount()) {
        state.objectStack[state.objectStackPointer++] = client.friendChatManager.getUsers()[index].getDisplayName();
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._clan_getchatusername_unfiltered.execute = (state) => {
    const index = state.intStack[--state.intStackPointer];
    if (client.friendChatManager.inChannel() && index >= 0 && index < client.friendChatManager.getUserCount()) {
        state.objectStack[state.objectStackPointer++] = client.friendChatManager.getUsers()[index].getDisplayName();
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._clan_getchatuserrank.execute = (state) => {
    const index = state.intStack[--state.intStackPointer];
    if (client.friendChatManager.inChannel() && index >= 0 && index < client.friendChatManager.getUserCount()) {
        state.intStack[state.intStackPointer++] = client.friendChatManager.getUsers()[index].getRank();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._clan_getchatuserworld.execute = (state) => {
    const index = state.intStack[--state.intStackPointer];
    if (client.friendChatManager.inChannel() && index >= 0 && index < client.friendChatManager.getUserCount()) {
        state.intStack[state.intStackPointer++] = client.friendChatManager.getUsers()[index].getWorld();
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._clan_getchatuserworldname.execute = (state) => {
    const index = state.intStack[--state.intStackPointer];
    if (client.friendChatManager.inChannel() && index >= 0 && index < client.friendChatManager.getUserCount()) {
        state.objectStack[state.objectStackPointer++] = client.friendChatManager.getUsers()[index].getWorldName();
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._clan_isself.execute = (state) => {
    const index = state.intStack[--state.intStackPointer];
    if (
        client.friendChatManager.inChannel() &&
        index >= 0 &&
        index < client.friendChatManager.getUserCount() &&
        client.friendChatManager.getUsers()[index].getDisplayName() === client.getUserDetails().getDisplayName()
    ) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._clan_joinchat.execute = (state) => {
    const owner = state.popString();
    client.friendChatManager.joinFriendChat(owner);
};
ClientScriptOpCode._clan_kickuser.execute = (state) => {
    const user = state.popString();
    client.friendChatManager.kickFriendChatUser(user);
};
ClientScriptOpCode._clan_leavechat.execute = (state) => {
    client.friendChatManager.leaveFriendChat();
};
