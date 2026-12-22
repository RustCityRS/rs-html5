// 858 bootstrap.si (module 411)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
export const ConfigMisc = {} as { init: typeof c };
let a;
const c = function (d) {
    a = d;
};
ConfigMisc.init = c;
ClientScriptOpCode._struct_param.execute = function (state) {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const configType = a.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, h);
    const d = a.getConfigType(Js5ConfigGroup.STRUCTTYPE.groupId, g);
    if (configType === null || d === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (configType.isString()) {
        state.objectStack[state.objectStackPointer++] = d.member2915(h, configType.getDefaultStr());
    } else {
        state.intStack[state.intStackPointer++] = d.getParam(h, configType.getDefaultInt());
    }
};
ClientScriptOpCode._seq_param.execute = function (state) {
    state.intStackPointer -= 2;
    const d = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const configType = a.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, h);
    const e = a.getConfigType(Js5ConfigGroup.SEQTYPE.groupId, d);
    if (configType === null || e === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (configType.isString()) {
        state.objectStack[state.objectStackPointer++] = e.member2915(h, configType.getDefaultStr());
    } else {
        state.intStack[state.intStackPointer++] = e.getParam(h, configType.getDefaultInt());
    }
};
ClientScriptOpCode._seqlength.execute = function (state) {
    const d = state.intStack[--state.intStackPointer];
    const configType = a.getConfigType(Js5ConfigGroup.SEQTYPE.groupId, d);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member2892();
};
ClientScriptOpCode._nc_param.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const configType = a.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, h);
    const g = a.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, e);
    if (configType === null || g === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (configType.isString()) {
        state.objectStack[state.objectStackPointer++] = g.member2915(h, configType.getDefaultStr());
    } else {
        state.intStack[state.intStackPointer++] = g.getParam(h, configType.getDefaultInt());
    }
};
ClientScriptOpCode._lc_param.execute = function (state) {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    const configType = a.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, h);
    const d = a.getConfigType(Js5ConfigGroup.LOCTYPE.groupId, g);
    if (configType === null || d === null) {
        state.intStackPointer += 2;
        return true;
    }
    if (configType.isString()) {
        state.objectStack[state.objectStackPointer++] = d.member2915(h, configType.getDefaultStr());
    } else {
        state.intStack[state.intStackPointer++] = d.getParam(h, configType.getDefaultInt());
    }
};
ClientScriptOpCode._bas_getanim_ready.execute = function (state) {
    const m = state.intStack[--state.intStackPointer];
    const configType = a.getConfigType(Js5ConfigGroup.BASTYPE.groupId, m);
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
