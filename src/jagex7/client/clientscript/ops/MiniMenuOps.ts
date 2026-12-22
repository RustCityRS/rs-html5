// 858 bootstrap.caf (module 622)
import { MiniMenuActionType } from '../../minimenu/MiniMenuActionType';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceManager } from '../../interface/InterfaceManager';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { MiniMenuActionsThreeDView } from '../../minimenu/MiniMenuActionsThreeDView';
export const MiniMenuOps = {} as { init: typeof d };
let client;
let minimenu;
const d = function (g) {
    client = g;
    minimenu = client.miniMenu;
};
MiniMenuOps.init = d;
const c = function (j, state) {
    let k = minimenu.isOpen() ? MiniMenuActionType.MINIMENU : MiniMenuActionType.NONE;
    let h = '';
    let g = '';
    const m = '';
    if (!minimenu.isOpen() && j !== undefined) {
        k = j.member2776();
        h = j.member9421();
        g = j.member9422();
        if (g === null) {
            g = j.member9423();
        }
    }
    state.intStack[state.intStackPointer++] = k;
    state.objectStack[state.objectStackPointer++] = h;
    state.objectStack[state.objectStackPointer++] = g;
    state.objectStack[state.objectStackPointer++] = m;
};
ClientScriptOpCode._get_active_minimenu_entry.execute = function (state) {
    c(minimenu.member9424(), state);
};
ClientScriptOpCode._get_second_minimenu_entry.execute = function (state) {
    c(minimenu.member9425(), state);
};
ClientScriptOpCode._get_minimenu_length.execute = function (state) {
    state.intStack[state.intStackPointer++] = minimenu.member2949();
    state.intStack[state.intStackPointer++] = minimenu.member9426();
};
ClientScriptOpCode._get_minimenu_target.execute = function (state) {
    state.intStack[state.intStackPointer++] = InterfaceManager.member8734() ? 1 : 0;
    state.objectStack[state.objectStackPointer++] = InterfaceManager.member9127() === null ? '' : InterfaceManager.member9127();
    state.objectStack[state.objectStackPointer++] = InterfaceManager.member9125() === null ? '' : InterfaceManager.member9125();
};
ClientScriptOpCode._npc_find_active_minimenu_entry.execute = function (state) {
    const i = minimenu.member9424();
    if (!minimenu.isOpen() && i !== undefined && i.member2776() === MiniMenuActionType.NPC) {
        const h = i.member9414();
        const npc = client.npcList.getNPC(h);
        if (npc !== undefined) {
            state.activeEntity = npc;
            state.intStack[state.intStackPointer++] = 1;
        }
    }
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._player_find_active_minimenu_entry.execute = function (state) {
    const i = minimenu.member9424();
    if (!minimenu.isOpen() && i !== undefined && i.member2776() === MiniMenuActionType.PLAYER) {
        const g = i.member9414();
        const player = client.playerList.getPlayer(g);
        if (player !== undefined) {
            state.activeEntity = player;
            state.intStack[state.intStackPointer++] = 1;
            return;
        }
    }
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._formatminimenu.execute = function (state) {
    state.intStackPointer -= 12;
    minimenu.member9427();
    minimenu.member9428();
    const g = minimenu.member9429();
    g.member9430(state.intStack[state.intStackPointer]);
    g.member9431(state.intStack[state.intStackPointer + 1]);
    g.member9432(state.intStack[state.intStackPointer + 2]);
    g.member9433(state.intStack[state.intStackPointer + 3]);
    g.member9434(state.intStack[state.intStackPointer + 4]);
    g.member9435(state.intStack[state.intStackPointer + 5]);
    g.member9436(state.intStack[state.intStackPointer + 6]);
    g.member9437(state.intStack[state.intStackPointer + 7]);
    g.member9438(state.intStack[state.intStackPointer + 8]);
    g.member9439(state.intStack[state.intStackPointer + 9]);
    g.member9440(state.intStack[state.intStackPointer + 10]);
    g.member9441(state.intStack[state.intStackPointer + 11]);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, g.topMiddleID);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, g.topSideID);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, g.horizontalEdgeID);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, g.verticalEdgeID);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, g.cornerID);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, g.fontID);
    client.js5ResourceProvider.groupReady(Js5Archive.JS5_FONTMETRICS, g.fontID);
    minimenu.member9442(true);
};
ClientScriptOpCode._defaultminimenu.execute = function (state) {
    minimenu.member9428();
    minimenu.member9442(false);
};
ClientScriptOpCode._minimenuopen.execute = function (state) {
    state.intStackPointer -= 2;
    const i = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = client.miniMenu.member9443(i, g) ? 1 : 0;
};
ClientScriptOpCode._setsubmenuminlength.execute = function (state) {
    minimenu.member9444(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._opplayer.execute = function (state) {
    const i = state.intStack[--state.intStackPointer];
    const g = state.objectStack[--state.objectStackPointer];
    MiniMenuActionsThreeDView.member9418(i, g);
};
ClientScriptOpCode._opplayert.execute = function (state) {
    MiniMenuActionsThreeDView.member9420(state.objectStack[--state.objectStackPointer]);
};
