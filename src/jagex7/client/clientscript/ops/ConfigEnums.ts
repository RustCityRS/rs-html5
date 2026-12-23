// 858 bootstrap.bcc (module 617)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ScriptVarType } from '../../../game/runetek5/config/vartype/ScriptVarType';

ClientScriptOpCode._enum_string.execute = (state) => {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.ENUMTYPE.groupId, e);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (configType.getOutputType() !== ScriptVarType.STRING) {
        throw new Error('1028 ');
    }
    state.objectStack[state.objectStackPointer++] = configType.getOutputString(h);
};
ClientScriptOpCode._enum.execute = (state) => {
    state.intStackPointer -= 4;
    const d = state.intStack[state.intStackPointer];
    const j = state.intStack[state.intStackPointer + 1];
    const g = state.intStack[state.intStackPointer + 2];
    const i = state.intStack[state.intStackPointer + 3];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.ENUMTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer += 4;
        return true;
    }
    if (configType.getInputType().serialID !== d || configType.getOutputType().serialID !== j) {
        throw new Error('1029 ' + g + '1029 ' + i);
    }
    if (j === ScriptVarType.STRING.serialID) {
        state.objectStack[state.objectStackPointer++] = configType.getOutputString(i);
    } else {
        state.intStack[state.intStackPointer++] = configType.getInt(i);
    }
};
ClientScriptOpCode._enum_hasoutput.execute = (state) => {
    state.intStackPointer -= 3;
    const i = state.intStack[state.intStackPointer];
    const e = state.intStack[state.intStackPointer + 1];
    const h = state.intStack[state.intStackPointer + 2];
    if (e === -1) {
        throw new Error('1030 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.ENUMTYPE.groupId, e);
    if (configType === null) {
        state.intStackPointer += 3;
        return true;
    }
    if (configType.getOutputType().serialID !== i) {
        throw new Error('1031 ');
    }
    state.intStack[state.intStackPointer++] = configType.containsValue(h) ? 1 : 0;
};
ClientScriptOpCode._enum_hasoutput_string.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    const h = state.popString();
    if (e === -1) {
        throw new Error('1032 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.ENUMTYPE.groupId, e);
    if (configType === null) {
        state.intStackPointer++;
        state.objectStackPointer++;
        return true;
    }
    if (configType.getOutputType() !== ScriptVarType.STRING) {
        throw new Error('1033 ');
    }
    state.intStack[state.intStackPointer++] = configType.containsValue(h) ? 1 : 0;
};
ClientScriptOpCode._enum_getoutputcount.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.ENUMTYPE.groupId, e);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.getOutputCount();
};
ClientScriptOpCode._enum_getreversecount.execute = (state) => {
    state.intStackPointer -= 3;
    const k = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    const j = state.intStack[state.intStackPointer + 2];
    if (g == -1) {
        throw new Error('1034 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.ENUMTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer += 3;
        return true;
    }
    if (configType.getOutputType().serialID !== k) {
        throw new Error('1035 ');
    }
    const i = configType.getKeys(j);
    let d = 0;
    if (i !== undefined) {
        d = i.length;
    }
    state.intStack[state.intStackPointer++] = d;
};
ClientScriptOpCode._enum_getreversecount_string.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    const j = state.popString();
    if (g == -1) {
        throw new Error('1036 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.ENUMTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer++;
        state.objectStackPointer++;
        return true;
    }
    if (configType.getOutputType() !== ScriptVarType.STRING) {
        throw new Error('1037 ');
    }
    const i = configType.getKeys(j);
    let d = 0;
    if (i !== undefined) {
        d = i.length;
    }
    state.intStack[state.intStackPointer++] = d;
};
ClientScriptOpCode._enum_getreverseindex.execute = (state) => {
    state.intStackPointer -= 5;
    const m = state.intStack[state.intStackPointer];
    const d = state.intStack[state.intStackPointer + 1];
    const g = state.intStack[state.intStackPointer + 2];
    const k = state.intStack[state.intStackPointer + 3];
    const i = state.intStack[state.intStackPointer + 4];
    if (g == -1) {
        throw new Error('1038 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.ENUMTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer += 5;
        return true;
    }
    if (configType.getInputType().serialID !== d) {
        throw new Error('1039 ');
    }
    if (configType.getOutputType().serialID !== m) {
        throw new Error('1040 ');
    }
    const j = configType.getKeys(k);
    if (i < 0 || j === undefined || j.length <= i) {
        throw new Error('1041 ' + i);
    }
    state.intStack[state.intStackPointer++] = Number(j[i]);
};
ClientScriptOpCode._enum_getreverseindex_string.execute = (state) => {
    state.intStackPointer -= 3;
    const d = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    const i = state.intStack[state.intStackPointer + 2];
    const k = state.popString();
    if (g == -1) {
        throw new Error('1042 ');
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.ENUMTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer += 3;
        state.objectStackPointer++;
        return true;
    }
    if (configType.getInputType().serialID !== d) {
        throw new Error('1043 ');
    }
    if (configType.getOutputType() !== ScriptVarType.STRING) {
        throw new Error('1044 ');
    }
    const j = configType.getKeys(k);
    if (i < 0 || j === undefined || j.length <= i) {
        throw new Error('1045 ' + i);
    }
    state.intStack[state.intStackPointer++] = Number(j[i]);
};
