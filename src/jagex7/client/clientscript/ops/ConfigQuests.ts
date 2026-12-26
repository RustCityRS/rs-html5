import type { Client } from '../../../../Client';
import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.bgn.a
let field_6371: typeof Client;
// 854 obf: bootstrap.bgn.c
let field_6372: typeof ConfigProvider;

// 854 obf: bootstrap.bgn.b
// 854 obf: bootstrap.bgn
export class ConfigQuests {
    private constructor() {}

    // 854 obf: bootstrap.bgn._bg
    static method_1(arg0: typeof Client, arg1: typeof ConfigProvider): void {
        field_6371 = arg0;
        field_6372 = arg1;
    }
}

// 854 obf: bootstrap.zv._tkx._bcb
ClientScriptOpCode._quest_getname.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2644--;
    arg0.field_2645[arg0.field_2646++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 854 obf: bootstrap.zv._tky._bcb
ClientScriptOpCode._quest_getsortname.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2644--;
    arg0.field_2645[arg0.field_2646++] = (var1 as typeof var1 & { method_3487: () => string }).method_3487();
};

// 854 obf: bootstrap.zv._tla._bcb
ClientScriptOpCode._quest_type.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644 - 1] = (var1 as typeof var1 & { method_353: () => number }).method_353();
};

// 854 obf: bootstrap.zv._tlb._bcb
ClientScriptOpCode._quest_getdifficulty.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644 - 1] = (var1 as typeof var1 & { method_3488: () => number }).method_3488();
};

// 854 obf: bootstrap.zv._tlc._bcb
ClientScriptOpCode._quest_getmembers.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644 - 1] = (var1 as typeof var1 & { method_2848: () => unknown }).method_2848() ? 1 : 0;
};

// 854 obf: bootstrap.zv._tle._bcb
ClientScriptOpCode._quest_points.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644 - 1] = (var1 as typeof var1 & { method_3489: () => number }).method_3489();
};

// 854 obf: bootstrap.zv._tlf._bcb
ClientScriptOpCode._quest_questreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3490: () => unknown }).method_3490();
    if (var2) {
        arg0.field_2643[arg0.field_2644 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2643[arg0.field_2644 - 1] = 0;
    }
};

// 854 obf: bootstrap.zv._tlh._bcb
ClientScriptOpCode._quest_questreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2643[arg0.field_2644 - 1];
    arg0.field_2643[arg0.field_2644 - 2] = (var1 as typeof var1 & { method_3490: () => number[] }).method_3490()[var2];
    arg0.field_2644 -= 1;
};

// 854 obf: bootstrap.zv._tlj._bcb
ClientScriptOpCode._quest_questreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2643[arg0.field_2644 - 1];
    arg0.field_2643[arg0.field_2644 - 2] = (var1 as typeof var1 & { method_3491: (arg0: unknown, arg1: number) => unknown }).method_3491(
        field_6371.method_2019(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2644 -= 1;
};

// 854 obf: bootstrap.zv._tll._bcb
ClientScriptOpCode._quest_pointsreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644 - 1] = (var1 as typeof var1 & { method_3492: () => number }).method_3492();
};

// 854 obf: bootstrap.zv._tln._bcb
ClientScriptOpCode._quest_pointsreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644 - 1] = (var1 as typeof var1 & { method_3493: (arg0: unknown) => unknown }).method_3493(
        field_6371.method_2019()
    )
        ? 1
        : 0;
};

// 854 obf: bootstrap.zv._tlo._bcb
ClientScriptOpCode._quest_statreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3494: () => unknown }).method_3494();
    if (var2) {
        arg0.field_2643[arg0.field_2644 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2643[arg0.field_2644 - 1] = 0;
    }
};

// 854 obf: bootstrap.zv._tlq._bcb
ClientScriptOpCode._quest_statreq_stat.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2643[arg0.field_2644 - 1];
    arg0.field_2643[arg0.field_2644 - 2] = (var1 as typeof var1 & { method_3494: () => number[] }).method_3494()[var2];
    arg0.field_2644 -= 1;
};

// 854 obf: bootstrap.zv._tlr._bcb
ClientScriptOpCode._quest_statreq_level.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2643[arg0.field_2644 - 1];
    arg0.field_2643[arg0.field_2644 - 2] = (var1 as typeof var1 & { method_3495: () => number[] }).method_3495()[var2];
    arg0.field_2644 -= 1;
};

// 854 obf: bootstrap.zv._tls._bcb
ClientScriptOpCode._quest_statreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2643[arg0.field_2644 - 1];
    arg0.field_2643[arg0.field_2644 - 2] = (var1 as typeof var1 & { method_3496: (arg0: unknown, arg1: number) => unknown }).method_3496(
        field_6371.field_2329.method_2992(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2644 -= 1;
};

// 854 obf: bootstrap.zv._tlt._bcb
ClientScriptOpCode._quest_varpreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3497: () => unknown }).method_3497();
    if (var2) {
        arg0.field_2643[arg0.field_2644 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2643[arg0.field_2644 - 1] = 0;
    }
};

// 854 obf: bootstrap.zv._tlv._bcb
ClientScriptOpCode._quest_varpreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2643[arg0.field_2644 - 1];
    arg0.field_2645[arg0.field_2646++] = (var1 as typeof var1 & { method_3498: () => string[] }).method_3498()[var2];
    arg0.field_2644 -= 2;
};

// 854 obf: bootstrap.zv._tlw._bcb
ClientScriptOpCode._quest_varpreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2643[arg0.field_2644 - 1];
    arg0.field_2643[arg0.field_2644 - 2] = (var1 as typeof var1 & { method_3499: (arg0: unknown, arg1: number) => unknown }).method_3499(
        field_6371.method_2019(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2644 -= 1;
};

// 854 obf: bootstrap.zv._tly._bcb
ClientScriptOpCode._quest_varbitreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3500: () => unknown }).method_3500();
    if (var2) {
        arg0.field_2643[arg0.field_2644 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2643[arg0.field_2644 - 1] = 0;
    }
};

// 854 obf: bootstrap.zv._tlz._bcb
ClientScriptOpCode._quest_varbitreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2643[arg0.field_2644 - 1];
    arg0.field_2645[arg0.field_2646++] = (var1 as typeof var1 & { method_3501: () => string[] }).method_3501()[var2];
    arg0.field_2644 -= 2;
};

// 854 obf: bootstrap.zv._tmb._bcb
ClientScriptOpCode._quest_varbitreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2643[arg0.field_2644 - 1];
    arg0.field_2643[arg0.field_2644 - 2] = (var1 as typeof var1 & { method_3502: (arg0: unknown, arg1: number) => unknown }).method_3502(
        field_6371.method_2019(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2644 -= 1;
};

// 854 obf: bootstrap.zv._tmd._bcb
ClientScriptOpCode._quest_allreqmet.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644 - 1] = (var1 as typeof var1 & { method_3503: (arg0: unknown, arg1: unknown) => unknown }).method_3503(
        field_6371.method_2019(),
        field_6371.field_2329.method_2992()
    )
        ? 1
        : 0;
};

// 854 obf: bootstrap.zv._tmf._bcb
ClientScriptOpCode._quest_started.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644 - 1] = (var1 as typeof var1 & { method_3504: (arg0: unknown) => unknown }).method_3504(
        field_6371.method_2019()
    )
        ? 1
        : 0;
};

// 854 obf: bootstrap.zv._tmh._bcb
ClientScriptOpCode._quest_finished.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644 - 1] = (var1 as typeof var1 & { method_3505: (arg0: unknown) => unknown }).method_3505(
        field_6371.method_2019()
    )
        ? 1
        : 0;
};

// 854 obf: bootstrap.zv._tmi._bcb
ClientScriptOpCode._quest_param.execute = (arg0: ClientScriptState) => {
    const var1 = field_6372.method_1522(Js5ConfigGroup_.field_612.field_587, arg0.field_2643[arg0.field_2644 - 2]);
    const var2 = arg0.field_2643[arg0.field_2644 - 1];
    const var3 = field_6372.method_1522(Js5ConfigGroup_.field_598.field_587, var2);
    if (var1 === null || var3 == null) {
        return true;
    }
    if ((var3 as typeof var3 & { method_3179: () => unknown }).method_3179()) {
        arg0.field_2645[arg0.field_2646++] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_3177: () => unknown }).method_3177()
        );
        arg0.field_2644 -= 2;
    } else {
        arg0.field_2643[arg0.field_2644 - 2] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2237: () => unknown }).method_2237()
        );
        arg0.field_2644 -= 1;
    }
};
