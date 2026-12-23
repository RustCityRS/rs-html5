// 858 bootstrap.bgw (module 638)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { ServerPorts } from '../../../game/runetek5/network/ServerPorts';

ClientScriptOpCode._worldlist_specific.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    const gwcWorld = client.worldSwitcher.getGWCWorld(g);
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
ClientScriptOpCode._worldlist_specific_thisworld.execute = (state) => {
    const gwcWorld = client.worldSwitcher.getGWCWorld(client.worldSwitcher.member7110().getWorldID());
    state.intStack[state.intStackPointer++] = gwcWorld === undefined ? 0 : gwcWorld.flags;
};
ClientScriptOpCode._worldlist_pingworlds.execute = (state) => {
    state.intStackPointer--;
};
ClientScriptOpCode._worldlist_fetch.execute = (state) => {
    if (
        (client.getMainState() !== ClientState.LOBBY && client.getMainState() !== ClientState.GAME) ||
        client.loginManager.isLoginInProgress()
    ) {
        state.intStack[state.intStackPointer++] = 1;
        return;
    }
    if (client.worldSwitcher.fetchWorldList()) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._worldlist_sort.execute = (state) => {
    state.intStackPointer -= 4;
    const h = state.intStack[state.intStackPointer];
    const k = state.intStack[state.intStackPointer + 1] === 1;
    const g = state.intStack[state.intStackPointer + 2];
    const j = state.intStack[state.intStackPointer + 3] === 1;
    client.worldSwitcher.listSort(h, k, g, j);
};
ClientScriptOpCode._worldlist_start.execute = (state) => {
    const g = client.worldSwitcher.firstWorld();
    if (g !== null) {
        state.intStack[state.intStackPointer++] = g.getWorldid();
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
ClientScriptOpCode._worldlist_next.execute = (state) => {
    const g = client.worldSwitcher.nextWorld();
    if (g !== null) {
        state.intStack[state.intStackPointer++] = g.getWorldid();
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
ClientScriptOpCode._worldlist_autoworld.execute = (state) => {
    client.worldSwitcher.autoWorld();
};
ClientScriptOpCode._worldlist_switch.execute = (state) => {
    const k = state.intStack[--state.intStackPointer];
    const i = state.popString();
    if (client.getMainState() !== ClientState.LOBBY || client.loginManager.isLoginInProgress()) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        const g = client.clientParameters.MODEWHERE.value;
        const m = ServerPorts.member9184(g, ServerPorts.member9182.member9180, k);
        const j = ServerPorts.member9183(g, ServerPorts.member9182.member9180, k);
        state.intStack[state.intStackPointer++] = client.worldSwitcher.setGWCWorld(k, i, m, j) ? 1 : 0;
    }
};
