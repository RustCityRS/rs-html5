import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.bdm.a
let field_6262: {
    // 789 obf: bootstrap._cpj
    field_3254: { method_3593: () => unknown };
};

// 789 obf: bootstrap.bdm.b
// 789 obf: bootstrap.bdm
export class class_19 {
    private constructor() {}

    // 789 obf: bootstrap.bdm._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cpj
        field_3254: { method_3593: () => unknown };
    }): void {
        field_6262 = arg0;
    }
}

// 789 obf: bootstrap.ww._sfx._bbn
ClientScriptOpCode.field_2130.execute = (arg0: ClientScriptState): void => {
    arg0.field_2155[arg0.field_2156++] = '';
};

// 789 obf: bootstrap.ww._sga._bbn
ClientScriptOpCode.field_2132.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2156;
    arg0.field_2153[arg0.field_2154++] = (globalThis as typeof globalThis & { ok: boolean }).ok ? 1 : 0;
};

// 789 obf: bootstrap.ww._sfy._bbn
ClientScriptOpCode.field_2131.execute = (arg0: ClientScriptState): void => {
    const var1 = false;
    const var2 = '';
    arg0.field_2153[arg0.field_2154++] = var1 ? 1 : 0;
    arg0.field_2155[arg0.field_2156++] = var2;
};

// 789 obf: bootstrap.ww._rbh._bbn
ClientScriptOpCode.field_2066.execute = (arg0?: ClientScriptState): void => {};

// 789 obf: bootstrap.ww._ssv._bbn
ClientScriptOpCode._preload_percent.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6262.field_3254.method_3593() as number;
};
