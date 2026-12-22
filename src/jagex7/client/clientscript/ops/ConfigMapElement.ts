// 858 bootstrap.bwd (module 643)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
export const ConfigMapElement = {} as { init: typeof c };
let a;
const c = function (d) {
    a = d;
};
ConfigMapElement.init = c;
ClientScriptOpCode._mec_text.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    const configType = a.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, g);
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
ClientScriptOpCode._mec_sprite.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    const configType = a.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.getGraphic$0();
};
ClientScriptOpCode._mec_textsize.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    const configType = a.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member9221();
};
ClientScriptOpCode._mec_category.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    const configType = a.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, g);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.getCategory();
};
ClientScriptOpCode._mec_param.execute = function (state) {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const configType = a.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, h);
    const d = a.configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, g);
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
