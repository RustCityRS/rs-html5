// 858 bootstrap.bgy (module 633)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
export const NPCOps = {};
ClientScriptOpCode._get_npc_stat.execute = function (state) {
    const d = state.intStack[--state.intStackPointer];
    const b = state.activeEntity;
    const g = b.member9508(d);
    const e = b.member9509(d);
    state.intStack[state.intStackPointer++] = g;
    state.intStack[state.intStackPointer++] = e;
};
ClientScriptOpCode._get_npc_name.execute = function (state) {
    const c = state.activeEntity;
    let multiNPC = c.member9510();
    if (multiNPC === null) {
        return true;
    }
    let b = multiNPC.getName();
    if (multiNPC.getMultiNPC() !== undefined) {
        multiNPC = multiNPC.getMultiNPC();
        if (multiNPC === undefined) {
            b = '';
        } else {
            b = multiNPC.getName();
        }
    }
    if (b === undefined) {
        b = '';
    }
    state.objectStack[state.objectStackPointer++] = b;
};
ClientScriptOpCode._get_npc_vislevel.execute = function (state) {
    const b = state.activeEntity;
    state.intStack[state.intStackPointer++] = b.getVisLevel();
};
ClientScriptOpCode._is_npc_active.execute = function (state) {
    const c = state.activeEntity;
    let active = false;
    const e = c.member9510();
    if (e === null) {
        return true;
    }
    if (e !== undefined) {
        active = e.getActive();
    }
    state.intStack[state.intStackPointer++] = active ? 1 : 0;
};
ClientScriptOpCode._is_npc_visible.execute = function (state) {
    const b = state.activeEntity;
    const d = b.member9510();
    if (d === null) {
        return true;
    }
    state.intStack[state.intStackPointer++] = d === undefined ? 0 : 1;
};
ClientScriptOpCode._npc_type.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeEntity.member9114();
};
