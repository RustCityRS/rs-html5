// 858 bootstrap.bgw (module 638)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { ServerPorts } from '../../../game/runetek5/network/ServerPorts';
export const WorldSwitcher = {} as { init: typeof e };
let client;
let d;
let c;
const e = function (h, g, i) {
    client = h;
    d = g;
    c = i;
};
WorldSwitcher.init = e;
ClientScriptOpCode._worldlist_specific.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    const gwcWorld = d.getGWCWorld(g);
    if (gwcWorld !== undefined) {
        state.intStack[state.intStackPointer++] = gwcWorld.getFlags();
        state.objectStack[state.objectStackPointer++] = gwcWorld.getActivity();
        state.intStack[state.intStackPointer++] = gwcWorld.getLocationCode();
        state.objectStack[state.objectStackPointer++] = gwcWorld.getLocationName();
        state.intStack[state.intStackPointer++] = gwcWorld.getPopulation();
        state.intStack[state.intStackPointer++] = gwcWorld.getPing();
        state.objectStack[state.objectStackPointer++] = gwcWorld.getHost();
    } else {
        state.intStack[state.intStackPointer++] = -1;
        state.objectStack[state.objectStackPointer++] = '';
        state.intStack[state.intStackPointer++] = 0;
        state.objectStack[state.objectStackPointer++] = '';
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = 0;
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._worldlist_specific_thisworld.execute = function (state) {
    const gwcWorld = d.getGWCWorld(d.member7110().getWorldID());
    state.intStack[state.intStackPointer++] = gwcWorld === undefined ? 0 : gwcWorld.flags;
};
ClientScriptOpCode._worldlist_pingworlds.execute = function (state) {
    state.intStackPointer--;
};
ClientScriptOpCode._worldlist_fetch.execute = function (state) {
    if ((client.getMainState() !== ClientState.LOBBY && client.getMainState() !== ClientState.GAME) || c.isLoginInProgress()) {
        state.intStack[state.intStackPointer++] = 1;
        return;
    }
    if (d.fetchWorldList()) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._worldlist_sort.execute = function (state) {
    state.intStackPointer -= 4;
    const h = state.intStack[state.intStackPointer];
    const k = state.intStack[state.intStackPointer + 1] === 1;
    const g = state.intStack[state.intStackPointer + 2];
    const j = state.intStack[state.intStackPointer + 3] === 1;
    d.listSort(h, k, g, j);
};
ClientScriptOpCode._worldlist_start.execute = function (state) {
    const g = d.firstWorld();
    if (g !== null) {
        state.intStack[state.intStackPointer++] = g.member9546();
        state.intStack[state.intStackPointer++] = g.getFlags();
        state.objectStack[state.objectStackPointer++] = g.getActivity();
        state.intStack[state.intStackPointer++] = g.getLocationCode();
        state.objectStack[state.objectStackPointer++] = g.getLocationName();
        state.intStack[state.intStackPointer++] = g.getPopulation();
        state.intStack[state.intStackPointer++] = g.getPing();
        state.objectStack[state.objectStackPointer++] = g.getHost();
    } else {
        state.intStack[state.intStackPointer++] = -1;
        state.intStack[state.intStackPointer++] = 0;
        state.objectStack[state.objectStackPointer++] = '';
        state.intStack[state.intStackPointer++] = 0;
        state.objectStack[state.objectStackPointer++] = '';
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = 0;
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._worldlist_next.execute = function (state) {
    const g = d.nextWorld();
    if (g !== null) {
        state.intStack[state.intStackPointer++] = g.member9546();
        state.intStack[state.intStackPointer++] = g.getFlags();
        state.objectStack[state.objectStackPointer++] = g.getActivity();
        state.intStack[state.intStackPointer++] = g.getLocationCode();
        state.objectStack[state.objectStackPointer++] = g.getLocationName();
        state.intStack[state.intStackPointer++] = g.getPopulation();
        state.intStack[state.intStackPointer++] = g.getPing();
        state.objectStack[state.objectStackPointer++] = g.getHost();
    } else {
        state.intStack[state.intStackPointer++] = -1;
        state.intStack[state.intStackPointer++] = 0;
        state.objectStack[state.objectStackPointer++] = '';
        state.intStack[state.intStackPointer++] = 0;
        state.objectStack[state.objectStackPointer++] = '';
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = 0;
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._worldlist_autoworld.execute = function (state) {
    d.autoWorld();
};
ClientScriptOpCode._worldlist_switch.execute = function (state) {
    const k = state.intStack[--state.intStackPointer];
    const i = state.objectStack[--state.objectStackPointer];
    if (client.getMainState() !== ClientState.LOBBY || c.isLoginInProgress()) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        const g = client.clientParameters.MODEWHERE.value;
        const m = ServerPorts.member9184(g, ServerPorts.member9182.member9180, k);
        const j = ServerPorts.member9183(g, ServerPorts.member9182.member9180, k);
        state.intStack[state.intStackPointer++] = d.setGWCWorld(k, i, m, j) ? 1 : 0;
    }
};
