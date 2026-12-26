import type { Client } from '../../../../Client';
import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.bxv.a
let field_4573: typeof Client;
// 858 obf: bootstrap.bxv.b
let field_4574: typeof ConfigProvider;

// 858 obf: bootstrap.bxv.c
// 858 obf: bootstrap.bxv
export class ConfigQuests {
    private constructor() {}

    // 858 obf: bootstrap.bxv._bf
    static method_7(arg0: typeof Client, arg1: typeof ConfigProvider): void {
        field_4573 = arg0;
        field_4574 = arg1;
    }
}

// 858 obf: bootstrap.bli._tjn._bcc
ClientScriptOpCode._quest_getname.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.intStackPointer--;
    arg0.objectStack[arg0.objectStackPointer++] = var1.getName();
};

// 858 obf: bootstrap.bli._tjo._bcc
ClientScriptOpCode._quest_getsortname.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.intStackPointer--;
    arg0.objectStack[arg0.objectStackPointer++] = var1.getSortName();
};

// 858 obf: bootstrap.bli._tjq._bcc
ClientScriptOpCode._quest_type.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer - 1] = var1.method_33();
};

// 858 obf: bootstrap.bli._tjs._bcc
ClientScriptOpCode._quest_getdifficulty.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer - 1] = var1.getDifficulty();
};

// 858 obf: bootstrap.bli._tjt._bcc
ClientScriptOpCode._quest_getmembers.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer - 1] = var1.getMembers() ? 1 : 0;
};

// 858 obf: bootstrap.bli._tju._bcc
ClientScriptOpCode._quest_points.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer - 1] = var1.getQuestPoints();
};

// 858 obf: bootstrap.bli._tjw._bcc
ClientScriptOpCode._quest_questreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = var1.getQuestRequirements();
    if (var2) {
        arg0.intStack[arg0.intStackPointer - 1] = var2.length;
    } else {
        arg0.intStack[arg0.intStackPointer - 1] = 0;
    }
};

// 858 obf: bootstrap.bli._tjx._bcc
ClientScriptOpCode._quest_questreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.intStack[arg0.intStackPointer - 1];
    arg0.intStack[arg0.intStackPointer - 2] = var1.getQuestRequirements()[var2];
    arg0.intStackPointer -= 1;
};

// 858 obf: bootstrap.bli._tjy._bcc
ClientScriptOpCode._quest_questreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.intStack[arg0.intStackPointer - 1];
    arg0.intStack[arg0.intStackPointer - 2] = (
        var1 as typeof var1 & { questRequirementMet: (arg0: unknown, arg1: number) => unknown }
    ).questRequirementMet(field_4573.getVarValueProvider(), var2)
        ? 1
        : 0;
    arg0.intStackPointer -= 1;
};

// 858 obf: bootstrap.bli._tka._bcc
ClientScriptOpCode._quest_pointsreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer - 1] = var1.getQuestPointsRequired();
};

// 858 obf: bootstrap.bli._tkb._bcc
ClientScriptOpCode._quest_pointsreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer - 1] = (
        var1 as typeof var1 & { pointsRequirementMet: (arg0: unknown) => unknown }
    ).pointsRequirementMet(field_4573.getVarValueProvider())
        ? 1
        : 0;
};

// 858 obf: bootstrap.bli._tkd._bcc
ClientScriptOpCode._quest_statreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = var1.getRequiredSkills();
    if (var2) {
        arg0.intStack[arg0.intStackPointer - 1] = var2.length;
    } else {
        arg0.intStack[arg0.intStackPointer - 1] = 0;
    }
};

// 858 obf: bootstrap.bli._tke._bcc
ClientScriptOpCode._quest_statreq_stat.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.intStack[arg0.intStackPointer - 1];
    arg0.intStack[arg0.intStackPointer - 2] = var1.getRequiredSkills()[var2];
    arg0.intStackPointer -= 1;
};

// 858 obf: bootstrap.bli._tkg._bcc
ClientScriptOpCode._quest_statreq_level.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.intStack[arg0.intStackPointer - 1];
    arg0.intStack[arg0.intStackPointer - 2] = var1.getRequiredSkillLevels()[var2];
    arg0.intStackPointer -= 1;
};

// 858 obf: bootstrap.bli._tki._bcc
ClientScriptOpCode._quest_statreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.intStack[arg0.intStackPointer - 1];
    arg0.intStack[arg0.intStackPointer - 2] = (
        var1 as typeof var1 & { statRequirementMet: (arg0: unknown, arg1: number) => unknown }
    ).statRequirementMet(field_4573.field_1434.getPlayerStats(), var2)
        ? 1
        : 0;
    arg0.intStackPointer -= 1;
};

// 858 obf: bootstrap.bli._tkk._bcc
ClientScriptOpCode._quest_varpreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = var1.getVarpRequirements();
    if (var2) {
        arg0.intStack[arg0.intStackPointer - 1] = var2.length;
    } else {
        arg0.intStack[arg0.intStackPointer - 1] = 0;
    }
};

// 858 obf: bootstrap.bli._tkm._bcc
ClientScriptOpCode._quest_varpreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.intStack[arg0.intStackPointer - 1];
    arg0.objectStack[arg0.objectStackPointer++] = var1.getVarpRequirementNames()[var2];
    arg0.intStackPointer -= 2;
};

// 858 obf: bootstrap.bli._tkn._bcc
ClientScriptOpCode._quest_varpreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.intStack[arg0.intStackPointer - 1];
    arg0.intStack[arg0.intStackPointer - 2] = (
        var1 as typeof var1 & { varpRequirementMet: (arg0: unknown, arg1: number) => unknown }
    ).varpRequirementMet(field_4573.getVarValueProvider(), var2)
        ? 1
        : 0;
    arg0.intStackPointer -= 1;
};

// 858 obf: bootstrap.bli._tko._bcc
ClientScriptOpCode._quest_varbitreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = var1.getVarbitRequirements();
    if (var2) {
        arg0.intStack[arg0.intStackPointer - 1] = var2.length;
    } else {
        arg0.intStack[arg0.intStackPointer - 1] = 0;
    }
};

// 858 obf: bootstrap.bli._tkq._bcc
ClientScriptOpCode._quest_varbitreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.intStack[arg0.intStackPointer - 1];
    arg0.objectStack[arg0.objectStackPointer++] = var1.getVarbitRequirementNames()[var2];
    arg0.intStackPointer -= 2;
};

// 858 obf: bootstrap.bli._tkr._bcc
ClientScriptOpCode._quest_varbitreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.intStack[arg0.intStackPointer - 1];
    arg0.intStack[arg0.intStackPointer - 2] = (
        var1 as typeof var1 & { varbitRequirementMet: (arg0: unknown, arg1: number) => unknown }
    ).varbitRequirementMet(field_4573.getVarValueProvider(), var2)
        ? 1
        : 0;
    arg0.intStackPointer -= 1;
};

// 858 obf: bootstrap.bli._tks._bcc
ClientScriptOpCode._quest_allreqmet.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer - 1] = (
        var1 as typeof var1 & { allRequirementsMet: (arg0: unknown, arg1: unknown) => unknown }
    ).allRequirementsMet(field_4573.getVarValueProvider(), field_4573.field_1434.getPlayerStats())
        ? 1
        : 0;
};

// 858 obf: bootstrap.bli._tku._bcc
ClientScriptOpCode._quest_started.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer - 1] = (var1 as typeof var1 & { startedQuest: (arg0: unknown) => unknown }).startedQuest(
        field_4573.getVarValueProvider()
    )
        ? 1
        : 0;
};

// 858 obf: bootstrap.bli._tkw._bcc
ClientScriptOpCode._quest_finished.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer - 1] = (var1 as typeof var1 & { finishedQuest: (arg0: unknown) => unknown }).finishedQuest(
        field_4573.getVarValueProvider()
    )
        ? 1
        : 0;
};

// 858 obf: bootstrap.bli._tkx._bcc
ClientScriptOpCode._quest_param.execute = (arg0: ClientScriptState) => {
    const var1 = field_4574.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, arg0.intStack[arg0.intStackPointer - 2]);
    const var2 = arg0.intStack[arg0.intStackPointer - 1];
    const var3 = field_4574.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var2);
    if (var1 === null || var3 == null) {
        return true;
    }
    if (var3.isString()) {
        arg0.objectStack[arg0.objectStackPointer++] = (var1 as { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            var3.getDefaultStr()
        );
        arg0.intStackPointer -= 2;
    } else {
        arg0.intStack[arg0.intStackPointer - 2] = (var1 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            var3.method_1436()
        );
        arg0.intStackPointer -= 1;
    }
};
