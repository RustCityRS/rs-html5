// 858 bootstrap.bxv (module 635)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';

ClientScriptOpCode._quest_getname.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStackPointer--;
    state.objectStack[state.objectStackPointer++] = configType.name;
};
ClientScriptOpCode._quest_getsortname.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStackPointer--;
    state.objectStack[state.objectStackPointer++] = configType.sortName;
};
ClientScriptOpCode._quest_type.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.type;
};
ClientScriptOpCode._quest_getdifficulty.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.difficulty;
};
ClientScriptOpCode._quest_getmembers.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.members ? 1 : 0;
};
ClientScriptOpCode._quest_points.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.questPoints;
};
ClientScriptOpCode._quest_questreq_count.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    const e = configType.questRequirements;
    if (e) {
        state.intStack[state.intStackPointer - 1] = e.length;
    } else {
        state.intStack[state.intStackPointer - 1] = 0;
    }
};
ClientScriptOpCode._quest_questreq.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.questRequirements[h];
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_questreq_met.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.questRequirementMet(client.getVarValueProvider(), h) ? 1 : 0;
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_pointsreq.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.questPointsRequired;
};
ClientScriptOpCode._quest_pointsreq_met.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.pointsRequirementMet(client.getVarValueProvider()) ? 1 : 0;
};
ClientScriptOpCode._quest_statreq_count.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    const h = configType.skillRequirements;
    if (h) {
        state.intStack[state.intStackPointer - 1] = h.length;
    } else {
        state.intStack[state.intStackPointer - 1] = 0;
    }
};
ClientScriptOpCode._quest_statreq_stat.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.skillRequirements[h];
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_statreq_level.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.skillLevels[h];
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_statreq_met.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.statRequirementMet(client.gameStateManager.member8672(), h) ? 1 : 0;
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_varpreq_count.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    const h = configType.varpRequirements;
    if (h) {
        state.intStack[state.intStackPointer - 1] = h.length;
    } else {
        state.intStack[state.intStackPointer - 1] = 0;
    }
};
ClientScriptOpCode._quest_varpreq_desc.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.objectStack[state.objectStackPointer++] = configType.varpRequirementNames[h];
    state.intStackPointer -= 2;
};
ClientScriptOpCode._quest_varpreq_met.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.varpRequirementMet(client.getVarValueProvider(), h) ? 1 : 0;
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_varbitreq_count.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    const g = configType.varbitRequirements;
    if (g) {
        state.intStack[state.intStackPointer - 1] = g.length;
    } else {
        state.intStack[state.intStackPointer - 1] = 0;
    }
};
ClientScriptOpCode._quest_varbitreq_desc.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.objectStack[state.objectStackPointer++] = configType.varbitRequirementNames[h];
    state.intStackPointer -= 2;
};
ClientScriptOpCode._quest_varbitreq_met.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    if (configType === null) {
        return true;
    }
    const h = state.intStack[state.intStackPointer - 1];
    state.intStack[state.intStackPointer - 2] = configType.varbitRequirementMet(client.getVarValueProvider(), h) ? 1 : 0;
    state.intStackPointer -= 1;
};
ClientScriptOpCode._quest_allreqmet.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.allRequirementsMet(
        client.getVarValueProvider(),
        client.gameStateManager.member8672()
    )
        ? 1
        : 0;
};
ClientScriptOpCode._quest_started.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.startedQuest(client.getVarValueProvider()) ? 1 : 0;
};
ClientScriptOpCode._quest_finished.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 1]);
    if (configType === null) {
        return true;
    }
    state.intStack[state.intStackPointer - 1] = configType.finishedQuest(client.getVarValueProvider()) ? 1 : 0;
};
ClientScriptOpCode._quest_param.execute = (state) => {
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, state.intStack[state.intStackPointer - 2]);
    const e = state.intStack[state.intStackPointer - 1];
    const i = client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, e);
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
