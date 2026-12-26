import type { Client } from '../../../../Client';
import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.bow.a
let field_7159: typeof Client;
// 831 obf: bootstrap.bow.c
let field_7160: typeof ConfigProvider;

// 831 obf: bootstrap.bow.b
// 831 obf: bootstrap.bow
export class ConfigQuests {
    private constructor() {}

    // 831 obf: bootstrap.bow._bg
    static method_21(arg0: typeof Client, arg1: typeof ConfigProvider): void {
        field_7159 = arg0;
        field_7160 = arg1;
    }
}

// 831 obf: bootstrap.re._tjt._bcq
ClientScriptOpCode._quest_getname.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_640--;
    arg0.field_641[arg0.field_642++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 831 obf: bootstrap.re._tju._bcq
ClientScriptOpCode._quest_getsortname.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_640--;
    arg0.field_641[arg0.field_642++] = (var1 as typeof var1 & { method_3525: () => string }).method_3525();
};

// 831 obf: bootstrap.re._tjv._bcq
ClientScriptOpCode._quest_type.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640 - 1] = (var1 as typeof var1 & { method_1163: () => number }).method_1163();
};

// 831 obf: bootstrap.re._tjw._bcq
ClientScriptOpCode._quest_getdifficulty.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640 - 1] = (var1 as typeof var1 & { method_3533: () => number }).method_3533();
};

// 831 obf: bootstrap.re._tjy._bcq
ClientScriptOpCode._quest_getmembers.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640 - 1] = (var1 as typeof var1 & { method_3534: () => unknown }).method_3534() ? 1 : 0;
};

// 831 obf: bootstrap.re._tjz._bcq
ClientScriptOpCode._quest_points.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640 - 1] = (var1 as typeof var1 & { method_3535: () => number }).method_3535();
};

// 831 obf: bootstrap.re._tkb._bcq
ClientScriptOpCode._quest_questreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3538: () => unknown }).method_3538();
    if (var2) {
        arg0.field_639[arg0.field_640 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_639[arg0.field_640 - 1] = 0;
    }
};

// 831 obf: bootstrap.re._tkd._bcq
ClientScriptOpCode._quest_questreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_639[arg0.field_640 - 1];
    arg0.field_639[arg0.field_640 - 2] = (var1 as typeof var1 & { method_3538: () => number[] }).method_3538()[var2];
    arg0.field_640 -= 1;
};

// 831 obf: bootstrap.re._tke._bcq
ClientScriptOpCode._quest_questreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_639[arg0.field_640 - 1];
    arg0.field_639[arg0.field_640 - 2] = (var1 as typeof var1 & { method_3554: (arg0: unknown, arg1: number) => unknown }).method_3554(
        field_7159.method_1997(),
        var2
    )
        ? 1
        : 0;
    arg0.field_640 -= 1;
};

// 831 obf: bootstrap.re._tkf._bcq
ClientScriptOpCode._quest_pointsreq.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640 - 1] = (var1 as typeof var1 & { method_3541: () => number }).method_3541();
};

// 831 obf: bootstrap.re._tkg._bcq
ClientScriptOpCode._quest_pointsreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640 - 1] = (var1 as typeof var1 & { method_3552: (arg0: unknown) => unknown }).method_3552(
        field_7159.method_1997()
    )
        ? 1
        : 0;
};

// 831 obf: bootstrap.re._tki._bcq
ClientScriptOpCode._quest_statreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3539: () => unknown }).method_3539();
    if (var2) {
        arg0.field_639[arg0.field_640 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_639[arg0.field_640 - 1] = 0;
    }
};

// 831 obf: bootstrap.re._tkj._bcq
ClientScriptOpCode._quest_statreq_stat.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_639[arg0.field_640 - 1];
    arg0.field_639[arg0.field_640 - 2] = (var1 as typeof var1 & { method_3539: () => number[] }).method_3539()[var2];
    arg0.field_640 -= 1;
};

// 831 obf: bootstrap.re._tkk._bcq
ClientScriptOpCode._quest_statreq_level.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_639[arg0.field_640 - 1];
    arg0.field_639[arg0.field_640 - 2] = (var1 as typeof var1 & { method_3540: () => number[] }).method_3540()[var2];
    arg0.field_640 -= 1;
};

// 831 obf: bootstrap.re._tkl._bcq
ClientScriptOpCode._quest_statreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_639[arg0.field_640 - 1];
    arg0.field_639[arg0.field_640 - 2] = (var1 as typeof var1 & { method_3553: (arg0: unknown, arg1: number) => unknown }).method_3553(
        field_7159.field_2119.method_3569(),
        var2
    )
        ? 1
        : 0;
    arg0.field_640 -= 1;
};

// 831 obf: bootstrap.re._tkn._bcq
ClientScriptOpCode._quest_varpreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3542: () => unknown }).method_3542();
    if (var2) {
        arg0.field_639[arg0.field_640 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_639[arg0.field_640 - 1] = 0;
    }
};

// 831 obf: bootstrap.re._tko._bcq
ClientScriptOpCode._quest_varpreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_639[arg0.field_640 - 1];
    arg0.field_641[arg0.field_642++] = (var1 as typeof var1 & { method_3545: () => string[] }).method_3545()[var2];
    arg0.field_640 -= 2;
};

// 831 obf: bootstrap.re._tkp._bcq
ClientScriptOpCode._quest_varpreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_639[arg0.field_640 - 1];
    arg0.field_639[arg0.field_640 - 2] = (var1 as typeof var1 & { method_3555: (arg0: unknown, arg1: number) => unknown }).method_3555(
        field_7159.method_1997(),
        var2
    )
        ? 1
        : 0;
    arg0.field_640 -= 1;
};

// 831 obf: bootstrap.re._tkr._bcq
ClientScriptOpCode._quest_varbitreq_count.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { method_3546: () => unknown }).method_3546();
    if (var2) {
        arg0.field_639[arg0.field_640 - 1] = (var2 as typeof var2 & { length: number }).length;
    } else {
        arg0.field_639[arg0.field_640 - 1] = 0;
    }
};

// 831 obf: bootstrap.re._tkt._bcq
ClientScriptOpCode._quest_varbitreq_desc.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_639[arg0.field_640 - 1];
    arg0.field_641[arg0.field_642++] = (var1 as typeof var1 & { method_3549: () => string[] }).method_3549()[var2];
    arg0.field_640 -= 2;
};

// 831 obf: bootstrap.re._tku._bcq
ClientScriptOpCode._quest_varbitreq_met.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 2]);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_639[arg0.field_640 - 1];
    arg0.field_639[arg0.field_640 - 2] = (var1 as typeof var1 & { method_3556: (arg0: unknown, arg1: number) => unknown }).method_3556(
        field_7159.method_1997(),
        var2
    )
        ? 1
        : 0;
    arg0.field_640 -= 1;
};

// 831 obf: bootstrap.re._tkw._bcq
ClientScriptOpCode._quest_allreqmet.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640 - 1] = (var1 as typeof var1 & { method_3551: (arg0: unknown, arg1: unknown) => unknown }).method_3551(
        field_7159.method_1997(),
        field_7159.field_2119.method_3569()
    )
        ? 1
        : 0;
};

// 831 obf: bootstrap.re._tky._bcq
ClientScriptOpCode._quest_started.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640 - 1] = (var1 as typeof var1 & { method_3550: (arg0: unknown) => unknown }).method_3550(
        field_7159.method_1997()
    )
        ? 1
        : 0;
};

// 831 obf: bootstrap.re._tkz._bcq
ClientScriptOpCode._quest_finished.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 1]);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640 - 1] = (var1 as typeof var1 & { method_3523: (arg0: unknown) => unknown }).method_3523(
        field_7159.method_1997()
    )
        ? 1
        : 0;
};

// 831 obf: bootstrap.re._tlb._bcq
ClientScriptOpCode._quest_param.execute = (arg0: ClientScriptState) => {
    const var1 = field_7160.method_1483(Js5ConfigGroup_.field_1292.field_1267, arg0.field_639[arg0.field_640 - 2]);
    const var2 = arg0.field_639[arg0.field_640 - 1];
    const var3 = field_7160.method_1483(Js5ConfigGroup_.field_1278.field_1267, var2);
    if (var1 === null || var3 == null) {
        return true;
    }
    if ((var3 as typeof var3 & { method_2705: () => unknown }).method_2705()) {
        arg0.field_641[arg0.field_642++] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_2706: () => unknown }).method_2706()
        );
        arg0.field_640 -= 2;
    } else {
        arg0.field_639[arg0.field_640 - 2] = (var1 as typeof var1 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2707: () => unknown }).method_2707()
        );
        arg0.field_640 -= 1;
    }
};
