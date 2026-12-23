// 858 bootstrap.bwd (module 643)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';

ClientScriptOpCode._mec_text.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    if (configType.member3608() === undefined) {
        state.objectStack[state.objectStackPointer++] = '';
    } else {
        state.objectStack[state.objectStackPointer++] = configType.member3608();
    }
};
ClientScriptOpCode._mec_sprite.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.graphic;
};
ClientScriptOpCode._mec_textsize.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member9221();
};
ClientScriptOpCode._mec_category.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.getCategory();
};
ClientScriptOpCode._mec_param.execute = (state) => {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, h);
    const d = client.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, g);
    if (configType === null || d === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (configType.isString()) {
        state.objectStack[state.objectStackPointer++] = d.getParam(h, configType.getDefaultStr());
    } else {
        state.intStack[state.intStackPointer++] = d.getParam(h, configType.getDefaultInt());
    }
};
