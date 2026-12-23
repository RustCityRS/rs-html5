// 858 bootstrap.bfy (module 550)
import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import { client } from '../ScriptContext';
import type { ClientScriptState } from '../ClientScriptState';
import { InterfaceCore } from './InterfaceCore';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { SubInterface } from '../../interface/SubInterface';
import { MessageBox } from '../../../game/runetek5/load/MessageBox';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { ComponentPlayerSource } from '../../interface/ComponentPlayerSource';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { ComponentDrag } from '../../interface/ComponentDrag';

ClientScriptOpCode._if_close.execute = (state) => {
    client.interfaceManager.closeModalInterfaces();
};
ClientScriptOpCode._if_opensubclient.execute = (state) => {
    state.intStackPointer -= 2;
    const v = state.intStack[state.intStackPointer];
    const u = state.intStack[state.intStackPointer + 1];
    const s = new SubInterface({
        itf: u,
        layer$1: v,
        kind: 3,
        member8688: true
    });
    client.interfaceManager.openSubInterface(s, true);
};
ClientScriptOpCode._if_closesubclient.execute = (state) => {
    state.intStackPointer -= 1;
    const u = state.intStack[state.intStackPointer];
    const s = client.interfaceManager.member8725(u);
    if (s !== undefined && s.getKind() === 3) {
        client.interfaceManager.closeSubInterface(s, true, true);
    }
};
ClientScriptOpCode._if_hassub.execute = (state) => {
    const u = state.intStack[--state.intStackPointer];
    const s = client.interfaceManager.member8725(u);
    if (s !== undefined) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
function i(state: ClientScriptState) {
    state.intStackPointer -= 2;
    const v = state.intStack[state.intStackPointer];
    const u = state.intStack[state.intStackPointer + 1];
    const s = client.interfaceManager.member8725(v);
    if (s !== undefined && s.getInterfaceID() === u) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
}
ClientScriptOpCode._if_hassubmodal.execute = (state) => {
    i(state);
};
ClientScriptOpCode._if_hassuboverlay.execute = (state) => {
    i(state);
};
ClientScriptOpCode._setup_messagebox.execute = (state) => {
    state.intStackPointer -= 11;
    MessageBox.member3609(
        state.intStack[state.intStackPointer],
        state.intStack[state.intStackPointer + 1],
        state.intStack[state.intStackPointer + 2],
        state.intStack[state.intStackPointer + 3],
        state.intStack[state.intStackPointer + 4],
        state.intStack[state.intStackPointer + 5],
        state.intStack[state.intStackPointer + 6],
        state.intStack[state.intStackPointer + 7],
        state.intStack[state.intStackPointer + 8],
        state.intStack[state.intStackPointer + 9],
        state.intStack[state.intStackPointer + 10]
    );
};
ClientScriptOpCode._get_currentcursor.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.interfaceManager.member8727();
};
ClientScriptOpCode._get_mousex.execute = (state) => {
    state.intStack[state.intStackPointer++] = Mouse.member3529().x;
};
ClientScriptOpCode._get_mousey.execute = (state) => {
    state.intStack[state.intStackPointer++] = Mouse.member3529().y;
};
function c(v: Component, u: InterfaceDefinition, state: ClientScriptState) {
    const s = state.intStack[--state.intStackPointer];
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132 && s < client.relationshipManager.member7106()) {
        v.setLinkedPlayer(client.relationshipManager.member7103(s).name, ComponentPlayerSource.member8689);
    }
}
ClientScriptOpCode._if_setlinkfriend.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, c);
};
ClientScriptOpCode._cc_setlinkfriend.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, c);
};
function e(v: Component, u: InterfaceDefinition, state: ClientScriptState) {
    const s = state.intStack[--state.intStackPointer];
    if (client.friendChatManager.inChannel() && s >= 0 && s < client.friendChatManager.getUserCount()) {
        v.setLinkedPlayer(client.friendChatManager.getUsers()[s].getDisplayName(), ComponentPlayerSource.member8694);
    }
}
ClientScriptOpCode._if_setlinkfriendchat.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, e);
};
ClientScriptOpCode._cc_setlinkfriendchat.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, e);
};
function j(x: Component, v: InterfaceDefinition, state: ClientScriptState) {
    state.intStackPointer -= 2;
    const s = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1] === 1;
    if (client.playerGroupManager.member8327() !== undefined) {
        if (t) {
            x.setLinkedPlayer(client.playerGroupManager.member8327().getMember(s).getDisplayName(), ComponentPlayerSource.member8690);
        } else {
            x.setLinkedPlayer(client.playerGroupManager.member8327().getBannedMember(s).getDisplayName(), ComponentPlayerSource.member8691);
        }
    }
}
ClientScriptOpCode._if_setlinkplayergroup.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, j);
};
ClientScriptOpCode._cc_setlinkplayergroup.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, j);
};
function g(v: Component, u: InterfaceDefinition, state: ClientScriptState) {
    const s = state.intStack[--state.intStackPointer];
    v.setLinkedPlayer(
        state.activeClanChannel.getUser(s).getDisplayName(),
        state.activeClanChannel === client.clanManager.getAffinedClanChannel()
            ? ComponentPlayerSource.member8692
            : ComponentPlayerSource.member8693
    );
}
ClientScriptOpCode._if_setlinkactiveclanchannel.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, g);
};
ClientScriptOpCode._cc_setlinkactiveclanchannel.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, g);
};
function o(u: Component, t: InterfaceDefinition, s: ClientScriptState) {
    u.setLinkedPlayer(undefined, undefined);
}
ClientScriptOpCode._if_resetlinkplayer.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, o);
};
ClientScriptOpCode._cc_resetlinkplayer.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, o);
};
function r(x: Component, v: InterfaceDefinition, s: ClientScriptState) {
    if (s.hookDepth >= 10) {
        throw new Error('1138 ');
    }
    const hooks = x.getHooks();
    if (hooks === undefined || hooks.getOnResize() === null) {
        return;
    }
    const hookRequest = new HookRequest(
        hooks.getOnResize(),
        x.getTriggerId(),
        x,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        s.hookDepth + 1
    );
    client.interfaceManager.member8733(hookRequest);
}
ClientScriptOpCode._if_callonresize.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, r);
};
ClientScriptOpCode._cc_callonresize.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, r);
};
ClientScriptOpCode._force_interface_drag.execute = (state) => {
    ComponentDrag.member7003(true);
};
ClientScriptOpCode._cancel_interface_drag.execute = (state) => {
    ComponentDrag.member6990(null, null);
    ComponentDrag.member6991(null);
};
ClientScriptOpCode._targetmode_active.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.interfaceManager.member8734() ? 1 : 0;
};
ClientScriptOpCode._targetmode_cancel.execute = (state) => {
    client.interfaceManager.member7523();
};
