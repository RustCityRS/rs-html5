import type { Client } from '../../../../Client';
import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.bsx.a
let field_6404: typeof Client;
// 780 obf: bootstrap.bsx.b
let field_6405: typeof ConfigProvider;

// 780 obf: bootstrap.bsx.c
// 780 obf: bootstrap.bsx
export class ConfigQuests {
    private constructor() {}

    // 780 obf: bootstrap.bsx._bi
    static method_7(arg0: typeof Client, arg1: typeof ConfigProvider): void {
        field_6404 = arg0;
        field_6405 = arg1;
    }
}

// 780 obf: bootstrap.bfm._sgv._bce
ClientScriptOpCode._quest_getname.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_1999--;
    arg0.field_2000[arg0.field_2001++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 780 obf: bootstrap.bfm._sgw._bce
ClientScriptOpCode._quest_getsortname.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_1999--;
    arg0.field_2000[arg0.field_2001++] = (var1 as typeof var1 & { method_2100: () => string }).method_2100();
};

// 780 obf: bootstrap.bfm._sgy._bce
ClientScriptOpCode._quest_type.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999 - 1] = (var1 as typeof var1 & { method_1099: () => number }).method_1099();
};

// 780 obf: bootstrap.bfm._sgz._bce
ClientScriptOpCode._quest_getdifficulty.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999 - 1] = (var1 as typeof var1 & { method_2108: () => number }).method_2108();
};

// 780 obf: bootstrap.bfm._shb._bce
ClientScriptOpCode._quest_getmembers.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999 - 1] = (var1 as typeof var1 & { method_2109: () => unknown }).method_2109() ? 1 : 0;
};

// 780 obf: bootstrap.bfm._shd._bce
ClientScriptOpCode._quest_points.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999 - 1] = (var1 as typeof var1 & { method_2110: () => number }).method_2110();
};

// 780 obf: bootstrap.bfm._she._bce
ClientScriptOpCode._quest_questreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_2113: () => unknown }).method_2113();
    if (var2) {
        arg0.field_1998[arg0.field_1999 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_1998[arg0.field_1999 - 1] = 0;
    }
};

// 780 obf: bootstrap.bfm._shg._bce
ClientScriptOpCode._quest_questreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_1998[arg0.field_1999 - 1];
    arg0.field_1998[arg0.field_1999 - 2] = (var1 as typeof var1 & { method_2113: () => number[] }).method_2113()[var2];
    arg0.field_1999 -= 1;
};

// 780 obf: bootstrap.bfm._shh._bce
ClientScriptOpCode._quest_questreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_1998[arg0.field_1999 - 1];
    arg0.field_1998[arg0.field_1999 - 2] = (var1 as typeof var1 & { method_2130: (arg0: unknown, arg1: number) => unknown }).method_2130(
        field_6404.method_1919(),
        var2
    )
        ? 1
        : 0;
    arg0.field_1999 -= 1;
};

// 780 obf: bootstrap.bfm._shi._bce
ClientScriptOpCode._quest_pointsreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999 - 1] = (var1 as typeof var1 & { method_2116: () => number }).method_2116();
};

// 780 obf: bootstrap.bfm._shk._bce
ClientScriptOpCode._quest_pointsreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999 - 1] = (var1 as typeof var1 & { method_2128: (arg0: unknown) => unknown }).method_2128(
        field_6404.method_1919()
    )
        ? 1
        : 0;
};

// 780 obf: bootstrap.bfm._shm._bce
ClientScriptOpCode._quest_statreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_2114: () => unknown }).method_2114();
    if (var2) {
        arg0.field_1998[arg0.field_1999 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_1998[arg0.field_1999 - 1] = 0;
    }
};

// 780 obf: bootstrap.bfm._shn._bce
ClientScriptOpCode._quest_statreq_stat.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_1998[arg0.field_1999 - 1];
    arg0.field_1998[arg0.field_1999 - 2] = (var1 as typeof var1 & { method_2114: () => number[] }).method_2114()[var2];
    arg0.field_1999 -= 1;
};

// 780 obf: bootstrap.bfm._shp._bce
ClientScriptOpCode._quest_statreq_level.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_1998[arg0.field_1999 - 1];
    arg0.field_1998[arg0.field_1999 - 2] = (var1 as typeof var1 & { method_2115: () => number[] }).method_2115()[var2];
    arg0.field_1999 -= 1;
};

// 780 obf: bootstrap.bfm._shr._bce
ClientScriptOpCode._quest_statreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_1998[arg0.field_1999 - 1];
    arg0.field_1998[arg0.field_1999 - 2] = (var1 as typeof var1 & { method_2129: (arg0: unknown, arg1: number) => unknown }).method_2129(
        field_6404.field_1459.method_3361(),
        var2
    )
        ? 1
        : 0;
    arg0.field_1999 -= 1;
};

// 780 obf: bootstrap.bfm._shs._bce
ClientScriptOpCode._quest_varpreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_2117: () => unknown }).method_2117();
    if (var2) {
        arg0.field_1998[arg0.field_1999 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_1998[arg0.field_1999 - 1] = 0;
    }
};

// 780 obf: bootstrap.bfm._shu._bce
ClientScriptOpCode._quest_varpreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_1998[arg0.field_1999 - 1];
    arg0.field_2000[arg0.field_2001++] = (var1 as typeof var1 & { method_2120: () => string[] }).method_2120()[var2];
    arg0.field_1999 -= 2;
};

// 780 obf: bootstrap.bfm._shv._bce
ClientScriptOpCode._quest_varpreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_1998[arg0.field_1999 - 1];
    arg0.field_1998[arg0.field_1999 - 2] = (var1 as typeof var1 & { method_2131: (arg0: unknown, arg1: number) => unknown }).method_2131(
        field_6404.method_1919(),
        var2
    )
        ? 1
        : 0;
    arg0.field_1999 -= 1;
};

// 780 obf: bootstrap.bfm._shw._bce
ClientScriptOpCode._quest_varbitreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_2121: () => unknown }).method_2121();
    if (var2) {
        arg0.field_1998[arg0.field_1999 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_1998[arg0.field_1999 - 1] = 0;
    }
};

// 780 obf: bootstrap.bfm._shx._bce
ClientScriptOpCode._quest_varbitreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_1998[arg0.field_1999 - 1];
    arg0.field_2000[arg0.field_2001++] = (var1 as typeof var1 & { method_2124: () => string[] }).method_2124()[var2];
    arg0.field_1999 -= 2;
};

// 780 obf: bootstrap.bfm._shy._bce
ClientScriptOpCode._quest_varbitreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_1998[arg0.field_1999 - 1];
    arg0.field_1998[arg0.field_1999 - 2] = (var1 as typeof var1 & { method_2132: (arg0: unknown, arg1: number) => unknown }).method_2132(
        field_6404.method_1919(),
        var2
    )
        ? 1
        : 0;
    arg0.field_1999 -= 1;
};

// 780 obf: bootstrap.bfm._shz._bce
ClientScriptOpCode._quest_allreqmet.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999 - 1] = (var1 as typeof var1 & { method_2127: (arg0: unknown, arg1: unknown) => unknown }).method_2127(
        field_6404.method_1919(),
        field_6404.field_1459.method_3361()
    )
        ? 1
        : 0;
};

// 780 obf: bootstrap.bfm._sib._bce
ClientScriptOpCode._quest_started.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999 - 1] = (var1 as typeof var1 & { method_2126: (arg0: unknown) => unknown }).method_2126(
        field_6404.method_1919()
    )
        ? 1
        : 0;
};

// 780 obf: bootstrap.bfm._sid._bce
ClientScriptOpCode._quest_finished.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999 - 1] = (var1 as typeof var1 & { method_2098: (arg0: unknown) => unknown }).method_2098(
        field_6404.method_1919()
    )
        ? 1
        : 0;
};

// 780 obf: bootstrap.bfm._sif._bce
ClientScriptOpCode._quest_param.execute = (arg0: ClientScriptState) => {
    const var1 = field_6405.method_1446(Js5ConfigGroup_.field_352.field_327, arg0.field_1998[arg0.field_1999 - 2]);
    const var2 = arg0.field_1998[arg0.field_1999 - 1];
    const var3 = field_6405.method_1446(Js5ConfigGroup_.field_338.field_327, var2);
    if (var1 === null || var3 == null) {
        return true;
    }
    if ((var3 as typeof var3 & { method_1989: () => unknown }).method_1989()) {
        arg0.field_2000[arg0.field_2001++] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_1987: () => unknown }).method_1987()
        );
        arg0.field_1999 -= 2;
    } else {
        arg0.field_1998[arg0.field_1999 - 2] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_1986: () => unknown }).method_1986()
        );
        arg0.field_1999 -= 1;
    }
};
