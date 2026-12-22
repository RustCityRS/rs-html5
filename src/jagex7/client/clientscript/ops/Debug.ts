// 858 bootstrap.bcg (module 630)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
export const Debug = {} as { init: typeof c };
let a;
const c = function (d) {
    a = d;
};
Debug.init = c;
ClientScriptOpCode._writeconsole.execute = function (state) {
    --state.objectStackPointer;
};
ClientScriptOpCode._docheat.execute = function (state) {
    a.console.executeCommand(state.objectStack[--state.objectStackPointer], false, false);
};
