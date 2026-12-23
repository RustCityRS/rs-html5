// 858 bootstrap.bcg (module 630)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';

ClientScriptOpCode._writeconsole.execute = (state) => {
    --state.objectStackPointer;
};
ClientScriptOpCode._docheat.execute = (state) => {
    client.console.executeCommand(state.popString(), false, false);
};
