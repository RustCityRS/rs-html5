// 858 bootstrap.qa (module 653)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
export const FileSystem = {} as { init: typeof c };
let a;
const c = function (d) {
    a = d;
};
FileSystem.init = c;
ClientScriptOpCode._preload_percent.execute = function (state) {
    state.intStack[state.intStackPointer++] = a.js5Preloader.member8649();
};
