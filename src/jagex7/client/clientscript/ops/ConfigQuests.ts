// 858 bootstrap.bxv (module 635)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
export const ConfigQuests = {} as { init: typeof d };
let a;
let b;
const d = function (e, g) {
    a = e;
    b = g;
};
ConfigQuests.init = d;
ClientScriptOpCode._quest_getname.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStackPointer--;
    state.objectStack[state.objectStackPointer++] = configType.getName();
};
ClientScriptOpCode._quest_getsortname.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStackPointer--;
    state.objectStack[state.objectStackPointer++] = configType.member9514();
};
ClientScriptOpCode._quest_type.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.member2776();
};
ClientScriptOpCode._quest_getdifficulty.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.member9515();
};
ClientScriptOpCode._quest_getmembers.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.member8296() ? 1 : 0;
};
ClientScriptOpCode._quest_points.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.member2951();
};
ClientScriptOpCode._quest_questreq_count.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    const e = configType.member9516();
    if (e) {
        state.intStack[state.intStackPointer - 1] = e.length;
    } else {
        state.intStack[state.intStackPointer - 1] = 0;
    }
};
ClientScriptOpCode._quest_questreq.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.member9516()[h];
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_questreq_met.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.member9517(a.getVarValueProvider(), h) ? 1 : 0;
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_pointsreq.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.member9518();
};
ClientScriptOpCode._quest_pointsreq_met.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.member9519(a.getVarValueProvider()) ? 1 : 0;
};
ClientScriptOpCode._quest_statreq_count.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    const h = configType.member9520();
    if (h) {
        state.intStack[state.intStackPointer - 1] = h.length;
    } else {
        state.intStack[state.intStackPointer - 1] = 0;
    }
};
ClientScriptOpCode._quest_statreq_stat.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.member9520()[h];
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_statreq_level.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.member9521()[h];
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_statreq_met.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.member9522(a.gameStateManager.member8672(), h) ? 1 : 0;
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_varpreq_count.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    const h = configType.member9523();
    if (h) {
        state.intStack[state.intStackPointer - 1] = h.length;
    } else {
        state.intStack[state.intStackPointer - 1] = 0;
    }
};
ClientScriptOpCode._quest_varpreq_desc.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.objectStack[state.objectStackPointer++] = configType.member9524()[h];
    state.intStackPointer -= 2;
};
ClientScriptOpCode._quest_varpreq_met.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.member9525(a.getVarValueProvider(), h) ? 1 : 0;
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_varbitreq_count.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    const g = configType.member9526();
    if (g) {
        state.intStack[state.intStackPointer - 1] = g.length;
    } else {
        state.intStack[state.intStackPointer - 1] = 0;
    }
};
ClientScriptOpCode._quest_varbitreq_desc.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.objectStack[state.objectStackPointer++] = configType.member9527()[h];
    state.intStackPointer -= 2;
};
ClientScriptOpCode._quest_varbitreq_met.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.member9528(a.getVarValueProvider(), h) ? 1 : 0;
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_allreqmet.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.member9529(a.getVarValueProvider(), a.gameStateManager.member8672()) ? 1 : 0;
};
ClientScriptOpCode._quest_started.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.member9530(a.getVarValueProvider()) ? 1 : 0;
};
ClientScriptOpCode._quest_finished.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.member2950(a.getVarValueProvider()) ? 1 : 0;
};
ClientScriptOpCode._quest_param.execute = function (state) {
    const configType = b.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    const e = state.intStack[state.intStackPointer - 1];
    const i = b.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, e);
    if (configType === null || i == null) {
        return true;
    }
    if (i.isString()) {
        state.objectStack[state.objectStackPointer++] = configType.getParam(e, i.getDefaultStr());
        state.intStackPointer -= 2;
    } else {
        state.intStack[state.intStackPointer - 2] = configType.getParam(e, i.getDefaultInt());
        state.intStackPointer -= 1;
    }
};
