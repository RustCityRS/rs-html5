// 858 bootstrap.bfy (module 550)
import { InterfaceCore } from './InterfaceCore';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { SubInterface } from '../../interface/SubInterface';
import { MessageBox } from '../../../game/runetek5/load/MessageBox';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { ComponentPlayerSource } from '../../interface/ComponentPlayerSource';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { ComponentDrag } from '../../interface/ComponentDrag';
export const InterfaceMisc = {} as { init: typeof d };
let b;
let n;
let k;
let a;
let m;
let q;
const d = function (t, v, s, u) {
    b = t;
    n = InterfaceCore.member7319;
    k = InterfaceCore.member7324;
    a = v;
    m = s;
    q = u;
};
InterfaceMisc.init = d;
ClientScriptOpCode._if_close.execute = function (state) {
    m.closeModalInterfaces();
};
ClientScriptOpCode._if_opensubclient.execute = function (state) {
    state.intStackPointer -= 2;
    const v = state.intStack[state.intStackPointer];
    const u = state.intStack[state.intStackPointer + 1];
    const s = SubInterface({
        itf: u,
        layer$1: v,
        kind: 3,
        member8688: true
    });
    m.openSubInterface(s, true);
};
ClientScriptOpCode._if_closesubclient.execute = function (state) {
    state.intStackPointer -= 1;
    const u = state.intStack[state.intStackPointer];
    const s = m.member8725(u);
    if (s !== undefined && s.member8683() === 3) {
        m.closeSubInterface(s, true, true);
    }
};
ClientScriptOpCode._if_hassub.execute = function (state) {
    const u = state.intStack[--state.intStackPointer];
    const s = m.member8725(u);
    if (s !== undefined) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
const i = function (state) {
    state.intStackPointer -= 2;
    const v = state.intStack[state.intStackPointer];
    const u = state.intStack[state.intStackPointer + 1];
    const s = m.member8725(v);
    if (s !== undefined && s.getInterfaceID() === u) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._if_hassubmodal.execute = function (state) {
    i(state);
};
ClientScriptOpCode._if_hassuboverlay.execute = function (state) {
    i(state);
};
ClientScriptOpCode._setup_messagebox.execute = function (state) {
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
ClientScriptOpCode._get_currentcursor.execute = function (state) {
    state.intStack[state.intStackPointer++] = m.member8727();
};
ClientScriptOpCode._get_mousex.execute = function (state) {
    state.intStack[state.intStackPointer++] = Mouse.member3529().x;
};
ClientScriptOpCode._get_mousey.execute = function (state) {
    state.intStack[state.intStackPointer++] = Mouse.member3529().y;
};
const c = function (v, u, state) {
    const s = state.intStack[--state.intStackPointer];
    if (b.relationshipManager.member7133() === b.relationshipManager.member7132 && s < b.relationshipManager.member7106()) {
        v.setLinkedPlayer(b.relationshipManager.member7103(s).name, ComponentPlayerSource.member8689);
    }
};
ClientScriptOpCode._if_setlinkfriend.execute = function (state) {
    return k(state, c);
};
ClientScriptOpCode._cc_setlinkfriend.execute = function (state) {
    return n(state, c);
};
const e = function (v, u, state) {
    const s = state.intStack[--state.intStackPointer];
    if (b.friendChatManager.member8168() && s >= 0 && s < b.friendChatManager.getUserCount()) {
        v.setLinkedPlayer(b.friendChatManager.member8174()[s].getDisplayName(), ComponentPlayerSource.member8694);
    }
};
ClientScriptOpCode._if_setlinkfriendchat.execute = function (state) {
    return k(state, e);
};
ClientScriptOpCode._cc_setlinkfriendchat.execute = function (state) {
    return n(state, e);
};
const j = function (x, v, state) {
    state.intStackPointer -= 2;
    const s = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1] === 1;
    if (b.playerGroupManager.member8327() !== undefined) {
        if (t) {
            x.setLinkedPlayer(b.playerGroupManager.member8327().member8302(s).getDisplayName(), ComponentPlayerSource.member8690);
        } else {
            x.setLinkedPlayer(b.playerGroupManager.member8327().member8303(s).getDisplayName(), ComponentPlayerSource.member8691);
        }
    }
};
ClientScriptOpCode._if_setlinkplayergroup.execute = function (state) {
    return k(state, j);
};
ClientScriptOpCode._cc_setlinkplayergroup.execute = function (state) {
    return n(state, j);
};
const g = function (v, u, state) {
    const s = state.intStack[--state.intStackPointer];
    v.setLinkedPlayer(
        state.activeClanChannel.getUser(s).getDisplayName(),
        state.activeClanChannel === q.getAffinedClanChannel() ? ComponentPlayerSource.member8692 : ComponentPlayerSource.member8693
    );
};
ClientScriptOpCode._if_setlinkactiveclanchannel.execute = function (state) {
    return k(state, g);
};
ClientScriptOpCode._cc_setlinkactiveclanchannel.execute = function (state) {
    return n(state, g);
};
const o = function (u, t, s) {
    u.setLinkedPlayer(undefined, undefined);
};
ClientScriptOpCode._if_resetlinkplayer.execute = function (state) {
    return k(state, o);
};
ClientScriptOpCode._cc_resetlinkplayer.execute = function (state) {
    return n(state, o);
};
const r = function (x, v, s) {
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
    m.member8733(hookRequest);
};
ClientScriptOpCode._if_callonresize.execute = function (state) {
    return k(state, r);
};
ClientScriptOpCode._cc_callonresize.execute = function (state) {
    return n(state, r);
};
ClientScriptOpCode._force_interface_drag.execute = function (state) {
    ComponentDrag.member7003(true);
};
ClientScriptOpCode._cancel_interface_drag.execute = function (state) {
    ComponentDrag.member6990(null, null);
    ComponentDrag.member6991(null);
};
ClientScriptOpCode._targetmode_active.execute = function (state) {
    state.intStack[state.intStackPointer++] = m.member8734() ? 1 : 0;
};
ClientScriptOpCode._targetmode_cancel.execute = function (state) {
    m.member7523();
};
