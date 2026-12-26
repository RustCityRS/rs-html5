import type { Client } from '../../../../Client';
import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.bto.b
let field_6716: typeof Client;
// 822 obf: bootstrap.bto.a
let field_6717: typeof ConfigProvider;

// 822 obf: bootstrap.bto.c
// 822 obf: bootstrap.bto
export class ConfigQuests {
    private constructor() {}

    // 822 obf: bootstrap.bto._bg
    static method_1(arg0: typeof Client, arg1: typeof ConfigProvider): void {
        field_6716 = arg0;
        field_6717 = arg1;
    }
}

// 822 obf: bootstrap.wt._tah._bcg
ClientScriptOpCode._quest_getname.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2680--;
    arg0.field_2681[arg0.field_2682++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 822 obf: bootstrap.wt._taj._bcg
ClientScriptOpCode._quest_getsortname.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2680--;
    arg0.field_2681[arg0.field_2682++] = (var1 as typeof var1 & { method_3596: () => string }).method_3596();
};

// 822 obf: bootstrap.wt._tak._bcg
ClientScriptOpCode._quest_type.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680 - 1] = (var1 as typeof var1 & { method_24: () => number }).method_24();
};

// 822 obf: bootstrap.wt._tam._bcg
ClientScriptOpCode._quest_getdifficulty.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680 - 1] = (var1 as typeof var1 & { method_3604: () => number }).method_3604();
};

// 822 obf: bootstrap.wt._tap._bcg
ClientScriptOpCode._quest_getmembers.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680 - 1] = (var1 as typeof var1 & { method_3605: () => unknown }).method_3605() ? 1 : 0;
};

// 822 obf: bootstrap.wt._taq._bcg
ClientScriptOpCode._quest_points.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680 - 1] = (var1 as typeof var1 & { method_3606: () => number }).method_3606();
};

// 822 obf: bootstrap.wt._tar._bcg
ClientScriptOpCode._quest_questreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3609: () => unknown }).method_3609();
    if (var2) {
        arg0.field_2679[arg0.field_2680 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2679[arg0.field_2680 - 1] = 0;
    }
};

// 822 obf: bootstrap.wt._tat._bcg
ClientScriptOpCode._quest_questreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2679[arg0.field_2680 - 1];
    arg0.field_2679[arg0.field_2680 - 2] = (var1 as typeof var1 & { method_3609: () => number[] }).method_3609()[var2];
    arg0.field_2680 -= 1;
};

// 822 obf: bootstrap.wt._tau._bcg
ClientScriptOpCode._quest_questreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2679[arg0.field_2680 - 1];
    arg0.field_2679[arg0.field_2680 - 2] = (var1 as typeof var1 & { method_3626: (arg0: unknown, arg1: number) => unknown }).method_3626(
        field_6716.method_2415(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2680 -= 1;
};

// 822 obf: bootstrap.wt._tav._bcg
ClientScriptOpCode._quest_pointsreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680 - 1] = (var1 as typeof var1 & { method_3612: () => number }).method_3612();
};

// 822 obf: bootstrap.wt._tax._bcg
ClientScriptOpCode._quest_pointsreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680 - 1] = (var1 as typeof var1 & { method_3624: (arg0: unknown) => unknown }).method_3624(
        field_6716.method_2415()
    )
        ? 1
        : 0;
};

// 822 obf: bootstrap.wt._taz._bcg
ClientScriptOpCode._quest_statreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3610: () => unknown }).method_3610();
    if (var2) {
        arg0.field_2679[arg0.field_2680 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2679[arg0.field_2680 - 1] = 0;
    }
};

// 822 obf: bootstrap.wt._tba._bcg
ClientScriptOpCode._quest_statreq_stat.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2679[arg0.field_2680 - 1];
    arg0.field_2679[arg0.field_2680 - 2] = (var1 as typeof var1 & { method_3610: () => number[] }).method_3610()[var2];
    arg0.field_2680 -= 1;
};

// 822 obf: bootstrap.wt._tbc._bcg
ClientScriptOpCode._quest_statreq_level.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2679[arg0.field_2680 - 1];
    arg0.field_2679[arg0.field_2680 - 2] = (var1 as typeof var1 & { method_3611: () => number[] }).method_3611()[var2];
    arg0.field_2680 -= 1;
};

// 822 obf: bootstrap.wt._tbd._bcg
ClientScriptOpCode._quest_statreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2679[arg0.field_2680 - 1];
    arg0.field_2679[arg0.field_2680 - 2] = (var1 as typeof var1 & { method_3625: (arg0: unknown, arg1: number) => unknown }).method_3625(
        field_6716.field_1612.method_3030(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2680 -= 1;
};

// 822 obf: bootstrap.wt._tbf._bcg
ClientScriptOpCode._quest_varpreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3613: () => unknown }).method_3613();
    if (var2) {
        arg0.field_2679[arg0.field_2680 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2679[arg0.field_2680 - 1] = 0;
    }
};

// 822 obf: bootstrap.wt._tbh._bcg
ClientScriptOpCode._quest_varpreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2679[arg0.field_2680 - 1];
    arg0.field_2681[arg0.field_2682++] = (var1 as typeof var1 & { method_3616: () => string[] }).method_3616()[var2];
    arg0.field_2680 -= 2;
};

// 822 obf: bootstrap.wt._tbi._bcg
ClientScriptOpCode._quest_varpreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2679[arg0.field_2680 - 1];
    arg0.field_2679[arg0.field_2680 - 2] = (var1 as typeof var1 & { method_3627: (arg0: unknown, arg1: number) => unknown }).method_3627(
        field_6716.method_2415(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2680 -= 1;
};

// 822 obf: bootstrap.wt._tbk._bcg
ClientScriptOpCode._quest_varbitreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3617: () => unknown }).method_3617();
    if (var2) {
        arg0.field_2679[arg0.field_2680 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2679[arg0.field_2680 - 1] = 0;
    }
};

// 822 obf: bootstrap.wt._tbm._bcg
ClientScriptOpCode._quest_varbitreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2679[arg0.field_2680 - 1];
    arg0.field_2681[arg0.field_2682++] = (var1 as typeof var1 & { method_3620: () => string[] }).method_3620()[var2];
    arg0.field_2680 -= 2;
};

// 822 obf: bootstrap.wt._tbn._bcg
ClientScriptOpCode._quest_varbitreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2679[arg0.field_2680 - 1];
    arg0.field_2679[arg0.field_2680 - 2] = (var1 as typeof var1 & { method_3628: (arg0: unknown, arg1: number) => unknown }).method_3628(
        field_6716.method_2415(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2680 -= 1;
};

// 822 obf: bootstrap.wt._tbp._bcg
ClientScriptOpCode._quest_allreqmet.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680 - 1] = (var1 as typeof var1 & { method_3623: (arg0: unknown, arg1: unknown) => unknown }).method_3623(
        field_6716.method_2415(),
        field_6716.field_1612.method_3030()
    )
        ? 1
        : 0;
};

// 822 obf: bootstrap.wt._tbq._bcg
ClientScriptOpCode._quest_started.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680 - 1] = (var1 as typeof var1 & { method_3622: (arg0: unknown) => unknown }).method_3622(
        field_6716.method_2415()
    )
        ? 1
        : 0;
};

// 822 obf: bootstrap.wt._tbs._bcg
ClientScriptOpCode._quest_finished.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680 - 1] = (var1 as typeof var1 & { method_3594: (arg0: unknown) => unknown }).method_3594(
        field_6716.method_2415()
    )
        ? 1
        : 0;
};

// 822 obf: bootstrap.wt._tbt._bcg
ClientScriptOpCode._quest_param.execute = (arg0: ClientScriptState) => {
    const var1 = field_6717.method_1505(Js5ConfigGroup_.field_639.field_614, arg0.field_2679[arg0.field_2680 - 2]);
    const var2 = arg0.field_2679[arg0.field_2680 - 1];
    const var3 = field_6717.method_1505(Js5ConfigGroup_.field_625.field_614, var2);
    if (var1 === null || var3 == null) {
        return true;
    }
    if ((var3 as typeof var3 & { method_2461: () => unknown }).method_2461()) {
        arg0.field_2681[arg0.field_2682++] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_2462: () => unknown }).method_2462()
        );
        arg0.field_2680 -= 2;
    } else {
        arg0.field_2679[arg0.field_2680 - 2] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2463: () => unknown }).method_2463()
        );
        arg0.field_2680 -= 1;
    }
};
