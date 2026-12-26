import type { Client } from '../../../../Client';
import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.beo.a
let field_6533: typeof Client;
// 855 obf: bootstrap.beo.c
let field_6534: typeof ConfigProvider;

// 855 obf: bootstrap.beo.b
// 855 obf: bootstrap.beo
export class ConfigQuests {
    private constructor() {}

    // 855 obf: bootstrap.beo._bg
    static method_1(arg0: typeof Client, arg1: typeof ConfigProvider): void {
        field_6533 = arg0;
        field_6534 = arg1;
    }
}

// 855 obf: bootstrap.cbk._tkb._bbz
ClientScriptOpCode._quest_getname.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2759--;
    arg0.field_2760[arg0.field_2761++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 855 obf: bootstrap.cbk._tkd._bbz
ClientScriptOpCode._quest_getsortname.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2759--;
    arg0.field_2760[arg0.field_2761++] = (var1 as typeof var1 & { method_3761: () => string }).method_3761();
};

// 855 obf: bootstrap.cbk._tkf._bbz
ClientScriptOpCode._quest_type.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759 - 1] = (var1 as typeof var1 & { method_1145: () => number }).method_1145();
};

// 855 obf: bootstrap.cbk._tkg._bbz
ClientScriptOpCode._quest_getdifficulty.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759 - 1] = (var1 as typeof var1 & { method_3762: () => number }).method_3762();
};

// 855 obf: bootstrap.cbk._tki._bbz
ClientScriptOpCode._quest_getmembers.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759 - 1] = (var1 as typeof var1 & { method_3763: () => unknown }).method_3763() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._tkk._bbz
ClientScriptOpCode._quest_points.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759 - 1] = (var1 as typeof var1 & { method_3764: () => number }).method_3764();
};

// 855 obf: bootstrap.cbk._tkm._bbz
ClientScriptOpCode._quest_questreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3765: () => unknown }).method_3765();
    if (var2) {
        arg0.field_2758[arg0.field_2759 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2758[arg0.field_2759 - 1] = 0;
    }
};

// 855 obf: bootstrap.cbk._tko._bbz
ClientScriptOpCode._quest_questreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2758[arg0.field_2759 - 1];
    arg0.field_2758[arg0.field_2759 - 2] = (var1 as typeof var1 & { method_3765: () => number[] }).method_3765()[var2];
    arg0.field_2759 -= 1;
};

// 855 obf: bootstrap.cbk._tkp._bbz
ClientScriptOpCode._quest_questreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2758[arg0.field_2759 - 1];
    arg0.field_2758[arg0.field_2759 - 2] = (var1 as typeof var1 & { method_3766: (arg0: unknown, arg1: number) => unknown }).method_3766(
        field_6533.method_1976(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2759 -= 1;
};

// 855 obf: bootstrap.cbk._tkq._bbz
ClientScriptOpCode._quest_pointsreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759 - 1] = (var1 as typeof var1 & { method_3767: () => number }).method_3767();
};

// 855 obf: bootstrap.cbk._tkr._bbz
ClientScriptOpCode._quest_pointsreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759 - 1] = (var1 as typeof var1 & { method_3768: (arg0: unknown) => unknown }).method_3768(
        field_6533.method_1976()
    )
        ? 1
        : 0;
};

// 855 obf: bootstrap.cbk._tkt._bbz
ClientScriptOpCode._quest_statreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3769: () => unknown }).method_3769();
    if (var2) {
        arg0.field_2758[arg0.field_2759 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2758[arg0.field_2759 - 1] = 0;
    }
};

// 855 obf: bootstrap.cbk._tkv._bbz
ClientScriptOpCode._quest_statreq_stat.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2758[arg0.field_2759 - 1];
    arg0.field_2758[arg0.field_2759 - 2] = (var1 as typeof var1 & { method_3769: () => number[] }).method_3769()[var2];
    arg0.field_2759 -= 1;
};

// 855 obf: bootstrap.cbk._tkw._bbz
ClientScriptOpCode._quest_statreq_level.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2758[arg0.field_2759 - 1];
    arg0.field_2758[arg0.field_2759 - 2] = (var1 as typeof var1 & { method_3770: () => number[] }).method_3770()[var2];
    arg0.field_2759 -= 1;
};

// 855 obf: bootstrap.cbk._tky._bbz
ClientScriptOpCode._quest_statreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2758[arg0.field_2759 - 1];
    arg0.field_2758[arg0.field_2759 - 2] = (var1 as typeof var1 & { method_3771: (arg0: unknown, arg1: number) => unknown }).method_3771(
        field_6533.field_1322.method_2485(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2759 -= 1;
};

// 855 obf: bootstrap.cbk._tla._bbz
ClientScriptOpCode._quest_varpreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3772: () => unknown }).method_3772();
    if (var2) {
        arg0.field_2758[arg0.field_2759 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2758[arg0.field_2759 - 1] = 0;
    }
};

// 855 obf: bootstrap.cbk._tlc._bbz
ClientScriptOpCode._quest_varpreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2758[arg0.field_2759 - 1];
    arg0.field_2760[arg0.field_2761++] = (var1 as typeof var1 & { method_3773: () => string[] }).method_3773()[var2];
    arg0.field_2759 -= 2;
};

// 855 obf: bootstrap.cbk._tld._bbz
ClientScriptOpCode._quest_varpreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2758[arg0.field_2759 - 1];
    arg0.field_2758[arg0.field_2759 - 2] = (var1 as typeof var1 & { method_3774: (arg0: unknown, arg1: number) => unknown }).method_3774(
        field_6533.method_1976(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2759 -= 1;
};

// 855 obf: bootstrap.cbk._tle._bbz
ClientScriptOpCode._quest_varbitreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3775: () => unknown }).method_3775();
    if (var2) {
        arg0.field_2758[arg0.field_2759 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2758[arg0.field_2759 - 1] = 0;
    }
};

// 855 obf: bootstrap.cbk._tlg._bbz
ClientScriptOpCode._quest_varbitreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2758[arg0.field_2759 - 1];
    arg0.field_2760[arg0.field_2761++] = (var1 as typeof var1 & { method_3776: () => string[] }).method_3776()[var2];
    arg0.field_2759 -= 2;
};

// 855 obf: bootstrap.cbk._tli._bbz
ClientScriptOpCode._quest_varbitreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2758[arg0.field_2759 - 1];
    arg0.field_2758[arg0.field_2759 - 2] = (var1 as typeof var1 & { method_3777: (arg0: unknown, arg1: number) => unknown }).method_3777(
        field_6533.method_1976(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2759 -= 1;
};

// 855 obf: bootstrap.cbk._tlk._bbz
ClientScriptOpCode._quest_allreqmet.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759 - 1] = (var1 as typeof var1 & { method_3778: (arg0: unknown, arg1: unknown) => unknown }).method_3778(
        field_6533.method_1976(),
        field_6533.field_1322.method_2485()
    )
        ? 1
        : 0;
};

// 855 obf: bootstrap.cbk._tll._bbz
ClientScriptOpCode._quest_started.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759 - 1] = (var1 as typeof var1 & { method_3779: (arg0: unknown) => unknown }).method_3779(
        field_6533.method_1976()
    )
        ? 1
        : 0;
};

// 855 obf: bootstrap.cbk._tln._bbz
ClientScriptOpCode._quest_finished.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759 - 1] = (var1 as typeof var1 & { method_3780: (arg0: unknown) => unknown }).method_3780(
        field_6533.method_1976()
    )
        ? 1
        : 0;
};

// 855 obf: bootstrap.cbk._tlp._bbz
ClientScriptOpCode._quest_param.execute = (arg0: ClientScriptState) => {
    const var1 = field_6534.method_1317(Js5ConfigGroup_.field_355.field_330, arg0.field_2758[arg0.field_2759 - 2]);
    const var2 = arg0.field_2758[arg0.field_2759 - 1];
    const var3 = field_6534.method_1317(Js5ConfigGroup_.field_341.field_330, var2);
    if (var1 === null || var3 == null) {
        return true;
    }
    if ((var3 as typeof var3 & { method_3485: () => unknown }).method_3485()) {
        arg0.field_2760[arg0.field_2761++] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_3486: () => unknown }).method_3486()
        );
        arg0.field_2759 -= 2;
    } else {
        arg0.field_2758[arg0.field_2759 - 2] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_1386: () => unknown }).method_1386()
        );
        arg0.field_2759 -= 1;
    }
};
