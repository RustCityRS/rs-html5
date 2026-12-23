// 858 bootstrap.bbc (module 651)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { SortUtils } from '../../../core/utils/SortUtils';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { ClientState } from '../../ClientState';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { JavascriptFunction } from '../../web/JavascriptFunction';

ClientScriptOpCode._array_sort.execute = (state) => {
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
ClientScriptOpCode._getclipboard.execute = (state) => {
    const d = '';
    state.objectStack[state.objectStackPointer++] = d;
};
ClientScriptOpCode._has_html5.execute = (state) => {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._has_nxt.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._clienttype.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getClientType();
};
ClientScriptOpCode._hsvtorgb.execute = (state) => {
    const d = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = ColourUtils.member1442(d);
};
ClientScriptOpCode._is_gamescreen_state.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getMainState() === ClientState.GAME ? 1 : 0;
};
ClientScriptOpCode._quit.execute = (state) => {
    GameShell.requestQuit();
};
ClientScriptOpCode._can_run_java_client.execute = (state) => {
    const canRun = JavascriptFunction.invoke(JavascriptFunction.member9500);
    state.intStack[state.intStackPointer++] = canRun ? 1 : 0;
};
ClientScriptOpCode._fps_stats.execute = (state) => {
    state.intStack[state.intStackPointer++] = GameShell.getFPS();
    state.intStack[state.intStackPointer++] = GameShell.getMeanFPS();
    state.intStack[state.intStackPointer++] = GameShell.member3547();
};
