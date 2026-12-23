// 858 bootstrap.jr (module 641)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavaScriptCommand, type ScriptArgument } from '../../web/JavaScriptCommand';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';

ClientScriptOpCode._runjavascript.execute = (state) => {
    const id = state.intStack[--state.intStackPointer];
    const command = JavaScriptCommand.getByID(id);
    if (!command) {
        throw new Error('1414 ' + id);
    }
    const args = new Array<ScriptArgument>(command.params.length);
    for (let index = args.length - 1; index >= 0; index--) {
        const baseType = command.params[index].baseVarType;
        if (baseType === BaseVarType.INTEGER) {
            args[index] = state.intStack[--state.intStackPointer];
        } else if (baseType === BaseVarType.LONG) {
            args[index] = state.longStack[--state.longStackPointer];
        } else if (baseType === BaseVarType.STRING) {
            args[index] = state.popString();
        } else {
            throw new Error('1413 ' + command);
        }
    }
    command.execute(args);
};
