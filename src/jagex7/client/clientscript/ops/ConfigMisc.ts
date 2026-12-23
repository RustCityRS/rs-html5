// 858 bootstrap.si (module 411)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';

ClientScriptOpCode._struct_param.execute = (state) => {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, h);
    const d = client.configProvider.getConfigType(Js5ConfigGroup.STRUCTTYPE.groupId, g);
    if (configType === null || d === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (configType.isString()) {
        state.objectStack[state.objectStackPointer++] = d.getStringParam(h, configType.getDefaultStr());
    } else {
        state.intStack[state.intStackPointer++] = d.getParam(h, configType.getDefaultInt());
    }
};
ClientScriptOpCode._seq_param.execute = (state) => {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, h);
    const e = client.configProvider.getConfigType(Js5ConfigGroup.SEQTYPE.groupId, d);
    if (configType === null || e === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (configType.isString()) {
        state.objectStack[state.objectStackPointer++] = e.getStringParam(h, configType.getDefaultStr());
    } else {
        state.intStack[state.intStackPointer++] = e.getParam(h, configType.getDefaultInt());
    }
};
ClientScriptOpCode._seqlength.execute = (state) => {
    const d = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.SEQTYPE.groupId, d);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member2892();
};
ClientScriptOpCode._nc_param.execute = (state) => {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, h);
    const g = client.configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, e);
    if (configType === null || g === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (configType.isString()) {
        state.objectStack[state.objectStackPointer++] = g.getStringParam(h, configType.getDefaultStr());
    } else {
        state.intStack[state.intStackPointer++] = g.getParam(h, configType.getDefaultInt());
    }
};
ClientScriptOpCode._lc_param.execute = (state) => {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, h);
    const d = client.configProvider.getConfigType(Js5ConfigGroup.LOCTYPE.groupId, g);
    if (configType === null || d === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (configType.isString()) {
        state.objectStack[state.objectStackPointer++] = d.getStringParam(h, configType.getDefaultStr());
    } else {
        state.intStack[state.intStackPointer++] = d.getParam(h, configType.getDefaultInt());
    }
};
ClientScriptOpCode._bas_getanim_ready.execute = (state) => {
    const m = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.BASTYPE.groupId, m);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    const randomReadyAnims = configType.getRandomReadyAnims();
    const randomReadyAnimWeights = configType.getRandomReadyAnimWeights();
    if (randomReadyAnims !== null && randomReadyAnims.length > 0) {
        let j = 0;
        let g = randomReadyAnimWeights[0];
        for (let d = 0; d < randomReadyAnims.length; d++) {
            if (randomReadyAnimWeights[d] > g) {
                j = d;
                g = randomReadyAnimWeights[d];
            }
        }
        state.intStack[state.intStackPointer++] = randomReadyAnims[j];
    } else {
        state.intStack[state.intStackPointer++] = configType.getReadyAnim();
    }
};
