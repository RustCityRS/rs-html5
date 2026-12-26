import type { Client } from '../../../../Client';
import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.bkp.b
let field_6457: typeof Client;
// 783 obf: bootstrap.bkp.a
let field_6458: typeof ConfigProvider;

// 783 obf: bootstrap.bkp.c
// 783 obf: bootstrap.bkp
export class ConfigQuests {
    private constructor() {}

    // 783 obf: bootstrap.bkp._bg
    static method_1(arg0: typeof Client, arg1: typeof ConfigProvider): void {
        field_6457 = arg0;
        field_6458 = arg1;
    }
}

// 783 obf: bootstrap.bfl._shk._bbq
ClientScriptOpCode._quest_getname.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_823--;
    arg0.field_824[arg0.field_825++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 783 obf: bootstrap.bfl._shl._bbq
ClientScriptOpCode._quest_getsortname.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_823--;
    arg0.field_824[arg0.field_825++] = (var1 as typeof var1 & { method_3322: () => string }).method_3322();
};

// 783 obf: bootstrap.bfl._shm._bbq
ClientScriptOpCode._quest_type.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823 - 1] = (var1 as typeof var1 & { method_199: () => number }).method_199();
};

// 783 obf: bootstrap.bfl._sho._bbq
ClientScriptOpCode._quest_getdifficulty.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823 - 1] = (var1 as typeof var1 & { method_3330: () => number }).method_3330();
};

// 783 obf: bootstrap.bfl._shp._bbq
ClientScriptOpCode._quest_getmembers.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823 - 1] = (var1 as typeof var1 & { method_3331: () => unknown }).method_3331() ? 1 : 0;
};

// 783 obf: bootstrap.bfl._shr._bbq
ClientScriptOpCode._quest_points.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823 - 1] = (var1 as typeof var1 & { method_3332: () => number }).method_3332();
};

// 783 obf: bootstrap.bfl._shs._bbq
ClientScriptOpCode._quest_questreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3335: () => unknown }).method_3335();
    if (var2) {
        arg0.field_822[arg0.field_823 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_822[arg0.field_823 - 1] = 0;
    }
};

// 783 obf: bootstrap.bfl._sht._bbq
ClientScriptOpCode._quest_questreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_822[arg0.field_823 - 1];
    arg0.field_822[arg0.field_823 - 2] = (var1 as typeof var1 & { method_3335: () => number[] }).method_3335()[var2];
    arg0.field_823 -= 1;
};

// 783 obf: bootstrap.bfl._shu._bbq
ClientScriptOpCode._quest_questreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_822[arg0.field_823 - 1];
    arg0.field_822[arg0.field_823 - 2] = (var1 as typeof var1 & { method_3351: (arg0: unknown, arg1: number) => unknown }).method_3351(
        field_6457.method_1837(),
        var2
    )
        ? 1
        : 0;
    arg0.field_823 -= 1;
};

// 783 obf: bootstrap.bfl._shv._bbq
ClientScriptOpCode._quest_pointsreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823 - 1] = (var1 as typeof var1 & { method_3338: () => number }).method_3338();
};

// 783 obf: bootstrap.bfl._shx._bbq
ClientScriptOpCode._quest_pointsreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823 - 1] = (var1 as typeof var1 & { method_3349: (arg0: unknown) => unknown }).method_3349(
        field_6457.method_1837()
    )
        ? 1
        : 0;
};

// 783 obf: bootstrap.bfl._shy._bbq
ClientScriptOpCode._quest_statreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3336: () => unknown }).method_3336();
    if (var2) {
        arg0.field_822[arg0.field_823 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_822[arg0.field_823 - 1] = 0;
    }
};

// 783 obf: bootstrap.bfl._sia._bbq
ClientScriptOpCode._quest_statreq_stat.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_822[arg0.field_823 - 1];
    arg0.field_822[arg0.field_823 - 2] = (var1 as typeof var1 & { method_3336: () => number[] }).method_3336()[var2];
    arg0.field_823 -= 1;
};

// 783 obf: bootstrap.bfl._sib._bbq
ClientScriptOpCode._quest_statreq_level.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_822[arg0.field_823 - 1];
    arg0.field_822[arg0.field_823 - 2] = (var1 as typeof var1 & { method_3337: () => number[] }).method_3337()[var2];
    arg0.field_823 -= 1;
};

// 783 obf: bootstrap.bfl._sic._bbq
ClientScriptOpCode._quest_statreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_822[arg0.field_823 - 1];
    arg0.field_822[arg0.field_823 - 2] = (var1 as typeof var1 & { method_3350: (arg0: unknown, arg1: number) => unknown }).method_3350(
        field_6457.field_1693.method_1921(),
        var2
    )
        ? 1
        : 0;
    arg0.field_823 -= 1;
};

// 783 obf: bootstrap.bfl._sid._bbq
ClientScriptOpCode._quest_varpreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3339: () => unknown }).method_3339();
    if (var2) {
        arg0.field_822[arg0.field_823 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_822[arg0.field_823 - 1] = 0;
    }
};

// 783 obf: bootstrap.bfl._sif._bbq
ClientScriptOpCode._quest_varpreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_822[arg0.field_823 - 1];
    arg0.field_824[arg0.field_825++] = (var1 as typeof var1 & { method_3342: () => string[] }).method_3342()[var2];
    arg0.field_823 -= 2;
};

// 783 obf: bootstrap.bfl._sih._bbq
ClientScriptOpCode._quest_varpreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_822[arg0.field_823 - 1];
    arg0.field_822[arg0.field_823 - 2] = (var1 as typeof var1 & { method_3352: (arg0: unknown, arg1: number) => unknown }).method_3352(
        field_6457.method_1837(),
        var2
    )
        ? 1
        : 0;
    arg0.field_823 -= 1;
};

// 783 obf: bootstrap.bfl._sij._bbq
ClientScriptOpCode._quest_varbitreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3343: () => unknown }).method_3343();
    if (var2) {
        arg0.field_822[arg0.field_823 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_822[arg0.field_823 - 1] = 0;
    }
};

// 783 obf: bootstrap.bfl._sik._bbq
ClientScriptOpCode._quest_varbitreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_822[arg0.field_823 - 1];
    arg0.field_824[arg0.field_825++] = (var1 as typeof var1 & { method_3346: () => string[] }).method_3346()[var2];
    arg0.field_823 -= 2;
};

// 783 obf: bootstrap.bfl._sil._bbq
ClientScriptOpCode._quest_varbitreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_822[arg0.field_823 - 1];
    arg0.field_822[arg0.field_823 - 2] = (var1 as typeof var1 & { method_3353: (arg0: unknown, arg1: number) => unknown }).method_3353(
        field_6457.method_1837(),
        var2
    )
        ? 1
        : 0;
    arg0.field_823 -= 1;
};

// 783 obf: bootstrap.bfl._sim._bbq
ClientScriptOpCode._quest_allreqmet.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823 - 1] = (var1 as typeof var1 & { method_3348: (arg0: unknown, arg1: unknown) => unknown }).method_3348(
        field_6457.method_1837(),
        field_6457.field_1693.method_1921()
    )
        ? 1
        : 0;
};

// 783 obf: bootstrap.bfl._sio._bbq
ClientScriptOpCode._quest_started.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823 - 1] = (var1 as typeof var1 & { method_3347: (arg0: unknown) => unknown }).method_3347(
        field_6457.method_1837()
    )
        ? 1
        : 0;
};

// 783 obf: bootstrap.bfl._sip._bbq
ClientScriptOpCode._quest_finished.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823 - 1] = (var1 as typeof var1 & { method_3320: (arg0: unknown) => unknown }).method_3320(
        field_6457.method_1837()
    )
        ? 1
        : 0;
};

// 783 obf: bootstrap.bfl._sir._bbq
ClientScriptOpCode._quest_param.execute = (arg0: ClientScriptState) => {
    const var1 = field_6458.method_2019(Js5ConfigGroup_.field_1141.field_634, arg0.field_822[arg0.field_823 - 2]);
    const var2 = arg0.field_822[arg0.field_823 - 1];
    const var3 = field_6458.method_2019(Js5ConfigGroup_.field_1127.field_634, var2);
    if (var1 === null || var3 == null) {
        return true;
    }
    if ((var3 as typeof var3 & { method_2268: () => unknown }).method_2268()) {
        arg0.field_824[arg0.field_825++] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_2266: () => unknown }).method_2266()
        );
        arg0.field_823 -= 2;
    } else {
        arg0.field_822[arg0.field_823 - 2] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2265: () => unknown }).method_2265()
        );
        arg0.field_823 -= 1;
    }
};
