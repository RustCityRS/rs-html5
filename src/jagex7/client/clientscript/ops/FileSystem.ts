// 858 bootstrap.qa (module 653)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';

ClientScriptOpCode._preload_percent.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.js5Preloader.member8649();
};
