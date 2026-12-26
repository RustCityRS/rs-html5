import type { Client } from '../../../../Client';
import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.bny.b
let field_6237: typeof Client;
// 789 obf: bootstrap.bny.a
let field_6238: typeof ConfigProvider;

// 789 obf: bootstrap.bny.c
// 789 obf: bootstrap.bny
export class ConfigQuests {
    private constructor() {}

    // 789 obf: bootstrap.bny._bi
    static method_27(arg0: typeof Client, arg1: typeof ConfigProvider): void {
        field_6237 = arg0;
        field_6238 = arg1;
    }
}

// 789 obf: bootstrap.ww._sqv._bbn
ClientScriptOpCode._quest_getname.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2154--;
    arg0.field_2155[arg0.field_2156++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 789 obf: bootstrap.ww._sqw._bbn
ClientScriptOpCode._quest_getsortname.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2154--;
    arg0.field_2155[arg0.field_2156++] = (var1 as typeof var1 & { method_2402: () => string }).method_2402();
};

// 789 obf: bootstrap.ww._sqy._bbn
ClientScriptOpCode._quest_type.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154 - 1] = (var1 as typeof var1 & { method_1072: () => number }).method_1072();
};

// 789 obf: bootstrap.ww._sqz._bbn
ClientScriptOpCode._quest_getdifficulty.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154 - 1] = (var1 as typeof var1 & { method_2410: () => number }).method_2410();
};

// 789 obf: bootstrap.ww._sra._bbn
ClientScriptOpCode._quest_getmembers.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154 - 1] = (var1 as typeof var1 & { method_2411: () => unknown }).method_2411() ? 1 : 0;
};

// 789 obf: bootstrap.ww._srb._bbn
ClientScriptOpCode._quest_points.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154 - 1] = (var1 as typeof var1 & { method_2412: () => number }).method_2412();
};

// 789 obf: bootstrap.ww._sre._bbn
ClientScriptOpCode._quest_questreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_2415: () => unknown }).method_2415();
    if (var2) {
        arg0.field_2153[arg0.field_2154 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2153[arg0.field_2154 - 1] = 0;
    }
};

// 789 obf: bootstrap.ww._srf._bbn
ClientScriptOpCode._quest_questreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2153[arg0.field_2154 - 1];
    arg0.field_2153[arg0.field_2154 - 2] = (var1 as typeof var1 & { method_2415: () => number[] }).method_2415()[var2];
    arg0.field_2154 -= 1;
};

// 789 obf: bootstrap.ww._srh._bbn
ClientScriptOpCode._quest_questreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2153[arg0.field_2154 - 1];
    arg0.field_2153[arg0.field_2154 - 2] = (var1 as typeof var1 & { method_2432: (arg0: unknown, arg1: number) => unknown }).method_2432(
        field_6237.method_1868(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2154 -= 1;
};

// 789 obf: bootstrap.ww._srj._bbn
ClientScriptOpCode._quest_pointsreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154 - 1] = (var1 as typeof var1 & { method_2418: () => number }).method_2418();
};

// 789 obf: bootstrap.ww._srk._bbn
ClientScriptOpCode._quest_pointsreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154 - 1] = (var1 as typeof var1 & { method_2430: (arg0: unknown) => unknown }).method_2430(
        field_6237.method_1868()
    )
        ? 1
        : 0;
};

// 789 obf: bootstrap.ww._srm._bbn
ClientScriptOpCode._quest_statreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_2416: () => unknown }).method_2416();
    if (var2) {
        arg0.field_2153[arg0.field_2154 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2153[arg0.field_2154 - 1] = 0;
    }
};

// 789 obf: bootstrap.ww._srn._bbn
ClientScriptOpCode._quest_statreq_stat.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2153[arg0.field_2154 - 1];
    arg0.field_2153[arg0.field_2154 - 2] = (var1 as typeof var1 & { method_2416: () => number[] }).method_2416()[var2];
    arg0.field_2154 -= 1;
};

// 789 obf: bootstrap.ww._srp._bbn
ClientScriptOpCode._quest_statreq_level.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2153[arg0.field_2154 - 1];
    arg0.field_2153[arg0.field_2154 - 2] = (var1 as typeof var1 & { method_2417: () => number[] }).method_2417()[var2];
    arg0.field_2154 -= 1;
};

// 789 obf: bootstrap.ww._srr._bbn
ClientScriptOpCode._quest_statreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2153[arg0.field_2154 - 1];
    arg0.field_2153[arg0.field_2154 - 2] = (var1 as typeof var1 & { method_2431: (arg0: unknown, arg1: number) => unknown }).method_2431(
        field_6237.field_1482.method_2822(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2154 -= 1;
};

// 789 obf: bootstrap.ww._srs._bbn
ClientScriptOpCode._quest_varpreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_2419: () => unknown }).method_2419();
    if (var2) {
        arg0.field_2153[arg0.field_2154 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2153[arg0.field_2154 - 1] = 0;
    }
};

// 789 obf: bootstrap.ww._srt._bbn
ClientScriptOpCode._quest_varpreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2153[arg0.field_2154 - 1];
    arg0.field_2155[arg0.field_2156++] = (var1 as typeof var1 & { method_2422: () => string[] }).method_2422()[var2];
    arg0.field_2154 -= 2;
};

// 789 obf: bootstrap.ww._sru._bbn
ClientScriptOpCode._quest_varpreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2153[arg0.field_2154 - 1];
    arg0.field_2153[arg0.field_2154 - 2] = (var1 as typeof var1 & { method_2433: (arg0: unknown, arg1: number) => unknown }).method_2433(
        field_6237.method_1868(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2154 -= 1;
};

// 789 obf: bootstrap.ww._srv._bbn
ClientScriptOpCode._quest_varbitreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_2423: () => unknown }).method_2423();
    if (var2) {
        arg0.field_2153[arg0.field_2154 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_2153[arg0.field_2154 - 1] = 0;
    }
};

// 789 obf: bootstrap.ww._srx._bbn
ClientScriptOpCode._quest_varbitreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2153[arg0.field_2154 - 1];
    arg0.field_2155[arg0.field_2156++] = (var1 as typeof var1 & { method_2426: () => string[] }).method_2426()[var2];
    arg0.field_2154 -= 2;
};

// 789 obf: bootstrap.ww._sry._bbn
ClientScriptOpCode._quest_varbitreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2153[arg0.field_2154 - 1];
    arg0.field_2153[arg0.field_2154 - 2] = (var1 as typeof var1 & { method_2434: (arg0: unknown, arg1: number) => unknown }).method_2434(
        field_6237.method_1868(),
        var2
    )
        ? 1
        : 0;
    arg0.field_2154 -= 1;
};

// 789 obf: bootstrap.ww._srz._bbn
ClientScriptOpCode._quest_allreqmet.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154 - 1] = (var1 as typeof var1 & { method_2429: (arg0: unknown, arg1: unknown) => unknown }).method_2429(
        field_6237.method_1868(),
        field_6237.field_1482.method_2822()
    )
        ? 1
        : 0;
};

// 789 obf: bootstrap.ww._ssb._bbn
ClientScriptOpCode._quest_started.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154 - 1] = (var1 as typeof var1 & { method_2428: (arg0: unknown) => unknown }).method_2428(
        field_6237.method_1868()
    )
        ? 1
        : 0;
};

// 789 obf: bootstrap.ww._ssd._bbn
ClientScriptOpCode._quest_finished.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154 - 1] = (var1 as typeof var1 & { method_2400: (arg0: unknown) => unknown }).method_2400(
        field_6237.method_1868()
    )
        ? 1
        : 0;
};

// 789 obf: bootstrap.ww._sse._bbn
ClientScriptOpCode._quest_param.execute = (arg0: ClientScriptState) => {
    const var1 = field_6238.method_1493(Js5ConfigGroup_.field_505.field_480, arg0.field_2153[arg0.field_2154 - 2]);
    const var2 = arg0.field_2153[arg0.field_2154 - 1];
    const var3 = field_6238.method_1493(Js5ConfigGroup_.field_491.field_480, var2);
    if (var1 === null || var3 == null) {
        return true;
    }
    if ((var3 as typeof var3 & { method_2391: () => unknown }).method_2391()) {
        arg0.field_2155[arg0.field_2156++] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_2392: () => unknown }).method_2392()
        );
        arg0.field_2154 -= 2;
    } else {
        arg0.field_2153[arg0.field_2154 - 2] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2393: () => unknown }).method_2393()
        );
        arg0.field_2154 -= 1;
    }
};
