// 858 bootstrap.bbc (module 651)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { SortUtils } from '../../../core/utils/SortUtils';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { ClientState } from '../../ClientState';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { JavascriptFunction } from '../../web/JavascriptFunction';
export const MiscOps = {} as { init: typeof c };
let a;
const c = function (d) {
    a = d;
};
MiscOps.init = c;
ClientScriptOpCode._array_sort.execute = function (state) {
    const h = state.intStack[state.intStackPointer - 3];
    const g = state.intStack[state.intStackPointer - 2];
    const d = state.intStack[state.intStackPointer - 1];
    state.intStackPointer -= 3;
    if (h > state.arraySize[g]) {
        throw new Error('1196 ' + h + '1196 ' + g);
    }
    if (h > state.arraySize[d]) {
        throw new Error('1197 ' + h + '1197 ' + d);
    }
    if (g === d) {
        throw new Error('1198 ');
    }
    SortUtils.member1785(state.arrayData[g], state.arrayData[d], 0, h - 1);
};
ClientScriptOpCode._getclipboard.execute = function (state) {
    const d = '';
    state.objectStack[state.objectStackPointer++] = d;
};
ClientScriptOpCode._has_html5.execute = function (state) {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._has_nxt.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._clienttype.execute = function (state) {
    state.intStack[state.intStackPointer++] = a.getClientType();
};
ClientScriptOpCode._hsvtorgb.execute = function (state) {
    const d = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = ColourUtils.member1442(d);
};
ClientScriptOpCode._is_gamescreen_state.execute = function (state) {
    state.intStack[state.intStackPointer++] = a.getMainState() === ClientState.GAME ? 1 : 0;
};
ClientScriptOpCode._quit.execute = function (state) {
    GameShell.requestQuit();
};
ClientScriptOpCode._can_run_java_client.execute = function (state) {
    let d = JavascriptFunction.member9501(JavascriptFunction.member9500);
    if (d === undefined) {
        d = false;
    }
    state.intStack[state.intStackPointer++] = d;
};
ClientScriptOpCode._fps_stats.execute = function (state) {
    state.intStack[state.intStackPointer++] = GameShell.getFPS();
    state.intStack[state.intStackPointer++] = GameShell.getMeanFPS();
    state.intStack[state.intStackPointer++] = GameShell.member3547();
};
