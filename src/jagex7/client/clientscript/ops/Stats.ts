// 858 bootstrap.bzo (module 637)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';

ClientScriptOpCode._stat.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.gameStateManager.member8672().member9531(e);
};
ClientScriptOpCode._stat_base.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.gameStateManager.member8672().member9532(e);
};
ClientScriptOpCode._stat_visible_xp.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.gameStateManager.member8672().member9533(e);
};
ClientScriptOpCode._stat_base_actual.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.gameStateManager.member8672().member9534(e);
};
ClientScriptOpCode._stat_visible_xp_actual.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.gameStateManager.member8672().member9535(e);
};
