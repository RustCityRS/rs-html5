// 858 bootstrap.bzo (module 637)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
export const Stats = {} as { init: typeof c };
let a;
const c = function (d) {
    a = d;
};
Stats.init = c;
ClientScriptOpCode._stat.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = a.gameStateManager.member8672().member9531(e);
};
ClientScriptOpCode._stat_base.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = a.gameStateManager.member8672().member9532(e);
};
ClientScriptOpCode._stat_visible_xp.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = a.gameStateManager.member8672().member9533(e);
};
ClientScriptOpCode._stat_base_actual.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = a.gameStateManager.member8672().member9534(e);
};
ClientScriptOpCode._stat_visible_xp_actual.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = a.gameStateManager.member8672().member9535(e);
};
