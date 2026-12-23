// 858 bootstrap.caf (module 622)
import type { MiniMenuEntry } from '../../minimenu/MiniMenuEntry';
import { client } from '../ScriptContext';
import type { ClientScriptState } from '../ClientScriptState';
import { MiniMenuActionType } from '../../minimenu/MiniMenuActionType';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceManager } from '../../interface/InterfaceManager';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { MiniMenuActionsThreeDView } from '../../minimenu/MiniMenuActionsThreeDView';

function c(j: MiniMenuEntry | undefined, state: ClientScriptState) {
    let k = client.miniMenu.isOpen() ? MiniMenuActionType.MINIMENU : MiniMenuActionType.NONE;
    let h = '';
    let g = '';
    const m = '';
    if (!client.miniMenu.isOpen() && j !== undefined) {
        k = j.member2776();
        h = j.getOpText();
        g = j.getOpBase();
        if (g === null) {
            g = j.getSuffix();
        }
    }
    state.intStack[state.intStackPointer++] = k;
    state.objectStack[state.objectStackPointer++] = h;
    state.objectStack[state.objectStackPointer++] = g;
    state.objectStack[state.objectStackPointer++] = m;
}
ClientScriptOpCode._get_active_minimenu_entry.execute = (state) => {
    c(client.miniMenu.member9424(), state);
};
ClientScriptOpCode._get_second_minimenu_entry.execute = (state) => {
    c(client.miniMenu.member9425(), state);
};
ClientScriptOpCode._get_minimenu_length.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.miniMenu.member2949();
    state.intStack[state.intStackPointer++] = client.miniMenu.member9426();
};
ClientScriptOpCode._get_minimenu_target.execute = (state) => {
    state.intStack[state.intStackPointer++] = InterfaceManager.member8734() ? 1 : 0;
    state.objectStack[state.objectStackPointer++] = InterfaceManager.member9127() === null ? '' : InterfaceManager.member9127();
    state.objectStack[state.objectStackPointer++] = InterfaceManager.member9125() === null ? '' : InterfaceManager.member9125();
};
ClientScriptOpCode._npc_find_active_minimenu_entry.execute = (state) => {
    const i = client.miniMenu.member9424();
    if (!client.miniMenu.isOpen() && i !== undefined && i.member2776() === MiniMenuActionType.NPC) {
        const h = i.getParam0();
        const npc = client.npcList.getNPC(h);
        if (npc !== undefined) {
            state.activeEntity = npc;
            state.intStack[state.intStackPointer++] = 1;
        }
    }
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._player_find_active_minimenu_entry.execute = (state) => {
    const i = client.miniMenu.member9424();
    if (!client.miniMenu.isOpen() && i !== undefined && i.member2776() === MiniMenuActionType.PLAYER) {
        const g = i.getParam0();
        const player = client.playerList.getPlayer(g);
        if (player !== undefined) {
            state.activeEntity = player;
            state.intStack[state.intStackPointer++] = 1;
            return;
        }
    }
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._formatminimenu.execute = (state) => {
    state.intStackPointer -= 12;
    client.miniMenu.member9427();
    client.miniMenu.member9428();
    const g = client.miniMenu.member9429();
    g.setBackgroundColour(state.intStack[state.intStackPointer]);
    g.setBackgroundTransparency(state.intStack[state.intStackPointer + 1]);
    g.setHoverColour(state.intStack[state.intStackPointer + 2]);
    g.setHoverTransparency(state.intStack[state.intStackPointer + 3]);
    const topEdgeId = state.intStack[state.intStackPointer + 4];
    const topCornerId = state.intStack[state.intStackPointer + 5];
    const bottomEdgeId = state.intStack[state.intStackPointer + 6];
    const sideId = state.intStack[state.intStackPointer + 7];
    const bottomCornerId = state.intStack[state.intStackPointer + 8];
    const fontId = state.intStack[state.intStackPointer + 11];
    g.setTopEdgeId(topEdgeId);
    g.setTopCornerId(topCornerId);
    g.setBottomEdgeId(bottomEdgeId);
    g.setSideId(sideId);
    g.setBottomCornerId(bottomCornerId);
    g.setTextColour(state.intStack[state.intStackPointer + 9]);
    g.setHoverTextColour(state.intStack[state.intStackPointer + 10]);
    g.setGroupId(fontId);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, topEdgeId);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, topCornerId);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, bottomEdgeId);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, sideId);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, bottomCornerId);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, fontId);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_FONTMETRICS, fontId);
    client.miniMenu.member9442(true);
};
ClientScriptOpCode._defaultminimenu.execute = (state) => {
    client.miniMenu.member9428();
    client.miniMenu.member9442(false);
};
ClientScriptOpCode._minimenuopen.execute = (state) => {
    state.intStackPointer -= 2;
    const i = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = client.miniMenu.member9443(i, g) ? 1 : 0;
};
ClientScriptOpCode._setsubmenuminlength.execute = (state) => {
    client.miniMenu.member9444(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._opplayer.execute = (state) => {
    const i = state.intStack[--state.intStackPointer];
    const g = state.popString();
    MiniMenuActionsThreeDView.member9418(i, g);
};
ClientScriptOpCode._opplayert.execute = (state) => {
    MiniMenuActionsThreeDView.member9420(state.popString());
};
